import { SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";

const CORE_LANDING_SLUGS = [
  SCALE_CANONICAL_SLUG_MAP.MBTI,
  SCALE_CANONICAL_SLUG_MAP.BIG5_OCEAN,
  SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM,
  SCALE_CANONICAL_SLUG_MAP.RIASEC,
  SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN,
  SCALE_CANONICAL_SLUG_MAP.EQ_60,
];

export const TRADITIONAL_COOKIE_BANNER_PATHS = [
  "/zh-TW",
  "/zh-TW/tests",
  ...CORE_LANDING_SLUGS.map(slug => `/zh-TW/tests/${slug}`),
];

const COOKIE_BANNER_PATHS = new Set([
  "/",
  ...["zh", "en"].flatMap(locale => [
    `/${locale}`,
    `/${locale}/tests`,
    ...CORE_LANDING_SLUGS.map(slug => `/${locale}/tests/${slug}`),
  ]),
  ...TRADITIONAL_COOKIE_BANNER_PATHS,
]);

export function isCookieBannerPath(pathname: string): boolean {
  return COOKIE_BANNER_PATHS.has(pathname === "/" ? pathname : pathname.replace(/\/$/u, ""));
}
