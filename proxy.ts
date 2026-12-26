import { assessmentResultRoute, assessmentRoute } from "@/lib/i18n/assessmentPaths";
import { publicEdition, editions, resultBindings } from "@/lib/i18n/editions";
import { match as sinsMatch } from "@/lib/sevenSinsLocal/registry";
import { encyclopediaEntry, jungLegacyRedirect } from "@/lib/encyclopedia/registry";
import { hasReleasedCareerInterestCode } from "@/lib/career/interestReleaseCodes";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import { CAREER_DETAIL_REQUEST_HEADER } from "@/lib/career/detailRuntime";
import { fetchCareerJobBundle } from "@/lib/career/api/fetchCareerJobBundle";
import { keepCareerRequestRead } from "@/lib/career/requestHandoff";
import { PublicReadError } from "@/lib/public-content/readError";
import { DISC_LANDING_PATH } from "@/lib/questionnaires/discRoutes";
import {
  fixedComparisonPath,
  isFixedComparisonLocale,
  isFixedComparisonPreviewEnabled,
  resolveFixedComparisonPair,
  resolveReversedFixedComparisonPair,
} from "@/lib/career/fixedComparisonPreview";
import { getModularComparisonSpec } from "@/lib/career/modularComparisons";
import { CANONICAL_SITE_URL, isConfiguredStagingSiteUrl } from "@/lib/site";
import { AD_PLACEMENT_HEADER, AD_PLACEMENT_SEGMENT, entertainmentAdPlacement } from "@/lib/entertainment/adPlacement";
import { traditionalPath } from "@/lib/i18n/traditionalRoutes";
import { isCoreSharePath } from "@/lib/i18n/coreShareDisplay";
import { getTraditionalPublicAssetRoute, isTraditionalMbtiDetailPath } from "@/lib/personality/traditionalPublicAssetRoutes";
import { isMissingFunRoute } from "@/lib/entertainment/routing";
import { initialQuestionnaireScripts } from "@/lib/questionnaires/initialScripts";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { buildApiUrl } from "@/lib/api-base";
import { isKnownTestSlug, resolveCanonicalSlug } from "@/lib/assessmentSlugMap";
import { isBig5Slug, normalizeBig5FormCode } from "@/lib/big5/forms";
import { isSafeCareerJobSlug, normalizeCareerJobSlug } from "@/lib/career/slugSafety";
import { buildDefaultPublicPersonalitySlug } from "@/lib/cms/personality";
import { normalizeBlog } from "@/lib/cms/articles";
import {
  LOCALE_COOKIE_NAME,
  resolveCountryCodeFromHeaders,
  resolvePreferredLocale,
} from "@/lib/i18n/localeNegotiation";
import { localizedPath, stripLocalePrefix, toApiLocale } from "@/lib/i18n/locales";
import { isLegacyPath, resolveLegacyPathMode } from "@/lib/legacyCompatibility";
import { resolveBigFivePublicRouteEntry } from "@/lib/personality/bigFivePublicRoutes";
import { normalizeBigFivePolicyContentPage } from "@/lib/cms/content-pages";
import { shouldNoindex } from "@/lib/seo/indexingPolicy";
import { isArchivedEntertainmentPath } from "@/lib/seo/discoverabilityExposurePolicy";
import { parseQuestionnaireTakePath } from "@/lib/questionnaires/takePath";
import {
  PRIVATE_ANALYTICS_SUPPRESSION_HEADER,
  getBrowserAnalyticsSuppressionDecision,
  isPrivateAnalyticsSuppressedPath,
} from "@/lib/tracking/browserAnalyticsSuppression";
import {
  createStagingDiscoverabilityGoneResponse,
  createStagingRobotsResponse,
  isStagingMachineDiscoverabilityPath,
  isStagingRequestHost,
  withStagingNoindexHeader,
} from "@/lib/seo/stagingDiscoverability";
import {
  applyNonceCspHeaders,
  buildNonceCsp,
  createCspNonce,
} from "@/lib/security/contentSecurityPolicy";

