import type { FaceMetrics, FaceShapeId, FaceShapeResult } from "../schemas/types";
import { LANDMARK_IDX } from "../vision/faceMetrics";

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function closeness(val: number, target: number, tolerance: number): number {
  const d = (val - target) / Math.max(1e-4, tolerance);
  return Math.exp(-0.5 * d * d);
}

/**
 * Pure deterministic face shape classifier across 6 shapes:
 * oval, heart, square, round, oblong, diamond.
 * Reports "matchDegree" (0-100 rule-based geometric match), NEVER calibrated probability.
 */
export function classifyFaceShape(metrics: FaceMetrics): FaceShapeResult {
  const cheek = Math.max(1e-4, metrics.cheekboneWidth);
  const lengthToCheekbone = metrics.faceLengthApprox / cheek;
  const foreheadToCheekbone = metrics.foreheadWidth / cheek;
  const jawToCheekbone = metrics.jawWidth / cheek;

  // Estimate jaw taper angle using jaw corner -> chin
  const aspect = metrics.imageWidth / Math.max(1, metrics.imageHeight);
  const jawL = metrics.landmarks[LANDMARK_IDX.JAW_LEFT];
  const chin = metrics.landmarks[LANDMARK_IDX.CHIN];
  const jawDx = Math.abs(chin.x - jawL.x) * aspect;
  const jawDy = Math.max(1e-4, chin.y - jawL.y);
  const jawTaperAngleDeg = (Math.atan2(jawDy, jawDx) * 180) / Math.PI;

  const rawScores: Record<FaceShapeId, number> = {
    oval:
      closeness(lengthToCheekbone, 1.38, 0.16) * 0.42 +
      closeness(foreheadToCheekbone, 0.87, 0.11) * 0.28 +
      closeness(jawToCheekbone, 0.78, 0.1) * 0.3,
    round:
      closeness(lengthToCheekbone, 1.15, 0.14) * 0.48 +
      closeness(jawToCheekbone, 0.82, 0.11) * 0.27 +
      closeness(foreheadToCheekbone, 0.86, 0.11) * 0.25,
    square:
      closeness(lengthToCheekbone, 1.24, 0.15) * 0.32 +
      closeness(jawToCheekbone, 0.91, 0.09) * 0.42 +
      closeness(foreheadToCheekbone, 0.91, 0.09) * 0.26,
    heart:
      closeness(foreheadToCheekbone, 0.94, 0.1) * 0.4 +
      closeness(jawToCheekbone, 0.69, 0.1) * 0.4 +
      closeness(lengthToCheekbone, 1.34, 0.18) * 0.2,
    oblong:
      closeness(lengthToCheekbone, 1.56, 0.16) * 0.55 +
      closeness(jawToCheekbone, 0.83, 0.11) * 0.25 +
      closeness(foreheadToCheekbone, 0.88, 0.11) * 0.2,
    diamond:
      closeness(foreheadToCheekbone, 0.79, 0.09) * 0.38 +
      closeness(jawToCheekbone, 0.72, 0.09) * 0.38 +
      closeness(lengthToCheekbone, 1.4, 0.18) * 0.24,
  };

  const ranking = (Object.entries(rawScores) as Array<[FaceShapeId, number]>)
    .map(([shape, s]) => ({
      shape,
      matchDegree: Math.round(clamp(s * 100, 12, 98)),
    }))
    .sort((a, b) => b.matchDegree - a.matchDegree);

  const primary = ranking[0];
  const secondary = ranking[1];
  const matchMargin = primary.matchDegree - secondary.matchDegree;

  return {
    imageToken: metrics.imageToken,
    primaryShape: primary.shape,
    secondaryShape: secondary.shape,
    boundaryClose: matchMargin <= 8,
    matchMargin,
    ranking,
    ratios: {
      lengthToCheekbone: Number(lengthToCheekbone.toFixed(2)),
      foreheadToCheekbone: Number(foreheadToCheekbone.toFixed(2)),
      jawToCheekbone: Number(jawToCheekbone.toFixed(2)),
      jawTaperAngleDeg: Number(jawTaperAngleDeg.toFixed(1)),
    },
  };
}
