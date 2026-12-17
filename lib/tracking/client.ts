"use client";

import { captureHistoryReferral, historyQuizTakeSource, historySeoConversionPayload, historySourcePath, historyStartAttribution } from "@/lib/entertainment/global-history/ai-referrer";
import { randomUuid } from "@/lib/browser/compat";
import { isMbtiCanonicalLandingPath } from "@/lib/mbti/entryTracking";

import { isTraditionalAnalyticsPath } from "@/lib/consent/bannerPaths";
import { hasAnalyticsConsent } from "@/lib/consent/store";
import { buildApiUrl } from "@/lib/api-base";
import { buildSearchIntelligenceTrackingPayload, deriveSearchIntelligenceSourceEngine } from "@/lib/tracking/attribution";
import {
  filterTrackingPayload,
  isCanonicalSeoFunnelEvent,
  isSeoConversionFunnelEvent,
  isTrackingEvent,
  normalizeTrackingEventName,
  TRACKING_EVENTS,
  type TrackingEventName,
} from "@/lib/tracking/events";
import { sanitizeAnalyticsTrackingUrl, shouldSuppressAnalyticsForUrl } from "@/lib/tracking/privacy";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  _hmt?: unknown[];
};

type GoogleAdsConversionConfig = {
  conversionId: string;
  purchaseConversionLabel: string;
};

type GoogleAdsPurchaseConversionPayload = {
  send_to: string;
  value?: number;
  currency?: string;
};

type BaiduTongjiConversionEvent = {
  category: "test" | "result" | "report" | "checkout" | "purchase";
  action: "start" | "complete" | "view" | "click" | "begin" | "order" | "success";
  label: string;
};

const NETWORK_OBSERVABLE_FUNNEL_EVENTS = new Set<TrackingEventName>([
  "start_test",
  "complete_test",
  "view_result",
  "click_deep_report",
  "begin_checkout",
]);

const GA4_EVENT_NAME_MAP: Partial<Record<TrackingEventName, string>> = {
  landing_pv: "page_view",
  landing_view: "page_view",
  view_landing: "page_view",
  view_test: "view_item",
  view_test_landing: "view_item",
  article_to_test_click: "article_to_test_click",
  start_click: "select_content",
  start_test: "test_start",
  start_attempt: "test_start",
  complete_test: "test_complete",
  submit_attempt: "test_submit",
  view_result: "result_view",
  click_deep_report: "report_click",
  begin_checkout: "checkout_begin",
  checkout_start: "checkout_start",
  create_order: "order_created",
  payment_confirmed: "payment_success",
  click_unlock: "checkout_start",
  purchase: "payment_success",
  purchase_success: "payment_success",
  pay_success: "payment_success",
  report_unlock: "report_unlock",
  unlock_success: "report_unlock",
  report_ready: "report_ready",
  report_loaded: "report_ready",
  private_url_seen: "private_url_seen",
};

const BAIDU_TONGJI_CONVERSION_MAP: Record<string, Omit<BaiduTongjiConversionEvent, "label">> = {
  test_start: { category: "test", action: "start" },
  test_complete: { category: "test", action: "complete" },
  test_submit: { category: "test", action: "complete" },
  result_view: { category: "result", action: "view" },
  report_click: { category: "report", action: "click" },
  checkout_begin: { category: "checkout", action: "begin" },
  checkout_start: { category: "checkout", action: "begin" },
  order_created: { category: "checkout", action: "order" },
  payment_success: { category: "purchase", action: "success" },
  report_unlock: { category: "report", action: "success" },
  report_ready: { category: "report", action: "view" },
};

const CONVERSION_EVENT_DEDUPE_TTL_MS = 2000;
const recentConversionDispatches = new Map<string, number>();

export function mapTrackingEventToGa4Name(eventName: TrackingEventName): string {
  return GA4_EVENT_NAME_MAP[eventName] ?? eventName;
}

