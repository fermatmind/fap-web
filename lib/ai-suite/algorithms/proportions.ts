import type {
  FaceMetrics,
  ProportionResult,
  ProportionSubScore,
} from "../schemas/types";

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function gaussianScore(actual: number, target: number, sigma: number): number {
  const z = (actual - target) / Math.max(1e-4, sigma);
  return Math.round(clamp(100 * Math.exp(-0.5 * z * z), 25, 99));
}

/**
 * Pure, deterministic recreational facial geometry harmony calculation.
 * Never claims clinical/medical truth, attractiveness pricing, or population percentiles.
 * Explicitly separates approximate forehead-mesh hairline from user-adjusted hairline.
 */
export function computeProportions(
  metrics: FaceMetrics,
  hairlineOffsetRatio = 0,
): ProportionResult {
  const clampedOffset = clamp(hairlineOffsetRatio, -0.18, 0.25);
  const hairlineMode: "approximate" | "user-adjusted" =
    Math.abs(clampedOffset) > 0.004 ? "user-adjusted" : "approximate";

  // 1. Bilateral symmetry (mean landmark pair error relative to cheekbone width)
  const symmetryScore = Math.round(
    clamp(100 - metrics.symmetryErrorMean * 480, 40, 99),
  );

  // 2. Five-eyes horizontal rhythm (left temple, left eye, intercanthal, right eye, right temple)
  const intercanthal = Math.max(
    1e-4,
    metrics.interpupillaryDist -
      (metrics.leftEyeWidth + metrics.rightEyeWidth) * 0.5,
  );
  const fiveRaw = [
    metrics.leftTempleGap,
    metrics.leftEyeWidth,
    intercanthal,
    metrics.rightEyeWidth,
    metrics.rightTempleGap,
  ];
  const fiveSum = fiveRaw.reduce((a, b) => a + b, 0) || 1;
  const fiveEyesRatios = fiveRaw.map((v) =>
    Number((v / fiveSum).toFixed(3)),
  ) as [number, number, number, number, number];
  const fiveDev =
    fiveEyesRatios.reduce((acc, r) => acc + Math.abs(r - 0.2), 0) / 5;
  const fiveEyesScore = Math.round(clamp(100 - fiveDev * 520, 38, 98));

  // 3. Facial thirds (upper third is approximate unless user adjusts hairline slider)
  const baseSpan = Math.max(1e-4, metrics.chinY - metrics.foreheadTopY);
  const adjustedTopY = metrics.foreheadTopY - clampedOffset * baseSpan;
  const upperThird = Math.max(1e-4, metrics.browMidY - adjustedTopY);
  const middleThird = Math.max(1e-4, metrics.noseBaseY - metrics.browMidY);
  const lowerThird = Math.max(1e-4, metrics.chinY - metrics.noseBaseY);
  const thirdSum = upperThird + middleThird + lowerThird;
  const thirdsRatios: [number, number, number] = [
    Number((upperThird / thirdSum).toFixed(3)),
    Number((middleThird / thirdSum).toFixed(3)),
    Number((lowerThird / thirdSum).toFixed(3)),
  ];
  const thirdDev =
    (Math.abs(thirdsRatios[0] - 0.333) +
      Math.abs(thirdsRatios[1] - 0.333) +
      Math.abs(thirdsRatios[2] - 0.333)) /
    3;
  const thirdsScore = Math.round(clamp(100 - thirdDev * 460, 40, 98));

  // 4. Length-to-width ratio (classical visual balance around ~1.35)
  const adjustedLength = metrics.faceLengthApprox * (1 + clampedOffset);
  const lengthToWidth = adjustedLength / Math.max(1e-4, metrics.cheekboneWidth);
  const widthLengthScore = gaussianScore(lengthToWidth, 1.35, 0.26);

  // 5. Jaw-to-cheekbone contour balance (around ~0.78–0.84)
  const jawToCheek = metrics.jawWidth / Math.max(1e-4, metrics.cheekboneWidth);
  const jawCheekScore = gaussianScore(jawToCheek, 0.8, 0.16);

  const subScores: ProportionSubScore[] = [
    {
      id: "symmetry",
      score: symmetryScore,
      measuredRatio: Number((1 - metrics.symmetryErrorMean).toFixed(3)),
      referenceRange: "0.94 – 0.99",
    },
    {
      id: "five-eyes",
      score: fiveEyesScore,
      measuredRatio: Number(
        (
          fiveEyesRatios[2] /
          Math.max(0.05, (fiveEyesRatios[1] + fiveEyesRatios[3]) * 0.5)
        ).toFixed(2),
      ),
      referenceRange: "0.90 – 1.15",
    },
    {
      id: "facial-thirds",
      score: thirdsScore,
      measuredRatio: thirdsRatios[1],
      referenceRange: "0.30 – 0.36",
      isApproximate: hairlineMode === "approximate",
    },
    {
      id: "width-length",
      score: widthLengthScore,
      measuredRatio: Number(lengthToWidth.toFixed(2)),
      referenceRange: "1.22 – 1.48",
    },
    {
      id: "jaw-cheek",
      score: jawCheekScore,
      measuredRatio: Number(jawToCheek.toFixed(2)),
      referenceRange: "0.72 – 0.86",
    },
  ];

  // Weighted harmonic blend (0–100 recreational index)
  const harmonyIndex = Math.round(
    clamp(
      symmetryScore * 0.28 +
        fiveEyesScore * 0.22 +
        thirdsScore * 0.2 +
        widthLengthScore * 0.16 +
        jawCheekScore * 0.14,
      35,
      98,
    ),
  );

  // Deterministic styling advice IDs based on measured geometry
  const adviceIds: string[] = [];
  if (thirdsRatios[0] > 0.36) adviceIds.push("soft_bangs_balance");
  else if (thirdsRatios[0] < 0.29) adviceIds.push("crown_volume_lift");
  else adviceIds.push("center_or_soft_part");

  if (jawToCheek > 0.85) adviceIds.push("soften_jaw_angles");
  else if (jawToCheek < 0.72) adviceIds.push("add_lower_width");
  else adviceIds.push("balanced_framing");

  if (lengthToWidth > 1.46) adviceIds.push("horizontal_eyewear_balance");
  else if (lengthToWidth < 1.24) adviceIds.push("vertical_elongation_frame");
  else adviceIds.push("versatile_frame_fit");

  return {
    imageToken: metrics.imageToken,
    harmonyIndex,
    hairlineMode,
    hairlineOffsetRatio: clampedOffset,
    subScores,
    thirdsRatios,
    fiveEyesRatios,
    adviceIds,
  };
}

// Allocate rounding residuals by descending fractional part.
export function roundedParts(parts: readonly number[]) {
  const sum = parts.reduce((a, b) => a + b, 0);
  if (!(sum > 0)) return parts.map(() => 0);
  const raw = parts.map((v) => (100 * v) / sum);
  const out = raw.map(Math.floor);
  for (const { index } of raw
    .map((v, index) => ({ index, f: v - out[index] }))
    .sort((a, b) => b.f - a.f)
    .slice(0, 100 - out.reduce((a, b) => a + b, 0)))
    out[index]++;
  return out;
}
