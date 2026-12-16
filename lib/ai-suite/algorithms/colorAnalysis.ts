import type {
  ColorAnalysisResult,
  FaceMetrics,
  HsvColor,
  LabColor,
  RgbColor,
  SampledSwatch,
  SeasonFamilyId,
  TwelveSeasonId,
} from "../schemas/types";
import { LANDMARK_IDX } from "../vision/faceMetrics";

export interface ManualColorPoints {
  skin?: { x: number; y: number };
  iris?: { x: number; y: number };
  hair?: { x: number; y: number };
}

export const TWELVE_SEASON_PALETTES: Record<
  TwelveSeasonId,
  {
    family: SeasonFamilyId;
    primary: string[];
    neutral: string[];
    accent: string[];
    caution: string[];
  }
> = {
  "light-spring": {
    family: "spring",
    primary: ["#F6B8A6", "#F7D98C", "#8FD6C1", "#7CB8E8"],
    neutral: ["#F5EFE6", "#D9C9B6", "#9E8B78"],
    accent: ["#FF7E6B", "#52B788", "#F4A261"],
    caution: ["#141418", "#4B2E39", "#3B3E47"],
  },
  "warm-spring": {
    family: "spring",
    primary: ["#E77C5A", "#E9B44C", "#65A86E", "#4BA3A3"],
    neutral: ["#F2E7D5", "#C7A987", "#7D5A3C"],
    accent: ["#F25C54", "#F4A236", "#2A9D8F"],
    caution: ["#1A1D24", "#7E8FA6", "#8B5E83"],
  },
  "bright-spring": {
    family: "spring",
    primary: ["#FF5E5B", "#FFCA3A", "#2EC4B6", "#3A86FF"],
    neutral: ["#FAF6F0", "#B5A898", "#2B303A"],
    accent: ["#FF006E", "#8AC926", "#FF9F1C"],
    caution: ["#7D7A72", "#9A8F86", "#5E5A54"],
  },
  "light-summer": {
    family: "summer",
    primary: ["#A4C3E2", "#D9A7C7", "#9ED2C6", "#B7B3DF"],
    neutral: ["#F2F4F7", "#C5CCD6", "#7E8A9A"],
    accent: ["#D17B9E", "#6B9AC4", "#70A9A1"],
    caution: ["#D95D24", "#8C5A1E", "#121212"],
  },
  "cool-summer": {
    family: "summer",
    primary: ["#5B7FA6", "#B5658D", "#5E9B9E", "#7B6FA6"],
    neutral: ["#EBEEF2", "#9BA6B5", "#434E5E"],
    accent: ["#C44D7D", "#3F7CAC", "#6E5A9E"],
    caution: ["#E07A22", "#B58D2D", "#7A4B1E"],
  },
  "soft-summer": {
    family: "summer",
    primary: ["#7E94A8", "#B08998", "#7FA19B", "#948FA8"],
    neutral: ["#EAECEF", "#A8AEB6", "#5E6570"],
    accent: ["#A6637F", "#5D7E96", "#6A8E82"],
    caution: ["#FF5A1F", "#E6B800", "#0A0A0D"],
  },
  "soft-autumn": {
    family: "autumn",
    primary: ["#C2846B", "#9A9D73", "#C8A677", "#6F918A"],
    neutral: ["#EDE5D8", "#B3A390", "#6B5E51"],
    accent: ["#B85D43", "#7F8F56", "#A67B5B"],
    caution: ["#FF007F", "#0066FF", "#0D0E12"],
  },
  "warm-autumn": {
    family: "autumn",
    primary: ["#B8502A", "#C48B28", "#5E7A42", "#2F6F6D"],
    neutral: ["#EAE0CE", "#A88D6D", "#543B28"],
    accent: ["#D1492B", "#D99B26", "#3D7068"],
    caution: ["#C9D6EA", "#D97BB5", "#1C2433"],
  },
  "deep-autumn": {
    family: "autumn",
    primary: ["#8C2F2B", "#2F5241", "#9C6B24", "#1F4E5F"],
    neutral: ["#E5DACB", "#8F7C68", "#3A2C23"],
    accent: ["#B83B2A", "#C48A23", "#2A6B5C"],
    caution: ["#D8E2F0", "#E8B8D0", "#9EAEC4"],
  },
  "deep-winter": {
    family: "winter",
    primary: ["#8E1938", "#183A63", "#125E53", "#4F2468"],
    neutral: ["#F4F6F9", "#7C8694", "#151922"],
    accent: ["#C71F48", "#1D5CA8", "#158A74"],
    caution: ["#C79A5B", "#A67F58", "#B88C5A"],
  },
  "cool-winter": {
    family: "winter",
    primary: ["#1B4D89", "#A81D5D", "#0E7A78", "#5B2E91"],
    neutral: ["#F5F7FA", "#8F9AA8", "#19202B"],
    accent: ["#D91E63", "#1E6FD9", "#139A8A"],
    caution: ["#C97B2B", "#8A6D2F", "#B56A3B"],
  },
  "bright-winter": {
    family: "winter",
    primary: ["#0052CC", "#D90368", "#008B8B", "#6A00F4"],
    neutral: ["#FFFFFF", "#8C96A5", "#11141A"],
    accent: ["#FF1E56", "#00A8E8", "#00B894"],
    caution: ["#A8947A", "#8E7F69", "#B09A82"],
  },
};

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function rgbToHex({ r, g, b }: RgbColor): string {
  const h = (n: number) =>
    clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0").toUpperCase();
  return `#${h(r)}${h(g)}${h(b)}`;
}