function normalizeEnvValue(value: string | undefined): string {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeGoogleAdsConversionId(value: string): string {
  return /^AW-[A-Z0-9-]{4,32}$/i.test(value) ? value : "";
}

function normalizeGoogleAdsConversionLabel(value: string): string {
  return /^[A-Za-z0-9_-]{4,128}$/.test(value) ? value : "";
}

export function getGoogleAdsConversionConfig(
  env: Partial<NodeJS.ProcessEnv> = process.env
): GoogleAdsConversionConfig {
  return {
    conversionId: normalizeGoogleAdsConversionId(normalizeEnvValue(env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID)),
    purchaseConversionLabel: normalizeGoogleAdsConversionLabel(
      normalizeEnvValue(env.NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_CONVERSION_LABEL)
    ),
  };
}

function firstFiniteNumber(payload: Record<string, unknown>, keys: string[]): number | undefined {
  for (const key of keys) {
    const raw = payload[key];
    if (typeof raw === "number" && Number.isFinite(raw)) return raw;
    if (typeof raw === "string" && raw.trim() !== "") {
      const parsed = Number(raw);
      if (Number.isFinite(parsed)) return parsed;
    }
  }
  return undefined;
}

function firstNonEmptyString(payload: Record<string, unknown>, keys: string[]): string | undefined {
  for (const key of keys) {
    const raw = payload[key];
    if (typeof raw === "string" && raw.trim() !== "") return raw.trim();
    if (typeof raw === "number" && Number.isFinite(raw)) return String(raw);
  }
  return undefined;
}

function normalizeTaxonomyValue(value: string | undefined): string | undefined {
  if (!value) return undefined;
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || undefined;
}

function inferTestType(payload: Record<string, unknown>): string | undefined {
  const explicit = normalizeTaxonomyValue(firstNonEmptyString(payload, ["test_type"]));
  if (explicit) return explicit;

  const scaleCode = normalizeTaxonomyValue(firstNonEmptyString(payload, ["scale_code", "scaleCode"]));
  if (scaleCode?.includes("big5") || scaleCode?.includes("ocean")) return "big_five";
  if (scaleCode?.includes("riasec") || scaleCode?.includes("holland")) return "holland";
  if (scaleCode?.includes("mbti")) return "mbti";
  if (scaleCode?.includes("enneagram")) return "enneagram";
  if (scaleCode?.includes("iq")) return "iq";
  if (scaleCode?.includes("eq")) return "eq";
  if (scaleCode?.includes("depression")) return "depression";

  const slug = normalizeTaxonomyValue(firstNonEmptyString(payload, ["test_slug", "slug", "form_code"]));
  if (slug?.includes("big_five") || slug?.includes("big5")) return "big_five";
  if (slug?.includes("holland") || slug?.includes("riasec")) return "holland";
  if (slug?.includes("mbti") || slug?.includes("16_personality")) return "mbti";
  if (slug?.includes("enneagram")) return "enneagram";
  if (slug?.includes("iq")) return "iq";
  if (slug?.includes("eq")) return "eq";
  if (slug?.includes("depression")) return "depression";

  return scaleCode ?? slug;
}

function inferTestVersion(payload: Record<string, unknown>): string | undefined {
  return normalizeTaxonomyValue(
    firstNonEmptyString(payload, ["test_version", "form_code", "variant", "pack_version"])
  );
}

function isStandardConversionEvent(eventName: TrackingEventName): boolean {
  return Object.prototype.hasOwnProperty.call(BAIDU_TONGJI_CONVERSION_MAP, mapTrackingEventToGa4Name(eventName));
}

export function enrichStandardConversionPayload(
  eventName: TrackingEventName,
  payload: Record<string, unknown>
): Record<string, unknown> {
  if (!isStandardConversionEvent(eventName)) return payload;

  const next: Record<string, unknown> = { ...payload };
  const testType = inferTestType(next);
  const testVersion = inferTestVersion(next);
  const value = firstFiniteNumber(next, ["value", "amount", "price"]);
  const paymentProvider = firstNonEmptyString(next, ["payment_provider", "provider"]);

  if (testType) next.test_type = testType;
  if (testVersion) next.test_version = testVersion;
  if (eventName === "click_deep_report" && !next.report_type) next.report_type = "deep";
  if (value !== undefined && (eventName === "begin_checkout" || eventName === "purchase_success")) next.value = value;
  if (paymentProvider) next.payment_provider = paymentProvider;

  return next;
}

export function buildBaiduTongjiConversionEvent(
  eventName: TrackingEventName,
  payload: Record<string, string | number | boolean | null>
): BaiduTongjiConversionEvent | null {
  const conversionEventName = mapTrackingEventToGa4Name(eventName);
  const conversion = BAIDU_TONGJI_CONVERSION_MAP[conversionEventName];
  if (!conversion) return null;

  const label =
    firstNonEmptyString(payload, ["test_type", "scale_code", "form_code", "test_slug", "slug"]) ??
    conversionEventName;

  return {
    ...conversion,
    label: normalizeTaxonomyValue(label) ?? conversionEventName,
  };
}

export function buildGoogleAdsPurchaseConversionPayload(
  payload: Record<string, unknown>,
  config: GoogleAdsConversionConfig = getGoogleAdsConversionConfig()
): GoogleAdsPurchaseConversionPayload | null {
  if (!config.conversionId || !config.purchaseConversionLabel) return null;

  const conversionPayload: GoogleAdsPurchaseConversionPayload = {
    send_to: `${config.conversionId}/${config.purchaseConversionLabel}`,
  };
  const value = firstFiniteNumber(payload, ["amount", "value", "price"]);
  const currency = firstNonEmptyString(payload, ["currency"]);

  if (value !== undefined) conversionPayload.value = value;
  if (currency) conversionPayload.currency = currency;

  return conversionPayload;
}

function dispatchGoogleAdsPurchaseConversion(
  analyticsWindow: AnalyticsWindow,
  eventName: TrackingEventName,
  payload: Record<string, unknown>
): void {
  if (eventName !== "purchase_success") return;
  const conversionPayload = buildGoogleAdsPurchaseConversionPayload(payload);
  if (!conversionPayload) return;

  try {
    analyticsWindow.gtag?.("event", "conversion", conversionPayload);
  } catch {
    // Browser analytics must never block product flows.
  }
}

function dispatchBrowserAnalyticsEvent(
  eventName: TrackingEventName,
  payload: Record<string, string | number | boolean | null>,
  rawPayload: Record<string, unknown>
): void {
  if (typeof window === "undefined") return;
  const pathname = window.location.pathname;
  const isTraditional = pathname === "/zh-TW" || pathname.startsWith("/zh-TW/");
  if (isTraditional && !isTraditionalAnalyticsPath(pathname)) return;
  const analyticsWindow = window as AnalyticsWindow;
  const ga4EventName = mapTrackingEventToGa4Name(eventName);
  const ga4Payload = { ...payload };
  // This is FermatMind's SEO-funnel correlation ID, not GA4's native session ID.
  // Keep it in the trusted ingest envelope without overriding GA4 session attribution.
  delete ga4Payload.session_id;

  try {
    analyticsWindow.gtag?.("event", ga4EventName, {
      event_category: "funnel",
      event_label: eventName,
      ...ga4Payload,
    });
  } catch {
    // Browser analytics must never block product flows.
  }

  dispatchGoogleAdsPurchaseConversion(analyticsWindow, eventName, rawPayload);

  try {
    if (isTraditional && ga4EventName === "page_view") {
      analyticsWindow._hmt?.push(["_trackPageview", pathname]);
      return;
    }
    const baiduConversion = buildBaiduTongjiConversionEvent(eventName, payload);
    if (baiduConversion) {
      analyticsWindow._hmt?.push([
        "_trackEvent",
        baiduConversion.category,
        baiduConversion.action,
        baiduConversion.label,
      ]);
    } else {
      analyticsWindow._hmt?.push([
        "_trackEvent",
        "funnel",
        eventName,
        typeof payload.test_slug === "string"
          ? payload.test_slug
          : typeof payload.slug === "string"
            ? payload.slug
            : "",
      ]);
    }
  } catch {
    // Browser analytics must never block product flows.
  }
}

function pruneRecentConversionDispatches(now: number): void {
  for (const [key, timestamp] of recentConversionDispatches.entries()) {
    if (now - timestamp > CONVERSION_EVENT_DEDUPE_TTL_MS) {
      recentConversionDispatches.delete(key);
    }
  }
}

function shouldSuppressDuplicateConversionDispatch(
  eventName: TrackingEventName,
  safePath: string,
  payload: Record<string, string | number | boolean | null>
): boolean {
  if (!isStandardConversionEvent(eventName) && eventName !== "purchase_success") return false;

  const now = Date.now();
  pruneRecentConversionDispatches(now);

  const key = JSON.stringify([
    eventName === "purchase_success" ? eventName : mapTrackingEventToGa4Name(eventName),
    safePath,
    payload.test_type,
    payload.test_version,
    payload.result_id_hash,
    payload.attempt_id_hash,
    payload.attemptIdMasked,
    payload.transaction_id_hash,
    payload.orderNoMasked,
  ]);
  const lastSeen = recentConversionDispatches.get(key);
  if (lastSeen !== undefined && now - lastSeen <= CONVERSION_EVENT_DEDUPE_TTL_MS) {
    return true;
  }

  recentConversionDispatches.set(key, now);
  return false;
}

function browserReferrer(): string | undefined {
  return typeof document === "undefined" ? undefined : document.referrer;
}

function browserUserAgent(): string | undefined {
  return typeof navigator === "undefined" ? undefined : navigator.userAgent;
}

function enrichPayloadForSearchIntelligence(
  payload: Record<string, unknown>,
  safePath: string
): Record<string, unknown> {
  return {
    ...payload,
    ...buildSearchIntelligenceTrackingPayload({
      payload,
      referrer: typeof payload.referrer === "string" ? payload.referrer : browserReferrer(),
      currentPath: typeof payload.current_path === "string" ? payload.current_path : safePath,
      userAgent: browserUserAgent(),
      environment: process.env.NODE_ENV,
      consentState: "granted",
    }),
  };
}

async function sendHistoryConversion(eventName: TrackingEventName, path: string, payload: Record<string, unknown>) {
  const inferredEngine = deriveSearchIntelligenceSourceEngine({
    referrer: payload.referral_source === "other_external" ? browserReferrer() : undefined,
    current_path: window.location.href,
  });
  const sourceEngine = inferredEngine === "direct" && payload.referral_source !== "direct" ? "unknown" : inferredEngine;
  try {
    await fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ eventName, path, payload: { ...payload, source_engine: sourceEngine }, timestamp: new Date().toISOString() }),
      keepalive: true,
      referrerPolicy: "no-referrer",
    });
  } catch {
    // Never block a visit, CTA, or assessment start on analytics.
  }
}

