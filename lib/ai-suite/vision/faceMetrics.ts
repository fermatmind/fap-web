import type {
  BoundingBox,
  FaceMetrics,
  FacePoint,
  FaceQualityReport,
  ImageQualityIssueCode,
} from "../schemas/types";

/**
 * Canonical MediaPipe 478 Face Landmarker indices:
 * 10: Forehead top (trichion approximation on face mesh, NOT guaranteed true hairline)
 * 152: Menton (chin bottom)
 * 234: Left zygion / ear-cheek boundary (image left)
 * 454: Right zygion / ear-cheek boundary (image right)
 * 103: Left forehead temple
 * 332: Right forehead temple
 * 172: Left gonion (jaw corner)
 * 397: Right gonion (jaw corner)
 * 33 / 133: Left eye outer / inner corner
 * 362 / 263: Right eye inner / outer corner
 * 468 / 473: Left / right iris centers (available in 478-landmark mesh)
 * 168: Glabella / brow bridge midpoint
 * 2: Subnasale (nose base)
 * 1: Nose tip
 * 129 / 358: Alare (left / right nose wings)
 * 61 / 291: Chelion (left / right mouth corners)
 */
export const LANDMARK_IDX = {
  FOREHEAD_TOP: 10,
  CHIN: 152,
  CHEEK_LEFT: 234,
  CHEEK_RIGHT: 454,
  FOREHEAD_LEFT: 103,
  FOREHEAD_RIGHT: 332,
  JAW_LEFT: 172,
  JAW_RIGHT: 397,
  LEFT_EYE_OUTER: 33,
  LEFT_EYE_INNER: 133,
  RIGHT_EYE_INNER: 362,
  RIGHT_EYE_OUTER: 263,
  LEFT_IRIS: 468,
  RIGHT_IRIS: 473,
  BROW_MID: 168,
  NOSE_BASE: 2,
  NOSE_TIP: 1,
  NOSE_LEFT: 129,
  NOSE_RIGHT: 358,
  MOUTH_LEFT: 61,
  MOUTH_RIGHT: 291,
  LEFT_CHEEK_SAMPLE: 205,
  RIGHT_CHEEK_SAMPLE: 425,
  CHIN_LEFT: 148,
  CHIN_RIGHT: 377,
} as const;

export interface PixelQualitySummary {
  meanLuma: number;
  clippedWhiteRatio: number;
  clippedBlackRatio: number;
  regionDarknessRatio: number;
}

export function computePixelQualitySummary(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  bbox?: BoundingBox
): PixelQualitySummary {
  const x0 = bbox ? Math.max(0, Math.floor(bbox.x * width)) : Math.floor(width * 0.2);
  const y0 = bbox ? Math.max(0, Math.floor(bbox.y * height)) : Math.floor(height * 0.2);
  const x1 = bbox ? Math.min(width, Math.ceil((bbox.x + bbox.width) * width)) : Math.floor(width * 0.8);
  const y1 = bbox ? Math.min(height, Math.ceil((bbox.y + bbox.height) * height)) : Math.floor(height * 0.8);

  let sumLuma = 0;
  let clippedWhite = 0;
  let clippedBlack = 0;
  let veryDark = 0;
  let count = 0;

  const step = Math.max(1, Math.floor(Math.min(x1 - x0, y1 - y0) / 80));
  for (let y = y0; y < y1; y += step) {
    for (let x = x0; x < x1; x += step) {
      const i = (y * width + x) * 4;
      const r = rgba[i];
      const g = rgba[i + 1];
      const b = rgba[i + 2];
      const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      sumLuma += luma;
      if (r >= 250 && g >= 250 && b >= 250) clippedWhite++;
      if (luma <= 12) clippedBlack++;
      if (luma <= 28) veryDark++;
      count++;
    }
  }

  if (count === 0) {
    return { meanLuma: 128, clippedWhiteRatio: 0, clippedBlackRatio: 0, regionDarknessRatio: 0 };
  }

  return {
    meanLuma: sumLuma / count,
    clippedWhiteRatio: clippedWhite / count,
    clippedBlackRatio: clippedBlack / count,
    regionDarknessRatio: veryDark / count,
  };
}

