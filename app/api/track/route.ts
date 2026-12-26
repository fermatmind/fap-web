import { historySeoConversionPayload } from "@/lib/entertainment/global-history/ai-referrer";
import { isMbtiCanonicalLandingPath } from "@/lib/mbti/entryTracking";
import { NextResponse, type NextRequest } from "next/server";
import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import {
  filterTrackingPayload,
  isCareerAttributionEvent,
  isPublicResultCtaAction,
  isSeoConversionFunnelEvent,
  isTrackingEvent,
  normalizeTrackingEventName,
  type TrackingEventName,
} from "@/lib/tracking/events";
import { buildPublicTrackingServerLabels, SEARCH_INTELLIGENCE_SOURCE_ENGINE_VALUES } from "@/lib/tracking/attribution";
import { sanitizeAnalyticsTrackingUrl, shouldSuppressAnalyticsForUrl } from "@/lib/tracking/privacy";
import { resolveApiOrigin } from "@/lib/api-base";

import { entertainmentActivityCatalog } from "@/lib/entertainment/activityCatalog";
import { resolveTrackingRuntime } from "@/lib/tracking/serverRuntime";

export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 8 * 1024;
const ACCESS_STATS_RULE_VERSION = "access_test_statistics.v1";

export function HEAD() {
  try {
    const runtime = resolveTrackingRuntime();
    return new NextResponse(null, { status: 200, headers: {
      "Cache-Control": "no-store",
      "X-FermatMind-Tracking-Configured": runtime.token ? "1" : "0",
      "X-FermatMind-Tracking-Revision": runtime.revision ?? "unmanaged",
    } });
  } catch { return new NextResponse(null, { status: 503, headers: { "Cache-Control": "no-store" } }); }
}

export function GET() {
  return NextResponse.json({ ok: true });
}

function safeText(input: unknown, fallback = ""): string {
  if (typeof input !== "string") return fallback;
  return input.slice(0, 256);
}

function localeFromPath(path: string): "en" | "zh" | "zh-TW" {
  const locale = path.split("/")[1];
  return locale === "zh" || locale === "zh-TW" ? locale : "en";
}

function uniqueTargets(targets: Array<string | undefined>): string[] {
  return Array.from(new Set(targets.filter((value): value is string => Boolean(value))));
}

function normalizeIp(value: string): string | undefined {
  let candidate = value.trim().replace(/^\[|\]$/g, "").toLowerCase();
  if (candidate.startsWith("::ffff:") && isIP(candidate.slice(7)) === 4) {
    candidate = candidate.slice(7);
  }
  if (isIP(candidate) === 4) return candidate;
  if (isIP(candidate) !== 6) return undefined;

  try {
    return new URL(`http://[${candidate}]/`).hostname.replace(/^\[|\]$/g, "").toLowerCase();
  } catch {
    return undefined;
  }
}

