import type {
  AgeBracketProb,
  AgeEstimateResult,
  BoundingBox,
} from "../schemas/types";

/**
 * Pluggable AgeEstimator contract.
 * Strictly requires an age-only local model with verifiable license (NO gender classification head).
 */
export interface AgeEstimator {
  readonly modelId: string;
  readonly modelLicense: string;
  isLoaded(): boolean;
  estimate(params: {
    imageToken: string;
    rgba: Uint8ClampedArray;
    width: number;
    height: number;
    faceBbox: BoundingBox;
  }): Promise<AgeEstimateResult>;
  dispose(): Promise<void>;
}

/**
 * Adience 8-bracket age classification labels for ONNX Model Zoo `age_googlenet.onnx` (Apache-2.0).
 */
export const ADIENCE_AGE_BRACKETS: ReadonlyArray<{
  label: string;
  min: number;
  max: number;
  mid: number;
}> = [
  { label: "0–2", min: 0, max: 2, mid: 1 },
  { label: "4–6", min: 4, max: 6, mid: 5 },
  { label: "8–12", min: 8, max: 12, mid: 10 },
  { label: "15–20", min: 15, max: 20, mid: 17.5 },
  { label: "25–32", min: 25, max: 32, mid: 28.5 },
  { label: "38–43", min: 38, max: 43, mid: 40.5 },
  { label: "48–53", min: 48, max: 53, mid: 50.5 },
  { label: "60–100", min: 60, max: 100, mid: 68 },
] as const;

const BGR_MEANS = [104, 117, 123] as const;

/**
 * Crops the detected face with margin, resizes via bilinear interpolation to 224x224,
 * and converts RGBA -> NCHW Float32 BGR minus [104, 117, 123].
 */
export function preprocessFaceForAgeGooglenet(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  bbox: BoundingBox,
): Float32Array {
  const padX = bbox.width * 0.25;
  const padY = bbox.height * 0.28;
  const x0 = Math.max(0, Math.floor((bbox.x - padX) * width));
  const y0 = Math.max(0, Math.floor((bbox.y - padY) * height));
  const x1 = Math.min(width, Math.ceil((bbox.x + bbox.width + padX) * width));
  const y1 = Math.min(
    height,
    Math.ceil((bbox.y + bbox.height + padY) * height),
  );
  const cropW = Math.max(1, x1 - x0);
  const cropH = Math.max(1, y1 - y0);

  const size = 224;
  const plane = size * size;
  const tensor = new Float32Array(3 * plane);

  for (let ty = 0; ty < size; ty++) {
    const sy = y0 + ((ty + 0.5) * cropH) / size - 0.5;
    const yLow = Math.max(0, Math.min(height - 1, Math.floor(sy)));
    const yHigh = Math.max(0, Math.min(height - 1, yLow + 1));
    const wy = sy - yLow;

    for (let tx = 0; tx < size; tx++) {
      const sx = x0 + ((tx + 0.5) * cropW) / size - 0.5;
      const xLow = Math.max(0, Math.min(width - 1, Math.floor(sx)));
      const xHigh = Math.max(0, Math.min(width - 1, xLow + 1));
      const wx = sx - xLow;

      const idx00 = (yLow * width + xLow) * 4;
      const idx10 = (yLow * width + xHigh) * 4;
      const idx01 = (yHigh * width + xLow) * 4;
      const idx11 = (yHigh * width + xHigh) * 4;

      const w00 = (1 - wx) * (1 - wy);
      const w10 = wx * (1 - wy);
      const w01 = (1 - wx) * wy;
      const w11 = wx * wy;

      const r =
        rgba[idx00] * w00 +
        rgba[idx10] * w10 +
        rgba[idx01] * w01 +
        rgba[idx11] * w11;
      const g =
        rgba[idx00 + 1] * w00 +
        rgba[idx10 + 1] * w10 +
        rgba[idx01 + 1] * w01 +
        rgba[idx11 + 1] * w11;
      const b =
        rgba[idx00 + 2] * w00 +
        rgba[idx10 + 2] * w10 +
        rgba[idx01 + 2] * w01 +
        rgba[idx11 + 2] * w11;

      const outIdx = ty * size + tx;
      // BGR order with Adience GoogLeNet mean subtraction
      tensor[outIdx] = b - BGR_MEANS[0];
      tensor[plane + outIdx] = g - BGR_MEANS[1];
      tensor[2 * plane + outIdx] = r - BGR_MEANS[2];
    }
  }

  return tensor;
}

export function interpretAgeBracketOutput(
  imageToken: string,
  rawProbs: Float32Array | number[],
  inferenceMs: number,
  modelId = "onnxmodelzoo/age_googlenet (Adience age-only)",
  modelLicense = "Apache-2.0",
): AgeEstimateResult {
  const arr = Array.from(rawProbs);
  const sum = arr.reduce((a, b) => a + b, 0);
  if (
    arr.length !== ADIENCE_AGE_BRACKETS.length ||
    arr.some((v) => !Number.isFinite(v) || v < 0 || v > 1) ||
    !Number.isFinite(sum) ||
    Math.abs(sum - 1) > 0.02
  ) {
    return createUnavailableAgeResult(imageToken, "INVALID_DISTRIBUTION");
  }
  const probs = arr.map((v) => Math.max(0, v) / sum);

  const brackets: AgeBracketProb[] = ADIENCE_AGE_BRACKETS.map((b, i) => ({
    label: b.label,
    min: b.min,
    max: b.max,
    probability: Number((probs[i] ?? 0).toFixed(4)),
  }));

  let topIdx = 0;
  let expectedAge = 0;
  for (let i = 0; i < brackets.length; i++) {
    if (brackets[i].probability > brackets[topIdx].probability) {
      topIdx = i;
    }
    expectedAge += brackets[i].probability * ADIENCE_AGE_BRACKETS[i].mid;
  }

  const centerEstimate = Math.round(expectedAge);
  const topBracket = ADIENCE_AGE_BRACKETS[topIdx];
  const rangeMin = Math.max(1, Math.min(topBracket.min, centerEstimate - 4));
  const rangeMax = Math.min(95, Math.max(topBracket.max, centerEstimate + 4));

  return {
    imageToken,
    status: "ready",
    modelId,
    modelLicense,
    rangeMin,
    rangeMax,
    centerEstimate,
    brackets,
    inferenceMs: Math.round(inferenceMs),
  };
}

/**
 * Unavailable fallback estimator for clean error handling / testing when model cannot load.
 */
export function createUnavailableAgeResult(
  imageToken: string,
  errorMessage: string,
): AgeEstimateResult {
  return {
    imageToken,
    status: "unavailable",
    modelId: "onnxmodelzoo/age_googlenet (Adience age-only)",
    modelLicense: "Apache-2.0",
    rangeMin: 0,
    rangeMax: 0,
    centerEstimate: 0,
    brackets: [],
    inferenceMs: 0,
    errorMessage,
  };
}
