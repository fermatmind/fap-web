export const SCALE_CANONICAL_SLUG_MAP = {
  JUNG_ARCHETYPES: "jung-archetypes",
  JUNG_COGNITIVE_FUNCTIONS: "jung-cognitive-functions",
  MBTI: "mbti-personality-test-16-personality-types",
  BIG5_OCEAN: "big-five-personality-test-ocean-model",
  ENNEAGRAM: "enneagram-personality-test-nine-types",
  RIASEC: "holland-career-interest-test-riasec",
  CLINICAL_COMBO_68: "clinical-depression-anxiety-assessment-professional-edition",
  SDS_20: "depression-screening-test-standard-edition",
  IQ_RAVEN: "iq-test-intelligence-quotient-assessment",
  EQ_60: "eq-test-emotional-intelligence-assessment",
  EQ_SJT_16: "eq-sjt-scenario-emotional-judgment-test",
} as const;

export type SupportedScaleCode = keyof typeof SCALE_CANONICAL_SLUG_MAP;

export const TEST_SLUG_ALIAS_MAP: Record<string, string> = {
  "jung-test": "jung-test",
  "jung-cognitive-functions-test": "jung-cognitive-functions-test",

  "jung-archetypes": "jung-archetypes",
  "jung-cognitive-functions": "jung-cognitive-functions",
  [SCALE_CANONICAL_SLUG_MAP.MBTI]: SCALE_CANONICAL_SLUG_MAP.MBTI,
  "personality-mbti-test": SCALE_CANONICAL_SLUG_MAP.MBTI,
  "mbti-test": SCALE_CANONICAL_SLUG_MAP.MBTI,
  "mbti-personality-test": SCALE_CANONICAL_SLUG_MAP.MBTI,
  mbti: SCALE_CANONICAL_SLUG_MAP.MBTI,

  [SCALE_CANONICAL_SLUG_MAP.BIG5_OCEAN]: SCALE_CANONICAL_SLUG_MAP.BIG5_OCEAN,
  "big-five-personality-test": SCALE_CANONICAL_SLUG_MAP.BIG5_OCEAN,
  "big5-ocean-test": SCALE_CANONICAL_SLUG_MAP.BIG5_OCEAN,
  "big5-ocean": SCALE_CANONICAL_SLUG_MAP.BIG5_OCEAN,
  big5: SCALE_CANONICAL_SLUG_MAP.BIG5_OCEAN,
  "big5-personality-test": SCALE_CANONICAL_SLUG_MAP.BIG5_OCEAN,
  "big‑five‑personality‑test‑ocean‑model": SCALE_CANONICAL_SLUG_MAP.BIG5_OCEAN,

  [SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM]: SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM,
  "enneagram-personality-test": SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM,
  enneagram: SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM,
  "enneagram-test": SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM,
  "nine-types-personality-test": SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM,
  "nine-type-personality-test": SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM,
  "enneagram-personality-assessment": SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM,

  [SCALE_CANONICAL_SLUG_MAP.RIASEC]: SCALE_CANONICAL_SLUG_MAP.RIASEC,
  "holland-code-career-test": SCALE_CANONICAL_SLUG_MAP.RIASEC,
  "career-interest-test": SCALE_CANONICAL_SLUG_MAP.RIASEC,
  riasec: SCALE_CANONICAL_SLUG_MAP.RIASEC,
  "riasec-test": SCALE_CANONICAL_SLUG_MAP.RIASEC,
  "career-tests-riasec": SCALE_CANONICAL_SLUG_MAP.RIASEC,
  "holland‑career‑interest‑test‑riasec": SCALE_CANONICAL_SLUG_MAP.RIASEC,

  [SCALE_CANONICAL_SLUG_MAP.CLINICAL_COMBO_68]: SCALE_CANONICAL_SLUG_MAP.CLINICAL_COMBO_68,
  "clinical-combo-68": SCALE_CANONICAL_SLUG_MAP.CLINICAL_COMBO_68,
  "depression-anxiety-combo": SCALE_CANONICAL_SLUG_MAP.CLINICAL_COMBO_68,

  [SCALE_CANONICAL_SLUG_MAP.SDS_20]: SCALE_CANONICAL_SLUG_MAP.SDS_20,
  "sds-20": SCALE_CANONICAL_SLUG_MAP.SDS_20,
  "zung-self-rating-depression-scale": SCALE_CANONICAL_SLUG_MAP.SDS_20,

  [SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN]: SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN,
  "iq-test": SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN,
  "iq_raven": SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN,
  "raven-iq-test": SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN,
  "raven-matrices": SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN,

  [SCALE_CANONICAL_SLUG_MAP.EQ_60]: SCALE_CANONICAL_SLUG_MAP.EQ_60,
  "eq-test": SCALE_CANONICAL_SLUG_MAP.EQ_60,
  "emotional-intelligence-test": SCALE_CANONICAL_SLUG_MAP.EQ_60,

  [SCALE_CANONICAL_SLUG_MAP.EQ_SJT_16]: SCALE_CANONICAL_SLUG_MAP.EQ_SJT_16,
  "eq-sjt": SCALE_CANONICAL_SLUG_MAP.EQ_SJT_16,
  "eq-scenario-test": SCALE_CANONICAL_SLUG_MAP.EQ_SJT_16,
  "emotional-judgment-test": SCALE_CANONICAL_SLUG_MAP.EQ_SJT_16,
};

const SUPPORTED_SCALE_CODES = new Set<SupportedScaleCode>(
  Object.keys(SCALE_CANONICAL_SLUG_MAP) as SupportedScaleCode[]
);

export function resolveCanonicalSlug(slug: string): string {
  const key = String(slug ?? "").trim().toLowerCase();
  if (!key) return "";
  return TEST_SLUG_ALIAS_MAP[key] ?? key;
}

export function isKnownTestSlug(slug: string): boolean {
  const key = String(slug ?? "").trim().toLowerCase();
  return key !== "" && Object.prototype.hasOwnProperty.call(TEST_SLUG_ALIAS_MAP, key);
}

export function normalizeSupportedScaleCode(scaleCode: string | null | undefined): SupportedScaleCode | null {
  const normalized = String(scaleCode ?? "").trim().toUpperCase();
  if (!normalized) return null;
  return SUPPORTED_SCALE_CODES.has(normalized as SupportedScaleCode) ? (normalized as SupportedScaleCode) : null;
}