export function rgbToLab({ r, g, b }: RgbColor): LabColor {
  const toLinear = (c: number) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  const rl = toLinear(r);
  const gl = toLinear(g);
  const bl = toLinear(b);

  const x = (rl * 0.4124564 + gl * 0.3575761 + bl * 0.1804375) / 0.95047;
  const y = (rl * 0.2126729 + gl * 0.7151522 + bl * 0.072175) / 1.0;
  const z = (rl * 0.0193339 + gl * 0.119192 + bl * 0.9503041) / 1.08883;

  const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const fx = f(x);
  const fy = f(y);
  const fz = f(z);

  return {
    l: Number((116 * fy - 16).toFixed(1)),
    a: Number((500 * (fx - fy)).toFixed(1)),
    b: Number((200 * (fy - fz)).toFixed(1)),
  };
}

export function rgbToHsv({ r, g, b }: RgbColor): HsvColor {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d > 1e-6) {
    if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
    else if (max === gn) h = ((bn - rn) / d + 2) * 60;
    else h = ((rn - gn) / d + 4) * 60;
  }
  const s = max === 0 ? 0 : d / max;
  return {
    h: Math.round(h),
    s: Number((s * 100).toFixed(1)),
    v: Number((max * 100).toFixed(1)),
  };
}

/**
 * Estimates ambient white-balance gains from neutral bright background/sclera pixels
 * (gray-world on low-saturation highlights outside the face box).
 */
export function estimateWhiteBalance(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  metrics: FaceMetrics,
): {
  gains: [number, number, number];
  severity: "low" | "moderate" | "high";
  tint: "neutral" | "warm-cast" | "cool-cast" | "green-magenta-cast";
} {
  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  let count = 0;
  const step = Math.max(2, Math.floor(Math.min(width, height) / 90));
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const nx = x / width;
      const ny = y / height;
      // Sample primarily outside the face bbox to estimate ambient lighting
      const inFace =
        nx >= metrics.bbox.x &&
        nx <= metrics.bbox.x + metrics.bbox.width &&
        ny >= metrics.bbox.y &&
        ny <= metrics.bbox.y + metrics.bbox.height;
      if (inFace) continue;
      const i = (y * width + x) * 4;
      const r = rgba[i];
      const g = rgba[i + 1];
      const b = rgba[i + 2];
      const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const sat = maxC > 0 ? (maxC - minC) / maxC : 0;
      if (luma > 95 && luma < 245 && sat < 0.28) {
        sumR += r;
        sumG += g;
        sumB += b;
        count++;
      }
    }
  }

  if (count < 20) {
    return { gains: [1, 1, 1], severity: "low", tint: "neutral" };
  }

  const avgR = sumR / count;
  const avgG = sumG / count;
  const avgB = sumB / count;
  const avgGray = (avgR + avgG + avgB) / 3;

  const gainR = clamp(avgGray / Math.max(1, avgR), 0.82, 1.22);
  const gainG = clamp(avgGray / Math.max(1, avgG), 0.85, 1.18);
  const gainB = clamp(avgGray / Math.max(1, avgB), 0.82, 1.24);

  const castMag = Math.max(
    Math.abs(gainR - 1),
    Math.abs(gainG - 1),
    Math.abs(gainB - 1),
  );
  const severity: "low" | "moderate" | "high" =
    castMag > 0.12 ? "high" : castMag > 0.05 ? "moderate" : "low";

  let tint: "neutral" | "warm-cast" | "cool-cast" | "green-magenta-cast" =
    "neutral";
  if (severity !== "low") {
    if (avgR - avgB > 12) tint = "warm-cast";
    else if (avgB - avgR > 12) tint = "cool-cast";
    else tint = "green-magenta-cast";
  }

  return { gains: [gainR, gainG, gainB], severity, tint };
}

