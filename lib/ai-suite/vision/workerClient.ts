import type { AgeEstimateResult, BoundingBox, FaceMetrics, FaceQualityReport } from "../schemas/types";

export interface LandmarkWorkerResponse {
  type: "landmarks-result";
  requestId: number;
  imageToken: string;
  metrics: FaceMetrics | null;
  quality: FaceQualityReport;
  timings: {
    modelLoadMs: number;
    inferenceMs: number;
    wasCold: boolean;
  };
}

export interface AgeWorkerResponse {
  type: "age-result";
  requestId: number;
  imageToken: string;
  result: AgeEstimateResult;
  timings: {
    modelLoadMs: number;
    inferenceMs: number;
    wasCold: boolean;
  };
}

export interface WorkerErrorResponse {
  type: "error";
  requestId: number;
  imageToken: string;
  stage: "landmarks" | "age";
  message: string;
}

export type ModelProgress = {type:"progress"; stage:"face"|"age"; loaded:number; size:number};
type WorkerOutMsg = LandmarkWorkerResponse | AgeWorkerResponse | WorkerErrorResponse;

/**
 * Manages the dedicated Vision Web Worker lazily:
 * - Zero Worker or model requests on SSR, hydration, hover, or prefetch.
 * - Tracks imageToken + requestId so stale async results from rapid tab switches
 *   or image replacements are discarded cleanly.
 */
export class VisionWorkerClient {
  private worker: Worker | null = null;
  private nextRequestId = 1;
  private pending = new Map<
    number,
    {
      resolve: (value: WorkerOutMsg) => void;
      reject: (reason: Error) => void;
    }
  >();
  private readonly workerUrl: string;

  constructor(workerUrl = "/ai-suite/vision.worker.js",
    private onProgress?: (progress: ModelProgress) => void,
    private onPrepared?: (ok: boolean) => void) {
    this.workerUrl = workerUrl;
  }

  prepare(stage: "face" | "age") {
    this.ensureWorker().postMessage({type:"prepare", stage});
  }

  private ensureWorker(): Worker {
    if (!this.worker) {
      if (typeof Worker === "undefined") {
        throw new Error("WEB_WORKER_UNSUPPORTED");
      }
      this.worker = new Worker(this.workerUrl);
      this.worker.onmessage = (ev: MessageEvent<WorkerOutMsg | ModelProgress | {type:"prepared";ok:boolean}>) => {
        const msg = ev.data;
        if (msg.type === "progress") return this.onProgress?.(msg);
        if (msg.type === "prepared") return this.onPrepared?.(msg.ok);
        const entry = this.pending.get(msg.requestId);
        if (!entry) return;
        this.pending.delete(msg.requestId);
        entry.resolve(msg);
      };
      this.worker.onerror = (ev) => {
        const err = new Error(ev.message || "WORKER_RUNTIME_ERROR");
        for (const entry of this.pending.values()) {
          entry.reject(err);
        }
        this.pending.clear();
        this.worker?.terminate();
        this.worker = null;
        this.onPrepared?.(false);
      };
    }
    return this.worker;
  }

  async analyzeLandmarks(params: {
    imageToken: string;
    rgba: Uint8ClampedArray;
    width: number;
    height: number;
    simulateModelFailure?: boolean;
  }): Promise<LandmarkWorkerResponse> {
    const worker = this.ensureWorker();
    const requestId = this.nextRequestId++;
    const copy = params.rgba.slice();

    const response = await new Promise<WorkerOutMsg>((resolve, reject) => {
      this.pending.set(requestId, { resolve, reject });
      worker.postMessage(
        {
          type: "analyze-landmarks",
          requestId,
          imageToken: params.imageToken,
          rgba: copy,
          width: params.width,
          height: params.height,
          simulateModelFailure: Boolean(params.simulateModelFailure),
        },
        [copy.buffer]
      );
    });

    if (response.type === "error") {
      throw new Error(response.message);
    }
    if (response.type !== "landmarks-result") {
      throw new Error("UNEXPECTED_WORKER_RESPONSE");
    }
    return response;
  }

  async estimateAge(params: {
    imageToken: string;
    rgba: Uint8ClampedArray;
    width: number;
    height: number;
    faceBbox: BoundingBox;
    simulateAgeFailure?: boolean;
  }): Promise<AgeWorkerResponse> {
    const worker = this.ensureWorker();
    const requestId = this.nextRequestId++;
    const copy = params.rgba.slice();

    const response = await new Promise<WorkerOutMsg>((resolve, reject) => {
      this.pending.set(requestId, { resolve, reject });
      worker.postMessage(
        {
          type: "estimate-age",
          requestId,
          imageToken: params.imageToken,
          rgba: copy,
          width: params.width,
          height: params.height,
          faceBbox: params.faceBbox,
          simulateAgeFailure: Boolean(params.simulateAgeFailure),
        },
        [copy.buffer]
      );
    });

    if (response.type === "error") {
      throw new Error(response.message);
    }
    if (response.type !== "age-result") {
      throw new Error("UNEXPECTED_WORKER_RESPONSE");
    }
    return response;
  }

  terminate(): void {
    for (const entry of this.pending.values()) {
      entry.reject(new Error("WORKER_TERMINATED"));
    }
    this.pending.clear();
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
  }
}
