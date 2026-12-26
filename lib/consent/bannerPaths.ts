import { assessmentRoute } from "@/lib/i18n/assessmentPaths";
import { isBlockedAnalyticsRoutePath, isPrivateAnalyticsSuppressedPath } from "@/lib/tracking/browserAnalyticsSuppression";
import { isCoreAssessmentSlug } from "@/lib/tests/coreAssessmentSlugs";
import { SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";

// The traditional analytics allowlist is deliberately narrower than prompt visibility.
export const TRADITIONAL_ANALYTICS_PATHS = [
  "/zh-TW",
  "/zh-TW/tests",
  ...[SCALE_CANONICAL_SLUG_MAP.MBTI, SCALE_CANONICAL_SLUG_MAP.RIASEC,
    SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN, SCALE_CANONICAL_SLUG_MAP.EQ_60].map(slug => `/zh-TW/tests/${slug}`),
];

export function isTraditionalAnalyticsPath(pathname: string): boolean {
  return TRADITIONAL_ANALYTICS_PATHS.includes(pathname.replace(/\/$/u, ""));
}

const hiddenSections = new Set([
  "ad-placement", "attempts", "compare", "dev", "ops", "pdf-download", "print",
  "quiz", "relationships", "results", "sins-local",
]);

export function isCookieBannerPath(pathname: string, hash = ""): boolean {
  if (pathname === "/" || assessmentRoute(pathname)) return true;
  if (!/^\/(zh|en|zh-TW)(\/|$)/i.test(pathname)) return false;
  if (isPrivateAnalyticsSuppressedPath(pathname) || isBlockedAnalyticsRoutePath(pathname)) return false;
  const [, section, slug, stage] = pathname.toLowerCase().split("/").filter(Boolean);
  if (hiddenSections.has(section)) return false;
  if (section === "career" && slug === "assessment" && ["report", "result", "preview-v2"].includes(stage)) return false;
  if (section !== "tests" && section !== "test") return true;
  if (!slug) return !["#more-tests", "#interactive-stories"].includes(hash);
  if (stage === "results") return false;
  return isCoreAssessmentSlug(slug) || ["jung-test", "disc-behavioral-style-test", "career-planning-and-work-style-test"].includes(slug);
}