/**
 * Samples a patch around (nx, ny) with specular-highlight and deep-shadow outlier rejection.
 */
function samplePatchRgb(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  nx: number,
  ny: number,
  radiusPx: number,
  gains: [number, number, number],
  applyWb: boolean,
  rejectHighlights: boolean,
): RgbColor {
  const cx = clamp(Math.round(nx * width), 0, width - 1);
  const cy = clamp(Math.round(ny * height), 0, height - 1);
  const samples: Array<{ r: number; g: number; b: number; luma: number }> = [];

  for (let dy = -radiusPx; dy <= radiusPx; dy++) {
    for (let dx = -radiusPx; dx <= radiusPx; dx++) {
      const px = clamp(cx + dx, 0, width - 1);
      const py = clamp(cy + dy, 0, height - 1);
      const i = (py * width + px) * 4;
      const r = applyWb ? clamp(rgba[i] * gains[0], 0, 255) : rgba[i];
      const g = applyWb ? clamp(rgba[i + 1] * gains[1], 0, 255) : rgba[i + 1];
      const b = applyWb ? clamp(rgba[i + 2] * gains[2], 0, 255) : rgba[i + 2];
      const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      samples.push({ r, g, b, luma });
    }
  }

  samples.sort((a, b) => a.luma - b.luma);
  // Trim top 20% highlights and bottom 15% shadows when sampling skin
  const lo = rejectHighlights
    ? Math.floor(samples.length * 0.15)
    : Math.floor(samples.length * 0.1);
  const hi = rejectHighlights
    ? Math.ceil(samples.length * 0.8)
    : Math.ceil(samples.length * 0.9);
  const slice = samples.slice(lo, Math.max(lo + 1, hi));

  let sr = 0;
  let sg = 0;
  let sb = 0;
  for (const s of slice) {
    sr += s.r;
    sg += s.g;
    sb += s.b;
  }
  const n = Math.max(1, slice.length);
  return {
    r: Math.round(sr / n),
    g: Math.round(sg / n),
    b: Math.round(sb / n),
  };
}

function makeSwatch(
  rgb: RgbColor,
  point: { x: number; y: number },
  source: "auto" | "manual",
): SampledSwatch {
  return {
    hex: rgbToHex(rgb),
    rgb,
    lab: rgbToLab(rgb),
    hsv: rgbToHsv(rgb),
    point: { x: Number(point.x.toFixed(4)), y: Number(point.y.toFixed(4)) },
    source,
  };
}