function resolveHistoryConversion(eventName: string, normalized: TrackingEventName, path: string, payload?: Record<string, unknown>) {
  if (typeof window === "undefined") return undefined;
  const browserPath = window.location.pathname;
  if (path !== browserPath) return undefined;
  if (normalized === "landing_pv" && historySourcePath(path)) {
    const referral = captureHistoryReferral(document.referrer, window.location.origin);
    return historySeoConversionPayload(normalized, path, { source_path: path, referral_source: referral });
  }
  const quizSource = historyQuizTakeSource(path);
  if (quizSource && (normalized === "start_test" || normalized === "complete_test")) {
    return historySeoConversionPayload(normalized, path, {
      source_path: quizSource,
      referral_source: captureHistoryReferral(document.referrer, window.location.origin),
    });
  }
  if (eventName === TRACKING_EVENTS.START_ATTEMPT) {
    const attribution = historyStartAttribution(path);
    return attribution && historySeoConversionPayload(normalized, path, attribution);
  }
  return (normalized === "article_to_test_click" || normalized === "start_test") && payload
    ? historySeoConversionPayload(normalized, path, payload)
    : undefined;
}

export async function trackClientEvent({
  eventName,
  payload,
  anonymousId,
  path,
  referrerPolicy,
}: {
  eventName: string;
  payload?: Record<string, unknown>;
  anonymousId: string;
  path: string;
  referrerPolicy?: ReferrerPolicy;
}): Promise<void> {
  if (!hasAnalyticsConsent()) return;
  if (!isTrackingEvent(eventName)) return;

  const normalizedEventName = normalizeTrackingEventName(eventName as TrackingEventName);
  if (shouldSuppressAnalyticsForUrl(path)) return;
  const sanitizedPath = sanitizeAnalyticsTrackingUrl(path) ?? "";
  const safePath = normalizedEventName === "continue_exploration" || isSeoConversionFunnelEvent(normalizedEventName)
    ? sanitizedPath.split("?")[0] ?? ""
    : sanitizedPath;
  const history = resolveHistoryConversion(eventName, normalizedEventName, safePath, payload);
  if (history) {
    dispatchBrowserAnalyticsEvent(normalizedEventName, filterTrackingPayload(normalizedEventName, history), history);
    await sendHistoryConversion(normalizedEventName, safePath, history);
    return;
  }
  const rawPayload = enrichStandardConversionPayload(
    normalizedEventName,
    enrichPayloadForSearchIntelligence(payload ?? {}, safePath)
  );
  const filteredPayload = filterTrackingPayload(normalizedEventName, rawPayload);
  if (
    normalizedEventName === "continue_exploration" &&
    typeof filteredPayload.action_category !== "string"
  ) return;
  const isMbtiLandingClick = eventName === TRACKING_EVENTS.START_CLICK
    && payload?.entry_surface === "mbti_test_landing"
    && isMbtiCanonicalLandingPath(payload.landing_path);
  const duplicateBrowserEvent = shouldSuppressDuplicateConversionDispatch(normalizedEventName, safePath, filteredPayload);
  if (duplicateBrowserEvent && !isMbtiLandingClick) return;
  if (!duplicateBrowserEvent) dispatchBrowserAnalyticsEvent(normalizedEventName, filteredPayload, rawPayload);

  const ingestEventName = isMbtiLandingClick ? TRACKING_EVENTS.MBTI_LANDING_CTA_CLICK : normalizedEventName;

  try {
    const envelope = {
      requestId: randomUuid(),
      eventName: ingestEventName,
      payload: isMbtiLandingClick ? filterTrackingPayload(ingestEventName, rawPayload) : filteredPayload,
      anonymousId,
      path: safePath,
      timestamp: new Date().toISOString(),
    };
    const endpoint = normalizedEventName === "landing_pv"
      ? buildApiUrl("/v0.5/seo/attribution/events")
      : "/api/track";

    await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(envelope),
      keepalive: true,
      referrerPolicy,
    });
  } catch {
    // Never block user flow on tracking transport errors.
  }
}

