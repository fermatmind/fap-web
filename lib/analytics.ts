import { readBrowserStorage, writeBrowserStorage } from "@/lib/browser/storage";
import { entertainmentReaderPath } from "@/lib/entertainment/playRoutes.mjs";
import { captureGlobalHistoryAiReferrer } from "@/lib/entertainment/global-history/ai-referrer";
import { GLOBAL_HISTORY_SLUG } from "@/lib/entertainment/global-history/config";
import { DISC_LANDING_PATH } from "@/lib/questionnaires/discRoutes";
import { trackClientEvent, trackNetworkObservableFunnelEvent } from "@/lib/tracking/client";
import { getLocaleFromPathname } from "@/lib/i18n/locales";
import { native as questionnaires } from "@/lib/entertainment/clientCatalog.json";
import { getOrCreateAnonId } from "@/lib/anon";
import { hasAnalyticsConsent } from "@/lib/consent/store";
import {
  buildSeoConversionAttributionPayload,
  captureAttributionFromLocation,
  readStoredTrackingAttributionPayload,
} from "@/lib/tracking/attribution";
import {
  isSeoConversionFunnelEvent,
  normalizeTrackingEventName,
  SEO_FUNNEL_EVENT_ALIAS_MAP,
  TRACKING_EVENTS,
  type TrackingEventName,
} from "@/lib/tracking/events";
import { shouldAllowBrowserAnalyticsRuntime } from "@/lib/tracking/internalTraffic";
import { shouldHardStopPublicAnalyticsForUrl } from "@/lib/tracking/privacy";
import {
  claimPublicReturnSurface,
  markResultViewedForPublicReturn,
} from "@/lib/tracking/publicReturn";

const ANALYTICS_ENABLED = process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true";
const LANDING_PV_STORAGE_PREFIX = "fm_landing_pv_sent_v1:";

export type AnalyticsProperties = Record<string, unknown>;

export type PublicWebVitalPayload = Readonly<{
  schema_version: "public_cwv_rum.v1";
  metric: "CLS" | "FCP" | "INP" | "LCP" | "TTFB";
  value: number;
  rating: "good" | "needs_improvement" | "poor";
  tier: "L1" | "L2" | "L3";
  surface:
    | "home"
    | "tests_hub"
    | "assessment_landing"
    | "personality_hub"
    | "personality_detail"
    | "articles_hub"
    | "article_detail"
    | "topics_hub"
    | "topic_detail"
    | "content_page";
  locale: "en" | "zh" | "neutral";
  device: "mobile" | "desktop";
  navigation_type:
    | "navigate"
    | "reload"
    | "back_forward"
    | "back_forward_cache"
    | "prerender"
    | "restore"
    | "unknown";
}>;

const isBrowser = () => typeof window !== "undefined";

function isResultViewTrackingEvent(eventName: string): boolean {
  const normalizedEventName = normalizeTrackingEventName(eventName as TrackingEventName);
  const seoFunnelEventName = SEO_FUNNEL_EVENT_ALIAS_MAP[eventName as keyof typeof SEO_FUNNEL_EVENT_ALIAS_MAP];
  return normalizedEventName === TRACKING_EVENTS.VIEW_RESULT || seoFunnelEventName === TRACKING_EVENTS.VIEW_RESULT;
}

export function getAnonymousId(): string {
  if (!isBrowser()) return "";
  return getOrCreateAnonId();
}

export function clearAnalyticsQueue(): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem("fap_event_queue_v1");
    window.localStorage.removeItem("fap_analytics_last_flush");
  } catch {
    // Ignore cleanup errors.
  }
}

export function emitPublicWebVital(payload: PublicWebVitalPayload): void {
  void payload;
  // Intentionally no-op. A separately authorized PR must add any sink or transport.
}

export function initAnalytics(): void {
  if (!isBrowser()) return;
  if (ANALYTICS_ENABLED && shouldAllowBrowserAnalyticsRuntime({ analyticsEnabled: ANALYTICS_ENABLED }).allowed && hasAnalyticsConsent()) {
    trackLandingPageView();
  }
  if (!ANALYTICS_ENABLED) {
    clearAnalyticsQueue();
  }
}

function normalizeText(value: unknown, maxLength = 128): string | undefined {
  if (typeof value !== "string") return undefined;
  const normalized = value.trim();
  return normalized ? normalized.slice(0, maxLength) : undefined;
}

function currentBrowserPath(): string {
  return isBrowser() ? `${window.location.pathname}${window.location.search}` : "";
}

function routeSegments(path: string): string[] {
  try {
    return new URL(path, "https://fermatmind.local").pathname.split("/").filter(Boolean);
  } catch {
    return String(path ?? "").split("?")[0].split("/").filter(Boolean);
  }
}

function contentSegments(path: string): string[] {
  const segments = routeSegments(path);
  return segments[0] === "zh" || segments[0] === "en" ? segments.slice(1) : segments;
}