function shanghaiDay(timestamp: string): string {
  const parsed = new Date(timestamp);
  const date = Number.isNaN(parsed.getTime()) ? new Date() : parsed;
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function buildAccessStatsIdentityHeaders(
  request: NextRequest,
  timestamp: string,
  token: string | undefined,
  environment = process.env.VERCEL_ENV ?? process.env.NODE_ENV
): Record<string, string> {
  if (!token || environment !== "production") return {};

  const forwarded = request.headers.get("x-vercel-forwarded-for") ?? request.headers.get("x-forwarded-for") ?? "";
  const candidates = forwarded.split(",").map((value) => normalizeIp(value)).filter((value): value is string => Boolean(value));
  const clientIp = candidates.at(-1);
  if (!clientIp) return {};

  const day = shanghaiDay(timestamp);
  const digest = createHmac("sha256", token)
    .update(`${ACCESS_STATS_RULE_VERSION}|${clientIp}`)
    .digest("hex");

  return {
    "X-FermatMind-IP-Day": day,
    "X-FermatMind-IP-Day-Hash": digest,
  };
}

function resolveNativeIngestOrigin(request: NextRequest, runtimeOrigin?: string): string | undefined {
  const origin = runtimeOrigin || resolveApiOrigin();
  if (!["https://api.fermatmind.com", "https://staging-api.fermatmind.com"].includes(origin)) return undefined;
  let host = new URL(request.url).hostname;
  const hostHeader = request.headers.get("host");
  if (hostHeader) {
    // Standalone Next.js builds request.url from its internal listener. The
    // canonical ingress supplies Host; forwarded-host is not an authority.
    if (!/^[A-Za-z0-9.:[\]-]+$/.test(hostHeader)) return undefined;
    let authority;
    try { authority = new URL(`http://${hostHeader}`); } catch { return undefined; }
    if (authority.username || authority.password || authority.pathname !== "/" || authority.search || authority.hash) return undefined;
    const internalListener = ["localhost", "127.0.0.1", "[::1]", "0.0.0.0", "[::]"].includes(host);
    if (!internalListener && host !== authority.hostname) return undefined;
    host = authority.hostname;
  }
  if (["fermatmind.com", "www.fermatmind.com"].includes(host) && origin !== "https://api.fermatmind.com") return undefined;
  if (host === "staging.fermatmind.com" && origin !== "https://staging-api.fermatmind.com") return undefined;
  if (!["fermatmind.com", "www.fermatmind.com", "staging.fermatmind.com", "localhost", "127.0.0.1", "[::1]"].includes(host)) return undefined;
  return origin;
}

function isNativeIngestTarget(target: string, origin: string): boolean {
  try {
    const url = new URL(target);
    return url.origin === origin && !url.username && !url.password && !url.search && !url.hash
      && ["/api/v0.5/seo/attribution/events", "/api/v0.3/analytics/mbti-attribution-events", "/api/v0.5/career/attribution/events"].includes(url.pathname);
  } catch { return false; }
}

const CAREER_ATTRIBUTION_INGEST_FIELDS = [
  "entry_surface", "source_page_type", "target_action", "landing_path", "route_family",
  "subject_kind", "subject_key", "query_mode", "query_text", "locale", "blocked_claim_kind",
  "tool_run_id", "output_format", "resource_key", "traffic_quality", "utm_source", "utm_medium", "utm_campaign", "utm_content",
] as const;

// The native SEO ingest is strict. Request identity travels in X-Request-Id;
// Keep browser-only CTA detail and all attempt/order IDs (even masked) out
// of the privacy ingest. See MbtiAttributionEventController::SEO_FORBIDDEN_IDENTIFIER_KEYS.
const SEO_ATTRIBUTION_INGEST_FIELDS = [
  "entry_surface",
  "source_page_type",
  "target_action",
  "slug",
  "test_slug",
  "scaleCode",
  "scale_code",
  "form_code",
  "landing_path",
  "current_path",
  "locale",
  "answered_count",
  "durationMs",
  "duration_ms",
  "duration_bucket",
  "amount",
  "value",
  "price",
  "currency",
  "provider",
  "pack_version",
  "manifest_hash",
  "norms_version",
  "quality_level",
  "locked",
  "variant",
  "sku_id",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "msclkid",
  "fbclid",
  "referrer",
  "session_id",
  "url",
  "lang",
  "page_type",
  "source_url",
  "source_article",
  "target_test",
  "scale_id",
  "form_id",
  "stage",
  "stage_detail",
  "status_group",
  "status_code",
  "error_code",
  "error_class",
  "request_id",
  "route",
  "device_class",
  "browser_class",
  "endpoint_class",
  "retry_bucket",
  "source_engine",
  "referral_source",
  "source_path",
  "destination_path",
  "consent_state",
  "is_internal",
  "is_qa",
  "is_bot",
  "environment",
  "traffic_quality",
] as const;

export function toSeoAttributionIngestEnvelope(event: {
  requestId?: string;
  eventName: string;
  anonymousId: string;
  path: string;
  timestamp: string;
  payload: Record<string, unknown>;
}) {
  if (["fun_start", "fun_complete", "fun_result_view", "fun_share"].includes(event.eventName)) {
    const fields = ["slug", "form_code", "locale", "entry_surface", "target_action", "consent_state", "is_internal", "is_qa", "is_bot", "environment", "traffic_quality"];
    return { requestId: event.requestId, eventName: event.eventName, anonymousId: "",
      payload: Object.fromEntries(fields.filter(key => event.payload[key] !== undefined).map(key => [key, event.payload[key]])) };
  }
  const history = historySeoConversionPayload(event.eventName, event.path, event.payload);
  const fields = history ? SEO_ATTRIBUTION_INGEST_FIELDS
    : SEO_ATTRIBUTION_INGEST_FIELDS.filter(key => !["referral_source", "source_path", "destination_path"].includes(key));
  return {
    eventName: event.eventName,
    anonymousId: event.anonymousId,
    path: event.path.split("?")[0] ?? "",
    timestamp: event.timestamp,
    payload: Object.fromEntries(fields
      .filter((key) => event.payload[key] !== undefined)
      .map((key) => [key, event.payload[key]])),
  };
}

export async function POST(request: NextRequest) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "payload_too_large" }, { status: 413 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }

  const eventName = safeText((body as { eventName?: unknown }).eventName);
  if (!isTrackingEvent(eventName)) {
    return NextResponse.json({ ok: false, error: "invalid_event" }, { status: 400 });
  }
  const normalizedEventName = normalizeTrackingEventName(eventName as TrackingEventName);

  const payloadSource = (body as { payload?: unknown }).payload;
  const rawPayload = payloadSource && typeof payloadSource === "object" && !Array.isArray(payloadSource)
    ? payloadSource as Record<string, unknown>
    : {};
  const pathForHistory = safeText((body as { path?: unknown }).path);
  const history = historySeoConversionPayload(normalizedEventName, pathForHistory, rawPayload);
  if (!history && Object.hasOwn(rawPayload, "referral_source")) {
    return NextResponse.json({ ok: false, error: "invalid_history_attribution" }, { status: 400 });
  }
  const payload: Record<string, string | number | boolean | null | undefined> = history ?? filterTrackingPayload(normalizedEventName, rawPayload);

  const isFunActivity = ["fun_start", "fun_complete", "fun_result_view", "fun_share"].includes(normalizedEventName);
  if (isFunActivity) {
    const definition = entertainmentActivityCatalog.find(item => item.slug === payload.slug);
    const validMethod = normalizedEventName === "fun_share" ? ["copy", "system", "image", "link_open"].includes(String(payload.target_action)) : payload.target_action === "none";
    if (!definition || !definition.roles.includes(String(payload.entry_surface))
      || !["en", "zh", "zh-TW"].includes(String(payload.locale)) || !validMethod
      || typeof payload.form_code !== "string" || !/^[A-Za-z0-9._-]{1,64}$/.test(payload.form_code)
      || !["analytics_granted", "activity_opt_in"].includes(String(payload.consent_state))
      || (definition.privacy === "explicit_opt_in" && payload.consent_state !== "activity_opt_in")) {
      return NextResponse.json({ ok: false, error: "invalid_activity" }, { status: 400 });
    }
  }

  const suppliedRequestId = (body as { requestId?: unknown }).requestId;
  if (suppliedRequestId !== undefined && (typeof suppliedRequestId !== "string"
    || !/^[A-Za-z0-9._:-]{1,128}$/.test(suppliedRequestId))) {
    return NextResponse.json({ ok: false, error: "invalid_request_id" }, { status: 400 });
  }
  const requestId = typeof suppliedRequestId === "string" ? suppliedRequestId : crypto.randomUUID();
  const anonymousId = history ? "" : safeText((body as { anonymousId?: unknown }).anonymousId);
  const rawPath = safeText((body as { path?: unknown }).path);
  if (shouldSuppressAnalyticsForUrl(rawPath)) {
    return NextResponse.json({ ok: true, requestId, forwarded: 0, suppressed: true });
  }

  const path = sanitizeAnalyticsTrackingUrl(rawPath) ?? "";
  const isMbtiLandingClick = normalizedEventName === "mbti_landing_cta_click";
  if (isMbtiLandingClick && (!isMbtiCanonicalLandingPath(payload.landing_path)
    || payload.landing_path !== path.split("?")[0]
    || (payload.form_code !== "mbti_36" && payload.form_code !== "mbti_93" && payload.form_code !== "mbti_144"))) {
    return NextResponse.json({ ok: false, error: "invalid_mbti_landing_click" }, { status: 400 });
  }
  const historyEngine = SEARCH_INTELLIGENCE_SOURCE_ENGINE_VALUES.find(value => value === rawPayload.source_engine);
  const timestamp = safeText((body as { timestamp?: unknown }).timestamp, new Date().toISOString());
  const locale = localeFromPath(path);
  const payloadWithLocale = {
    ...payload,
    locale: payload.locale ?? locale,
    landing_path: payload.landing_path ?? path,
  };
  const payloadReferrer = "referrer" in payload ? payload.referrer : undefined;
  const trustedLabels = buildPublicTrackingServerLabels({
    payload: payloadWithLocale,
    path,
    referrer: history ? null : typeof payloadReferrer === "string" ? payloadReferrer : request.headers.get("referer"),
    userAgent: request.headers.get("user-agent"),
    environment: process.env.VERCEL_ENV ?? process.env.NODE_ENV,
  });

  const event = {
    requestId,
    eventName: normalizedEventName,
    anonymousId,
    path: isMbtiLandingClick ? path.split("?")[0] : path,
    timestamp,
    payload: {
      ...payloadWithLocale,
      ...trustedLabels,
      ...(history ? { source_engine: historyEngine ?? (history.referral_source === "direct" ? "direct" : "unknown") } : {}),
      ...(isFunActivity ? { consent_state: payload.consent_state } : {}),
    },
  };

  let runtime;
  try { runtime = resolveTrackingRuntime(); } catch {
    return NextResponse.json({ ok: false, requestId, error: "invalid_ingest_runtime" }, { status: 502 });
  }
  const token = runtime.token;
  const nativeOrigin = token ? resolveNativeIngestOrigin(request, runtime.origin) : undefined;
  if (token && !nativeOrigin) {
    return NextResponse.json({ ok: false, requestId, error: "invalid_ingest_target" }, { status: 502 });
  }
  const isPublicResultCta = normalizedEventName === "article_to_test_click" && isPublicResultCtaAction(payload.target_action);
  const identityHeaders = history || isFunActivity || isPublicResultCta ? {} : buildAccessStatsIdentityHeaders(request, timestamp, token);
  const seoAttributionTarget = (isSeoConversionFunnelEvent(normalizedEventName) || isFunActivity || isMbtiLandingClick)
    ? (nativeOrigin ? `${nativeOrigin}/api/v0.5/seo/attribution/events` : undefined)
    : undefined;
  if ((history || isPublicResultCta) && !seoAttributionTarget) {
    return NextResponse.json({ ok: false, requestId, error: "invalid_ingest_target" }, { status: 502 });
  }
  const nativeCareerAttributionTarget = nativeOrigin ? `${nativeOrigin}/api/v0.5/career/attribution/events` : undefined;
  const careerAttributionTarget = process.env.CAREER_ATTRIBUTION_INGEST_ENDPOINT?.trim()
    || process.env.ANALYTICS_ENDPOINT?.trim()
    || nativeCareerAttributionTarget;
  const targets = uniqueTargets(
    (history || isFunActivity || isMbtiLandingClick || isPublicResultCta) ? [seoAttributionTarget] : isCareerAttributionEvent(normalizedEventName)
      ? [seoAttributionTarget, careerAttributionTarget]
      : [
          seoAttributionTarget,
          process.env.MBTI_ATTRIBUTION_INGEST_ENDPOINT,
          process.env.ANALYTICS_ENDPOINT,
          process.env.EDM_ENDPOINT,
        ]
  );

  if (targets.length === 0) {
    return NextResponse.json({ ok: true, requestId, forwarded: 0 });
  }

  // Reject the entire fan-out before sending any credential or digest.
  if (token && targets.some((url) => !isNativeIngestTarget(url, nativeOrigin!))) {
    return NextResponse.json({ ok: false, requestId, error: "invalid_ingest_target" }, { status: 502 });
  }

  const responses = await Promise.all(
    targets.map(async (url) => {
      // Fixed classifications only. Never log URLs, response bodies or identifiers.
      const target = url === seoAttributionTarget ? "seo" : url === nativeCareerAttributionTarget ? "career" : "other";
      try {
        const response = await fetch(url, {
          method: "POST",
          ...(token ? { redirect: "error" as const } : {}),
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "X-Request-Id": requestId,
            ...identityHeaders,
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify(url === seoAttributionTarget ? toSeoAttributionIngestEnvelope(event)
            : url === nativeCareerAttributionTarget ? { ...event, payload: Object.fromEntries(CAREER_ATTRIBUTION_INGEST_FIELDS
              .filter(key => event.payload[key as keyof typeof event.payload] !== undefined)
              .filter(key => {
                if (!key.startsWith("utm_")) return true;
                const value = event.payload[key as keyof typeof event.payload];
                const limit = key === "utm_medium" ? 32 : 96;
                return typeof value === "string" && value.length <= limit && /^[A-Za-z0-9._-]+$/.test(value);
              })
              .map(key => [key, event.payload[key as keyof typeof event.payload]])) } : event),
        });

        if (!response.ok) {
          console.warn(JSON.stringify({ event: "track_forward_failed", target, status: response.status }));
        }
        return response.ok;
      } catch {
        console.warn(JSON.stringify({ event: "track_forward_failed", target, status: "transport" }));
        return false;
      }
    })
  );

  if (responses.some((ok) => !ok)) {
    return NextResponse.json({ ok: false, requestId, error: "forward_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true, requestId, forwarded: targets.length });
}