export async function trackNetworkObservableFunnelEvent({
  eventName,
  payload,
  anonymousId,
  path,
}: {
  eventName: string;
  payload?: Record<string, unknown>;
  anonymousId: string;
  path: string;
}): Promise<void> {
  if (!hasAnalyticsConsent()) return;
  if (!isTrackingEvent(eventName)) return;

  const normalizedEventName = normalizeTrackingEventName(eventName as TrackingEventName);
  if (!isCanonicalSeoFunnelEvent(normalizedEventName) || !NETWORK_OBSERVABLE_FUNNEL_EVENTS.has(normalizedEventName)) {
    return;
  }

  if (shouldSuppressAnalyticsForUrl(path)) return;
  const sanitizedPath = sanitizeAnalyticsTrackingUrl(path) ?? "";
  const safePath = sanitizedPath.split("?")[0] ?? "";
  const history = resolveHistoryConversion(eventName, normalizedEventName, safePath);
  if (history) {
    dispatchBrowserAnalyticsEvent(normalizedEventName, filterTrackingPayload(normalizedEventName, history), history);
    await sendHistoryConversion(normalizedEventName, safePath, history);
    return;
  }
  const rawPayload = enrichStandardConversionPayload(
    normalizedEventName,
    enrichPayloadForSearchIntelligence(payload ?? {}, safePath)
  );
  const filteredPayload = filterTrackingPayload(normalizedEventName, rawPayload);
  if (shouldSuppressDuplicateConversionDispatch(normalizedEventName, safePath, filteredPayload)) return;

  dispatchBrowserAnalyticsEvent(normalizedEventName, filteredPayload, rawPayload);

  // The durable backend event owns this landing's successful-start count.
  if (eventName === TRACKING_EVENTS.START_ATTEMPT
    && payload?.entry_surface === "mbti_test_landing"
    && isMbtiCanonicalLandingPath(payload.landing_path)) return;

  try {
    await fetch("/api/track", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        eventName: normalizedEventName,
        payload: filteredPayload,
        anonymousId,
        path: safePath,
        timestamp: new Date().toISOString(),
      }),
      keepalive: true,
    });
  } catch {
    // Never block user flow on tracking transport errors.
  }
}