function inferPageType(path: string, properties: AnalyticsProperties): string | undefined {
  const explicit =
    normalizeText(properties.page_type, 64) ??
    normalizeText(properties.source_page_type, 64) ??
    normalizeText(properties.route_family, 64);
  if (explicit) return explicit;

  const [family, slug, child] = contentSegments(path);
  if (!family) return "home";
  if (family === "articles" && slug) return "article_detail";
  if (family === "topics" && slug) return "topic_detail";
  if (family === "tests" && slug && !child) return "test_detail";
  if (family === "tests" && slug && child === "take") return "test_take";
  return family;
}

function inferArticleSlug(path: string, properties: AnalyticsProperties): string | undefined {
  const explicit =
    normalizeText(properties.source_article, 128) ??
    normalizeText(properties.article_slug, 128) ??
    normalizeText(properties.source_slug, 128);
  if (explicit) return explicit;

  const [family, slug] = contentSegments(path);
  return family === "articles" ? normalizeText(slug, 128) : undefined;
}

function inferTargetTest(path: string, properties: AnalyticsProperties): string | undefined {
  const explicit =
    normalizeText(properties.target_test, 128) ??
    normalizeText(properties.target_test_slug, 128) ??
    normalizeText(properties.test_slug, 128) ??
    normalizeText(properties.slug, 128);
  if (explicit) return explicit;

  const [family, slug] = contentSegments(path);
  return family === "tests" ? normalizeText(slug, 128) : undefined;
}

function buildRuntimeSeoConversionPayload(
  eventName: string,
  properties: AnalyticsProperties,
  currentPath: string,
  locale: string
): AnalyticsProperties {
  const normalizedEventName = normalizeTrackingEventName(eventName as TrackingEventName);
  if (!isSeoConversionFunnelEvent(normalizedEventName)) return {};

  const landingPath = normalizeText(properties.landing_path, 2048);
  const sourcePath =
    normalizeText(properties.source_url, 2048) ??
    normalizeText(properties.source_path, 2048) ??
    landingPath ??
    currentPath;

  return buildSeoConversionAttributionPayload({
    url: normalizeText(properties.url, 2048) ?? currentPath,
    lang: normalizeText(properties.lang, 16) ?? normalizeText(properties.locale, 16) ?? locale,
    pageType: inferPageType(currentPath, properties),
    sourceUrl: sourcePath,
    sourceArticle: inferArticleSlug(sourcePath, properties),
    targetTest: inferTargetTest(currentPath, properties),
    scaleId:
      normalizeText(properties.scale_id, 64) ??
      normalizeText(properties.scale_code, 64) ??
      normalizeText(properties.scaleCode, 64),
    formId: normalizeText(properties.form_id, 64) ?? normalizeText(properties.form_code, 64),
    sessionId: normalizeText(properties.session_id, 96),
    referrer: normalizeText(properties.referrer, 2048) ?? (isBrowser() ? document.referrer : undefined),
  });
}

export function trackLandingPageView(properties: AnalyticsProperties = {}): void {
  if (!ANALYTICS_ENABLED || !isBrowser()) return;
  if (!shouldAllowBrowserAnalyticsRuntime({ analyticsEnabled: ANALYTICS_ENABLED }).allowed) return;
  if (!hasAnalyticsConsent()) return;

  const currentPath = currentBrowserPath();
  if (shouldHardStopPublicAnalyticsForUrl(currentPath)) return;

  const [routeLocale, family, collection, quizSlug, ...remaining] = routeSegments(entertainmentReaderPath(currentPath));
  const isDiscLanding = family === "tests" && !quizSlug && `/tests/${collection}` === DISC_LANDING_PATH;
  const questionnaire = (routeLocale === "en" || routeLocale === "zh") && family === "tests"
    ? questionnaires.find(quiz => isDiscLanding ? quiz.slug === "disc" : quiz.slug === quizSlug && quiz.collection === collection)
    : undefined;
  const isQuestionnaireGuide = Boolean(questionnaire && remaining.length === 2 && remaining[0] === "results" && questionnaire.resultSlugs.includes(remaining[1]));
  const isQuestionnaireEntry = Boolean(questionnaire && (remaining.length === 0 || (remaining.length === 1 && remaining[0] === "take") || isQuestionnaireGuide));
  const isEntertainmentGuide = remaining.length === 2 && remaining[0] === "results" && /^[a-z]+(?:-[a-z]+)*$/.test(remaining[1]);
  const isEntertainmentEntry = (routeLocale === "en" || routeLocale === "zh")
    && family === "tests" && collection === "play" && (remaining.length === 0 || (remaining.length === 1 && remaining[0] === "take") || isEntertainmentGuide)
    && typeof quizSlug === "string" && /^[a-z]+(?:-[a-z]+)*$/.test(quizSlug);
  const landingProperties = isQuestionnaireEntry && questionnaire ? {
    ...properties,
    slug: questionnaire.slug,
    test_slug: questionnaire.slug,
    scale_code: questionnaire.code,
    form_code: questionnaire.formCode,
    test_type: "self_report",
    entry_surface: properties.entry_surface ?? (isQuestionnaireGuide ? "questionnaire_guide" : "questionnaire"),
    page_type: "test_detail",
  } : isEntertainmentEntry ? {
    ...properties,
    slug: quizSlug,
    test_slug: quizSlug,
    scale_code: "ENTERTAINMENT",
    form_code: `fun_${quizSlug}_v1`,
    entry_surface: properties.entry_surface ?? (isEntertainmentGuide ? "entertainment_guide" : "entertainment"),
    page_type: "entertainment",
  } : properties;

  if (family === "tests" && quizSlug === GLOBAL_HISTORY_SLUG) {
    captureGlobalHistoryAiReferrer(document.referrer, window.location.origin);
  }

  captureAttributionFromLocation({
    pathname: window.location.pathname,
    search: window.location.search,
    referrer: document.referrer,
  });

  const dedupeKey = `${LANDING_PV_STORAGE_PREFIX}${currentPath}`;
  if (readBrowserStorage("sessionStorage", dedupeKey) === "1") return;
  writeBrowserStorage("sessionStorage", dedupeKey, "1");

  trackEvent(TRACKING_EVENTS.LANDING_PV, {
    ...landingProperties,
    url: currentPath,
    page_type: inferPageType(currentPath, landingProperties),
  });
}

