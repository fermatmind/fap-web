import { isAddedLocale } from "@/lib/i18n/assessmentPaths";
import { publishedLanding, landingMetadata } from "@/lib/i18n/editions";
import { EditionLanding } from "@/components/tests/flagship/FlagshipLandingShell";
// Resolve the editorial base before any page-specific flagship overrides.
import { withoutSeoContext, protectedTest } from "@/lib/tracking/seoEntry";
import "@/components/tests/career94-rebuild.module.css";
import "@/components/tests/trio/iq-an-landing.module.css";
import { IqAnLanding } from "@/components/tests/trio/IqAnLanding";
import { iqAnMetadataCopy, localizedIqAnFaq } from "@/lib/iq/landingAnPreview";
import { getSiteUrlOrThrow } from "@/lib/site";
import { iqFiveHeroDescription, iqFiveHeroResult, iqFivePreviewFaq } from "@/lib/iq/landingFivePreview";
import { LocalizedAssessmentLanding } from "@/components/tests/LocalizedAssessmentLanding";
import { assessmentLandingKind, getLocalizedLanding } from "@/lib/tests/localized-landings";
import { loadMbtiLandingPublicSample } from "@/lib/mbti/landingReportSample";
import { AssessmentEditorialLanding } from "@/components/tests/AssessmentEditorialLanding";
import { mbtiLandingFaq, mbtiLandingTitle } from "@/lib/tests/assessmentLandingEditorial";
import { HollandFlagshipLanding } from "@/components/tests/flagship/HollandFlagshipLanding";
import { eqEditions } from "@/content/tests/flagship/eq60";
import { EqFlagshipLanding } from "@/components/tests/flagship/EqFlagshipLanding";
import { Big5FlagshipLanding, big5Localized } from "@/components/tests/flagship/Big5FlagshipLanding";
import { FlagshipFaqSchema } from "@/components/tests/flagship/FlagshipFaqSection";
import { hollandLandingContent } from "@/content/tests/flagship/holland";
import { hollandEditorialFaq } from "@/lib/tests/hollandFlagshipEditorial";
import { LocalizedAssessmentSchema } from "@/components/tests/LocalizedAssessmentSchema";
import { CoreAssessmentSchema } from "@/components/tests/CoreAssessmentHub";
import { EnneagramFlagshipLanding } from "@/components/tests/flagship/EnneagramFlagshipLanding";
import { enneagramLanding } from "@/content/tests/flagship/enneagram-personality-test-nine-types";
import { TrioLanding } from "@/components/tests/trio/TrioLanding";
import { reviseTrioPublishedDetails, spaceTrioChineseCopy } from "@/lib/tests/trioPublishedDetails";
import { findTrioKind, trioProfiles } from "@/lib/tests/trioLanding";
import { CognitiveRecommendation } from "@/components/cognitive/Recommendation";
import { CognitiveLanding, cognitiveMetadata } from "@/components/cognitive/Landing";
import { isRetiredJungAssessment } from "@/lib/tests/publicTestEntryVisibility";
import { FreeAssessmentLanding, freeAssessmentMetadata } from "@/components/tests/FreeAssessmentLanding";
import { JUNG_TEST_PATH, JUNG_TEST_SLUG, jungAssessmentForSlug } from "@/lib/tests/freeAssessmentLanding";
import { RIASEC_RESULT_EXAMPLES } from "@/components/tests/RiasecResultExamples";
import { MbtiPricingNotice } from "@/components/commerce/MbtiPricing";
import { getAssessmentEditorialLayout, getAssessmentLandingUi, getZhTrioDetailCopy, resolveAssessmentLandingSocialImage } from "@/lib/tests/assessmentLandingUi";
import { parseLandingFaq as parseFaq, parseMbtiEditorial, type LandingFaq } from "@/lib/tests/mbtiLandingEditorial";
import { MbtiWhyChoose, MbtiFaqAnswers } from "@/components/tests/MbtiEditorialSections";
import { AssessmentLandingIntro } from "@/components/tests/AssessmentLandingIntro";
import { AssessmentReadingPaths } from "@/components/tests/AssessmentReadingPaths";
import { IqLandingPreview } from "@/components/tests/IqLandingPreview";
import { MbtiLandingIntro } from "@/components/tests/MbtiLandingIntro";
import { MbtiReportAccessSummary } from "@/components/tests/MbtiReportPreview";
import { MbtiResultExamples } from "@/components/tests/MbtiResultExamples";
import previewStyles from "@/components/tests/mbti-preview.module.css";
import type { Metadata } from "next";
import { applyTestDetailMetadataTitleTemplateGuard } from "@/lib/tests/metadataTitleTemplateGuard";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { DataGlyph } from "@/components/assessment-cards/DataGlyph";
import { TrackedEntryCtaLink } from "@/components/analytics/TrackedEntryCtaLink";
import { CTASticky } from "@/components/business/CTASticky";
import {
  isMentalHealthScreeningTest,
  MentalHealthDisclaimer,
} from "@/components/compliance/MentalHealthDisclaimer";
import { FAQAccordion, type FAQItem } from "@/components/business/FAQAccordion";
import { CiteableSection } from "@/components/seo/CiteableSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { RiasecLandingSurfaceSections } from "@/components/tests/RiasecLandingSurfaceSections";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SeoLandingEntry } from "@/components/cta/SeoLandingEntry";
import { AnalyticsPageViewTracker } from "@/hooks/useAnalytics";
import { SCALE_CANONICAL_SLUG_MAP, resolveCanonicalSlug } from "@/lib/assessmentSlugMap";
import { computeManifestHash } from "@/lib/big5/manifest";
import { getCmsArticlesWithLastKnownGood, type CmsArticle } from "@/lib/cms/articles";
import {
  getAllTests,
  resolveTestTitleByLocale,
} from "@/lib/content";
import { resolveCardSpec } from "@/lib/design/card-resolver";
import { getDictSync, resolveLocale } from "@/lib/i18n/getDict";
import { localizedPath } from "@/lib/i18n/locales";
import { displayNavigationPath } from "@/lib/i18n/traditionalRoutes";
import { assessmentDisplayPath, loadTraditionalAssessmentText } from "@/lib/tests/traditionalAssessmentDisplay";
import { isCoreAssessmentSlug } from "@/lib/tests/coreAssessmentSlugs";
import {
  buildBig5TakeHref,
  DEFAULT_BIG5_FORM_CODE,
  getBig5DurationSummary,
  getBig5QuestionSummary,
  getBig5StartLabel,
  getBig5VariantLabel,
  getBig5VariantSummary,
  isBig5ScaleCode,
  listBig5FormMetas,
} from "@/lib/big5/forms";
import {
  buildEnneagramTakeHref,
  DEFAULT_ENNEAGRAM_FORM_CODE,
  getEnneagramDurationSummary,
  getEnneagramQuestionSummary,
  getEnneagramStartLabel,
  getEnneagramVariantLabel,
  getEnneagramVariantSummary,
  isEnneagramScaleCode,
  listEnneagramFormMetas,
} from "@/lib/enneagram/forms";
import {
  buildRiasecTakeHref,
  DEFAULT_RIASEC_FORM_CODE,
  getRiasecDurationSummary,
  getRiasecQuestionSummary,
  getRiasecStartLabel,
  getRiasecVariantLabel,
  getRiasecVariantSummary,
  isRiasecScaleCode,
  listPublicRiasecFormMetas,
} from "@/lib/riasec/forms";
import {
  DEFAULT_MBTI_FORM_CODE,
  buildMbtiTakeHref,
  getMbtiDurationSummary,
  getMbtiStartLabel,
  getMbtiVariantLabel,
  isMbtiScaleCode,
  listCurrentMbtiForms,
} from "@/lib/mbti/forms";
import { getIqBankLandingChoices, type IqBankLandingChoice } from "@/lib/iq/bankDisplay";
import { IQ_MIXED_52_BANK_ID, isIqScaleCode } from "@/lib/iq/constants";
import { MBTI_ENTRY_TEST_SLUG, buildMbtiEntryHref, buildMbtiEntryTrackingPayload } from "@/lib/mbti/entryTracking";
import {
  appendAttributionParamsToHref,
  buildTrackingAttributionPayload,
  extractAttributionParamsFromRecord,
} from "@/lib/tracking/attribution";
import {
  appendSeoCtaContextParamsToHref,
  buildSeoCtaTrackingPayload,
  extractSeoCtaContextParamsFromRecord,
} from "@/lib/tracking/seoCtaAttribution";
import {
  createScaleRolloutEnvSnapshot,
  hasFreeFullReportCommercialAuthority,
  resolveScaleRollout,
  type SupportedScaleCode,
} from "@/lib/rollout/scaleRollout";
import { findLandingCta, normalizeLandingSurface } from "@/lib/landing/landingSurface";
import { getFreeTestStartLabel } from "@/lib/tests/freeTestLabels";
import {
  loadTestLandingData,
} from "@/lib/tests/testLandingData";
import type {
  TestDetailCmsLandingSurfacePayload,
} from "@/lib/tests/testLandingCmsEnrichment";
import type { CmsLandingSurface } from "@/lib/cms/landing-surfaces";
import { isPublicReadError, isRetryablePublicReadError } from "@/lib/public-content/readError";
import {
  buildBreadcrumbJsonLd,
  buildFAQPageJsonLd,
  buildTestSoftwareAppJsonLd,
  buildWebPageJsonLd,
} from "@/lib/seo/generateSchema";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { isClinicalDepressionPendingSlug } from "@/lib/seo/seoHoldlistRoutes";
import {
  hasUnsafeIqLaunchClaim,
  resolveIqLaunchSeoGuard,
  resolveTestDetailAuthority,
} from "@/lib/seo/testDetailAuthority";
import { getIqSeoRampAuthorityForLocale } from "@/lib/seo/iqSeoRampAuthority";
import { formatCardTitleForUi } from "@/lib/ui/testTitleDisplay";

// Render request-specific search parameters and the nonce-aware layout on demand,
// including when an unavailable build-time catalog produces no static params.
// Public API reads retain their explicit revalidate cache policy.
export const revalidate = 0;

async function fetchRelatedArticles(testSlug: string, locale: "en" | "zh"): Promise<CmsArticle[]> {
  try {
    const { items } = await getCmsArticlesWithLastKnownGood({
      locale,
      page: 1,
      perPage: 3,
      relatedTestSlug: testSlug,
      allowLocalFallback: false,
    }).then((result) => result.value);

    return items;
  } catch {
    return [];
  }
}

function toRecord(value: unknown): Record<string, unknown> {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return {};
}

function toStringValue(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function firstQueryValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }
  return value ?? "";
}

function appendQuery(path: string, query: Record<string, string | string[] | undefined>): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item !== undefined) {
          params.append(key, String(item));
        }
      }
      continue;
    }
    if (value !== undefined) {
      params.append(key, String(value));
    }
  }
  const queryString = params.toString();
  return queryString ? `${path}?${queryString}` : path;
}

function parseStringList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];

  return value
    .map((item) => toStringValue(item))
    .filter((item) => item.length > 0);
}

function uniqueVisibleFeatureList(items: string[]): string[] {
  return [...new Set(items.map((item) => item.trim()).filter(Boolean))];
}

function hasBlockedSoftwareApplicationClaim(value: string): boolean {
  const normalized = value.toLowerCase();

  return [
    ["precise career", "recommendation"].join(" "),
    ["best-career", "recommendation"].join(" "),
    ["best", "career"].join(" "),
    ["career", "matcher"].join(" "),
    ["career", "recommender"].join(" "),
    "guaranteed career",
    "career success",
    "diagnosis",
    "diagnostic",
    "medical diagnosis",
    "hiring suitability",
    "employment suitability",
    ["精准", "推荐"].join(""),
    ["精准", "职业推荐"].join(""),
    ["最", "适合职业"].join(""),
    ["精准", "匹配职业"].join(""),
    "职业成功",
    "诊断",
    "录用",
  ].some((phrase) => normalized.includes(phrase));
}

function isSoftwareApplicationSchemaScaleEligible({
  slug,
  scaleCode,
}: {
  slug: string;
  scaleCode?: string | null;
}): boolean {
  if (isMentalHealthScreeningTest({ slug, scaleCode })) {
    return false;
  }

  const normalizedScaleCode = String(scaleCode ?? "").trim().toUpperCase();
  if (normalizedScaleCode === "IQ_RAVEN" || slug === SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN) {
    return false;
  }

  return [
    "MBTI",
    "BIG5_OCEAN",
    "ENNEAGRAM",
    "RIASEC",
  ].includes(normalizedScaleCode);
}

function resolveTestDetailCmsLandingSurfaceContent(
  surface: CmsLandingSurface<TestDetailCmsLandingSurfacePayload> | null
) {
  const payload = surface?.payloadJson;

  return {
    seoTitle: toStringValue(payload?.seo_title) || toStringValue(surface?.title),
    seoDescription: toStringValue(payload?.seo_description) || toStringValue(surface?.description),
    heroTitle: toStringValue(payload?.h1_or_hero_title),
    heroCopy: toStringValue(payload?.hero_copy),
    primaryCtaLabel: toStringValue(payload?.primary_cta_label),
    methodologyBoundaryNote: toStringValue(payload?.methodology_boundary_note),
  };
}

