import type {
  AiSuiteLocale,
  AiSuiteSlug,
  ProductionLocale,
  ProductionSeoMetadata,
  VisionTabId,
  VisionToolSlug,
} from "../schemas/types";

export const PRODUCTION_LOCALES: readonly ProductionLocale[] = ["en", "zh", "zh-TW"] as const;
export const PREVIEW_LOCALES: readonly AiSuiteLocale[] = ["en", "zh", "zh-TW", "pseudo-xx"] as const;

/** Fixed tab order per product specification */
export const VISION_TAB_ORDER: readonly VisionTabId[] = [
  "proportions",
  "color",
  "face-shape",
  "age",
] as const;

export const VISION_TOOL_SLUGS: readonly VisionToolSlug[] = [
  "ai-attractiveness-test",
  "ai-face-shape-detector",
  "ai-age-guesser",
  "ai-color-analysis",
] as const;

export const ALL_AI_SUITE_SLUGS: readonly AiSuiteSlug[] = [
  "ai-attractiveness-test",
  "ai-face-shape-detector",
  "ai-age-guesser",
  "ai-color-analysis",
  "will-ai-replace-my-job",
] as const;

export interface ToolRegistryEntry {
  slug: AiSuiteSlug;
  phase: "P0" | "P1";
  kind: "vision" | "career-quiz";
  defaultTab: VisionTabId | null;
  sensitiveOnEntry: boolean;
  englishPrimaryKeyword: string;
  relatedSlugs: AiSuiteSlug[];
}

export const AI_SUITE_REGISTRY: Record<AiSuiteSlug, ToolRegistryEntry> = {
  "ai-attractiveness-test": {
    slug: "ai-attractiveness-test",
    phase: "P0",
    kind: "vision",
    defaultTab: "proportions",
    sensitiveOnEntry: true,
    englishPrimaryKeyword: "ai attractiveness test",
    relatedSlugs: ["ai-face-shape-detector", "ai-color-analysis", "ai-age-guesser", "will-ai-replace-my-job"],
  },
  "ai-face-shape-detector": {
    slug: "ai-face-shape-detector",
    phase: "P0",
    kind: "vision",
    defaultTab: "face-shape",
    sensitiveOnEntry: false,
    englishPrimaryKeyword: "ai face shape detector",
    relatedSlugs: ["ai-attractiveness-test", "ai-color-analysis", "ai-age-guesser", "will-ai-replace-my-job"],
  },
  "ai-age-guesser": {
    slug: "ai-age-guesser",
    phase: "P1",
    kind: "vision",
    defaultTab: "age",
    sensitiveOnEntry: true,
    englishPrimaryKeyword: "ai age guesser",
    relatedSlugs: ["ai-attractiveness-test", "ai-face-shape-detector", "ai-color-analysis", "will-ai-replace-my-job"],
  },
  "ai-color-analysis": {
    slug: "ai-color-analysis",
    phase: "P1",
    kind: "vision",
    defaultTab: "color",
    sensitiveOnEntry: false,
    englishPrimaryKeyword: "ai color analysis",
    relatedSlugs: ["ai-face-shape-detector", "ai-attractiveness-test", "ai-age-guesser", "will-ai-replace-my-job"],
  },
  "will-ai-replace-my-job": {
    slug: "will-ai-replace-my-job",
    phase: "P1",
    kind: "career-quiz",
    defaultTab: null,
    sensitiveOnEntry: false,
    englishPrimaryKeyword: "will ai replace my job",
    relatedSlugs: [],
  },
};

export function isVisionToolSlug(slug: string): slug is VisionToolSlug {
  return (VISION_TOOL_SLUGS as readonly string[]).includes(slug);
}

export function isAiSuiteSlug(slug: string): slug is AiSuiteSlug {
  return (ALL_AI_SUITE_SLUGS as readonly string[]).includes(slug);
}