function dist2D(a: FacePoint, b: FacePoint, aspect: number): number {
  const dx = (a.x - b.x) * aspect;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function extractFaceMetrics(params: {
  imageToken: string;
  imageWidth: number;
  imageHeight: number;
  allFaces: FacePoint[][];
  rgba: Uint8ClampedArray;
  inferenceMs: number;
}): { metrics: FaceMetrics | null; quality: FaceQualityReport } {
  const { imageToken, imageWidth, imageHeight, allFaces, rgba, inferenceMs } = params;
  const faceCount = allFaces.length;

  if (faceCount === 0) {
    const px = computePixelQualitySummary(rgba, imageWidth, imageHeight);
    return {
      metrics: null,
      quality: {
        ok: false,
        blockingIssue: "no_face",
        warnings: px.meanLuma < 45 ? ["underexposed"] : px.meanLuma > 235 ? ["overexposed"] : [],
        faceCount: 0,
        faceWidthRatio: 0,
        yawDeg: 0,
        pitchDeg: 0,
        rollDeg: 0,
        meanLuma: px.meanLuma,
        clippedWhiteRatio: px.clippedWhiteRatio,
        clippedBlackRatio: px.clippedBlackRatio,
        occlusionHeuristicScore: 0,
        occlusionHeuristicNote: "heuristic_no_face",
      },
    };
  }

  if (faceCount > 1) {
    const px = computePixelQualitySummary(rgba, imageWidth, imageHeight);
    return {
      metrics: null,
      quality: {
        ok: false,
        blockingIssue: "multiple_faces",
        warnings: [],
        faceCount,
        faceWidthRatio: 0,
        yawDeg: 0,
        pitchDeg: 0,
        rollDeg: 0,
        meanLuma: px.meanLuma,
        clippedWhiteRatio: px.clippedWhiteRatio,
        clippedBlackRatio: px.clippedBlackRatio,
        occlusionHeuristicScore: 0,
        occlusionHeuristicNote: "heuristic_multiple_faces",
      },
    };
  }

  const lm = allFaces[0];
  if (lm.length < 468) {
    return {
      metrics: null,
      quality: {
        ok: false,
        blockingIssue: "low_confidence",
        warnings: [],
        faceCount: 1,
        faceWidthRatio: 0,
        yawDeg: 0,
        pitchDeg: 0,
        rollDeg: 0,
        meanLuma: 128,
        clippedWhiteRatio: 0,
        clippedBlackRatio: 0,
        occlusionHeuristicScore: 1,
        occlusionHeuristicNote: "incomplete_landmarks",
      },
    };
  }

  let minX = 1;
  let maxX = 0;
  let minY = 1;
  let maxY = 0;
  for (const p of lm) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }

  const bbox: BoundingBox = {
    x: clamp(minX, 0, 1),
    y: clamp(minY, 0, 1),
    width: clamp(maxX - minX, 0.001, 1),
    height: clamp(maxY - minY, 0.001, 1),
  };

  const aspect = imageWidth / Math.max(1, imageHeight);
  const faceWidthRatio = bbox.width;

  const leftCheek = lm[LANDMARK_IDX.CHEEK_LEFT];
  const rightCheek = lm[LANDMARK_IDX.CHEEK_RIGHT];
  const noseTip = lm[LANDMARK_IDX.NOSE_TIP];
  const foreheadTop = lm[LANDMARK_IDX.FOREHEAD_TOP];
  const chin = lm[LANDMARK_IDX.CHIN];
  const leftEyeOuter = lm[LANDMARK_IDX.LEFT_EYE_OUTER];
  const leftEyeInner = lm[LANDMARK_IDX.LEFT_EYE_INNER];
  const rightEyeInner = lm[LANDMARK_IDX.RIGHT_EYE_INNER];
  const rightEyeOuter = lm[LANDMARK_IDX.RIGHT_EYE_OUTER];
  const browMid = lm[LANDMARK_IDX.BROW_MID];
  const noseBase = lm[LANDMARK_IDX.NOSE_BASE];

  // Pose estimation (degrees)
  const leftDistNose = Math.max(1e-4, noseTip.x - leftCheek.x);
  const rightDistNose = Math.max(1e-4, rightCheek.x - noseTip.x);
  const yawRatio = (leftDistNose - rightDistNose) / (leftDistNose + rightDistNose);
  const yawDeg = yawRatio * 55;

  const eyeMidY = (leftEyeOuter.y + rightEyeOuter.y) * 0.5;
  const rollRad = Math.atan2(
    rightEyeOuter.y - leftEyeOuter.y,
    (rightEyeOuter.x - leftEyeOuter.x) * aspect
  );
  const rollDeg = (rollRad * 180) / Math.PI;

  const faceH = Math.max(1e-4, chin.y - foreheadTop.y);
  const noseRelY = (noseTip.y - foreheadTop.y) / faceH;
  const pitchDeg = (noseRelY - 0.57) * 90;

  // Pixel exposure & heuristic occlusion check
  const px = computePixelQualitySummary(rgba, imageWidth, imageHeight, bbox);
  // Heuristic eye-area / lower-face occlusion check (explicitly disclosed as heuristic, cannot reliably catch thin frames or skin-toned masks)
  const eyeBox: BoundingBox = {
    x: clamp(leftEyeOuter.x - 0.02, 0, 1),
    y: clamp(eyeMidY - bbox.height * 0.08, 0, 1),
    width: clamp(rightEyeOuter.x - leftEyeOuter.x + 0.04, 0.02, 1),
    height: clamp(bbox.height * 0.16, 0.02, 1),
  };
  const eyePx = computePixelQualitySummary(rgba, imageWidth, imageHeight, eyeBox);
  const lowerBox: BoundingBox = {
    x: clamp(bbox.x + bbox.width * 0.18, 0, 1),
    y: clamp(noseBase.y, 0, 1),
    width: clamp(bbox.width * 0.64, 0.02, 1),
    height: clamp(chin.y - noseBase.y, 0.02, 1),
  };
  const lowerPx = computePixelQualitySummary(rgba, imageWidth, imageHeight, lowerBox);

  // If eye region is dramatically darker than cheek/face mean (e.g. dark sunglasses) or lower face has near-zero luma/clipped uniform patch
  const eyeDarkDelta = px.meanLuma - eyePx.meanLuma;
  const occlusionHeuristicScore = clamp(
    (eyeDarkDelta > 58 && eyePx.regionDarknessRatio > 0.35 ? 0.75 : 0) +
      (lowerPx.clippedBlackRatio > 0.45 ? 0.5 : 0),
    0,
    1
  );

  const warnings: ImageQualityIssueCode[] = [];
  let blockingIssue: ImageQualityIssueCode | null = null;

  if (faceWidthRatio < 0.13) {
    blockingIssue = "face_too_small";
  } else if (Math.abs(yawDeg) > 26 || Math.abs(pitchDeg) > 25 || Math.abs(rollDeg) > 25) {
    blockingIssue = "head_pose_extreme";
  } else if (px.meanLuma < 36 || px.clippedBlackRatio > 0.55) {
    blockingIssue = "underexposed";
  } else if (px.meanLuma > 240 || px.clippedWhiteRatio > 0.42) {
    blockingIssue = "overexposed";
  }

  if (Math.abs(yawDeg) > 13 && !blockingIssue) warnings.push("head_pose_extreme");
  if (px.meanLuma < 68 && !blockingIssue) warnings.push("underexposed");
  if ((px.meanLuma > 218 || px.clippedWhiteRatio > 0.18) && !blockingIssue) warnings.push("overexposed");
  if (occlusionHeuristicScore >= 0.6) warnings.push("possible_occlusion");

  const quality: FaceQualityReport = {
    ok: blockingIssue === null,
    blockingIssue,
    warnings,
    faceCount: 1,
    faceWidthRatio,
    yawDeg: Number(yawDeg.toFixed(1)),
    pitchDeg: Number(pitchDeg.toFixed(1)),
    rollDeg: Number(rollDeg.toFixed(1)),
    meanLuma: Number(px.meanLuma.toFixed(1)),
    clippedWhiteRatio: Number(px.clippedWhiteRatio.toFixed(3)),
    clippedBlackRatio: Number(px.clippedBlackRatio.toFixed(3)),
    occlusionHeuristicScore: Number(occlusionHeuristicScore.toFixed(2)),
    occlusionHeuristicNote:
      "Heuristic brightness/contrast check around eye and lower-face regions; cannot reliably detect thin eyeglasses, clear lenses, or skin-toned partial occlusion.",
  };

  if (blockingIssue !== null) {
    return { metrics: null, quality };
  }

  const leftIris = lm[LANDMARK_IDX.LEFT_IRIS] ?? {
    x: (leftEyeOuter.x + leftEyeInner.x) * 0.5,
    y: (leftEyeOuter.y + leftEyeInner.y) * 0.5,
    z: 0,
  };
  const rightIris = lm[LANDMARK_IDX.RIGHT_IRIS] ?? {
    x: (rightEyeOuter.x + rightEyeInner.x) * 0.5,
    y: (rightEyeOuter.y + rightEyeInner.y) * 0.5,
    z: 0,
  };

  const cheekboneWidth = dist2D(leftCheek, rightCheek, aspect);
  const foreheadWidth = dist2D(lm[LANDMARK_IDX.FOREHEAD_LEFT], lm[LANDMARK_IDX.FOREHEAD_RIGHT], aspect);
  const jawWidth = dist2D(lm[LANDMARK_IDX.JAW_LEFT], lm[LANDMARK_IDX.JAW_RIGHT], aspect);
  const faceLengthApprox = dist2D(foreheadTop, chin, aspect);
  const interpupillaryDist = dist2D(leftIris, rightIris, aspect);
  const leftEyeWidth = dist2D(leftEyeOuter, leftEyeInner, aspect);
  const rightEyeWidth = dist2D(rightEyeInner, rightEyeOuter, aspect);
  const noseWidth = dist2D(lm[LANDMARK_IDX.NOSE_LEFT], lm[LANDMARK_IDX.NOSE_RIGHT], aspect);
  const mouthWidth = dist2D(lm[LANDMARK_IDX.MOUTH_LEFT], lm[LANDMARK_IDX.MOUTH_RIGHT], aspect);
  const leftTempleGap = dist2D(leftCheek, leftEyeOuter, aspect);
  const rightTempleGap = dist2D(rightEyeOuter, rightCheek, aspect);

  // Bilateral symmetry across midline passing through browMid -> noseBase -> chin
  const midlineX = (browMid.x + noseBase.x + chin.x) / 3;
  const pairs: Array<[number, number]> = [
    [LANDMARK_IDX.LEFT_EYE_OUTER, LANDMARK_IDX.RIGHT_EYE_OUTER],
    [LANDMARK_IDX.LEFT_EYE_INNER, LANDMARK_IDX.RIGHT_EYE_INNER],
    [LANDMARK_IDX.CHEEK_LEFT, LANDMARK_IDX.CHEEK_RIGHT],
    [LANDMARK_IDX.JAW_LEFT, LANDMARK_IDX.JAW_RIGHT],
    [LANDMARK_IDX.MOUTH_LEFT, LANDMARK_IDX.MOUTH_RIGHT],
    [LANDMARK_IDX.NOSE_LEFT, LANDMARK_IDX.NOSE_RIGHT],
  ];
  let symErrSum = 0;
  for (const [li, ri] of pairs) {
    const lPt = lm[li];
    const rPt = lm[ri];
    const dxDiff = Math.abs(Math.abs(lPt.x - midlineX) - Math.abs(rPt.x - midlineX)) * aspect;
    const dyDiff = Math.abs(lPt.y - rPt.y);
    symErrSum += Math.hypot(dxDiff, dyDiff) / Math.max(1e-4, cheekboneWidth);
  }
  const symmetryErrorMean = symErrSum / pairs.length;

  return {
    metrics: {
      imageToken,
      imageWidth,
      imageHeight,
      landmarks: lm,
      bbox,
      quality,
      foreheadWidth,
      cheekboneWidth,
      jawWidth,
      faceLengthApprox,
      interpupillaryDist,
      leftEyeWidth,
      rightEyeWidth,
      noseWidth,
      mouthWidth,
      leftTempleGap,
      rightTempleGap,
      foreheadTopY: foreheadTop.y,
      browMidY: browMid.y,
      noseBaseY: noseBase.y,
      chinY: chin.y,
      midlineX,
      symmetryErrorMean,
      inferenceMs,
    },
    quality,
  };
}