function buildFallbackFaq(testTitle: string, minutes: number, questions: number, locale: "en" | "zh"): FAQItem[] {
  if (locale === "zh") {
    return [
      { q: `${testTitle} 需要多久？`, a: `大多数用户会在 ${minutes} 分钟左右完成。` },
      { q: "每道题都要回答吗？", a: `是的，完整结果依赖全部 ${questions} 题。` },
      { q: "可以重复测试吗？", a: "可以，你可以对比不同时间的结果变化。" },
      { q: "这是医疗诊断吗？", a: "不是。本测评仅用于自我认知，不替代专业医疗意见。" },
    ];
  }

  return [
    { q: `How long does ${testTitle} take?`, a: `Most people finish this test in about ${minutes} minutes.` },
    { q: "Do I need to answer every question?", a: `Yes. This assessment uses all ${questions} items for a complete profile.` },
    { q: "Can I retake the test?", a: "Yes. You can retake the test to compare results over time." },
    { q: "Is this a medical diagnosis?", a: "No. This is for self-discovery and does not replace medical advice." },
  ];
}

function buildFlagshipVariantFaq(kind: "mbti" | "big5", locale: "en" | "zh"): FAQItem[] {
  if (locale === "zh") {
    if (kind === "mbti") {
      return [
        {
          q: "MBTI 36Q 和 144Q 有什么区别？",
          a: "36 题快速版用较少的问题了解四组偏好。144 题完整版涵盖更多日常情境。",
        },
        {
          q: "我应该先做哪一个版本？",
          a: "想先了解偏好可以选 36 题。想对照自己在不同场合的反应可以选 144 题。",
        },
        {
          q: "两个版本都会给出什么？",
          a: "两版都免注册，免费查看四字母类型、四组偏好分数和完整四章报告。",
        },
        {
          q: "结果会定义我吗？",
          a: "不会。结果只用于支持判断、讨论和复盘，不替代对一个人的完整理解。",
        },
      ];
    }

    return [
      {
        q: "大五人格测试需要多久？",
        a: "共 90 题，约 11 分钟。请按平时的情况完成全部题目。",
      },
      {
        q: "测试覆盖哪些特质？",
        a: "题目覆盖开放性、尽责性、外向性、宜人性与情绪性五个维度。",
      },
      {
        q: "报告可以怎么看？",
        a: "先看五维总览，再结合具体经历阅读特质与场景解释。",
      },
      {
        q: "这是不是临床或诊断工具？",
        a: "不是。Big Five 用于结构化理解人格特质，不替代临床诊断、治疗或法律判断。",
      },
    ];
  }

  if (kind === "mbti") {
    return [
      {
        q: "What is the difference between MBTI 36Q and 144Q?",
        a: "The 36-question test gives you a quick look at four preference pairs. The 144-question test covers more everyday situations.",
      },
      {
        q: "Which version should I start with?",
        a: "Choose 36 questions for a first look or 144 to reflect on how you respond in a wider range of situations.",
      },
      {
        q: "What do both versions include?",
        a: "Both include your four-letter type, four preference scores and all four report chapters for free. No sign-up is required.",
      },
      {
        q: "Does the result define who I am?",
        a: "No. The result supports judgment, discussion, and reflection. It should not be treated as a final definition of a person.",
      },
    ];
  }

  return [
    {
      q: "How long does the Big Five test take?",
      a: "The 90-item test takes about 11 minutes. Answer each item based on what is typical for you.",
    },
    {
      q: "What traits does the test cover?",
      a: "It covers openness, conscientiousness, extraversion, agreeableness and neuroticism.",
    },
    {
      q: "How should I read the report?",
      a: "Start with the five-trait overview, then use concrete experiences to explore how the traits might show up in context.",
    },
    {
      q: "Is this a clinical or diagnostic tool?",
      a: "No. Big Five is for structured personality understanding and does not replace clinical diagnosis, treatment, or legal judgment.",
    },
  ];
}

function getDetailPageLensCopy(scaleCode: string | undefined, locale: "en" | "zh") {
  switch (String(scaleCode ?? "").trim().toUpperCase()) {
    case "MBTI":
    case "BIG5_OCEAN":
    case "ENNEAGRAM":
      return {
        eyebrow: locale === "zh" ? "人格与风格测评" : "Personality & Style Assessment",
        whenToUseBody:
          locale === "zh"
            ? "适用于希望理解人格偏好、稳定特质、协作风格与成长方向的场景。"
            : "Use this when you want clearer personality, trait, and collaboration signals that can support growth and decision-making.",
      };
    case "EQ_60":
      return {
        eyebrow: locale === "zh" ? "关系与协作测评" : "Relationship & Collaboration Assessment",
        whenToUseBody:
          locale === "zh"
            ? "适用于希望理解沟通方式、共情能力、反馈模式与协作摩擦的场景。"
            : "Use this when the main question is communication style, empathy, feedback patterns, and collaboration friction.",
      };
    case "SDS_20":
    case "CLINICAL_COMBO_68":
      return {
        eyebrow: locale === "zh" ? "情绪与状态测评" : "Emotion & State Assessment",
        whenToUseBody:
          locale === "zh"
            ? "适用于先确认近期情绪基线、压力信号与是否需要进一步支持的场景。若你处于急性危机状态，请优先联系专业帮助。"
            : "Use this when you need a clearer read on recent emotional baseline, pressure signals, and whether further support is needed. For acute crisis situations, seek professional help first.",
      };
    case "IQ_RAVEN":
      return {
        eyebrow: locale === "zh" ? "认知与能力测评" : "Cognition & Ability Assessment",
        whenToUseBody:
          locale === "zh"
            ? "适用于希望了解推理、抽象识别与能力线索，并把它们放回学习和职业判断中的场景。"
            : "Use this when you want to understand reasoning, abstract pattern recognition, and ability clues, then apply them to learning and career judgments.",
      };
    default:
      return {
        eyebrow: locale === "zh" ? "结构化测评" : "Structured Assessment",
        whenToUseBody:
          locale === "zh"
            ? "适用于希望通过结构化问卷获得更清晰判断参考的场景。"
            : "Use this when you want a more structured reference for interpretation and decision-making.",
      };
  }
}

function alternatesForSlug(slug: string) {
  const en = `/en/tests/${slug}`;
  const zh = `/zh/tests/${slug}`;
  return {
    en,
    zh,
    "x-default": en,
  } as const;
}

type FlagshipVariantChoice = {
  key: string;
  label: string;
  summary: string;
  href: string;
  ctaLabel: string;
  testId: string;
  eventProperties?: Record<string, string>;
};

type IqBankLandingChoiceWithTracking = IqBankLandingChoice & {
  eventProperties?: Record<string, string>;
};

type FlagshipFreeTestCopy = {
  h1: string;
  seoTitle: string;
  primaryCtaLabel: string;
  secondaryCtaLabelByFormCode: Record<string, string>;
  freeBoundary: string;
};

function getFlagshipFreeTestCopy(scaleCode: string | null | undefined, locale: "en" | "zh"): FlagshipFreeTestCopy | null {
  if (locale !== "zh") return null;

  switch (String(scaleCode ?? "").trim().toUpperCase()) {
    case "MBTI":
      return {
        h1: "MBTI免费测试",
        seoTitle: "MBTI免费测试｜16型人格测试",
        primaryCtaLabel: "开始 MBTI 免费测试",
        secondaryCtaLabelByFormCode: {
          mbti_36: "开始 MBTI 快速版免费测试",
        },
        freeBoundary: "两版均可免费完成并查看 16 型人格结果、四组偏好解释与后续探索建议。",
      };
    case "BIG5_OCEAN":
      return {
        h1: "大五人格免费测试",
        seoTitle: "大五人格免费测试｜Big Five人格测试",
        primaryCtaLabel: "开始大五人格免费测试",
        secondaryCtaLabelByFormCode: {
          big5_90: "开始大五人格快速版免费测试",
        },
        freeBoundary: "可免费开始，基础结果免费；高级报告如有付费需提前说明。",
      };
    case "ENNEAGRAM":
      return {
        h1: "九型人格免费测试",
        seoTitle: "九型人格免费测试｜九型人格测试",
        primaryCtaLabel: "开始九型人格免费测试",
        secondaryCtaLabelByFormCode: {},
        freeBoundary: "免费完成 105 题并查看九型分布与候选类型。",
      };
    case "RIASEC":
      return {
        h1: "霍兰德职业兴趣免费测试",
        seoTitle: "霍兰德职业兴趣免费测试｜RIASEC职业测试",
        primaryCtaLabel: "开始霍兰德职业兴趣免费测试",
        secondaryCtaLabelByFormCode: {},
        freeBoundary: "免费完成 60 题并查看 RIASEC 六维兴趣分布与三字代码。",
      };
    default:
      return null;
  }
}

function getFlagshipFreeTestCtaLabel({
  scaleCode,
  formCode,
  locale,
  fallback,
  primaryCtaLabelOverride,
}: {
  scaleCode: string | null | undefined;
  formCode: string;
  locale: "en" | "zh";
  fallback: string;
  primaryCtaLabelOverride?: string | null;
}): string {
  const defaultFormByScaleCode: Record<string, string> = {
    MBTI: DEFAULT_MBTI_FORM_CODE,
    BIG5_OCEAN: DEFAULT_BIG5_FORM_CODE,
    ENNEAGRAM: DEFAULT_ENNEAGRAM_FORM_CODE,
    RIASEC: DEFAULT_RIASEC_FORM_CODE,
  };
  const normalizedScaleCode = String(scaleCode ?? "").trim().toUpperCase();
  if (formCode === defaultFormByScaleCode[normalizedScaleCode]) {
    const override = toStringValue(primaryCtaLabelOverride);
    if (override) {
      return override;
    }
  }

  const copy = getFlagshipFreeTestCopy(scaleCode, locale);
  if (!copy) return fallback;

  if (formCode === defaultFormByScaleCode[normalizedScaleCode]) {
    return copy.primaryCtaLabel;
  }

  return copy.secondaryCtaLabelByFormCode[formCode] ?? fallback;
}