export function isProductionLocale(locale: string): locale is ProductionLocale {
  return (PRODUCTION_LOCALES as readonly string[]).includes(locale);
}

export function isPreviewLocale(locale: string): locale is AiSuiteLocale {
  return (PREVIEW_LOCALES as readonly string[]).includes(locale);
}

export function buildToolPath(locale: AiSuiteLocale, slug: AiSuiteSlug): string {
  return `/${locale}/tests/${isVisionToolSlug(slug)?"explore/":""}${slug}`;
}

export function buildCleanCanonicalUrl(
  locale: ProductionLocale,
  slug: AiSuiteSlug,
  origin = "https://fermatmind.com"
): string {
  const base = origin.replace(/\/$/, "");
  return `${base}${buildToolPath(locale, slug)}`;
}

/**
 * Generates proposed production SEO metadata for the three real locales.
 * Strictly rejects `pseudo-xx` so pseudo-localization can never enter production routes,
 * canonicals, hreflang alternates, or sitemaps.
 * Follows FermatMind's site-wide x-default = English canonical policy (lib/seo/i18nPassport.ts).
 */
export function buildProductionSeoMetadata(
  locale: ProductionLocale,
  slug: AiSuiteSlug,
  title: string,
  description: string,
  origin = "https://fermatmind.com"
): ProductionSeoMetadata {
  if (!isProductionLocale(locale)) {
    throw new Error(`PSEUDO_OR_INVALID_PRODUCTION_LOCALE: ${String(locale)}`);
  }
  const enUrl = buildCleanCanonicalUrl("en", slug, origin);
  const zhUrl = buildCleanCanonicalUrl("zh", slug, origin);
  const zhTwUrl = buildCleanCanonicalUrl("zh-TW", slug, origin);
  return {
    locale,
    slug,
    title,
    description,
    canonical: buildCleanCanonicalUrl(locale, slug, origin),
    alternates: {
      en: enUrl,
      "zh-CN": zhUrl,
      "zh-TW": zhTwUrl,
      "x-default": enUrl,
    },
    robots: "index, follow",
  };
}

/**
 * Verified existing FermatMind public routes (audited in fap-web worktree 3cf70e292):
 * - Mental Age: /{locale}/tests/explore/mental-age
 * - Holland RIASEC: /{locale}/tests/holland-career-interest-test-riasec
 * - Career94: /{locale}/tests/career-planning-and-work-style-test
 * - Career Hub: /{locale}/career
 */
export function getVerifiedExternalSiteLinks(locale: AiSuiteLocale, origin = "https://fermatmind.com") {
  const prodLocale: ProductionLocale = isProductionLocale(locale) ? locale : "en";
  const base = origin.replace(/\/$/, "");
  return {
    mentalAge: `${base}/${prodLocale}/tests/explore/mental-age`,
    holland: `${base}/${prodLocale}/tests/holland-career-interest-test-riasec`,
    career94: `${base}/${prodLocale}/tests/career-planning-and-work-style-test`,
    careerHub: `${base}/${prodLocale}/career`,
  };
}

export function getTabDefaultSlug(tab: VisionTabId): VisionToolSlug {
  switch (tab) {
    case "proportions":
      return "ai-attractiveness-test";
    case "color":
      return "ai-color-analysis";
    case "face-shape":
      return "ai-face-shape-detector";
    case "age":
      return "ai-age-guesser";
  }
}

export const DEMO_SAMPLES = [
  {
    id: "warm",
    url: "/ai-suite/samples/sample-portrait-warm.jpg",
    labelKey: "sampleWarm",
  },
  {
    id: "cool",
    url: "/ai-suite/samples/sample-portrait-cool.jpg",
    labelKey: "sampleCool",
  },
  {
    id: "neutral",
    url: "/ai-suite/samples/sample-portrait-neutral.jpg",
    labelKey: "sampleNeutral",
  },
] as const;