export function analyzePersonalColor(params: {
  rgba: Uint8ClampedArray;
  width: number;
  height: number;
  metrics: FaceMetrics;
  wbCorrected: boolean;
  manualPoints?: ManualColorPoints;
  selectedTwelveSeason?: TwelveSeasonId;
}): ColorAnalysisResult {
  const {
    rgba,
    width,
    height,
    metrics,
    wbCorrected,
    manualPoints,
    selectedTwelveSeason,
  } = params;
  const wb = estimateWhiteBalance(rgba, width, height, metrics);
  const radius = Math.max(4, Math.round(Math.min(width, height) * 0.014));

  // Skin: average left & right cheeks (with highlight rejection) unless user manually picked a point
  let skinRgb: RgbColor;
  let skinPoint: { x: number; y: number };
  let skinSource: "auto" | "manual" = "auto";
  if (manualPoints?.skin) {
    skinPoint = manualPoints.skin;
    skinSource = "manual";
    skinRgb = samplePatchRgb(
      rgba,
      width,
      height,
      skinPoint.x,
      skinPoint.y,
      radius,
      wb.gains,
      wbCorrected,
      true,
    );
  } else {
    const lCheek = metrics.landmarks[LANDMARK_IDX.LEFT_CHEEK_SAMPLE];
    const rCheek = metrics.landmarks[LANDMARK_IDX.RIGHT_CHEEK_SAMPLE];
    const rgbL = samplePatchRgb(
      rgba,
      width,
      height,
      lCheek.x,
      lCheek.y,
      radius,
      wb.gains,
      wbCorrected,
      true,
    );
    const rgbR = samplePatchRgb(
      rgba,
      width,
      height,
      rCheek.x,
      rCheek.y,
      radius,
      wb.gains,
      wbCorrected,
      true,
    );
    skinRgb = {
      r: Math.round((rgbL.r + rgbR.r) * 0.5),
      g: Math.round((rgbL.g + rgbR.g) * 0.5),
      b: Math.round((rgbL.b + rgbR.b) * 0.5),
    };
    skinPoint = { x: lCheek.x, y: lCheek.y };
  }

  // Iris: landmark 468 unless user manually picked
  const defaultIrisPt = metrics.landmarks[LANDMARK_IDX.LEFT_IRIS] ?? {
    x:
      (metrics.landmarks[LANDMARK_IDX.LEFT_EYE_OUTER].x +
        metrics.landmarks[LANDMARK_IDX.LEFT_EYE_INNER].x) *
      0.5,
    y:
      (metrics.landmarks[LANDMARK_IDX.LEFT_EYE_OUTER].y +
        metrics.landmarks[LANDMARK_IDX.LEFT_EYE_INNER].y) *
      0.5,
  };
  const irisPoint = manualPoints?.iris ?? {
    x: defaultIrisPt.x,
    y: defaultIrisPt.y,
  };
  const irisSource: "auto" | "manual" = manualPoints?.iris ? "manual" : "auto";
  const irisRgb = samplePatchRgb(
    rgba,
    width,
    height,
    irisPoint.x,
    irisPoint.y,
    Math.max(2, Math.round(radius * 0.4)),
    wb.gains,
    wbCorrected,
    false,
  );

  // Hair: heuristic point above foreheadTop (explicitly flagged as heuristic since landmarks cannot guarantee hair!)
  const fTop = metrics.landmarks[LANDMARK_IDX.FOREHEAD_TOP];
  const defaultHairPt = {
    x: clamp(fTop.x, 0.05, 0.95),
    y: clamp(fTop.y - metrics.bbox.height * 0.2, 0.03, 0.95),
  };
  const hairPoint = manualPoints?.hair ?? defaultHairPt;
  const hairSource: "auto" | "manual" = manualPoints?.hair ? "manual" : "auto";
  const hairRgb = samplePatchRgb(
    rgba,
    width,
    height,
    hairPoint.x,
    hairPoint.y,
    radius,
    wb.gains,
    wbCorrected,
    false,
  );

  const skin = makeSwatch(skinRgb, skinPoint, skinSource);
  const iris = makeSwatch(irisRgb, irisPoint, irisSource);
  const hair = makeSwatch(hairRgb, hairPoint, hairSource);

  // Three separated axes:
  // 1. Undertone warmth (-100 cool to +100 warm) from LAB b* vs a* balance
  const warmthRaw = (skin.lab.b - 13.5) * 6.5 - (skin.lab.a - 11.5) * 2.2;
  const undertoneWarmth = Math.round(clamp(warmthRaw, -100, 100));

  // 2. Value depth (0 light to 100 deep) from skin + hair + iris L*
  // Unconfirmed hair may be a forehead or background sample.
  const weight = hairSource === "manual" ? 0.35 : 0.05;
  const compositeL =
    skin.lab.l * (0.8 - weight) + hair.lab.l * weight + iris.lab.l * 0.2;
  const valueDepth = Math.round(clamp(100 - compositeL, 5, 95));

  // 3. Chroma clarity (0 muted to 100 clear) from skin-hair value contrast + skin chroma
  const valueContrast = Math.abs(skin.lab.l - hair.lab.l) * (weight / 0.35);
  const skinChroma = Math.hypot(skin.lab.a, skin.lab.b);
  const chromaClarity = Math.round(
    clamp(valueContrast * 1.05 + skinChroma * 0.75, 10, 96),
  );

  // Determine 4-season primary + 12-season recommendation + 2 adjacent candidates
  const isWarm = undertoneWarmth >= 0;
  const isDeep = valueDepth >= 50;
  const isClear = chromaClarity >= 55;

  let primarySeason: SeasonFamilyId;
  let recommendedTwelveSeason: TwelveSeasonId;
  let adjacentCandidates: [TwelveSeasonId, TwelveSeasonId];

  if (isWarm) {
    if (!isDeep && isClear) {
      primarySeason = "spring";
      recommendedTwelveSeason =
        undertoneWarmth > 28
          ? "warm-spring"
          : chromaClarity > 68
            ? "bright-spring"
            : "light-spring";
      adjacentCandidates =
        recommendedTwelveSeason === "warm-spring"
          ? ["bright-spring", "warm-autumn"]
          : recommendedTwelveSeason === "bright-spring"
            ? ["warm-spring", "bright-winter"]
            : ["warm-spring", "light-summer"];
    } else if (!isDeep && !isClear) {
      primarySeason = "spring";
      recommendedTwelveSeason = "light-spring";
      adjacentCandidates = ["soft-autumn", "light-summer"];
    } else {
      primarySeason = "autumn";
      recommendedTwelveSeason =
        valueDepth > 64
          ? "deep-autumn"
          : undertoneWarmth > 25
            ? "warm-autumn"
            : "soft-autumn";
      adjacentCandidates =
        recommendedTwelveSeason === "deep-autumn"
          ? ["warm-autumn", "deep-winter"]
          : recommendedTwelveSeason === "warm-autumn"
            ? ["deep-autumn", "warm-spring"]
            : ["warm-autumn", "soft-summer"];
    }
  } else {
    if (isDeep && isClear) {
      primarySeason = "winter";
      recommendedTwelveSeason =
        valueDepth > 64
          ? "deep-winter"
          : chromaClarity > 70
            ? "bright-winter"
            : "cool-winter";
      adjacentCandidates =
        recommendedTwelveSeason === "deep-winter"
          ? ["cool-winter", "deep-autumn"]
          : recommendedTwelveSeason === "bright-winter"
            ? ["cool-winter", "bright-spring"]
            : ["deep-winter", "cool-summer"];
    } else {
      primarySeason = "summer";
      recommendedTwelveSeason =
        valueDepth < 38
          ? "light-summer"
          : chromaClarity < 46
            ? "soft-summer"
            : "cool-summer";
      adjacentCandidates =
        recommendedTwelveSeason === "light-summer"
          ? ["soft-summer", "light-spring"]
          : recommendedTwelveSeason === "soft-summer"
            ? ["cool-summer", "soft-autumn"]
            : ["soft-summer", "cool-winter"];
    }
  }

  const activeTwelveSeason = selectedTwelveSeason ?? recommendedTwelveSeason;
  const paletteSpec = TWELVE_SEASON_PALETTES[activeTwelveSeason];

  const hasExposureWarning =
    metrics.quality.warnings.includes("underexposed") ||
    metrics.quality.warnings.includes("overexposed");
  const confidence: "high" | "moderate" | "low" =
    hasExposureWarning || wb.severity === "high"
      ? "low"
      : wb.severity === "moderate" || Math.abs(undertoneWarmth) < 10
        ? "moderate"
        : "high";

  return {
    imageToken: metrics.imageToken,
    wbCorrected,
    ambientCastSeverity: wb.severity,
    ambientCastTint: wb.tint,
    confidence,
    skin,
    iris,
    hair,
    hairSamplingNote: hairSource === "manual" ? "manual" : "landmark-heuristic",
    axes: {
      undertoneWarmth,
      valueDepth,
      chromaClarity,
    },
    primarySeason,
    adjacentCandidates,
    recommendedTwelveSeason,
    activeTwelveSeason,
    palette: {
      primary: paletteSpec.primary,
      neutral: paletteSpec.neutral,
      accent: paletteSpec.accent,
      caution: paletteSpec.caution,
    },
  };
}