export function trackEvent(eventName: string, properties: AnalyticsProperties = {}): void {
  if (!ANALYTICS_ENABLED || !isBrowser() || !eventName) return;
  if (!shouldAllowBrowserAnalyticsRuntime({ analyticsEnabled: ANALYTICS_ENABLED }).allowed) return;
  if (!hasAnalyticsConsent()) return;

  const normalizedEventName = normalizeTrackingEventName(eventName as TrackingEventName);
  if (isResultViewTrackingEvent(eventName)) {
    markResultViewedForPublicReturn();
  }

  const locale = getLocaleFromPathname(window.location.pathname);
  const currentPath = `${window.location.pathname}${window.location.search}`;
  const attributionPayload = readStoredTrackingAttributionPayload(currentPath);
  const isPublicReturn = normalizedEventName === TRACKING_EVENTS.RETURN_PUBLIC_CONTENT;
  const anonymousId = isPublicReturn ? "" : getAnonymousId();
  const seoConversionPayload = buildRuntimeSeoConversionPayload(eventName, properties, currentPath, locale);
  if (isPublicReturn) {
    delete attributionPayload.landing_path;
    delete attributionPayload.current_path;
    delete attributionPayload.page_location;
    delete attributionPayload.canonical_url;
    delete attributionPayload.referrer;
  }
  const payload = {
    ...attributionPayload,
    ...seoConversionPayload,
    ...properties,
    locale: properties.locale ?? locale,
    current_path: properties.current_path ?? currentPath,
    ...(isPublicReturn
      ? {}
      : { session_id: properties.session_id ?? seoConversionPayload.session_id ?? anonymousId }),
  };
  if (isPublicReturn) delete payload.session_id;

  void trackClientEvent({
    eventName,
    payload,
    anonymousId,
    path: isPublicReturn ? String(properties.current_path ?? currentPath).split("?")[0] : currentPath,
  });
}

export function trackReturnToPublicContentIfEligible(pathname = window.location.pathname): void {
  if (!ANALYTICS_ENABLED || !isBrowser()) return;
  if (!shouldAllowBrowserAnalyticsRuntime({ analyticsEnabled: ANALYTICS_ENABLED }).allowed) return;
  if (!hasAnalyticsConsent()) return;

  const surface = claimPublicReturnSurface(pathname);
  if (!surface) return;

  trackEvent(TRACKING_EVENTS.RETURN_PUBLIC_CONTENT, {
    url: surface.canonicalPath,
    canonical_url: surface.canonicalPath,
    current_path: surface.canonicalPath,
    source_url: surface.canonicalPath,
    locale: surface.locale,
    route_family: surface.family,
    page_type: surface.family,
  });
}

export function trackObservableFunnelEvent(eventName: string, properties: AnalyticsProperties = {}): void {
  if (!ANALYTICS_ENABLED || !isBrowser() || !eventName) return;
  if (!shouldAllowBrowserAnalyticsRuntime({ analyticsEnabled: ANALYTICS_ENABLED }).allowed) return;
  if (!hasAnalyticsConsent()) return;

  if (isResultViewTrackingEvent(eventName)) {
    markResultViewedForPublicReturn();
  }

  const locale = getLocaleFromPathname(window.location.pathname);
  const currentPath = `${window.location.pathname}${window.location.search}`;
  const attributionPayload = readStoredTrackingAttributionPayload(currentPath);
  const anonymousId = getAnonymousId();
  const seoConversionPayload = buildRuntimeSeoConversionPayload(eventName, properties, currentPath, locale);
  const payload = {
    ...attributionPayload,
    ...seoConversionPayload,
    ...properties,
    locale: properties.locale ?? locale,
    current_path: properties.current_path ?? currentPath,
    session_id: properties.session_id ?? seoConversionPayload.session_id ?? anonymousId,
  };

  void trackNetworkObservableFunnelEvent({
    eventName,
    payload,
    anonymousId,
    path: currentPath,
  });
}

export async function flushEvents(): Promise<void> {
  // Kept for backward compatibility.
}
