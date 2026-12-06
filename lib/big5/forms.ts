import { resolveCanonicalSlug, SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";
import { localizedPath, type DisplayLocale, type Locale } from "@/lib/i18n/locales";

export const BIG5_FORM_CODES = ["big5_120", "big5_90"] as const;
export type Big5FormCode = (typeof BIG5_FORM_CODES)[number];

export const DEFAULT_BIG5_FORM_CODE: Big5FormCode = "big5_90";

export type Big5FormMeta = {
  formCode: Big5FormCode;
  questionCount: number;
  estimatedMinutes: number;
};

export type PublicBig5FormProjection = {
  form_code?: string | null;
  code?: string | null;
  question_count?: number | string | null;
  questions_count?: number | string | null;
  estimated_minutes?: number | string | null;
  time_minutes?: number | string | null;
};

const BIG5_FORM_META: Record<Big5FormCode, Big5FormMeta> = {
  big5_120: {
    formCode: "big5_120",
    questionCount: 120,
    estimatedMinutes: 15,
  },
  big5_90: {
    formCode: "big5_90",
    questionCount: 90,
    estimatedMinutes: 11,
  },
};

const BIG5_FORM_ALIAS_MAP = new Map<string, Big5FormCode>([
  ["big5_120", "big5_120"],
  ["120", "big5_120"],
  ["big5-120", "big5_120"],
  ["standard_120", "big5_120"],
  ["default", DEFAULT_BIG5_FORM_CODE],
  ["big5_90", "big5_90"],
  ["90", "big5_90"],
  ["big5-90", "big5_90"],
  ["short_90", "big5_90"],
  ["standard_90", "big5_90"],
]);

export function isBig5ScaleCode(scaleCode: string | null | undefined): boolean {
  return String(scaleCode ?? "").trim().toUpperCase() === "BIG5_OCEAN";
}

export function isBig5Slug(slug: string | null | undefined): boolean {
  const canonical = resolveCanonicalSlug(String(slug ?? "").trim());
  return canonical === SCALE_CANONICAL_SLUG_MAP.BIG5_OCEAN;
}

export function normalizeBig5FormCode(value: string | null | undefined): Big5FormCode {
  const normalized = String(value ?? "").trim().toLowerCase();
  if (!normalized) {
    return DEFAULT_BIG5_FORM_CODE;
  }

  return BIG5_FORM_ALIAS_MAP.get(normalized) ?? DEFAULT_BIG5_FORM_CODE;
}

export function resolveBig5FormMeta(value: string | null | undefined): Big5FormMeta {
  const formCode = normalizeBig5FormCode(value);
  return BIG5_FORM_META[formCode];
}

function positiveNumber(value: unknown): number | null {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) && numberValue > 0 ? numberValue : null;
}

function normalizeProjectedForm(value: unknown): Big5FormMeta | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;

  const row = value as PublicBig5FormProjection;
  const formCode = BIG5_FORM_ALIAS_MAP.get(String(row.form_code ?? row.code ?? "").trim().toLowerCase());
  if (!formCode) return null;

  const fallback = BIG5_FORM_META[formCode];
  return {
    formCode,
    questionCount: positiveNumber(row.question_count ?? row.questions_count) ?? fallback.questionCount,
    estimatedMinutes: positiveNumber(row.estimated_minutes ?? row.time_minutes) ?? fallback.estimatedMinutes,
  };
}

export function listBig5FormMetas(forms?: unknown): Big5FormMeta[] {
  const projected = Array.isArray(forms)
    ? forms.map(normalizeProjectedForm).filter((form): form is Big5FormMeta => Boolean(form))
    : [];
  const byCode = new Map(projected.map((form) => [form.formCode, form]));

  return [byCode.get(DEFAULT_BIG5_FORM_CODE) ?? BIG5_FORM_META[DEFAULT_BIG5_FORM_CODE]];
}

export function resolveProjectedBig5FormMeta(
  value: string | null | undefined,
  forms?: unknown
): Big5FormMeta {
  const formCode = normalizeBig5FormCode(value);
  return listBig5FormMetas(forms).find((form) => form.formCode === formCode) ?? BIG5_FORM_META[formCode];
}

export function getBig5VariantName(formCode: string | null | undefined): string {
  const meta = resolveBig5FormMeta(formCode);
  return `Big Five ${meta.questionCount}Q`;
}

export function getBig5VariantDescriptor(formCode: string | null | undefined, locale: Locale): string {
  const meta = resolveBig5FormMeta(formCode);
  if (locale === "zh") {
    return meta.formCode === "big5_90" ? "五维特质报告" : "完整特质档案";
  }
  return meta.formCode === "big5_90" ? "Trait Profile" : "Full Trait Profile";
}

export function getBig5VariantLabel(formCode: string | null | undefined, locale: Locale): string {
  return `${getBig5VariantName(formCode)} · ${getBig5VariantDescriptor(formCode, locale)}`;
}

export function getBig5VariantSummary(formCode: string | null | undefined, locale: Locale, forms?: unknown): string {
  const meta = resolveProjectedBig5FormMeta(formCode, forms);
  if (locale === "zh") {
    return meta.formCode === "big5_90"
      ? `约 ${meta.estimatedMinutes} 分钟，先看五维轮廓与主要差异。`
      : `约 ${meta.estimatedMinutes} 分钟，得到更完整的维度分布与特质解释。`;
  }
  return meta.formCode === "big5_90"
    ? `About ${meta.estimatedMinutes} minutes for a fast read on the five-factor outline and major differences.`
    : `About ${meta.estimatedMinutes} minutes for a fuller trait distribution and interpretation.`;
}

export function getBig5StartLabel(formCode: string | null | undefined, locale: Locale): string {
  const meta = resolveBig5FormMeta(formCode);
  if (locale === "zh") {
    return meta.formCode === "big5_90" ? "开始大五人格测试" : "开始深度版";
  }
  return meta.formCode === "big5_90" ? "Start Big Five Test" : "Start Full Trait Profile";
}

export function getBig5QuestionSummary(locale: Locale, forms?: unknown): string {
  return listBig5FormMetas(forms)
    .map((form) => (locale === "zh" ? `${form.questionCount}题` : `${form.questionCount} questions`))
    .join(" / ");
}

export function getBig5DurationSummary(locale: Locale, forms?: unknown): string {
  return listBig5FormMetas(forms)
    .map((form) => (locale === "zh" ? `${form.estimatedMinutes}分钟` : `${form.estimatedMinutes} min`))
    .join(" / ");
}

export function getBig5PublicCardLabels(locale: DisplayLocale) {
  const { questionCount, estimatedMinutes } = resolveBig5FormMeta(undefined);
  return {
    en: { questionsLabel: `${questionCount} questions`, durationLabel: `About ${estimatedMinutes} min` },
    zh: { questionsLabel: `${questionCount} 题`, durationLabel: `约 ${estimatedMinutes} 分钟` },
    "zh-TW": { questionsLabel: `${questionCount} 題`, durationLabel: `約 ${estimatedMinutes} 分鐘` },
  }[locale];
}

export function buildBig5TakeHref(slug: string, locale: Locale): string {
  const canonicalSlug = resolveCanonicalSlug(slug) || slug;
  const params = new URLSearchParams({ form: DEFAULT_BIG5_FORM_CODE });
  return `${localizedPath(`/tests/${canonicalSlug}/take`, locale)}?${params.toString()}`;
}
