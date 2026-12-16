export type ProductionLocale = "en" | "zh" | "zh-TW";
export type AiSuiteLocale = ProductionLocale | "pseudo-xx";

export type VisionToolSlug =
  | "ai-attractiveness-test"
  | "ai-face-shape-detector"
  | "ai-age-guesser"
  | "ai-color-analysis";

export type AiSuiteSlug = VisionToolSlug | "will-ai-replace-my-job";

/** Fixed tab order per product specification: Proportions / Color / Face Shape / Visual Age */
export type VisionTabId = "proportions" | "color" | "face-shape" | "age";

export type FaceShapeId = "oval" | "heart" | "square" | "round" | "oblong" | "diamond";

export type SeasonFamilyId = "spring" | "summer" | "autumn" | "winter";

export type TwelveSeasonId =
  | "light-spring"
  | "warm-spring"
  | "bright-spring"
  | "light-summer"
  | "cool-summer"
  | "soft-summer"
  | "soft-autumn"
  | "warm-autumn"
  | "deep-autumn"
  | "deep-winter"
  | "cool-winter"
  | "bright-winter";

export interface FacePoint {
  x: number;
  y: number;
  z: number;
}

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type ImageQualityIssueCode =
  | "unsupported_heic"
  | "corrupt_image"
  | "image_too_large"
  | "no_face"
  | "multiple_faces"
  | "face_too_small"
  | "head_pose_extreme"
  | "underexposed"
  | "overexposed"
  | "possible_occlusion"
  | "low_confidence"
  | "model_load_failed"
  | "camera_denied"
  | "camera_unavailable"
  | "camera_insecure_context";

export interface FaceQualityReport {
  ok: boolean;
  blockingIssue: ImageQualityIssueCode | null;
  warnings: ImageQualityIssueCode[];
  faceCount: number;
  faceWidthRatio: number;
  yawDeg: number;
  pitchDeg: number;
  rollDeg: number;
  meanLuma: number;
  clippedWhiteRatio: number;
  clippedBlackRatio: number;
  occlusionHeuristicScore: number;
  occlusionHeuristicNote: string;
}

export interface FaceMetrics {
  imageToken: string;
  imageWidth: number;
  imageHeight: number;
  landmarks: FacePoint[];
  bbox: BoundingBox;
  quality: FaceQualityReport;
  foreheadWidth: number;
  cheekboneWidth: number;
  jawWidth: number;
  faceLengthApprox: number;
  interpupillaryDist: number;
  leftEyeWidth: number;
  rightEyeWidth: number;
  noseWidth: number;
  mouthWidth: number;
  leftTempleGap: number;
  rightTempleGap: number;
  foreheadTopY: number;
  browMidY: number;
  noseBaseY: number;
  chinY: number;
  midlineX: number;
  symmetryErrorMean: number;
  inferenceMs: number;
}

export interface ProportionSubScore {
  id: "symmetry" | "five-eyes" | "facial-thirds" | "width-length" | "jaw-cheek";
  score: number;
  measuredRatio: number;
  referenceRange: string;
  isApproximate?: boolean;
}

export interface ProportionResult {
  imageToken: string;
  harmonyIndex: number;
  hairlineMode: "approximate" | "user-adjusted";
  hairlineOffsetRatio: number;
  subScores: ProportionSubScore[];
  thirdsRatios: [number, number, number];
  fiveEyesRatios: [number, number, number, number, number];
  adviceIds: string[];
}

export interface FaceShapeScoreEntry {
  shape: FaceShapeId;
  matchDegree: number;
}

export interface FaceShapeResult {
  imageToken: string;
  primaryShape: FaceShapeId;
  secondaryShape: FaceShapeId;
  boundaryClose: boolean;
  matchMargin: number;
  ranking: FaceShapeScoreEntry[];
  ratios: {
    lengthToCheekbone: number;
    foreheadToCheekbone: number;
    jawToCheekbone: number;
    jawTaperAngleDeg: number;
  };
}

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export interface LabColor {
  l: number;
  a: number;
  b: number;
}

export interface HsvColor {
  h: number;
  s: number;
  v: number;
}

export interface SampledSwatch {
  hex: string;
  rgb: RgbColor;
  lab: LabColor;
  hsv: HsvColor;
  point: { x: number; y: number };
  source: "auto" | "manual";
}

export interface ColorAnalysisResult {
  imageToken: string;
  wbCorrected: boolean;
  ambientCastSeverity: "low" | "moderate" | "high";
  ambientCastTint: "neutral" | "warm-cast" | "cool-cast" | "green-magenta-cast";
  confidence: "high" | "moderate" | "low";
  skin: SampledSwatch;
  iris: SampledSwatch;
  hair: SampledSwatch;
  hairSamplingNote: "landmark-heuristic" | "manual";
  axes: {
    undertoneWarmth: number; // -100 cool to +100 warm
    valueDepth: number;      // 0 light to 100 deep
    chromaClarity: number;   // 0 muted to 100 clear
  };
  primarySeason: SeasonFamilyId;
  adjacentCandidates: [TwelveSeasonId, TwelveSeasonId];
  recommendedTwelveSeason: TwelveSeasonId;
  activeTwelveSeason: TwelveSeasonId;
  palette: {
    primary: string[];
    neutral: string[];
    accent: string[];
    caution: string[];
  };
}

export interface AgeBracketProb {
  label: string;
  min: number;
  max: number;
  probability: number;
}

export interface AgeEstimateResult {
  imageToken: string;
  status: "ready" | "unavailable" | "error";
  modelId: string;
  modelLicense: string;
  rangeMin: number;
  rangeMax: number;
  centerEstimate: number;
  brackets: AgeBracketProb[];
  inferenceMs: number;
  errorMessage?: string;
}

export interface JobQuestion {
  id: string;
  dimension: "repetition" | "drafting" | "negotiation" | "onsite" | "accountability" | "verification";
  bucket: "draft" | "review" | "core";
}

export interface JobAssessmentResult {
  occupationCategory: string;
  delegatableDraftPct: number;
  humanReviewPct: number;
  humanCorePct: number;
  dimensionScores: Record<JobQuestion["dimension"], number>;
  actionIds: string[];
  answeredCount: number;
  totalQuestions: number;
}

export interface ProductionSeoMetadata {
  locale: ProductionLocale;
  slug: AiSuiteSlug;
  title: string;
  description: string;
  canonical: string;
  alternates: {
    en: string;
    "zh-CN": string;
    "zh-TW": string;
    "x-default": string;
  };
  robots: string;
}

export interface ToolFaqItem {
  id: string;
  q: string;
  a: string;
}

export interface ToolContentPack {
  slug: AiSuiteSlug;
  locale: AiSuiteLocale;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  hero: {
    eyebrow: string;
    h1: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    privacyShort: string;
    inputRequirements: string[];
  };
  samplePreview: {
    heading: string;
    caption: string;
    highlights: Array<{ label: string; value: string }>;
  };
  methodology: {
    heading: string;
    summary: string;
    steps: Array<{ title: string; detail: string }>;
    limitationsHeading: string;
    limitations: string[];
  };
  faqHeading: string;
  faqs: ToolFaqItem[];
  relatedHeading: string;
  relatedNote: string;
  toolSpecific: Record<string, unknown>;
}