const NOINDEX_VALUE = "noindex, nofollow, noarchive";
const PRIVATE_NOINDEX_VALUE = "noindex, nofollow, noarchive, nocache";
const PRIVATE_CACHE_CONTROL_VALUE = "private, no-store, max-age=0, must-revalidate";
const RESULT_PAGE_SNAPSHOT_SURFACE = "mbti.result_page_snapshot.v4";
const RESULT_PAGE_SNAPSHOT_SHELL_HEADER = "x-fermat-result-print-snapshot-shell";
const WECHAT_IOS_RESULT_ROOT_HEADER = "x-fm-wechat-ios-result-root";
const ANON_COOKIE_NAME = "fap_anonymous_id_v1";
const ANON_COOKIE_MAX_AGE_SECONDS = 31536000;
const ANON_ID_PATTERN = /^[A-Za-z0-9_-]{8,128}$/;
const FORCE_GONE_PATTERNS = [/^\/professions(\/|$)/i];
const LOCALE_REDIRECT_PREFIXES = ["articles", "career", "topics", "personality"] as const;
const MBTI_TYPE_RE = /^[ie][ns][ft][jp]$/i;
const ARTICLE_DETAIL_PATH_RE = /^\/(en|zh)\/articles\/([^/]+)\/?$/i;
const ARTICLE_CATEGORY_PATH_RE = /^\/(en|zh)\/articles\/category\/([^/]+)\/?$/;
const CAREER_DETAIL_PATH_RE = /^\/(en|zh)\/career\/jobs\/([^/]+)\/?$/i;
const BIG_FIVE_DETAIL_PATH_RE = /^\/(en|zh)\/personality\/big-five\/(.+?)\/?$/i;
const TEST_DETAIL_PATH_RE = /^\/(en|zh)\/tests\/([^/]+)\/?$/i;
const TEST_TAKE_PATH_RE = /^\/(en|zh)\/tests\/([^/]+)\/take\/?$/i;
const PUBLIC_ABSENCE_PROBE_TIMEOUT_MS = 3000;
const DAILY_GIVING_PUBLIC_API_PATH_RE = /^\/api\/v0\.5\/foundation\/giving-records(?:\/|$)/i;
const DAILY_GIVING_PUBLIC_API_ALLOWED_METHODS = ["GET", "HEAD"] as const;

function hasLocalePrefix(pathname: string): boolean {
  const segment = pathname.split("/").filter(Boolean)[0];
  return segment === "en" || segment === "zh";
}

function getLocaleFromPathname(pathname: string): "en" | "zh" | null {
  const segment = pathname.split("/").filter(Boolean)[0];
  if (segment === "en" || segment === "zh") {
    return segment;
  }
  return null;
}