function FlagshipVariantChooser({
  title,
  subtitle,
  choices,
}: {
  title?: string;
  subtitle?: string;
  choices: FlagshipVariantChoice[];
}) {
  const gridClassName = choices.length === 1 ? "grid gap-3" : "grid gap-3 md:grid-cols-2";

  return (
    <section className="rounded-[1.7rem] border border-[var(--fm-border)] bg-[rgba(248,250,252,0.92)] p-4 shadow-[var(--fm-shadow-sm)] md:p-5">
      {title || subtitle ? (
        <div className="space-y-2">
          {title ? <h2 className="m-0 text-[1.15rem] font-semibold tracking-[-0.03em] text-slate-950">{title}</h2> : null}
          {subtitle ? <p className="m-0 max-w-[42rem] text-sm leading-7 text-slate-600">{subtitle}</p> : null}
        </div>
      ) : null}

      <div className={`${title || subtitle ? "mt-5" : ""} ${gridClassName}`}>
        {choices.map((choice) => (
          <article key={choice.key} className="flex h-full flex-col rounded-[1.35rem] border border-slate-200 bg-white p-4 shadow-[0_16px_44px_rgba(15,23,42,0.05)]">
            <div className="space-y-2">
              <h3 className="m-0 text-[1rem] font-semibold tracking-[-0.02em] text-slate-950">{choice.label}</h3>
              <p className="m-0 text-sm leading-7 text-slate-600">{choice.summary}</p>
            </div>
            {choice.eventProperties ? (
              choice.testId === "mbti-landing-primary-cta" ? (
                <TrackedEntryCtaLink
                  href={choice.href}
                  prefetch={false}
                  data-testid="mbti-landing-primary-cta"
                  eventProperties={choice.eventProperties}
                  className={buttonVariants({ size: "sm", className: "mt-auto w-full justify-center" })}
                >
                  {choice.ctaLabel}
                </TrackedEntryCtaLink>
              ) : choice.testId === "mbti-landing-secondary-cta" ? (
                <TrackedEntryCtaLink
                  href={choice.href}
                  prefetch={false}
                  data-testid="mbti-landing-secondary-cta"
                  eventProperties={choice.eventProperties}
                  className={buttonVariants({ size: "sm", className: "mt-auto w-full justify-center" })}
                >
                  {choice.ctaLabel}
                </TrackedEntryCtaLink>
              ) : (
                <TrackedEntryCtaLink
                  href={choice.href}
                  prefetch={false}
                  data-testid={choice.testId}
                  eventProperties={choice.eventProperties}
                  className={buttonVariants({ size: "sm", className: "mt-auto w-full justify-center" })}
                >
                  {choice.ctaLabel}
                </TrackedEntryCtaLink>
              )
            ) : (
              <Link
                href={choice.href}
                prefetch={false}
                data-testid={choice.testId}
                className={buttonVariants({ size: "sm", className: "mt-auto w-full justify-center" })}
              >
                {choice.ctaLabel}
              </Link>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export async function generateStaticParams() {
  try {
    const tests = await getAllTests("en");
    return tests.flatMap((test) => [{ locale: "en", slug: test.slug }, { locale: "zh", slug: test.slug }]);
  } catch (error) {
    if (isRetryablePublicReadError(error)) {
      return [];
    }

    throw error;
  }
}

function unavailableAssessmentCopy(locale: "en" | "zh") {
  return locale === "zh"
    ? { title: "测评暂不可用", body: "此测评目前无法开始，请稍后重试。", back: "返回测试中心" }
    : { title: "Assessment temporarily unavailable", body: "This assessment cannot be started at the moment. Please try again later.", back: "Back to tests" };
}

function resolveHeldLandingFailure(error: unknown, slug: string) {
  if (isClinicalDepressionPendingSlug(slug)
    && isPublicReadError(error)
    && error.kind === "contract") {
    return "held-unavailable" as const;
  }
  throw error;
}

export async function generateMetadata({
  params, searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const { locale: localeParam, slug: requestedSlug } = await params;
  if (isAddedLocale(localeParam)) {
    const view = publishedLanding("/" + localeParam + "/tests/" + requestedSlug);
    if (!view) notFound();
    return landingMetadata(view);
  }
  const slug = resolveCanonicalSlug(requestedSlug);
  if (isRetiredJungAssessment(slug)) notFound();
  const locale = resolveLocale(localeParam);
  const query = await searchParams;
  const isIqLanding = findTrioKind(slug) === "iq";
  const displayLocale = localeParam === "zh-TW" ? "zh-TW" : locale;
  const preview = process.env.NODE_ENV === "development" && isIqLanding ? query?.preview : undefined;
  const iqFiveMetadataPreview = displayLocale === "zh" && preview === "iq-five";
  const iqCopy = isIqLanding ? iqAnMetadataCopy(displayLocale) : null;

  if (slug === "jung-cognitive-functions-test") return cognitiveMetadata(displayLocale);
  if (slug === JUNG_TEST_SLUG) {
    return freeAssessmentMetadata("jung", localeParam === "zh-TW" ? "zh-TW" : locale);
  }
  const landingData = await loadTestLandingData(locale, slug).catch((error) => resolveHeldLandingFailure(error, slug));

  if (landingData === "held-unavailable") {
    const copy = unavailableAssessmentCopy(locale);
    return buildPageMetadata({
      locale,
      pathname: localizedPath(`/tests/${slug}`, locale),
      canonicalPathname: localizedPath(`/tests/${slug}`, locale),
      canonicalRouteFamily: "test_detail",
      title: copy.title,
      description: copy.body,
      noindex: true,
      noindexFollow: true,
      omitLanguageAlternates: true,
      alternatesByLocale: {
        en: localizedPath(`/tests/${slug}`, "en"),
        zh: localizedPath(`/tests/${slug}`, "zh"),
      },
    });
  }

  if (!landingData) {
    return {
      title: "Not Found",
      robots: { index: false, follow: false },
    };
  }

  const { test, lookup, cmsLandingSurface } = landingData;
  const alternates = alternatesForSlug(test.slug);
  const canonical = localizedPath(`/tests/${test.slug}`, locale);
  const localizedTestTitle = resolveTestTitleByLocale(test, locale);
  const cmsLandingSurfaceContent = resolveTestDetailCmsLandingSurfaceContent(cmsLandingSurface);
  const assessmentLandingUi = getAssessmentLandingUi(test.slug, locale);
  const localizedKind = assessmentLandingKind(test.slug);
  const localProfile = localizedKind && locale === "en" ? getLocalizedLanding(locale, localizedKind) : null;
  const trioDetailCopy = locale === "zh" ? getZhTrioDetailCopy(test.slug) : undefined;
  const seoTitle = toStringValue(lookup?.seo_title);
  const seoDescription = toStringValue(lookup?.seo_description);
  const ogImageAuthority = toStringValue(lookup?.og_image_url);
  const flagshipFreeTestCopy = getFlagshipFreeTestCopy(test.scale_code, locale);
  const iqSeoRampAuthority = await getIqSeoRampAuthorityForLocale(locale);
  const isClinicalDepressionPending = isClinicalDepressionPendingSlug(test.slug);
  const metadataAuthority = resolveTestDetailAuthority({
    slug: test.slug,
    hasSeoTitle: cmsLandingSurfaceContent.seoTitle.length > 0 || seoTitle.length > 0,
    hasSeoDescription: cmsLandingSurfaceContent.seoDescription.length > 0 || seoDescription.length > 0,
    hasOgImage: ogImageAuthority.length > 0,
    hasVisibleFaq: false,
    hasLandingSurface: false,
    hasStartTestTarget: false,
    hasCtaBundle: false,
  });

  const title = iqFiveMetadataPreview ? "免费在线智商测试（IQ）52 题｜费马测试" : iqCopy ? iqCopy.title :
    localProfile?.seoTitle
    || trioDetailCopy?.seoTitle
    || assessmentLandingUi?.seoTitle
    || assessmentLandingUi?.title
    || cmsLandingSurfaceContent.seoTitle
    || seoTitle
    || flagshipFreeTestCopy?.seoTitle
    || (metadataAuthority.metadata.allowed ? localizedTestTitle : test.slug);
  const description = iqFiveMetadataPreview ? iqFiveHeroDescription + iqFiveHeroResult : iqCopy ? iqCopy.summary :
    localProfile?.seoDescription
    || trioDetailCopy?.seoDescription
    || assessmentLandingUi?.seoDescription
    || cmsLandingSurfaceContent.seoDescription
    || seoDescription
    || (metadataAuthority.metadata.allowed ? test.description : "");
  const selectedImage = ogImageAuthority || (metadataAuthority.metadata.allowed ? test.cover_image : "");
  const ogImage = resolveAssessmentLandingSocialImage(test.slug, locale, selectedImage);
  const iqLaunchSeoGuard = resolveIqLaunchSeoGuard({
    slug: test.slug,
    scaleCode: test.scale_code,
    hasSeoTitle: seoTitle.length > 0,
    hasSeoDescription: seoDescription.length > 0,
    title,
    description,
    seoRampAuthority: iqSeoRampAuthority,
  });
  const forcedNoindex =
    (isIqLanding && query?.preview !== undefined) || isClinicalDepressionPending
    || lookup?.is_indexable === false
    || metadataAuthority.shouldNoindexMissingMetadataAuthority
    || iqLaunchSeoGuard.shouldNoindex;

  const metadata = buildPageMetadata({
    locale,
    pathname: canonical,
    canonicalPathname: canonical,
    canonicalRouteFamily: "test_detail",
    title,
    description,
    imagePath: ogImage,
    noindex: forcedNoindex,
    noindexFollow: isClinicalDepressionPending,
    omitLanguageAlternates: isClinicalDepressionPending,
    alternatesByLocale: {
      en: alternates.en,
      zh: alternates.zh,
      xDefault: alternates["x-default"],
    },
  });
  if (isIqLanding && displayLocale === "zh-TW") {
    const url = new URL(assessmentDisplayPath(`/tests/${test.slug}`, displayLocale, locale), getSiteUrlOrThrow()).href;
    metadata.alternates = { ...metadata.alternates, canonical: url };
    metadata.openGraph = { ...metadata.openGraph, url, locale: "zh_TW" };
  }
  return applyTestDetailMetadataTitleTemplateGuard(metadata, title);
}

export default async function TestLandingPage({
  params,
  searchParams,
}: {
  params: Promise<{
    locale: string;
    slug: string;
    // Only the dedicated MBTI route imports its renderer and styles.
    mbtiRenderer?: typeof import("@/components/tests/mbti/Landing").MbtiLanding;
  }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale: localeParam, slug: requestedSlug, mbtiRenderer: MbtiLanding } = await params;
  if (isAddedLocale(localeParam)) {
    const view = publishedLanding("/" + localeParam + "/tests/" + requestedSlug);
    if (!view) notFound();
    return <EditionLanding edition={view} />;
  }
  const query = await searchParams;

  const locale = resolveLocale(localeParam);
  const traditional = localeParam === "zh-TW";
  const slug = resolveCanonicalSlug(requestedSlug);
  if (isRetiredJungAssessment(slug)) notFound();
  if (traditional && slug !== JUNG_TEST_SLUG && !isCoreAssessmentSlug(slug)) return notFound();
  const withLocale = (path: string) => assessmentDisplayPath(path, traditional ? "zh-TW" : locale, locale);
  if (slug !== requestedSlug) {
    permanentRedirect(appendQuery(withLocale(`/tests/${slug}`), query));
  }

  const displayLocale = traditional ? "zh-TW" : locale;
  if (slug === "jung-cognitive-functions-test") return <CognitiveLanding locale={displayLocale} />;
  if (jungAssessmentForSlug(slug)) permanentRedirect(appendQuery(withLocale(JUNG_TEST_PATH), query));
  if (slug === JUNG_TEST_SLUG) {
    return <FreeAssessmentLanding assessment="jung" locale={displayLocale} />;
  }

  const translate = traditional ? await loadTraditionalAssessmentText() : null;
  const displayText = (text: string) => {
    if (!translate) return text;
    const localized = translate(text).replaceAll("型別", "類型").replaceAll("測量質量", "測量品質");
    return slug === SCALE_CANONICAL_SLUG_MAP.RIASEC ? localized.replaceAll("程式碼", "代碼") : localized;
  };
  const displayHref = (href: string) => traditional && /^\/zh(?:[/?#]|$)/u.test(href)
    ? displayNavigationPath(href, displayLocale)
    : href;
  const displayLink = (link: { label: string; href: string }) => ({
    label: displayText(link.label),
    href: displayHref(link.href),
  });
  const dict = getDictSync(locale);
  const landingData = await loadTestLandingData(locale, slug).catch((error) => resolveHeldLandingFailure(error, slug));
  if (landingData === "held-unavailable") {
    const copy = unavailableAssessmentCopy(locale);
    return (
      <main className="mx-auto w-full max-w-3xl px-[var(--fm-container-gutter)] py-16" data-testid="test-landing-held-unavailable">
        <section className="rounded-2xl border border-[var(--fm-border)] bg-white p-8" role="status">
          <h1 className="m-0 font-serif text-2xl font-semibold text-[var(--fm-text)]">{displayText(copy.title)}</h1>
          <p className="mt-3 text-[var(--fm-text-muted)]">{displayText(copy.body)}</p>
          <Link href={withLocale("/tests")} className={buttonVariants({ variant: "outline", className: "mt-6" })}>
            {displayText(copy.back)}
          </Link>
        </section>
      </main>
    );
  }
  if (!landingData) return notFound();
  const { test, lookup, cmsLandingSurface } = landingData;
  const cmsLandingSurfaceContent = resolveTestDetailCmsLandingSurfaceContent(cmsLandingSurface);
  const assessmentLandingUi = getAssessmentLandingUi(test.slug, locale, displayLocale);
  const assessmentEditorialLayout = getAssessmentEditorialLayout(test.slug);
  const landingSurface = normalizeLandingSurface(lookup?.landing_surface_v1 ?? null);
  const localizedTestTitle = resolveTestTitleByLocale(test, locale);
  const langNode = toRecord(toRecord(lookup?.content_i18n_json)[locale]);
  const reportNode = toRecord(toRecord(lookup?.report_summary_i18n_json)[locale]);
  const landingCopy = toStringValue(langNode.landing_copy);
  const flagshipFreeTestCopy = getFlagshipFreeTestCopy(test.scale_code, locale);
  const whenToUse = toStringValue(langNode.when_to_use);
  const audienceItems = parseStringList(langNode.audience);
  const howItWorksItems = parseStringList(langNode.how_it_works);
  const disclaimer =
    cmsLandingSurfaceContent.methodologyBoundaryNote
    || toStringValue(langNode.disclaimer)
    || flagshipFreeTestCopy?.freeBoundary
    || "";
  const reportSummary = toStringValue(reportNode.summary);
  const faqItems = parseFaq(langNode.faq).flatMap((item) => {
    if (isEnneagramScaleCode(test.scale_code)) {
      const zh = locale === "zh";
      const copy = {
        "faq-enneagram-forms": [
          zh ? "九型人格测试怎么作答？需要多久？" : "How do I answer the Enneagram test, and how long does it take?",
          zh ? "105 道题用五点量表作答，约 12 分钟。按每条陈述与你平时表现的符合程度选择。" : "Rate how well each of the 105 statements describes your usual behavior. Most people can set aside about 12 minutes.",
        ],
        "faq-enneagram-answer": [
          zh ? "五个程度选项该怎么选？" : "How should I choose a response on the five-point scale?",
          zh ? "回想一段时间内反复出现的表现，再选与你最接近的程度。某一次特别强烈的经历可以作为参考，同时留意它是否代表平时的自己。" : "Think about patterns that recur over time and choose the response closest to your usual behavior. Consider whether an unusually intense event represents how you typically respond.",
        ],
        "faq-enneagram-free": [
          zh ? "九型人格测试免费吗？" : "Is the Enneagram test free?",
          zh ? "105 题作答和基础结果免费。提交后可查看九型分布与候选类型，完整报告可选付费解锁。" : "The 105-item assessment and basic results are free. You can review the nine-type profile and candidates, with an optional paid full report.",
        ],
      } as const;
      if (item.id && Object.hasOwn(copy, item.id)) {
        const [q, a] = copy[item.id as keyof typeof copy];
        return [{ ...item, q, a }];
      }
      const paragraphs = item.a.split(/\n\s*\n/u).filter((paragraph) => !/\b144\b|FC144/iu.test(paragraph));
      if (item.id === "faq-enneagram-evidence") {
        paragraphs.push(zh ? "这份综述讨论的是已有九型研究。费马 105 题报告用于结合经历观察动机。" : "The review covers previous Enneagram research. Use FermatMind’s 105-item report to reflect on motives in real situations.");
      }
      return /\b144\b|FC144/iu.test(item.q) || !paragraphs.length ? [] : [{ ...item, a: paragraphs.join("\n\n") }];
    }
    if (!isRiasecScaleCode(test.scale_code)) return [item];
    if (item.id === "faq-riasec-forms") return [];
    const paragraphs = item.a.split(/\n\s*\n/u).filter((paragraph) => !/\b140\b/u.test(paragraph));
    return paragraphs.length > 0 && !/\b140\b/u.test(item.q)
      ? [{ ...item, a: paragraphs.join("\n\n") }]
      : [];
  });
  const rollout = resolveScaleRollout({
    scaleCode: test.scale_code as SupportedScaleCode | undefined,
    capabilities: lookup?.capabilities,
    // Public landing rollout is neutral; the take route performs the
    // request-specific eligibility check before the assessment starts.
    identitySeed: null,
    envSnapshot: createScaleRolloutEnvSnapshot(),
  });
  const hasFreeFullReportAuthority = hasFreeFullReportCommercialAuthority(lookup);
  const testDisabled = !rollout.assessmentEnabled;
  const maintenanceRequested = ["1", "true", "yes"].includes(firstQueryValue(query.maintenance).toLowerCase());
  const landingAttributionParams = extractAttributionParamsFromRecord(query);
  const landingSeoCtaContextParams = extractSeoCtaContextParamsFromRecord(query);
  const landingBasePath = withLocale(`/tests/${test.slug}`);
  const landingPath = appendAttributionParamsToHref(landingBasePath, landingAttributionParams);
  const entryBridge = protectedTest(landingBasePath) ? null : <SeoLandingEntry />;
  const landingAttributionPayload = buildTrackingAttributionPayload(landingAttributionParams, {
    landingPath,
    currentPath: landingPath,
  });
  const withAttribution = (href: string) =>
    withoutSeoContext(appendSeoCtaContextParamsToHref(
      appendAttributionParamsToHref(href, landingAttributionParams),
      landingSeoCtaContextParams
    ));
  const buildStartClickTrackingProps = ({
    formCode,
    targetAction,
  }: {
    formCode?: string;
    targetAction: string;
  }): Record<string, string> => buildSeoCtaTrackingPayload({
    locale,
    sourceRouteFamily: "test_detail",
    sourceSlug: test.slug,
    sourcePath: landingPath,
    href: withLocale(`/tests/${test.slug}/take`),
    ctaId: targetAction,
    targetAction,
    targetTestSlug: test.slug,
    formCode,
    scaleCode: test.scale_code,
    attributionPayload: landingAttributionPayload,
  });
  const testDetailAuthority = resolveTestDetailAuthority({
    slug: test.slug,
    hasSeoTitle: toStringValue(lookup?.seo_title).length > 0,
    hasSeoDescription: toStringValue(lookup?.seo_description).length > 0,
    hasOgImage: toStringValue(lookup?.og_image_url).length > 0,
    hasVisibleFaq: faqItems.length > 0,
    hasLandingSurface: landingSurface !== null,
    hasStartTestTarget: Boolean(landingSurface?.startTestTarget),
    hasCtaBundle: Boolean(landingSurface?.ctaBundle.length),
  });
  const startTestHref = withAttribution(
    landingSurface?.startTestTarget || (testDetailAuthority.cta.allowed ? withLocale(`/tests/${test.slug}/take`) : landingBasePath)
  );
  const canRenderStartCta = testDetailAuthority.cta.allowed || Boolean(landingSurface?.startTestTarget);
  const showsMbtiActions = isMbtiScaleCode(test.scale_code);
  const showsBig5Actions = isBig5ScaleCode(test.scale_code);
  const showsEnneagramActions = isEnneagramScaleCode(test.scale_code);
  const showsRiasecActions = isRiasecScaleCode(test.scale_code);
  const showsEqActions = String(test.scale_code ?? "").trim().toUpperCase() === "EQ_60" || test.slug === SCALE_CANONICAL_SLUG_MAP.EQ_60;
  const showsIqActions = isIqScaleCode(test.scale_code) || test.slug === SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN;
  const big5Forms = listBig5FormMetas(lookup?.forms);
  const usesIllustratedLanding = showsMbtiActions || showsBig5Actions || showsEnneagramActions || showsRiasecActions || showsIqActions || showsEqActions;
  const illustratedLandingLabel = showsMbtiActions ? "MBTI" : showsBig5Actions ? (locale === "zh" ? "大五人格" : "Big Five") : showsEnneagramActions ? (locale === "zh" ? "九型人格" : "Enneagram") : showsRiasecActions ? (locale === "zh" ? "霍兰德职业兴趣" : "Holland career interests") : showsIqActions ? (locale === "zh" ? "智商测试" : "IQ test") : (locale === "zh" ? "情商测试" : "EQ test");
  const isSelfUnderstanding = showsMbtiActions || showsBig5Actions || showsEnneagramActions;
  const domainRole = showsMbtiActions ? "primary" : showsBig5Actions ? "primary" : showsEnneagramActions ? "supporting" : null;
  const questionSummary = showsMbtiActions
    ? locale === "zh" ? "36题/144题" : "36Q/144Q"
    : showsBig5Actions
    ? getBig5QuestionSummary(locale, lookup?.forms)
    : showsEnneagramActions
    ? getEnneagramQuestionSummary(displayLocale)
    : showsRiasecActions
    ? getRiasecQuestionSummary(locale)
    : showsIqActions
    ? locale === "zh" ? "52题" : "52Q"
    : `${test.questions_count} ${locale === "zh" ? "题" : "questions"}`;
  const durationSummary = showsMbtiActions
    ? getMbtiDurationSummary(locale)
    : showsBig5Actions
    ? getBig5DurationSummary(locale, lookup?.forms)
    : showsEnneagramActions
    ? getEnneagramDurationSummary(displayLocale)
    : showsRiasecActions
    ? getRiasecDurationSummary(locale)
    : `${test.time_minutes} ${locale === "zh" ? "分钟" : "minutes"}`;
  const showsMentalHealthDisclaimer = isMentalHealthScreeningTest({
    slug: test.slug,
    scaleCode: test.scale_code,
  });
  const showsDepressionVersionActions = [
    "clinical-depression-anxiety-assessment-professional-edition",
    "depression-screening-test-standard-edition",
  ].includes(test.slug);
  const isFlagshipDualVariant = showsMbtiActions || showsBig5Actions;
  const defaultHowItWorksItems = hasFreeFullReportAuthority
    ? [
        locale === "zh"
          ? isFlagshipDualVariant
            ? "先在短版与长版之间选一个更适合你的入口。"
            : "在一次完整会话中完成问卷。"
          : isFlagshipDualVariant
            ? "Choose the shorter or deeper version before you begin."
            : "Complete the questionnaire in one focused sitting.",
        locale === "zh" ? "提交后可查看完整结果报告。" : "Submit answers and review the full result report.",
        locale === "zh"
          ? "结果用于理解与探索，不作保证性结论。"
          : "Use the result for reflection and exploration, not as a guarantee.",
      ]
    : [
        locale === "zh"
          ? isFlagshipDualVariant
            ? "先在短版与长版之间选一个更适合你的入口。"
            : "在一次完整会话中完成问卷。"
          : isFlagshipDualVariant
            ? "Choose the shorter or deeper version before you begin."
            : "Complete the questionnaire in one focused sitting.",
        locale === "zh" ? "提交后立即查看结果摘要。" : "Submit answers and review the generated summary.",
        locale === "zh" ? "可按需解锁完整报告。" : "Optionally unlock the full report for deeper interpretation.",
        locale === "zh"
          ? "免费版包含摘要与核心维度；完整版解锁刻面表、深度解读与行动建议。"
          : "Free includes summary and core domains; full unlocks facet table, deep dive, and action plan.",
      ];
  const mergedFaq: LandingFaq[] = faqItems.length > 0
    ? faqItems
    : testDetailAuthority.faq.allowed
      ? isFlagshipDualVariant
        ? buildFlagshipVariantFaq(
            showsMbtiActions ? "mbti" : "big5",
            locale
          )
        : buildFallbackFaq(localizedTestTitle, test.time_minutes, test.questions_count, locale)
      : [];
  const editorial = usesIllustratedLanding ? parseMbtiEditorial(langNode) : null;
  const mbtiEditorial = showsRiasecActions && editorial ? {
    ...editorial,
    intro: assessmentLandingUi?.heroDescription ?? editorial.intro,
    items: editorial.items.filter((item) => item.id !== "versions" && item.id !== "riasec-enhanced-method"),
    comparison: undefined,
  } : showsEnneagramActions && editorial ? {
    ...editorial,
    intro: assessmentLandingUi?.heroDescription ?? editorial.intro,
    items: editorial.items.filter((item) => item.id !== "versions" && item.id !== "enneagram-forced-scoring")
      .map((item) => ({
        ...item,
        body: item.id === "enneagram-science"
          ? (locale === "zh"
            ? "五点自评按预设权重计分。最高两个候选的差距用于选择报告的解释语气。Hook 等人的系统综述发现，九型研究的信度与效度证据并不一致。"
            : "The five-point self-report uses predefined weights. The gap between the leading candidates helps set the report’s interpretive tone. Hook and colleagues’ systematic review found mixed evidence of reliability and validity for Enneagram measures.")
          : item.body.split(/\n\s*\n/u).filter((paragraph) => !/\b144\b|FC144/iu.test(paragraph)).join("\n\n"),
      })).filter((item) => item.body),
    comparison: undefined,
  } : editorial;
  const continuePublicContentCta = findLandingCta(landingSurface, "continue_public_content");
  const cmsPrimaryCtaLabel = cmsLandingSurfaceContent.primaryCtaLabel;
  const flagshipVariantChoices: FlagshipVariantChoice[] = showsMbtiActions
    ? listCurrentMbtiForms().map((form) => ({
        key: form.formCode,
        label: getMbtiVariantLabel(form.formCode, locale),
        summary: form.formCode === "mbti_36"
          ? traditional ? "時間有限時，先看四組核心偏好。" : locale === "zh"
            ? "时间有限时，先看四组核心偏好。"
            : "Choose this for a first look at the four core preferences."
          : traditional ? "涵蓋更多行為情境。" : locale === "zh"
            ? "覆盖更多行为情境。"
            : "Choose this to explore more situations.",
        href: withAttribution(buildMbtiTakeHref(test.slug, locale, form.formCode)),
        ctaLabel: getFlagshipFreeTestCtaLabel({
          scaleCode: test.scale_code,
          formCode: form.formCode,
          locale,
          fallback: getMbtiStartLabel(form.formCode, locale),
          primaryCtaLabelOverride: cmsPrimaryCtaLabel,
        }),
        testId: `test-detail-landing-cta-${form.formCode}`,
        eventProperties: buildStartClickTrackingProps({
          formCode: form.formCode,
          targetAction: `start_${form.formCode}`,
        }),
      }))
    : showsBig5Actions
      ? big5Forms.map((form) => ({
          key: form.formCode,
          label: getBig5VariantLabel(form.formCode, locale),
          summary: getBig5VariantSummary(form.formCode, locale, lookup?.forms),
          href: withAttribution(buildBig5TakeHref(test.slug, locale)),
          ctaLabel: getFlagshipFreeTestCtaLabel({
            scaleCode: test.scale_code,
            formCode: form.formCode,
            locale,
            fallback: getBig5StartLabel(form.formCode, locale),
            primaryCtaLabelOverride: cmsPrimaryCtaLabel,
          }),
          testId: `test-detail-landing-cta-${form.formCode}`,
          eventProperties: buildStartClickTrackingProps({
            formCode: form.formCode,
            targetAction: `start_${form.formCode}`,
          }),
        }))
      : showsEnneagramActions
        ? listEnneagramFormMetas().map((form) => ({
            key: form.formCode,
            label: getEnneagramVariantLabel(form.formCode, locale),
            summary: getEnneagramVariantSummary(form.formCode, locale),
            // Keep the selected form and forward the same bounded attribution as other assessments.
            href: withAttribution(buildEnneagramTakeHref(test.slug, locale)),
            ctaLabel: getFlagshipFreeTestCtaLabel({
              scaleCode: test.scale_code,
              formCode: form.formCode,
              locale,
              fallback: getEnneagramStartLabel(form.formCode, locale),
              primaryCtaLabelOverride: cmsPrimaryCtaLabel,
            }),
            testId: `test-detail-landing-cta-${form.formCode}`,
            eventProperties: buildStartClickTrackingProps({
              formCode: form.formCode,
              targetAction: `start_${form.formCode}`,
            }),
          }))
        : showsRiasecActions
          ? listPublicRiasecFormMetas(lookup?.forms).map((form) => ({
              key: form.formCode,
              label: getRiasecVariantLabel(form.formCode, locale),
              summary: getRiasecVariantSummary(form.formCode, locale),
              href: withAttribution(buildRiasecTakeHref(test.slug, locale, form.formCode)),
              ctaLabel: getFlagshipFreeTestCtaLabel({
                scaleCode: test.scale_code,
                formCode: form.formCode,
                locale,
                fallback: getRiasecStartLabel(form.formCode, locale),
                primaryCtaLabelOverride: cmsPrimaryCtaLabel,
              }),
              testId: `test-detail-landing-cta-${form.formCode}`,
              eventProperties: buildStartClickTrackingProps({
                formCode: form.formCode,
                targetAction: `start_${form.formCode}`,
              }),
            }))
      : [];
  const depressionVersionChoices: FlagshipVariantChoice[] = showsDepressionVersionActions
    ? [
        {
          key: "clinical_combo_68",
          label: locale === "zh" ? "抑郁焦虑综合检测【学术专业版】" : "Clinical depression & anxiety assessment",
          summary:
            locale === "zh"
              ? "68 题，约 12 分钟，同时查看抑郁与焦虑两个维度，并获得更完整的近期状态参考。"
              : "68 items, about 12 minutes, with a fuller recent-state reference across depression and anxiety.",
          href: withAttribution(withLocale("/tests/clinical-depression-anxiety-assessment-professional-edition/take")),
          ctaLabel: locale === "zh" ? "开始学术专业版" : "Start professional version",
          testId: "test-detail-landing-cta-clinical-combo-68",
          eventProperties: buildStartClickTrackingProps({
            targetAction: "start_clinical_combo_68",
          }),
        },
        {
          key: "depression_standard_20",
          label: locale === "zh" ? "抑郁症测试【标准版】" : "Depression screening test (Standard)",
          summary:
            locale === "zh"
              ? "20 题，约 5 分钟，快速了解近期情绪低落、兴趣下降与状态波动是否值得进一步关注。"
              : "20 items, about 5 minutes, for a faster screen of recent low mood, loss of interest, and state changes.",
          href: withAttribution(withLocale("/tests/depression-screening-test-standard-edition/take")),
          ctaLabel: locale === "zh" ? "开始标准版" : "Start standard version",
          testId: "test-detail-landing-cta-depression-standard-20",
          eventProperties: buildStartClickTrackingProps({
            targetAction: "start_depression_standard_20",
          }),
        },
      ]
    : [];
  const iqBankChoices: IqBankLandingChoiceWithTracking[] = showsIqActions
    ? getIqBankLandingChoices({
        locale,
        takeHref: startTestHref,
      }).map((choice) => ({
        ...choice,
        eventProperties: choice.href
          ? buildStartClickTrackingProps({
              formCode: choice.formCode,
              targetAction: choice.targetAction,
            })
          : undefined,
      }))
    : [];
  const preferredMbtiForm = displayLocale === "zh" ? DEFAULT_MBTI_FORM_CODE : "mbti_36";
  const mbtiPrimaryChoice = showsMbtiActions
    ? flagshipVariantChoices.find((choice) => choice.key === preferredMbtiForm) ?? flagshipVariantChoices[0] ?? null
    : null;
  const mbtiSecondaryChoice = showsMbtiActions
    ? flagshipVariantChoices.find((choice) => choice.key !== (mbtiPrimaryChoice?.key ?? DEFAULT_MBTI_FORM_CODE)) ?? null
    : null;
  const mbtiLandingPath = landingBasePath;
  const mbtiPrimaryHref = mbtiPrimaryChoice
    ? buildMbtiEntryHref({
        locale,
        testSlug: test.slug,
        formCode: mbtiPrimaryChoice.key,
        entrySurface: "mbti_test_landing",
        sourcePageType: "test_landing",
        targetAction: "start_mbti_test_primary",
        sourcePath: mbtiLandingPath,
        attributionParams: landingAttributionParams,
      })
    : null;
  const mbtiSecondaryHref = mbtiSecondaryChoice
    ? buildMbtiEntryHref({
        locale,
        testSlug: test.slug,
        formCode: mbtiSecondaryChoice.key,
        entrySurface: "mbti_test_landing",
        sourcePageType: "test_landing",
        targetAction: "start_mbti_test_secondary",
        sourcePath: mbtiLandingPath,
        attributionParams: landingAttributionParams,
      })
    : null;
  const mbtiEntryViewTrackingProps = showsMbtiActions
    ? buildMbtiEntryTrackingPayload({
        locale,
        testSlug: test.slug,
        formCode: mbtiPrimaryChoice?.key ?? DEFAULT_MBTI_FORM_CODE,
        entrySurface: "mbti_test_landing",
        sourcePageType: "test_landing",
        targetAction: "entry_view",
        sourcePath: mbtiLandingPath,
        attributionPayload: landingAttributionPayload,
      })
    : null;
  const mbtiPrimaryClickTrackingProps = mbtiPrimaryChoice
    ? buildMbtiEntryTrackingPayload({
        locale,
        testSlug: test.slug,
        formCode: mbtiPrimaryChoice.key,
        entrySurface: "mbti_test_landing",
        sourcePageType: "test_landing",
        targetAction: "start_mbti_test_primary",
        sourcePath: mbtiLandingPath,
        attributionPayload: landingAttributionPayload,
      })
    : null;
  const mbtiSecondaryClickTrackingProps = mbtiSecondaryChoice
    ? buildMbtiEntryTrackingPayload({
        locale,
        testSlug: test.slug,
        formCode: mbtiSecondaryChoice.key,
        entrySurface: "mbti_test_landing",
        sourcePageType: "test_landing",
        targetAction: "start_mbti_test_secondary",
        sourcePath: mbtiLandingPath,
        attributionPayload: landingAttributionPayload,
      })
    : null;
  const mbtiEntryVariantChoices: FlagshipVariantChoice[] = [
    ...(mbtiPrimaryChoice && mbtiPrimaryHref
      ? [{
          ...mbtiPrimaryChoice,
          href: mbtiPrimaryHref,
          testId: "mbti-landing-primary-cta",
          eventProperties: mbtiPrimaryClickTrackingProps ?? mbtiPrimaryChoice.eventProperties,
        }]
      : []),
    ...(mbtiSecondaryChoice && mbtiSecondaryHref
      ? [{
          ...mbtiSecondaryChoice,
          href: mbtiSecondaryHref,
          testId: "mbti-landing-secondary-cta",
          eventProperties: mbtiSecondaryClickTrackingProps ?? mbtiSecondaryChoice.eventProperties,
        }]
      : []),
  ];
  const eqVariantChoices: FlagshipVariantChoice[] = showsEqActions && canRenderStartCta
    ? [
        {
          key: "eq_60",
          label: locale === "zh" ? "EQ 60Q · 情绪智力档案" : "EQ 60Q · Emotional intelligence profile",
          summary:
            locale === "zh"
              ? "约 10 分钟，了解情绪觉察、调节、共情与人际沟通倾向。"
              : "About 10 minutes to review emotional awareness, regulation, empathy, and communication patterns.",
          href: startTestHref,
          ctaLabel: cmsPrimaryCtaLabel || getFreeTestStartLabel({
            locale,
            scaleCode: test.scale_code,
            slug: test.slug,
            title: localizedTestTitle,
            fallback: locale === "zh" ? "开始情商免费测试" : "Start the free EQ test",
          }),
          testId: "test-detail-landing-cta-eq-60",
          eventProperties: buildStartClickTrackingProps({ targetAction: "start_test" }),
        },
      ]
    : [];

  const packId = toStringValue(lookup?.pack_id) || test.scale_code || "BIG5_OCEAN";
  const dirVersion = toStringValue(lookup?.dir_version);
  const contentPackageVersion = toStringValue(lookup?.content_package_version);
  const manifestHash = await computeManifestHash({
    manifestHash: toStringValue(lookup?.manifest_hash) || null,
    packId,
    dirVersion: dirVersion || null,
    contentPackageVersion: contentPackageVersion || null,
  });

  const landingTrackingProps = {
    ...landingAttributionPayload,
    slug: test.slug,
    locale,
    scale_code: test.scale_code || "BIG5_OCEAN",
    pack_version: contentPackageVersion || dirVersion || packId,
    manifest_hash: manifestHash,
    norms_version: toStringValue(lookup?.norms_version) || "unavailable",
    quality_level: toStringValue(lookup?.quality_level) || "unrated",
    locked: true,
    variant: "free",
    sku_id: "",
    ...(mbtiEntryViewTrackingProps ?? {}),
  };

  const cardSpec = resolveCardSpec({
    slug: test.slug,
    scale_code: test.scale_code,
    card_visual: test.card_visual,
    card_tone: test.card_tone,
    card_seed: test.card_seed,
    card_density: test.card_density,
  });
  const landingRating =
    typeof test.highlight_rating === "number" ? Math.max(0, Math.min(5, Math.round(test.highlight_rating))) : null;
  const detailLensCopy = getDetailPageLensCopy(test.scale_code, locale);
  const trioDetailCopy = displayLocale === "zh" ? getZhTrioDetailCopy(test.slug) : undefined;
  const resolvedSeoTitle =
    trioDetailCopy?.seoTitle
    || assessmentLandingUi?.seoTitle
    || assessmentLandingUi?.title
    || cmsLandingSurfaceContent.seoTitle
    || toStringValue(lookup?.seo_title)
    || flagshipFreeTestCopy?.seoTitle
    || (testDetailAuthority.metadata.allowed ? localizedTestTitle : test.slug);
  const resolvedSeoDescription =
    trioDetailCopy?.seoDescription
    || assessmentLandingUi?.seoDescription
    || cmsLandingSurfaceContent.seoDescription
    || toStringValue(lookup?.seo_description)
    || (testDetailAuthority.metadata.allowed ? test.description : "");
  const entryTitle = assessmentLandingUi?.title || "";
  const entryLabels = assessmentLandingUi?.entryLabels ?? {};
  const withEntryLabels = <T extends { key: string; label: string }>(choices: T[]): T[] =>
    choices.map((choice) => ({ ...choice, label: toStringValue(entryLabels[choice.key]) || choice.label }));
  const heroTitle = entryTitle || cmsLandingSurfaceContent.heroTitle || flagshipFreeTestCopy?.h1 || localizedTestTitle;
  const heroCopy = cmsLandingSurfaceContent.heroCopy || landingCopy || test.description;
  const heroTitleDisplay = formatCardTitleForUi({
    title: heroTitle,
    slug: test.slug,
    locale,
    surface: "tests_detail_hero",
  });
  const heroHeadingTitle = entryTitle || cmsLandingSurfaceContent.heroTitle || heroTitleDisplay.plain;
  const relatedArticles = usesIllustratedLanding ? [] : await fetchRelatedArticles(test.slug, locale);
  const iqSeoRampAuthority = await getIqSeoRampAuthorityForLocale(locale);
  const canonicalPath = localizedPath(`/tests/${test.slug}`, locale);
  const softwareApplicationName = heroTitle;
  const softwareApplicationDescription = heroCopy;
  const softwareApplicationFeatureList = uniqueVisibleFeatureList([
    questionSummary,
    durationSummary,
    ...withEntryLabels(flagshipVariantChoices).map((choice) => choice.label),
  ]);
  const softwareApplicationClaimText = [
    softwareApplicationName,
    softwareApplicationDescription,
    ...softwareApplicationFeatureList,
  ].join(" ");
  const iqLaunchSeoGuard = resolveIqLaunchSeoGuard({
    slug: test.slug,
    scaleCode: test.scale_code,
    hasSeoTitle: toStringValue(lookup?.seo_title).length > 0,
    hasSeoDescription: toStringValue(lookup?.seo_description).length > 0,
    title: softwareApplicationName,
    description: softwareApplicationDescription,
    featureList: softwareApplicationFeatureList,
    seoRampAuthority: iqSeoRampAuthority,
  });
  const softwareApplicationJsonLd =
    test.is_public !== false &&
    test.is_active !== false &&
    lookup?.is_indexable !== false &&
    !testDetailAuthority.shouldNoindexMissingMetadataAuthority &&
    canonicalPath.length > 0 &&
    softwareApplicationName.length > 0 &&
    softwareApplicationDescription.length > 0 &&
    !iqLaunchSeoGuard.blocksSoftwareApplicationSchema &&
    !hasUnsafeIqLaunchClaim(softwareApplicationClaimText) &&
    (isSoftwareApplicationSchemaScaleEligible({ slug: test.slug, scaleCode: test.scale_code }) ||
      iqLaunchSeoGuard.jsonLdExpansionAllowed) &&
    !hasBlockedSoftwareApplicationClaim(softwareApplicationClaimText)
      ? buildTestSoftwareAppJsonLd({
          path: canonicalPath,
          name: softwareApplicationName,
          description: softwareApplicationDescription,
          locale,
          minutes: showsBig5Actions
            ? big5Forms.find((form) => form.formCode === DEFAULT_BIG5_FORM_CODE)?.estimatedMinutes ?? 15
            : test.time_minutes,
          featureList: softwareApplicationFeatureList,
        })
      : null;
  const webPageJsonLd = buildWebPageJsonLd({
    path: canonicalPath,
    title: resolvedSeoTitle,
    description: resolvedSeoDescription,
    locale,
  });
  const illustratedBreadcrumb = [
    { name: displayText(locale === "zh" ? "首页" : "Home"), path: withLocale("/") },
    { name: displayText(locale === "zh" ? "测试" : "Tests"), path: withLocale("/tests") },
    { name: displayText(illustratedLandingLabel), path: withLocale(`/tests/${test.slug}`) },
  ];
  const showTraditionalMbtiBreadcrumb = traditional && showsMbtiActions &&
    test.slug === MBTI_ENTRY_TEST_SLUG && test.is_public !== false &&
    test.is_active !== false && lookup?.is_indexable !== false &&
    !testDetailAuthority.shouldNoindexMissingMetadataAuthority;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(traditional ? illustratedBreadcrumb : [
    { name: locale === "zh" ? "首页" : "Home", path: trioDetailCopy || (locale === "zh" && test.slug === SCALE_CANONICAL_SLUG_MAP.RIASEC) ? "/" : locale === "zh" ? "/zh" : "/en" },
    { name: locale === "zh" ? "测评" : "Tests", path: locale === "zh" ? "/zh/tests" : "/en/tests" },
    { name: localizedTestTitle, path: canonicalPath },
  ]);
  const trioKind = displayLocale === "zh" ? findTrioKind(test.slug) : null;
  const iqFivePreview = process.env.NODE_ENV === "development" && trioKind === "iq" && query.preview === "iq-five";
  const isIqLanding = findTrioKind(test.slug) === "iq";
  const useIqAnLanding = isIqLanding && !iqFivePreview;
  const iqCopy = isIqLanding ? iqAnMetadataCopy(displayLocale) : null;
  const iqQuizJsonLd = iqCopy && test.is_public !== false && test.is_active !== false && !testDisabled ? {
    "@context": "https://schema.org",
    "@type": "Quiz",
    url: new URL(assessmentDisplayPath(`/tests/${test.slug}`, displayLocale, locale), getSiteUrlOrThrow()).href,
    name: iqCopy.title,
    description: iqCopy.summary,
    inLanguage: iqCopy.lang,
    numberOfQuestions: 52,
  } : null;
  const trioFaq: LandingFaq[] | null = useIqAnLanding ? localizedIqAnFaq(displayLocale) : iqFivePreview ? iqFivePreviewFaq : trioKind && (testDetailAuthority.faq.allowed || faqItems.length > 0)
    ? trioKind === "enneagram" ? enneagramLanding.zh.faq.map(({question:q,answer:a})=>({q,a}))
    : trioProfiles[trioKind].faq.map(([q, a]) => ({ q, a }))
    : null;
  const trioFaqJsonLd = trioFaq?.length ? buildFAQPageJsonLd(trioFaq.map(({ q, a }) => ({ question: q, answer: a }))) : null;
  const faqJsonLd =
    mergedFaq.length > 0
      ? buildFAQPageJsonLd(
          mergedFaq.map((item) => ({
            question: item.q,
            answer: item.a,
          }))
        )
      : null;

  const assessmentHowItWorks = (<Card id="how-it-works">
            <CardHeader>
              <CardTitle>{showsMbtiActions ? (locale === "zh" ? "如何完成测试" : "How it works") : (locale === "zh" ? "你将获得什么" : "What to expect")}</CardTitle>
              {showsMbtiActions ? <p className={previewStyles.versionNote}>{locale === "zh" ? "以下介绍以默认版本为例，题量与用时以所选版本为准。" : "The overview describes the default version. Question count and time depend on your selection."}</p> : null}
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-slate-600">
              {(howItWorksItems.length > 0
                ? howItWorksItems
                : defaultHowItWorksItems).map((item, index) => (
                <p key={`${index}-${item}`}>{index + 1}. {item}</p>
              ))}
            </CardContent>
          </Card>);
  const assessmentAudience = (<CiteableSection
            id="when-to-use"
            title={locale === "zh" ? "何时使用这份测评" : "When to use this assessment"}
            className="rounded-2xl border border-[var(--fm-border)] bg-[var(--fm-surface)] p-5 shadow-[var(--fm-shadow-sm)]"
          >
            <p className="m-0 text-sm text-slate-600">
              {whenToUse || detailLensCopy.whenToUseBody}
            </p>
            {audienceItems.length > 0 ? (
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {audienceItems.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </CiteableSection>);

  const displayFaq = traditional ? mergedFaq.map((item) => ({
    ...item,
    q: displayText(item.q),
    a: displayText(item.a),
    references: item.references?.map(displayLink),
    related_links: item.related_links?.map(displayLink),
  })) : mergedFaq;
  const displayEditorial = traditional && mbtiEditorial ? {
    ...mbtiEditorial,
    title: displayText(mbtiEditorial.title),
    intro: displayText(mbtiEditorial.intro),
    items: mbtiEditorial.items.map((item) => ({
      ...item,
      title: displayText(item.title),
      body: displayText(item.body),
      link: item.link ? displayLink(item.link) : undefined,
    })),
    comparison: mbtiEditorial.comparison ? {
      caption: displayText(mbtiEditorial.comparison.caption),
      note: displayText(mbtiEditorial.comparison.note),
      columns: mbtiEditorial.comparison.columns.map(displayText),
      rows: mbtiEditorial.comparison.rows.map((row) => row.map(displayText)),
    } : undefined,
  } : mbtiEditorial;

  const enneagramEntry = trioKind === "enneagram" && !testDisabled && canRenderStartCta
    ? flagshipVariantChoices.find(choice=>choice.key===DEFAULT_ENNEAGRAM_FORM_CODE) : undefined;

  const displayChoices = <T extends { key: string; label: string; href: string | null }>(choices: T[]): T[] => {
    const labelled = withEntryLabels(choices);
    if (!traditional) return labelled;
    return labelled.map((choice) => ({
      ...choice,
      label: assessmentLandingUi?.traditionalEntryLabels[choice.key] ?? displayText(choice.label),
      ...("summary" in choice && typeof choice.summary === "string" ? { summary: displayText(choice.summary) } : {}),
      href: choice.href === null ? null : displayHref(choice.href),
    }));
  };
  const heroDescription = assessmentLandingUi?.heroDescription ?? (traditional ? heroCopy : undefined);
  const isMbtiLanding = test.slug === MBTI_ENTRY_TEST_SLUG;
  const showScoredReportInHero = isMbtiLanding && displayLocale !== "zh-TW";
  const coreHub = test.slug === SCALE_CANONICAL_SLUG_MAP.MBTI ? "mbti"
    : test.slug === SCALE_CANONICAL_SLUG_MAP.RIASEC ? "holland" : null;
  const coreSchemaAllowed = !!coreHub && test.is_public !== false && test.is_active !== false &&
    lookup?.is_indexable !== false && !testDetailAuthority.shouldNoindexMissingMetadataAuthority;
  const focusedKind = findTrioKind(test.slug);
  // The Taiwan Trio profiles already supply native method copy. Using the
  // registry supplement here would translate Mainland text a second time.
  const useRegistrySupplement = !(traditional && focusedKind);
  const supplementalEditorial = displayEditorial && focusedKind && !traditional
    ? reviseTrioPublishedDetails(displayEditorial, focusedKind, locale)
    : displayEditorial;
  const supplementalCopy = displayLocale === "zh" && focusedKind ? spaceTrioChineseCopy(landingCopy) : displayText(landingCopy);
  const supplementalHref = (href: string) => focusedKind === "iq" && !traditional && href === `/${locale}/tests/${test.slug}/take`
    ? appendQuery(href, {form: IQ_MIXED_52_BANK_ID})
    : displayHref(href);
  const publishedDetails = useRegistrySupplement && !showsIqActions && (landingCopy || supplementalEditorial) ? (
    <details className="mx-auto my-6 w-full max-w-4xl rounded-xl border border-slate-200 px-4" data-testid="assessment-published-details">
      <summary className="min-h-11 cursor-pointer content-center font-semibold">
        {displayLocale === "en" ? "Additional assessment details" : traditional ? "補充測驗說明" : "补充测评说明"}
      </summary>
      {supplementalCopy ? <p className="mb-4 leading-relaxed">{supplementalCopy}</p> : null}
      {supplementalEditorial ? <MbtiWhyChoose content={supplementalEditorial} locale={displayLocale}
        richBody={showsIqActions} destination={supplementalHref} /> : null}
    </details>
  ) : null;
  const big5Start = trioKind === "big5" && canRenderStartCta && !testDisabled
    ? flagshipVariantChoices.find(choice => choice.key === DEFAULT_BIG5_FORM_CODE) : undefined;
  const localizedKind = assessmentLandingKind(test.slug);
  if (MbtiLanding && isMbtiLanding && hasFreeFullReportAuthority && showsMbtiActions) {
    return <main data-assessment-editorial="mbti" data-test-landing-read-source={landingData.source}
      data-test-landing-cms-source={landingData.cmsSource}>
      {entryBridge}
      <AnalyticsPageViewTracker eventName="landing_view" properties={landingTrackingProps} />
      <MbtiLanding lang={displayLocale} schemaAllowed={coreSchemaAllowed}
        choices={canRenderStartCta && !testDisabled ? mbtiEntryVariantChoices : []} />
    </main>;
  }
  if (useIqAnLanding) {
    const start = !testDisabled && canRenderStartCta ? displayChoices(iqBankChoices)[0] : undefined;
    return <main data-test-landing-read-source={landingData.source}>
      {entryBridge}
      <AnalyticsPageViewTracker eventName="landing_view" properties={landingTrackingProps} />
      <JsonLd id={`test-faq-${test.slug}`} data={trioFaqJsonLd} />
      {iqQuizJsonLd && <JsonLd id="iq-an-quiz" data={iqQuizJsonLd} />}
      <IqAnLanding takeHref={start?.href ?? null} locale={displayLocale} />
    </main>;
  }
  if (coreHub === "holland") {
    const choices = displayLocale === "zh" ? flagshipVariantChoices : displayChoices(flagshipVariantChoices);
    const start = canRenderStartCta && !testDisabled
      ? choices.find(({ key }) => key === DEFAULT_RIASEC_FORM_CODE)
      : undefined;
    const faq = hollandEditorialFaq(displayLocale);
    const profile = displayLocale !== "zh" ? getLocalizedLanding(displayLocale, "holland") : null;
    return <main data-holland-landing="true" data-test-landing-read-source={landingData.source}
      data-test-landing-cms-source={landingData.cmsSource}>
      {profile && displayLocale !== "zh" ? coreSchemaAllowed && <LocalizedAssessmentSchema kind="holland"
        locale={displayLocale} profile={{ ...profile, faq: faq.map(({ question, answer }) => [question, answer] as const) }}
        hasEntry={Boolean(start?.href)} /> : <>
        <JsonLd id={`test-webpage-${test.slug}`} data={webPageJsonLd} />
        {coreSchemaAllowed && <>
          <JsonLd id={`test-breadcrumb-${test.slug}`} data={breadcrumbJsonLd} />
          <CoreAssessmentSchema hub="holland" locale="zh" name={heroHeadingTitle} description={heroDescription || heroCopy} />
          <FlagshipFaqSchema id={`test-faq-${test.slug}`} faq={faq} />
        </>}
      </>}
      {entryBridge}
      <AnalyticsPageViewTracker eventName="landing_view" properties={landingTrackingProps} />
      {/* The flagship chapters already cover the published supplement. */}
      <HollandFlagshipLanding start={start} copy={hollandLandingContent[displayLocale]} />
    </main>;
  }
  if (displayLocale !== "zh" && localizedKind) {
    const profile = getLocalizedLanding(displayLocale, localizedKind);
    const choices = localizedKind === "iq" ? iqBankChoices
      : localizedKind === "eq" ? eqVariantChoices
      : localizedKind === "mbti" && mbtiEntryVariantChoices.length ? mbtiEntryVariantChoices
      : flagshipVariantChoices;
    const entries = testDisabled || !canRenderStartCta ? [] : displayChoices([...choices]);
    if (localizedKind === "eq" && (displayLocale === "en" || displayLocale === "zh-TW")) {
      const start = entries[0];
      const faq = eqEditions[displayLocale].faq;
      const indexable = test.is_public !== false && test.is_active !== false && lookup?.is_indexable !== false
        && !testDetailAuthority.shouldNoindexMissingMetadataAuthority;
      return <main data-test-landing-read-source={landingData.source} data-test-landing-cms-source={landingData.cmsSource}>
        {indexable && <LocalizedAssessmentSchema kind="eq" locale={displayLocale}
          profile={{ ...profile, faq: faq.map(({ question, answer }) => [question, answer] as const) }}
          hasEntry={Boolean(start?.href)} />}
        {entryBridge}
        <AnalyticsPageViewTracker eventName="landing_view" properties={landingTrackingProps} />
        <EqFlagshipLanding locale={displayLocale} faqAllowed={false} primaryCta={{
          href: start?.href ?? null, label: displayLocale === "en" ? "Start free EQ test" : "免費開始 60 題測驗",
          testId: start?.testId, eventProperties: start?.eventProperties ?? {},
          unavailableLabel: displayLocale === "en" ? "Temporarily unavailable" : "暫時無法開始",
        }} />
      </main>;
    }
    if (findTrioKind(test.slug) === "big5" && (displayLocale === "en" || displayLocale === "zh-TW")) {
      const LocalBig5 = big5Localized[displayLocale];
      const start = entries.find(choice => choice.key === DEFAULT_BIG5_FORM_CODE);
      return <main data-test-landing-read-source={landingData.source} data-test-landing-cms-source={landingData.cmsSource}>
        {entryBridge}
        <AnalyticsPageViewTracker eventName="landing_view" properties={landingTrackingProps} />
        <LocalBig5 faqAllowed={test.is_public !== false && test.is_active !== false && lookup?.is_indexable !== false
          && !testDetailAuthority.shouldNoindexMissingMetadataAuthority} primaryCta={{
          href: start?.href ?? null, label: displayLocale === "en" ? "Start free test" : "免費開始 90 題測驗",
          testId: start?.testId, eventProperties: start?.eventProperties ?? {}, unavailableLabel: displayLocale === "en" ? "Temporarily unavailable" : "暫時無法開始",
        }}/>
      </main>;
    }
    if (localizedKind === "enneagram") {
      const entry = entries.find(choice => choice.key === DEFAULT_ENNEAGRAM_FORM_CODE);
      const faq = enneagramLanding[displayLocale].faq;
      const indexable = test.is_public !== false && test.is_active !== false && lookup?.is_indexable !== false
        && !testDetailAuthority.shouldNoindexMissingMetadataAuthority;
      return <main data-test-landing-read-source={landingData.source} data-test-landing-cms-source={landingData.cmsSource}>
        {entryBridge}
        <AnalyticsPageViewTracker eventName="landing_view" properties={landingTrackingProps} />
        {indexable && <LocalizedAssessmentSchema kind="enneagram" locale={displayLocale}
          profile={{ ...profile, faq: faq.map(({ question, answer }) => [question, answer] as const) }}
          hasEntry={Boolean(entry?.href)} />}
        <EnneagramFlagshipLanding locale={displayLocale} primaryCta={{
          href: entry?.href ?? null,
          label: profile.startLabel ?? (traditional ? "免費開始測驗" : "Start the free test"),
          unavailableLabel: traditional ? "目前暫時無法作答" : "Currently unavailable",
          testId: entry?.testId,
          eventProperties: entry?.eventProperties ?? {},
          prefetch: false,
        }} />
      </main>;
    }
    const mbtiFullReportNote = displayLocale === "en"
      ? " The complete four-chapter web report is free to read in the browser where you take the test."
      : "完整四章網頁報告可在作答的瀏覽器免費查看。";
    const visibleProfile = localizedKind === "mbti" && hasFreeFullReportAuthority
      ? {...profile, intro: profile.intro + mbtiFullReportNote}
      : profile;
    return <main data-test-landing-read-source={landingData.source} data-test-landing-cms-source={landingData.cmsSource}>
      {entryBridge}
      <AnalyticsPageViewTracker eventName="landing_view" properties={landingTrackingProps} />
      <LocalizedAssessmentLanding kind={localizedKind} locale={displayLocale} entries={entries} profile={visibleProfile}
        indexable={test.is_public !== false && test.is_active !== false && lookup?.is_indexable !== false
          && !testDetailAuthority.shouldNoindexMissingMetadataAuthority}>
        {publishedDetails}
      </LocalizedAssessmentLanding>
      {localizedKind==="mbti" && <CognitiveRecommendation locale={displayLocale}/>}
    </main>;
  }

  if (displayLocale === "zh" && isMbtiLanding) {
    const faq = mbtiLandingFaq(hasFreeFullReportAuthority);
    const choices = canRenderStartCta && !testDisabled
      ? displayChoices(mbtiEntryVariantChoices.length > 0 ? mbtiEntryVariantChoices : flagshipVariantChoices)
      : [];
    return <main data-assessment-editorial="mbti" data-test-landing-read-source={landingData.source}
      data-test-landing-cms-source={landingData.cmsSource}>
      <JsonLd id={`test-webpage-${test.slug}`} data={webPageJsonLd} />
      {coreSchemaAllowed ? <>
        <JsonLd id={`test-breadcrumb-${test.slug}`} data={breadcrumbJsonLd} />
        <CoreAssessmentSchema hub="mbti" locale={displayLocale} name={mbtiLandingTitle} description={heroDescription || heroCopy} />
        <JsonLd id={`test-faq-${test.slug}`} data={buildFAQPageJsonLd(faq)} />
      </> : null}
      {entryBridge}
      <AnalyticsPageViewTracker eventName="landing_view" properties={landingTrackingProps} />
      <AssessmentEditorialLanding profile="mbti" choices={choices} faq={faq} fullMbtiReport={hasFreeFullReportAuthority}
        mbtiSample={await loadMbtiLandingPublicSample()} />
      <CognitiveRecommendation locale={displayLocale}/>
      {publishedDetails}
    </main>;
  }




  return (
    <main
      className={trioKind ? undefined : usesIllustratedLanding ? previewStyles.page : "mx-auto w-full max-w-6xl px-[var(--fm-container-gutter)] pb-[var(--fm-space-30)] pt-12 lg:pb-12"}
      data-test-landing-read-source={landingData.source}
      data-test-landing-cms-source={landingData.cmsSource}
      {...(isSelfUnderstanding ? {
        "data-domain-id": "self_understanding",
        "data-domain-role": domainRole,
        "data-domain-envelope-state": "metadata_only",
      } : {})}
    >
      {!traditional ? <JsonLd id={`test-webpage-${test.slug}`} data={webPageJsonLd} /> : null}
      {(!traditional || showTraditionalMbtiBreadcrumb) ? <JsonLd id={`test-breadcrumb-${test.slug}`} data={breadcrumbJsonLd} /> : null}
      {!traditional && softwareApplicationJsonLd ? (
        <JsonLd id={`test-software-application-${test.slug}`} data={softwareApplicationJsonLd} />
      ) : null}
      {entryBridge}
      <AnalyticsPageViewTracker eventName="landing_view" properties={landingTrackingProps} />

      {trioKind === "eq" ? <EqFlagshipLanding faqAllowed={Boolean(trioFaqJsonLd)} primaryCta={{
        href: !testDisabled && canRenderStartCta ? eqVariantChoices[0]?.href ?? null : null,
        label: "免费开始 60 题测试", unavailableLabel: "暂时无法开始",
        testId: eqVariantChoices[0]?.testId, eventProperties: eqVariantChoices[0]?.eventProperties ?? {},
      }}/> : trioKind === "big5" ? <Big5FlagshipLanding faqAllowed={Boolean(trioFaqJsonLd)} primaryCta={{
        href: big5Start?.href ?? null, label: "免费开始 90 题测试",
        testId: big5Start?.testId, eventProperties: big5Start?.eventProperties ?? {}, unavailableLabel: "暂时无法开始",
      }}/> : trioKind ? <>
        {trioFaqJsonLd && <JsonLd id={`test-faq-${test.slug}`} data={trioFaqJsonLd} />}
        {iqFivePreview && <JsonLd id="iq-five-quiz" data={{
          "@context": "https://schema.org", "@type": "Quiz", name: "免费在线智商测试（IQ）52 题",
          inLanguage: "zh-CN", numberOfQuestions: 52, description: iqFiveHeroDescription + iqFiveHeroResult,
          url: "https://fermatmind.com/zh/tests/iq-test-intelligence-quotient-assessment",
        }} />}
        {trioKind === "enneagram" ? <EnneagramFlagshipLanding primaryCta={{
          href: enneagramEntry?.href ?? null, label: trioProfiles.enneagram.startLabel ?? "免费开始 105 题九型人格测试",
          unavailableLabel: "当前暂不可开答", testId: enneagramEntry?.testId,
          eventProperties: enneagramEntry?.eventProperties ?? {}, prefetch:false,
        }}/> : <TrioLanding
          kind={trioKind}
          title={iqFivePreview ? "免费在线智商测试（IQ）52 题" : trioDetailCopy?.h1 ?? heroHeadingTitle}
          entries={testDisabled || !canRenderStartCta ? [] : displayChoices([...(trioKind === "iq" ? iqBankChoices : flagshipVariantChoices)])}
          faq={trioFaq ?? []}
          iqFivePreview={iqFivePreview}
          additional={publishedDetails}
        />}
      </> : <>
      {!traditional && faqJsonLd ? <JsonLd id={`test-faq-${test.slug}`} data={faqJsonLd} /> : null}
      {usesIllustratedLanding ? (
        <nav className={previewStyles.breadcrumb} aria-label={traditional ? "導覽路徑" : locale === "zh" ? "面包屑" : "Breadcrumb"}>
          <Link href={illustratedBreadcrumb[0].path}>{illustratedBreadcrumb[0].name}</Link>
          <span>/</span>
          <Link href={illustratedBreadcrumb[1].path}>{illustratedBreadcrumb[1].name}</Link>
          <span>/</span>
          <span>{illustratedBreadcrumb[2].name}</span>
        </nav>
      ) : null}
      <div className={usesIllustratedLanding ? previewStyles.layout : "grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]"}>
        <div className={usesIllustratedLanding ? previewStyles.content : "space-y-6"}>
          {showsMbtiActions ? <><MbtiLandingIntro
            locale={displayLocale}
            title={displayText(heroHeadingTitle)}
            description={heroDescription ? displayText(heroDescription) : undefined}
            heroArtwork={assessmentLandingUi?.heroArtwork}
            choices={displayChoices(mbtiEntryVariantChoices.length > 0 ? mbtiEntryVariantChoices : flagshipVariantChoices)}
            disabled={testDisabled || !canRenderStartCta}
            showScoredReportLink={showScoredReportInHero}
          />
            {test.slug === MBTI_ENTRY_TEST_SLUG ? (
              <MbtiReportAccessSummary
                locale={displayLocale}
                freeFullReport={hasFreeFullReportAuthority}
                cmsCopy={traditional ? undefined : cmsLandingSurfaceContent.heroCopy}
                showSampleLink={!showScoredReportInHero}
              />
            ) : null}
            <MbtiPricingNotice locale={displayLocale} />
          </> : usesIllustratedLanding ? <AssessmentLandingIntro
            locale={displayLocale}
            title={displayText(heroHeadingTitle)}
            heroArtwork={assessmentLandingUi?.heroArtwork}
            description={heroDescription ? displayText(heroDescription) : undefined}
            choices={displayChoices([...(showsIqActions ? iqBankChoices : showsEqActions ? eqVariantChoices : flagshipVariantChoices)])}
            disabled={testDisabled || !canRenderStartCta}
            showChoiceSummaries={showsEnneagramActions || showsRiasecActions}
          /> : (
          <section id="what-it-is" className="space-y-4 rounded-2xl border border-[var(--fm-border)] bg-gradient-to-br from-white via-white to-sky-50 p-6 shadow-[var(--fm-shadow-md)]">
            <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_220px] md:items-start">
              <div className="space-y-3">
                <h1 title={heroTitleDisplay.plain} className="m-0 max-w-full text-balance break-words font-serif text-3xl font-semibold leading-tight tracking-tight text-[var(--fm-text)] md:text-[2.15rem] lg:text-[2.35rem]">
                  {heroTitleDisplay.multilineFallback ? (
                    <span className="inline-flex max-w-full flex-col break-words">
                      <span>{heroTitleDisplay.line1}</span>
                      <span className="mt-1">{heroTitleDisplay.line2}</span>
                    </span>
                  ) : (
                    heroTitleDisplay.line1
                  )}
                </h1>
                {landingRating !== null ? (
                  <div className="flex items-center gap-1 text-[var(--fm-gold)]" aria-hidden>
                    {Array.from({ length: 5 }, (_, idx) => (
                      <span key={`landing-star-${idx}`} className={idx < landingRating ? "opacity-100" : "opacity-35"}>
                        ★
                      </span>
                    ))}
                  </div>
                ) : null}
                <div className="max-w-3xl space-y-2 text-[var(--fm-text-muted)]">
                  <p className="m-0">{heroCopy}</p>
                  {disclaimer ? (
                    <p className="m-0" data-testid="test-detail-free-boundary">
                      {disclaimer}
                    </p>
                  ) : null}
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--fm-text-muted)]">
                  <span>
                    {questionSummary}
                  </span>
                  <span>•</span>
                  <span>{durationSummary}</span>
                  {test.scale_code ? (
                    <>
                      <span>•</span>
                      <span>{test.scale_code}</span>
                    </>
                  ) : null}
                </div>
              </div>
              <DataGlyph
                kind={cardSpec.visual}
                tone={cardSpec.tone}
                compact={cardSpec.density === "compact"}
                ariaLabel={dict.card.a11yVisualDescriptions[cardSpec.visual]}
                fallbackAriaLabel={dict.card.a11yVisualFallback}
                className="h-24 md:h-28"
              />
            </div>
            {testDisabled ? (
              <div className="pt-1">
                <span className={buttonVariants({ size: "lg", variant: "secondary" })}>
                  {locale === "zh" ? "维护中" : "Temporarily unavailable"}
                </span>
              </div>
            ) : showsDepressionVersionActions ? (
              <div className="space-y-4 pt-2">
                <FlagshipVariantChooser
                  title={locale === "zh" ? "选择更适合你的版本" : "Choose the version that fits best"}
                  subtitle={
                    locale === "zh"
                      ? "学术专业版用于完整查看抑郁与焦虑状态；标准版用于更快速的抑郁状态筛查。"
                      : "Use the professional version for a fuller depression-and-anxiety read, or the standard version for a faster depression screen."
                  }
                  choices={depressionVersionChoices}
                />
              </div>
            ) : canRenderStartCta ? (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <TrackedEntryCtaLink
                  href={startTestHref}
                  prefetch={false}
                  eventProperties={buildStartClickTrackingProps({ targetAction: "start_test" })}
                  className={buttonVariants({ size: "lg" })}
                >
                  {cmsPrimaryCtaLabel || getFreeTestStartLabel({
                    locale,
                    scaleCode: test.scale_code,
                    slug: test.slug,
                    title: localizedTestTitle,
                    fallback: locale === "zh" ? "开始测试" : "Start test",
                  })}
                </TrackedEntryCtaLink>
              </div>
            ) : null}
          </section>
          )}

          <AssessmentReadingPaths slug={test.slug} locale={displayLocale} text={displayText} destination={displayHref} />

          {({MBTI:"mbti",BIG5_OCEAN:"big5",ENNEAGRAM:"enneagram",IQ_RAVEN:"iq52",IQ_INTELLIGENCE_QUOTIENT:"iq52",EQ_60:"eq",JUNG_ARCHETYPES:"archetypes",JUNG_COGNITIVE_FUNCTIONS:"cognitive",DISC_BEHAVIOR:"disc"} as Record<string,string>)[test.scale_code ?? ""] ? <section id="scored-report-example" className="my-8 rounded-2xl border border-purple-200 bg-purple-50 p-6"><Link className="font-semibold text-purple-900 underline underline-offset-4" href={`/${displayLocale}/reports/samples/${({MBTI:"mbti",BIG5_OCEAN:"big5",ENNEAGRAM:"enneagram",IQ_RAVEN:"iq52",IQ_INTELLIGENCE_QUOTIENT:"iq52",EQ_60:"eq",JUNG_ARCHETYPES:"archetypes",JUNG_COGNITIVE_FUNCTIONS:"cognitive",DISC_BEHAVIOR:"disc"} as Record<string,string>)[test.scale_code ?? ""]}`}>{displayLocale === "en" ? "View the complete sample report" : traditional ? "查看完整示例報告" : "查看完整示例报告"} ↗</Link><p className="mt-2 text-sm text-slate-600">{displayLocale === "en" ? "One fixed example, using the full report layout. Your report is based on your answers." : traditional ? "完整報告版式的固定示例。你的報告將依自己的作答生成。" : "完整报告版式的固定示例。你的报告将依自己的作答生成。"}</p></section> : null}
          {showsMbtiActions ? <MbtiResultExamples locale={displayLocale} guideHref={traditional ? displayHref("/zh/articles/mbti-full-report-career-relationship-communication") : undefined} /> : null}

          {showsIqActions ? <IqLandingPreview
            locale={displayLocale}
            scoringHref={mbtiEditorial?.items.some((item) => item.id === "iq-section-3") ? "#iq-section-3" : undefined}
            limitsHref={mbtiEditorial?.items.some((item) => item.id === "iq-section-5") ? "#iq-section-5" : undefined}
          /> : null}

          {usesIllustratedLanding && !showsMbtiActions && !mbtiEditorial ? (
            <section id="about-assessment" className={previewStyles.whyChoose}>
              <h2>{displayText(locale === "zh" ? "了解这份测评" : "About this assessment")}</h2>
              <p>{displayText(heroCopy)}</p>
              <p>{displayText(questionSummary)} · {displayText(durationSummary)}</p>
              {whenToUse ? <p>{displayText(whenToUse)}</p> : null}
            </section>
          ) : null}

          {displayEditorial ? <MbtiWhyChoose
            content={displayEditorial}
            richBody={test.slug === "iq-test-intelligence-quotient-assessment"}
            itemOrder={assessmentEditorialLayout?.itemOrder}
            methodItemIds={assessmentEditorialLayout?.methodItemIds}
            methodIntro={isMbtiLanding && displayLocale === "zh" ? <>
              36 题和 144 题版都根据本次作答计算四组偏好的百分比。越接近 50%，代表这次作答在该维度上越接近两端均衡。可用<a className="underline underline-offset-4" href="#scored-report-example">实际计分的合成作答示例</a>对照百分比和四字母类型。结果供自我了解与沟通参考。
            </> : undefined}
            destination={displayHref}
            locale={displayLocale}
          /> : null}

          {showsMentalHealthDisclaimer ? <MentalHealthDisclaimer locale={locale} /> : null}

          {showsRiasecActions && locale === "zh" ? (
            <section aria-labelledby="holland-synthetic-result" className="space-y-2 rounded-2xl border border-[var(--fm-border)] p-5" data-testid="riasec-result-example-entry">
              <h2 id="holland-synthetic-result" className="m-0 text-lg font-semibold">{displayText("匿名结果样例（虚构）")}</h2>
              <p className="m-0 text-sm leading-6">{displayText("六维兴趣分数（0–100）：")}{RIASEC_RESULT_EXAMPLES[0].scores.map((score, index) => `${"RIASEC"[index]} ${score}`).join("、")}{displayText("。本例前三维是研究型、艺术型和社会型，代码为 IAS。")}</p>
              <p className="m-0 text-sm leading-6">{displayText("数字仅用于演示读法。可以先试一项相关活动，例如整理资料并写一页发现，再观察自己是否愿意继续做。分数不能判断能力或职业资格。")}</p>
              <p className="m-0 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                <Link className="underline underline-offset-4" href={displayHref("/zh/career/interest-worksheet#result-examples")}>{displayText("看分数接近与并列时怎么读")}</Link>
                <Link className="underline underline-offset-4" href={displayHref("/zh/career")}>{displayText("查职业的实际工作任务")}</Link>
                <Link className="underline underline-offset-4" href={displayHref("/zh/career/tests")}>{displayText("比较霍兰德、MBTI 与大五")}</Link>
                <Link className="underline underline-offset-4" href={displayHref("/zh/datasets/occupations/method")}>{displayText("从兴趣结果查职业任务与来源")}</Link>
              </p>
            </section>
          ) : null}
          {showsRiasecActions && locale === "en" ? (
            <section className="rounded-2xl border border-[var(--fm-border)] bg-[var(--fm-surface)] p-5" data-testid="riasec-result-example-entry">
              <h2 className="m-0 text-lg font-semibold">See how to read a result</h2>
              <p className="mb-0 mt-2 text-sm leading-7 text-[var(--fm-text-muted)]">Explore clearly labeled synthetic examples of six interest dimensions, Top 3, and close or tied scores, then connect your result with real work tasks.</p>
              <div className="mt-3 flex flex-col items-start gap-3 text-sm">
                <Link className="underline underline-offset-4" href={`${localizedPath("/career/interest-worksheet", locale)}#result-examples`}>View synthetic result examples and reading steps</Link>
                <Link className="underline underline-offset-4" href={localizedPath("/articles/what-is-riasec-holland-code-career-interest-test", locale)}>Read the RIASEC and Holland Code guide</Link>
                <Link className="underline underline-offset-4" href={localizedPath("/datasets/occupations/method", locale)}>Use your interests to explore job tasks and their sources</Link>
              </div>
            </section>
          ) : null}
          {showsRiasecActions ? <RiasecLandingSurfaceSections surface={landingSurface} text={displayText} destination={displayHref} /> : null}

          {!hasFreeFullReportAuthority && (rollout.paywallMode === "free_only" || !rollout.commerceEnabled) ? (
            <Card>
              <CardHeader>
                <CardTitle>{displayText(locale === "zh" ? "当前开放模式" : "Current availability")}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">
                {displayText(locale === "zh"
                  ? "当前仅开放免费报告预览，付费解锁暂未开放。"
                  : "Only the free report preview is available right now. Paid unlock is temporarily disabled.")}
              </CardContent>
            </Card>
          ) : null}

          {maintenanceRequested ? (
            <Card>
              <CardHeader>
                <CardTitle>{displayText(locale === "zh" ? "当前维护中" : "Maintenance mode")}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">
                {displayText(locale === "zh"
                  ? "该测评当前暂停开放，请稍后再试。"
                  : "This assessment is temporarily unavailable. Please try again later.")}
              </CardContent>
            </Card>
          ) : null}

          {!usesIllustratedLanding ? <>{assessmentAudience}{assessmentHowItWorks}</> : null}

          {!usesIllustratedLanding ? <Card id="related-reading" data-testid="tests-related-articles-section">
            <CardHeader>
              <CardTitle>{dict.tests.relatedArticles.title}</CardTitle>
            </CardHeader>
            <CardContent>
              {relatedArticles.length === 0 ? (
                <p className="m-0 text-sm text-slate-600">{dict.tests.relatedArticles.empty}</p>
              ) : (
                <ul className="space-y-3">
                  {relatedArticles.map((article) => (
                    <li key={article.slug} className="rounded-xl border border-[var(--fm-border)] bg-[var(--fm-surface)] p-4">
                      <h3 className="m-0 text-lg font-semibold text-slate-900">
                        <Link
                          href={withLocale(`/articles/${article.slug}`)}
                          data-testid={`tests-related-article-${article.slug}`}
                          className="hover:text-[var(--fm-accent)]"
                        >
                          {article.title}
                        </Link>
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">{article.excerpt}</p>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card> : null}

          {!usesIllustratedLanding && landingSurface?.ctaBundle.length ? (
            <Card data-testid="test-detail-landing-cta">
              <CardHeader>
                <CardTitle>{locale === "zh" ? "继续探索" : "Continue exploring"}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {landingSurface.ctaBundle.map((cta) => (
                  <Link key={cta.key} href={cta.href} className="fm-help-chip-link">
                    {cta.label}
                  </Link>
                ))}
              </CardContent>
            </Card>
          ) : null}

          {!isFlagshipDualVariant && reportSummary ? (
            <Card>
              <CardHeader>
                <CardTitle>{displayText(locale === "zh" ? "报告摘要" : "Report summary")}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">{displayText(reportSummary)}</CardContent>
            </Card>
          ) : null}

          {mergedFaq.length > 0 ? (
            <section
              id="faq"
              className={usesIllustratedLanding ? previewStyles.faq : "space-y-4"}
              data-evidence-container="true"
              data-evidence-page-family="test_detail"
              data-evidence-source-type="visible_page_content"
              data-evidence-readiness="partial"
            >
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">{displayText(showsMbtiActions ? (locale === "zh" ? "MBTI 测试常见问题" : "MBTI test FAQ") : usesIllustratedLanding ? (locale === "zh" ? "常见问题" : "Frequently asked questions") : "FAQ")}</h2>
              <div data-evidence-block="faq">
                {usesIllustratedLanding ? <MbtiFaqAnswers items={displayFaq} locale={displayLocale} destination={displayHref} richBody={test.slug === "iq-test-intelligence-quotient-assessment"} /> : <FAQAccordion items={mergedFaq} />}
              </div>
            </section>
          ) : null}

          {disclaimer ? (
            <Card id="limitations" data-evidence-block="caveat">
              <CardHeader>
                <CardTitle>{displayText(locale === "zh" ? "免责声明" : "Disclaimer")}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">{displayText(disclaimer)}</CardContent>
            </Card>
          ) : null}

          {!usesIllustratedLanding ? (
            <Card id="references" data-evidence-block="evidence_facts">
              <CardHeader>
                <CardTitle>{locale === "zh" ? "参考与说明" : "References and Notes"}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">
                {locale === "zh"
                  ? "请结合测评正文、FAQ 与专业建议综合解读结果。若你正在接受治疗或咨询，请以专业意见为准。"
                  : "Interpret the result with the page content, FAQ, and qualified professional guidance. If you are already in treatment, follow your clinician’s advice."}
              </CardContent>
            </Card>
          ) : null}
          {!usesIllustratedLanding && continuePublicContentCta ? (
            <Link href={continuePublicContentCta.href} className="fm-help-chip-link">
              {continuePublicContentCta.label}
            </Link>
          ) : null}
        </div>

        {testDetailAuthority.cta.allowed && !usesIllustratedLanding ? (
          <aside>
            <CTASticky
              slug={test.slug}
              title={localizedTestTitle}
              questions={test.questions_count}
              minutes={test.time_minutes}
              scaleCode={test.scale_code}
              locale={locale}
              primaryCtaLabel={cmsPrimaryCtaLabel}
              attributionParams={landingAttributionParams}
              attributionPayload={landingAttributionPayload}
              forms={lookup?.forms}
            />
          </aside>
        ) : null}
      </div>
      </>}
    </main>
  );
}
