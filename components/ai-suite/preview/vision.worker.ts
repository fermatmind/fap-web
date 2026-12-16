/// <reference lib="webworker" />
import { ageWeights, faceWeights, modelRoot } from "./modelAssets";
import { extractFaceMetrics } from "../../../lib/ai-suite/vision/faceMetrics";
import {
  createUnavailableAgeResult,
  interpretAgeBracketOutput,
  preprocessFaceForAgeGooglenet,
} from "../../../lib/ai-suite/vision/ageEstimator";
import type { BoundingBox, FacePoint } from "../../../lib/ai-suite/schemas/types";

interface AnalyzeLandmarksMsg {
  type: "analyze-landmarks";
  requestId: number;
  imageToken: string;
  rgba: Uint8ClampedArray;
  width: number;
  height: number;
  simulateModelFailure?: boolean;
}

interface EstimateAgeMsg {
  type: "estimate-age";
  requestId: number;
  imageToken: string;
  rgba: Uint8ClampedArray;
  width: number;
  height: number;
  faceBbox: BoundingBox;
  simulateAgeFailure?: boolean;
}

type WorkerInMsg = AnalyzeLandmarksMsg | EstimateAgeMsg;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let faceLandmarker: any = null;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let ageSession: any = null;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let ortModule: any = null;

async function ensureFaceLandmarker(): Promise<{ modelLoadMs: number; wasCold: boolean }> {
  if (faceLandmarker) {
    return { modelLoadMs: 0, wasCold: false };
  }
  const t0 = performance.now();

  const weights = faceWeights();
  void weights.catch(() => {});
  const visionUrl = `${modelRoot}/mediapipe/vision_bundle.mjs`;
  const vision = await import(/* @vite-ignore */ visionUrl);
  const filesetResolver = await vision.FilesetResolver.forVisionTasks(
    `${modelRoot}/mediapipe`
  );
  // Use pure WASM SIMD CPU delegate inside the Web Worker for deterministic,
  // cross-browser stability (avoids WebGL OffscreenCanvas context crashes in WebKit/headless).
  faceLandmarker = await vision.FaceLandmarker.createFromOptions(filesetResolver, {
    baseOptions: {
      modelAssetBuffer: new ReadableStream<Uint8Array>({
        async start(controller) {
          controller.enqueue(await weights);
          controller.close();
        },
      }).getReader(),
      delegate: "CPU",
    },
    runningMode: "IMAGE",
    numFaces: 3,
    outputFaceBlendshapes: false,
    outputFacialTransformationMatrixes: false,
  });

  return { modelLoadMs: Math.round(performance.now() - t0), wasCold: true };
}

async function ensureAgeSession(): Promise<{ modelLoadMs: number; wasCold: boolean }> {
  if (ageSession && ortModule) {
    return { modelLoadMs: 0, wasCold: false };
  }
  const t0 = performance.now();

  const weights = ageWeights();
  const wasm = fetch(modelRoot + "/age/ort-wasm-simd-threaded.wasm", {mode:"same-origin", redirect:"error"}).then(r => {
    if (!r.ok) throw Error("WASM_HTTP");
    return r.arrayBuffer();
  });
  void weights.catch(() => {});
  void wasm.catch(() => {});
  ortModule = await import(/* @vite-ignore */ `${modelRoot}/age/ort.wasm.min.mjs`);
  ortModule.env.wasm.numThreads = 1;
  ortModule.env.wasm.wasmPaths = `${modelRoot}/age/`;
  const [binary, model] = await Promise.all([wasm, weights]);
  ortModule.env.wasm.wasmBinary = binary;
  ageSession = await ortModule.InferenceSession.create(
    model,
    { executionProviders: ["wasm"] }
  );
  return { modelLoadMs: Math.round(performance.now() - t0), wasCold: true };
}

let facePending: ReturnType<typeof ensureFaceLandmarker> | undefined;
let agePending: ReturnType<typeof ensureAgeSession> | undefined;
function loadFace() {
  return facePending ??= ensureFaceLandmarker().finally(() => { facePending = undefined; });
}
function loadAge() {
  return agePending ??= ensureAgeSession().finally(() => { agePending = undefined; });
}

self.onmessage = async (ev: MessageEvent<WorkerInMsg | {type:"prepare"; stage:"face"|"age"}>) => {
  const msg = ev.data;
  if (msg.type === "prepare") {
    if (msg.stage === "age") {
      void loadAge().then(() => self.postMessage({type:"prepared", ok:true}), () => self.postMessage({type:"prepared", ok:false}));
    } else void loadFace().catch(() => {});
    return;
  }

  if (msg.type === "analyze-landmarks") {
    try {
      if (msg.simulateModelFailure) {
        throw new Error("SIMULATED_LANDMARK_MODEL_FAILURE");
      }
      const { modelLoadMs, wasCold } = await loadFace();
      const tInf = performance.now();
      const imgData = new ImageData(new Uint8ClampedArray(msg.rgba), msg.width, msg.height);
      const detection = faceLandmarker.detect(imgData);
      const inferenceMs = Math.round(performance.now() - tInf);

      const allFaces: FacePoint[][] = (detection?.faceLandmarks ?? []).map(
        (face: Array<{ x: number; y: number; z: number }>) =>
          face.map((p) => ({ x: p.x, y: p.y, z: p.z }))
      );

      const { metrics, quality } = extractFaceMetrics({
        imageToken: msg.imageToken,
        imageWidth: msg.width,
        imageHeight: msg.height,
        allFaces,
        rgba: msg.rgba,
        inferenceMs,
      });

      self.postMessage({
        type: "landmarks-result",
        requestId: msg.requestId,
        imageToken: msg.imageToken,
        metrics,
        quality,
        timings: { modelLoadMs, inferenceMs, wasCold },
      });
    } catch (err) {
      self.postMessage({
        type: "error",
        requestId: msg.requestId,
        imageToken: msg.imageToken,
        stage: "landmarks",
        message: err instanceof Error ? err.message : "LANDMARK_INFERENCE_FAILED",
      });
    }
    return;
  }

  if (msg.type === "estimate-age") {
    try {
      if (msg.simulateAgeFailure) {
        throw new Error("SIMULATED_AGE_MODEL_FAILURE");
      }
      const { modelLoadMs, wasCold } = await loadAge();
      const tInf = performance.now();
      const inputData = preprocessFaceForAgeGooglenet(
        msg.rgba,
        msg.width,
        msg.height,
        msg.faceBbox
      );
      const inputTensor = new ortModule.Tensor("float32", inputData, [1, 3, 224, 224]);
      const inputName = ageSession.inputNames[0] || "input";
      const outputName = ageSession.outputNames[0] || "loss3/loss3_Y";
      const outputs = await ageSession.run({ [inputName]: inputTensor });
      const rawProbs = outputs[outputName].data as Float32Array;
      const inferenceMs = performance.now() - tInf;

      const result = interpretAgeBracketOutput(msg.imageToken, rawProbs, inferenceMs);
      self.postMessage({
        type: "age-result",
        requestId: msg.requestId,
        imageToken: msg.imageToken,
        result,
        timings: { modelLoadMs, inferenceMs: Math.round(inferenceMs), wasCold },
      });
    } catch (err) {
      const result = createUnavailableAgeResult(
        msg.imageToken,
        err instanceof Error ? err.message : "AGE_MODEL_LOAD_FAILED"
      );
      self.postMessage({
        type: "age-result",
        requestId: msg.requestId,
        imageToken: msg.imageToken,
        result,
        timings: { modelLoadMs: 0, inferenceMs: 0, wasCold: false },
      });
    }
  }
};