function createGoneResponse() {
  const response = new NextResponse("Gone", {
    status: 410,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
  response.headers.set("X-Robots-Tag", NOINDEX_VALUE);
  return response;
}

function createPublicAbsenceResponse(status: 404 | 410) {
  const response = new NextResponse(status === 410 ? "Gone" : "Not Found", {
    status,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
  response.headers.set("X-Robots-Tag", NOINDEX_VALUE);
  return response;
}

function isPublicReadMethod(method: string): boolean {
  return method === "GET" || method === "HEAD";
}

function resolveArticleAuthorityProbe(pathname: string): { locale: "en" | "zh"; slug: string } | null {
  const match = pathname.match(ARTICLE_DETAIL_PATH_RE);
  if (!match) {
    return null;
  }

  try {
    const slug = decodeURIComponent(match[2] ?? "").trim();
    return slug ? { locale: match[1]?.toLowerCase() === "zh" ? "zh" : "en", slug } : null;
  } catch {
    // Only an authoritative absence may override the page response. Preserve
    // the existing runtime error boundary when the backend probe is transient.
    return null;
  }
}

function resolveCareerAuthorityProbe(pathname: string): { locale: "en" | "zh"; slug: string } | null {
  const match = pathname.match(CAREER_DETAIL_PATH_RE);
  if (!match) {
    return null;
  }

  try {
    const slug = decodeURIComponent(match[2] ?? "").trim();
    return slug ? { locale: match[1]?.toLowerCase() === "zh" ? "zh" : "en", slug } : null;
  } catch {
    return null;
  }
}

function isUnknownBigFivePublicRoute(pathname: string): boolean {
  if (resolveBigFivePolicyProbe(pathname)) return false;
  const match = pathname.match(BIG_FIVE_DETAIL_PATH_RE);
  if (!match) {
    return false;
  }

  try {
    const slugSegments = String(match[2] ?? "")
      .split("/")
      .map((segment) => decodeURIComponent(segment));
    return resolveBigFivePublicRouteEntry(slugSegments) === null;
  } catch {
    return true;
  }
}

function resolveBigFivePolicyProbe(pathname: string): {
  locale: "en" | "zh" | "zh-TW"; slug: "methodology" | "source-review-policy";
} | null {
  const match = pathname.match(/^\/(en|zh|zh-TW)\/personality\/big-five\/(methodology|source-review-policy)\/?$/);
  return match ? { locale: match[1] as "en" | "zh" | "zh-TW", slug: match[2] as "methodology" | "source-review-policy" } : null;
}

async function probeBigFivePolicyPublicAbsence(probe: NonNullable<ReturnType<typeof resolveBigFivePolicyProbe>>): Promise<NextResponse | null> {
  const locale = probe.locale === "zh-TW" ? probe.locale : toApiLocale(probe.locale);
  const query = new URLSearchParams({ locale, org_id: "0" });
  try {
    const response = await fetch(buildApiUrl(`/v0.5/content-pages/${probe.slug}?${query.toString()}`), {
      method: "GET", headers: { Accept: "application/json", "X-FAP-Locale": locale },
      cache: "no-store", redirect: "manual", signal: AbortSignal.timeout(PUBLIC_ABSENCE_PROBE_TIMEOUT_MS),
    });
    if (response.status === 404 || response.status === 410) return createPublicAbsenceResponse(response.status);
    if (!response.ok) return null;
    const payload = await response.json();
    return payload?.ok === true && payload.page && normalizeBigFivePolicyContentPage(payload.page, probe.slug, probe.locale)
      ? null : createPublicAbsenceResponse(404);
  } catch {
    return null;
  }
}

function resolveTestDetailBoundary(pathname: string): {
  locale: "en" | "zh";
  requestedSlug: string;
  canonicalSlug: string | null;
} | null {
  const match = pathname.match(TEST_DETAIL_PATH_RE);
  if (!match) {
    return null;
  }

  const locale = match[1]?.toLowerCase() === "zh" ? "zh" : "en";
  try {
    const requestedSlug = decodeURIComponent(match[2] ?? "").trim().toLowerCase();
    const entryPath = `/tests/${requestedSlug}`;
    const canonicalSlug = entryPath === CAREER_ASSESSMENT_LANDING_PATH || entryPath === DISC_LANDING_PATH || entryPath === "/tests/will-ai-replace-my-job"
      ? requestedSlug
      : isKnownTestSlug(requestedSlug) ? resolveCanonicalSlug(requestedSlug) : null;
    return {
      locale,
      requestedSlug,
      canonicalSlug,
    };
  } catch {
    return { locale, requestedSlug: "", canonicalSlug: null };
  }
}

async function probeArticlePublicAbsence(
  probe: { locale: "en" | "zh"; slug: string },
): Promise<NextResponse | null> {
  const query = new URLSearchParams({
    locale: toApiLocale(probe.locale),
    org_id: "0",
  });

  try {
    const response = await fetch(
      buildApiUrl(`/v0.5/articles/${encodeURIComponent(probe.slug)}?${query.toString()}`),
      {
        method: "HEAD",
        headers: {
          Accept: "application/json",
          "X-FAP-Locale": toApiLocale(probe.locale),
        },
        cache: "no-store",
        redirect: "manual",
        signal: AbortSignal.timeout(PUBLIC_ABSENCE_PROBE_TIMEOUT_MS),
      },
    );

    return response.status === 404 || response.status === 410
      ? createPublicAbsenceResponse(response.status)
      : null;
  } catch {
    // A transient probe failure is not authoritative absence. Let the route's
    // classified public read reach its existing error boundary instead.
    return null;
  }
}

async function probeArticleCategoryPublicAbsence(
  locale: "en" | "zh",
  rawSlug: string,
): Promise<NextResponse | null> {
  let slug: string;
  try {
    slug = decodeURIComponent(rawSlug);
  } catch {
    return createPublicAbsenceResponse(404);
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return createPublicAbsenceResponse(404);

  const query = new URLSearchParams({
    locale: toApiLocale(locale), org_id: "0", include_blog: "1", page: "1", per_page: "1",
  });
  try {
    const response = await fetch(buildApiUrl(`/v0.5/articles?${query.toString()}`), {
      method: "GET",
      headers: { Accept: "application/json", "X-FAP-Locale": toApiLocale(locale) },
      cache: "no-store", redirect: "manual", signal: AbortSignal.timeout(PUBLIC_ABSENCE_PROBE_TIMEOUT_MS),
    });
    if (!response.ok) return null;
    const payload = await response.json();
    if (payload?.ok !== true) return null;
    const blog = normalizeBlog(payload.blog_v1, locale);
    // Invalid or unavailable CMS authority must reach the page's error state.
    // A fresh valid configuration, including explicit unconfigured, proves absence.
    if (blog.configurationState === "invalid") return null;
    return blog.categories.some((category) => category.slug === slug)
      ? null : createPublicAbsenceResponse(404);
  } catch {
    return null;
  }
}

async function prepareCareerDetail(
  probe: { locale: "en" | "zh"; slug: string },
  request: NextRequest,
): Promise<NextResponse> {
  const pageRequestId = crypto.randomUUID();
  try {
    const payload = await fetchCareerJobBundle({ ...probe, pageRequestId });
    if (!payload) return createPublicAbsenceResponse(404);

    const data = payload.data;
    const raw = (data && typeof data === "object" && !Array.isArray(data) ? data : payload) as typeof payload;
    const identity = raw.identity;
    const canonicalSlug = identity && typeof identity === "object" && "canonical_slug" in identity
      ? identity.canonical_slug
      : null;
    const isCurrentIdentity = raw.bundle_version === "career.detail.page.v1" ||
      raw.bundle_version === "career.detail.page.v2" ||
      raw.bundle_version === "career.detail.presence.v1";
    if (isSafeCareerJobSlug(canonicalSlug) && canonicalSlug !== probe.slug &&
        (!isCurrentIdentity || canonicalSlug === normalizeCareerJobSlug(probe.slug))) {
      const target = request.nextUrl.clone();
      target.pathname = `/${probe.locale}/career/jobs/${canonicalSlug}`;
      return NextResponse.redirect(target, 308);
    }
    if (raw.bundle_version === "career.detail.page.v1" || raw.bundle_version === "career.detail.page.v2" || Object.hasOwn(raw, "career_page")) {
      keepCareerRequestRead(pageRequestId, { ...probe, result: { payload } });
    }
  } catch (error) {
    if (error instanceof PublicReadError && error.status === 410) {
      return createPublicAbsenceResponse(410);
    }
    keepCareerRequestRead(pageRequestId, { ...probe, result: { error } });
  }
  return runProxy(request, false, pageRequestId);
}

function createMethodNotAllowedResponse(allowedMethods: readonly string[]) {
  return new NextResponse("Method Not Allowed", {
    status: 405,
    headers: {
      "Allow": allowedMethods.join(", "),
      "Cache-Control": "no-store",
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

function isDailyGivingPublicApiRequest(pathname: string): boolean {
  return DAILY_GIVING_PUBLIC_API_PATH_RE.test(pathname);
}

function isDailyGivingPublicApiMethodAllowed(method: string): boolean {
  const normalized = method.toUpperCase();
  return DAILY_GIVING_PUBLIC_API_ALLOWED_METHODS.includes(
    normalized as (typeof DAILY_GIVING_PUBLIC_API_ALLOWED_METHODS)[number],
  );
}

function resolveTypesRedirectPath(pathname: string, fallbackLocale: "en" | "zh"): string | null {
  const strippedPath = stripLocalePrefix(pathname);
  const match = strippedPath.match(/^\/types(?:\/([^/]+))?\/?$/i);

  if (!match) {
    return null;
  }

  const locale = getLocaleFromPathname(pathname) ?? fallbackLocale;
  const rawCode = String(match[1] ?? "").trim();
  const targetPath = MBTI_TYPE_RE.test(rawCode)
    ? `/personality/${buildDefaultPublicPersonalitySlug(rawCode)}`
    : "/personality";

  return localizedPath(targetPath, locale);
}

function isStaticAsset(pathname: string): boolean {
  if (pathname.startsWith("/_next/")) return true;
  if (pathname === "/favicon.ico") return true;
  return /\/[^/]+\.[a-zA-Z0-9]+$/.test(pathname);
}

function buildFallbackAnonId(): string {
  return `anon_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function generateAnonId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return buildFallbackAnonId();
}

function normalizeCookieAnonId(value: string | null | undefined): string {
  const normalized = String(value ?? "").trim();
  return ANON_ID_PATTERN.test(normalized) ? normalized : "";
}

function shouldAttachAnonIdentity(strippedPath: string): boolean {
  if (!strippedPath || strippedPath === "/") {
    return false;
  }

  return (
    /^\/tests\/[^/]+\/?$/i.test(strippedPath)
    || /^\/test\/[^/]+\/?$/i.test(strippedPath)
    || /^\/quiz\/[^/]+\/?$/i.test(strippedPath)
    || /^\/tests\/[^/]+\/take(?:\/|$)/i.test(strippedPath)
    || /^\/test\/[^/]+\/take(?:\/|$)/i.test(strippedPath)
    || /^\/quiz\/[^/]+\/take(?:\/|$)/i.test(strippedPath)
    || /^\/attempts(?:\/|$)/i.test(strippedPath)
    || /^\/result(?:\/|$)/i.test(strippedPath)
    || /^\/share(?:\/|$)/i.test(strippedPath)
    || /^\/compare(?:\/|$)/i.test(strippedPath)
    || /^\/orders(?:\/|$)/i.test(strippedPath)
    || /^\/api\/v0\.3\/attempts(?:\/|$)/i.test(strippedPath)
  );
}

function isResultPageSnapshotPrintRequest(pathname: string, surface: string | null | undefined): boolean {
  if (surface !== RESULT_PAGE_SNAPSHOT_SURFACE) {
    return false;
  }

  const strippedPath = stripLocalePrefix(pathname);
  return /^\/result\/[^/]+\/print\/?$/i.test(strippedPath);
}

function runProxy(request: NextRequest, checkPrestreamAuthority: boolean, careerRequestId?: string): NextResponse | Promise<NextResponse> {
  const pathname = request.nextUrl.pathname;
  const localSins = sinsMatch(pathname);
  const added = localSins ? null : assessmentRoute(pathname);
  const privateEdition = localSins ? null : assessmentResultRoute(pathname);
  if (privateEdition && !resultBindings(privateEdition.locale,privateEdition.career).length) return createPublicAbsenceResponse(404);
  if (added && !publicEdition(pathname, editions, request.nextUrl.searchParams.get("form"))) {
    return createPublicAbsenceResponse(404);
  }
  if (/^\/sins-local(?:\/|$)/i.test(pathname) || (localSins && !isPublicReadMethod(request.method))) return createPublicAbsenceResponse(404);
  if (isPublicReadMethod(request.method)) {
    const legacy = jungLegacyRedirect(pathname);
    if (legacy) {
      const locale = pathname.split("/")[1];
      const ready = legacy.targetReady && (
        legacy.target === "/zh-TW/tests/jung-test" || encyclopediaEntry(locale, legacy.target)
      );
      if (!ready) return createPublicAbsenceResponse(404);
      const target = request.nextUrl.clone();
      target.pathname = legacy.target;
      target.search = "";
      return NextResponse.redirect(target, 301);
    }
    const interest = pathname.match(/^\/(zh|zh-TW|en)\/career\/interests\/([^/]+)\/?$/);
    if (interest && !hasReleasedCareerInterestCode(interest[1], interest[2])) {
      return createPublicAbsenceResponse(404);
    }
  }
  const oldFunctions = pathname.match(/^\/(en|zh|zh-TW)\/tests\/(jung-cognitive-functions|(?:explore|play)\/cognitive-functions-test)(?:\/(take|results\/(ni|ne|ti|te|fi|fe|si|se)))?\/?$/i);
  if (oldFunctions) {
    const [, language, route, suffix, dimension] = oldFunctions;
    const source = route.toLowerCase();
    if (!dimension || source.startsWith("explore/")) {
      const target = request.nextUrl.clone();
      const locale = language.toLowerCase() === "zh-tw" ? "zh-TW" : language.toLowerCase();
      const take = suffix && source === "jung-cognitive-functions";
      target.pathname = `/${locale}/tests/jung-cognitive-functions-test${dimension ? "/results/" + dimension.toLowerCase() : take ? "/take" : ""}`;
      target.search = "";
      target.hash = (!dimension && !take && (suffix || source.startsWith("play/")) ? "start" : "");
      return NextResponse.redirect(target, 301);
    }
  }
  if (/^\/(?:en|zh|zh-TW)\/tests\/(?:jung-cognitive-functions|(?:explore|play)\/cognitive-functions-test)(?:\/|$)/i.test(pathname)) {
    return createPublicAbsenceResponse(404);
  }
  const assessmentTake = pathname.match(/^\/(?:(?:en|zh|zh-TW)\/)?tests\/([^/]+)\/take\/?$/i);
  if (assessmentTake && isBig5Slug(assessmentTake[1])) {
    const { searchParams } = request.nextUrl;
    const requestedForms = [...searchParams.getAll("form"), ...searchParams.getAll("form_code")];
    if (requestedForms.some((form) => normalizeBig5FormCode(form) === "big5_120")) {
      return createPublicAbsenceResponse(404);
    }
  }
  const comparisonIndex = pathname.match(/^\/(en|zh|zh-TW)\/career-compare\/?$/);
  const previewComparison = isFixedComparisonPreviewEnabled() && (comparisonIndex || /^\/zh-TW\/career-compare\/[^/]+$/.test(pathname));
  if (comparisonIndex && !isFixedComparisonPreviewEnabled()) return createPublicAbsenceResponse(404);
  const comparison = pathname.match(/^\/([^/]+)\/career-compare\/([^/]+)$/);
  let indexableComparison = false;
  if (comparison && isPublicReadMethod(request.method)) {
    const [, locale, pairSlug] = comparison;
    if (!isFixedComparisonPreviewEnabled() || !isFixedComparisonLocale(locale)) {
      return createPublicAbsenceResponse(404);
    }
    const reversed = resolveReversedFixedComparisonPair(pairSlug);
    if (reversed) {
      const target = request.nextUrl.clone();
      target.pathname = fixedComparisonPath(locale, reversed);
      const response = NextResponse.redirect(target, 301);
      response.headers.set("X-Robots-Tag", "noindex, follow");
      response.headers.set("Cache-Control", "private, no-store");
      return response;
    }
    if (!resolveFixedComparisonPair(pairSlug)) return createPublicAbsenceResponse(404);
    indexableComparison = Boolean(getModularComparisonSpec(locale, pairSlug));
  }
  // The two verified INTJ aliases are handled by Next redirects before Proxy.
  if (/^\/(?:(?:en|zh|zh-TW)\/)?career\/recommendations\/mbti\/[^/]+\/?$/i.test(pathname)) {
    return createGoneResponse();
  }
  if (pathname.replace(/^\/(?:en|zh|zh-TW)(?=\/)/, "").startsWith(AD_PLACEMENT_SEGMENT)) return createPublicAbsenceResponse(404);
  // These Traditional readers share the original anonymous/private policy.
  const isTraditionalCoreRoute = /^\/zh-TW\/(?:tests\/[^/]+(?:\/take)?|result\/[^/]+)\/?$/u.test(pathname) && traditionalPath(pathname);
  const isTraditionalOrderRoute = /^\/zh-TW\/(?:orders\/[^/]+|pay\/(?:wait|resume|return\/alipay))\/?$/u.test(pathname) && traditionalPath(pathname);
  const isTraditionalShare = pathname.startsWith("/zh-TW/") && isCoreSharePath(pathname.slice("/zh-TW".length));
  const strippedPath = pathname === "/zh-TW/account" || isTraditionalCoreRoute || isTraditionalShare || isTraditionalOrderRoute
    ? pathname.slice("/zh-TW".length)
    : stripLocalePrefix(pathname);
  if (pathname === "/zh-TW" || pathname.startsWith("/zh-TW/")) {
    if (!previewComparison && pathname !== "/zh-TW/personality" && !traditionalPath(pathname)
      && !getTraditionalPublicAssetRoute(pathname) && !isTraditionalMbtiDetailPath(pathname)
      && !encyclopediaEntry("zh-TW", pathname)) {
      return createPublicAbsenceResponse(404);
    }
  }
  if (isPublicReadMethod(request.method) && isMissingFunRoute(pathname)) return createPublicAbsenceResponse(404);
  const isStagingHost = isStagingRequestHost(request.headers.get("host") ?? request.nextUrl.host);

  if (isDailyGivingPublicApiRequest(pathname) && !isDailyGivingPublicApiMethodAllowed(request.method)) {
    return createMethodNotAllowedResponse(DAILY_GIVING_PUBLIC_API_ALLOWED_METHODS);
  }

  if (isStagingHost && pathname === "/robots.txt") {
    return createStagingRobotsResponse();
  }

  if (isStagingHost && isStagingMachineDiscoverabilityPath(pathname)) {
    return createStagingDiscoverabilityGoneResponse(pathname.includes("sitemap") ? "sitemap" : "llms");
  }

  if (isStaticAsset(pathname) && !(isPublicReadMethod(request.method) && ARTICLE_CATEGORY_PATH_RE.test(pathname))) {
    const response = NextResponse.next();

    return isStagingHost ? withStagingNoindexHeader(response) : response;
  }

  if (pathname === "/zh" || pathname === "/zh/") {
    const target = request.nextUrl.clone();
    target.pathname = "/";
    const response = NextResponse.redirect(target, 308);

    return isStagingHost ? withStagingNoindexHeader(response) : response;
  }

  const preferredLocale = resolvePreferredLocale({
    cookieLocale: request.cookies.get(LOCALE_COOKIE_NAME)?.value ?? null,
    acceptLanguage: request.headers.get("accept-language"),
    countryCode: resolveCountryCodeFromHeaders(request.headers),
  });
  const typesRedirectPath = resolveTypesRedirectPath(pathname, preferredLocale);

  if (typesRedirectPath) {
    const target = request.nextUrl.clone();
    target.pathname = typesRedirectPath;
    const response = NextResponse.redirect(target, 308);

    return isStagingHost ? withStagingNoindexHeader(response) : response;
  }

  if (FORCE_GONE_PATTERNS.some((pattern) => pattern.test(strippedPath))) {
    const response = createGoneResponse();

    return isStagingHost ? withStagingNoindexHeader(response) : response;
  }

  if (
    !hasLocalePrefix(pathname) &&
    LOCALE_REDIRECT_PREFIXES.some((prefix) => new RegExp(`^/${prefix}(/|$)`, "i").test(strippedPath))
  ) {
    const target = request.nextUrl.clone();
    target.pathname = localizedPath(strippedPath, preferredLocale);
    const response = NextResponse.redirect(target, 308);

    return isStagingHost ? withStagingNoindexHeader(response) : response;
  }

  if (resolveLegacyPathMode() === "gone" && isLegacyPath(strippedPath)) {
    const response = createGoneResponse();

    return isStagingHost ? withStagingNoindexHeader(response) : response;
  }

  if (checkPrestreamAuthority && isPublicReadMethod(request.method)) {
    const testDetailBoundary = resolveTestDetailBoundary(pathname);
    if (testDetailBoundary) {
      if (!testDetailBoundary.canonicalSlug) {
        return createPublicAbsenceResponse(404);
      }
      if (testDetailBoundary.requestedSlug !== testDetailBoundary.canonicalSlug) {
        const target = request.nextUrl.clone();
        target.pathname = `/${testDetailBoundary.locale}/tests/${testDetailBoundary.canonicalSlug}`;
        const response = NextResponse.redirect(target, 308);
        return isStagingHost ? withStagingNoindexHeader(response) : response;
      }
    }

    const takeMatch = pathname.match(TEST_TAKE_PATH_RE);
    if (takeMatch) {
      const takeBoundary = resolveTestDetailBoundary(`/${takeMatch[1]}/tests/${takeMatch[2]}`);
      if (takeBoundary?.canonicalSlug && takeBoundary.requestedSlug !== takeBoundary.canonicalSlug) {
        const target = request.nextUrl.clone();
        target.pathname = `/${takeBoundary.locale}/tests/${takeBoundary.canonicalSlug}/take`;
        const response = NextResponse.redirect(target, 308);
        return isStagingHost ? withStagingNoindexHeader(response) : response;
      }
    }

    if (isUnknownBigFivePublicRoute(pathname)) {
      return createPublicAbsenceResponse(404);
    }

    const policyProbe = resolveBigFivePolicyProbe(pathname);
    if (policyProbe) {
      return probeBigFivePolicyPublicAbsence(policyProbe).then(
        (absenceResponse) => absenceResponse ?? runProxy(request, false),
      );
    }

    const categoryMatch = pathname.match(ARTICLE_CATEGORY_PATH_RE);
    if (categoryMatch) {
      return probeArticleCategoryPublicAbsence(categoryMatch[1] as "en" | "zh", categoryMatch[2]).then(
        (absenceResponse) => absenceResponse ?? runProxy(request, false),
      );
    }

    const articleProbe = resolveArticleAuthorityProbe(pathname);
    if (articleProbe) {
      return probeArticlePublicAbsence(articleProbe).then(
        (absenceResponse) => absenceResponse ?? runProxy(request, false),
      );
    }

    const careerProbe = resolveCareerAuthorityProbe(pathname);
    if (careerProbe) {
      return prepareCareerDetail(careerProbe, request);
    }
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.delete(CAREER_DETAIL_REQUEST_HEADER);
  if (/^\/(?:en|zh|zh-TW)\/career\/jobs\/[^/]+\/?$/.test(pathname)) {
    requestHeaders.set(CAREER_DETAIL_REQUEST_HEADER, careerRequestId ?? crypto.randomUUID());
  }
  const cspNonce = createCspNonce();
  requestHeaders.set("x-nonce", cspNonce);
  applyNonceCspHeaders(requestHeaders, cspNonce);
  // Next.js reads the nonce from the incoming CSP request header even during
  // the report-only rollout phase; only the outgoing response controls enforcement.
  requestHeaders.set("Content-Security-Policy", buildNonceCsp(cspNonce, strippedPath === "/account"));
  requestHeaders.delete("x-anon-id");
  requestHeaders.delete(PRIVATE_ANALYTICS_SUPPRESSION_HEADER);
  requestHeaders.delete(RESULT_PAGE_SNAPSHOT_SHELL_HEADER);
  requestHeaders.delete(WECHAT_IOS_RESULT_ROOT_HEADER);
  const userAgent = request.headers.get("user-agent") ?? "";
  if (/^\/result\/[^/]+\/?$/.test(strippedPath) && /MicroMessenger\//i.test(userAgent) && /\b(?:iPhone|iPad|iPod)\b/i.test(userAgent)) {
    requestHeaders.set(WECHAT_IOS_RESULT_ROOT_HEADER, "true");
  }
  if (isResultPageSnapshotPrintRequest(pathname, request.nextUrl.searchParams.get("surface"))) {
    requestHeaders.set(RESULT_PAGE_SNAPSHOT_SHELL_HEADER, "true");
  }
  const analyticsSuppression = getBrowserAnalyticsSuppressionDecision({
    pathname,
    search: request.nextUrl.search,
  });
  const suppressAnalyticsBootstrap = analyticsSuppression.suppressed;
  const isCheckoutResume = /^\/(?:zh|zh-TW|en)\/pay\/resume\/?$/.test(pathname);
  const hardenPrivateResponse = added?.stage === "take" || isCheckoutResume || Boolean(isTraditionalOrderRoute) || (pathname.startsWith("/zh-TW/") && pathname.endsWith("/take")) || Boolean(parseQuestionnaireTakePath(pathname)) || isPrivateAnalyticsSuppressedPath(pathname) || shouldNoindex(strippedPath, null);

  if (suppressAnalyticsBootstrap) {
    requestHeaders.set(PRIVATE_ANALYTICS_SUPPRESSION_HEADER, "true");
  }

  const cookieAnonId = normalizeCookieAnonId(request.cookies.get(ANON_COOKIE_NAME)?.value);
  const shouldAttachAnon = shouldAttachAnonIdentity(added ? pathname.slice(added.locale.length + 1) : strippedPath);
  const resolvedAnonId = shouldAttachAnon ? (cookieAnonId || generateAnonId()) : "";

  if (shouldAttachAnon && resolvedAnonId) {
    requestHeaders.set("x-anon-id", resolvedAnonId);
  }

  const pageQuery = new URLSearchParams(request.nextUrl.searchParams);
  if (request.headers.get("rsc") === "1") pageQuery.delete("_rsc");
  const placement = !isStagingHost && !isConfiguredStagingSiteUrl() && request.headers.get("host") === new URL(CANONICAL_SITE_URL).host
    ? entertainmentAdPlacement(pathname, pageQuery)
    : null;
  requestHeaders.delete(AD_PLACEMENT_HEADER);
  if (placement) requestHeaders.set(AD_PLACEMENT_HEADER, placement.consentPreview ? "preview" : "enabled");
  // Only the proxy can opt a request into the relative A8 rewrite.
  requestHeaders.delete("x-fm-assessment-path");
  if (added || privateEdition) requestHeaders.set("x-fm-assessment-path",pathname);
  requestHeaders.delete("x-sins-local-path");
  requestHeaders.delete("x-sins-local-params");
  if (localSins) {
    requestHeaders.set("x-sins-local-path",pathname);
    requestHeaders.set("x-sins-local-params",pageQuery.size?"1":"0");
  }
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  if (localSins) {
    if(pageQuery.size||pathname.endsWith("/take")){
      response.headers.set("X-Robots-Tag",PRIVATE_NOINDEX_VALUE);
      response.headers.set("Cache-Control",PRIVATE_CACHE_CONTROL_VALUE);
      response.headers.set("Referrer-Policy","no-referrer");
    }
  }
  applyNonceCspHeaders(response.headers, cspNonce, strippedPath === "/account");

  const isDiscLanding = getLocaleFromPathname(pathname) !== null && strippedPath.replace(/\/$/u, "") === DISC_LANDING_PATH;
  if (request.method === "GET" && request.headers.get("accept")?.includes("text/html") && !request.headers.has("rsc") && isDiscLanding) {
    // Preserve room for Next.js headers and cookies under the public proxy's header limit.
    const maxPreloadHeaderBytes = 512;
    let preloadHeader = "";
    for (const href of initialQuestionnaireScripts("disc")) {
      const link = `<${href}>; rel=preload; as=script; fetchpriority=high; nonce="${cspNonce}"`;
      const candidate = preloadHeader ? `${preloadHeader}, ${link}` : link;
      if (Buffer.byteLength(candidate) > maxPreloadHeaderBytes) break;
      preloadHeader = candidate;
    }
    if (preloadHeader) response.headers.append("Link", preloadHeader);
  }

  if (shouldAttachAnon && resolvedAnonId && (!cookieAnonId || cookieAnonId !== resolvedAnonId)) {
    response.cookies.set({
      name: ANON_COOKIE_NAME,
      value: resolvedAnonId,
      path: "/",
      maxAge: ANON_COOKIE_MAX_AGE_SECONDS,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production" || request.nextUrl.protocol === "https:",
    });
  }

  if (comparisonIndex || (comparison && !indexableComparison)) {
    response.headers.set("X-Robots-Tag", "noindex, follow");
  }

  if (isStagingHost) {
    response.headers.set("X-Robots-Tag", NOINDEX_VALUE);
  }

  if (hardenPrivateResponse) {
    const followArchivedLinks =
      !isStagingHost && !isConfiguredStagingSiteUrl() && isArchivedEntertainmentPath(pathname);
    response.headers.set(
      "X-Robots-Tag",
      followArchivedLinks ? "noindex, follow, noarchive, nocache" : PRIVATE_NOINDEX_VALUE,
    );
    response.headers.set("Cache-Control", isCheckoutResume ? "no-store, private" : PRIVATE_CACHE_CONTROL_VALUE);
    response.headers.set("Referrer-Policy", placement?.take ? "strict-origin" : "no-referrer");
    if (strippedPath === "/account") {
      const localPreview = ["localhost", "127.0.0.1"].includes(request.nextUrl.hostname);
      response.headers.set("Referrer-Policy", localPreview ? "no-referrer-when-downgrade" : "strict-origin-when-cross-origin");
      response.headers.set("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
    }
  }

  return response;
}

export function proxy(request: NextRequest): NextResponse | Promise<NextResponse> {
  return runProxy(request, true);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
