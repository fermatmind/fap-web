import detailPilot from "./detailPilot.json";
import { apiClient } from "@/lib/api-client";
import { resolveCareerPublicApiTransport, sanitizeCareerTransportMessage } from "./careerInternalTransport";
import { sampleCareerRead } from "./readDiagnostics";
import { randomUuid } from "@/lib/browser/compat";
import { toApiLocale, type Locale } from "@/lib/i18n/locales";
import type { CareerJobBundleResponseRaw, CareerJobSeoAuthorityResponseRaw } from "@/lib/career/api/types";
import { isAuthoritativePublicAbsence, PublicReadError } from "@/lib/public-content/readError";
import { PUBLIC_API_CACHE_OPTIONS } from "@/lib/publicApiCache";

type FetchCareerJobBundleInput = {
  locale: Locale | string;
  slug: string;
  includeSeoAuthority?: boolean;
  pageRequestId?: string;
  projectionContract?: "career.detail.page.v1" | "career.detail.page.v2";
};

const DEFAULT_ORG_ID = "0";
const CAREER_JOB_DETAIL_FETCH_TIMEOUT_MS = 12_000;
export const CAREER_DETAIL_REVALIDATE_SECONDS = 300;
export const CAREER_DETAIL_PROJECTION_CACHE_VERSION = "career.detail.page.v1";
export const CAREER_DETAIL_LIGHTWEIGHT_PROJECTION_VERSION = "career.detail.page.v2";

// Only canonical detail reads receive a server-generated pageRequestId.
const pilot = new Map<string, Set<string>>(
  Object.entries(detailPilot).map(([locale, slugs]) => [locale, new Set(slugs)]),
);

function isPilotPage(locale: string, slug: string): boolean {
  return pilot.get(locale === "zh" ? "zh-CN" : locale)?.has(slug) ?? false;
}

function resolveProjectionContract(input: FetchCareerJobBundleInput, slug: string): string {
  const requested = input.projectionContract;
  if (requested === CAREER_DETAIL_LIGHTWEIGHT_PROJECTION_VERSION || requested === CAREER_DETAIL_PROJECTION_CACHE_VERSION) {
    return requested;
  }
  if (typeof window === "undefined") {
    const configured = process.env.FERMAT_CAREER_DETAIL_PROJECTION_CONTRACT;
    if (configured === CAREER_DETAIL_LIGHTWEIGHT_PROJECTION_VERSION ||
        (!configured && input.pageRequestId && isPilotPage(input.locale, slug))) {
      return CAREER_DETAIL_LIGHTWEIGHT_PROJECTION_VERSION;
    }
  }
  return CAREER_DETAIL_PROJECTION_CACHE_VERSION;
}

const inFlightDetails = new Map<string, {
  requestId: string;
  promise: Promise<CareerJobBundleResponseRaw | null>;
}>();
const renderTimeouts = new Map<string, PublicReadError>();

export function careerDetailCacheTag(locale: Locale | string, slug: string): string {
  return `career-detail:${careerDetailApiLocale(locale)}:${String(slug ?? "").trim().toLowerCase()}`;
}

function careerDetailApiLocale(locale: Locale | string): string {
  return locale === "zh-TW" ? locale : toApiLocale(locale);
}

function detailCacheOptions(locale: Locale | string, slug: string): {
  next: { revalidate: number; tags: string[] };
} {
  return {
    next: {
      revalidate: CAREER_DETAIL_REVALIDATE_SECONDS,
      tags: [careerDetailCacheTag(locale, slug)],
    },
  };
}

function bundleCacheOptions() {
  return {
    cache: "no-store" as const,
    headers: { "Cache-Control": "no-cache", Pragma: "no-cache" },
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function buildQuery(locale: Locale | string, projectionContract: string): string {
  const query = new URLSearchParams();
  query.set("locale", careerDetailApiLocale(locale));
  query.set("org_id", DEFAULT_ORG_ID);
  query.set("projection_contract", CAREER_DETAIL_PROJECTION_CACHE_VERSION);
  if (projectionContract !== CAREER_DETAIL_PROJECTION_CACHE_VERSION) {
    query.set("projection_contract", projectionContract);
  }
  if (locale === "en" || locale === "zh") query.set("include_alternate_index", "1");
  return `?${query.toString()}`;
}

function buildSeoAuthorityQuery(locale: Locale | string): string {
  const query = new URLSearchParams();
  query.set("locale", careerDetailApiLocale(locale));
  query.set("org_id", DEFAULT_ORG_ID);
  return `?${query.toString()}`;
}

async function fetchCareerJobSeoAuthority(
  input: FetchCareerJobBundleInput & { normalizedSlug: string }
): Promise<CareerJobSeoAuthorityResponseRaw | null> {
  try {
    return await apiClient.getPublic<CareerJobSeoAuthorityResponseRaw>(
      `/v0.5/career-jobs/${encodeURIComponent(input.normalizedSlug)}/seo${buildSeoAuthorityQuery(input.locale)}`,
      {
        locale: input.locale,
        timeoutMs: CAREER_JOB_DETAIL_FETCH_TIMEOUT_MS,
        skipAuth: true,
        ...PUBLIC_API_CACHE_OPTIONS,
        ...detailCacheOptions(input.locale, input.normalizedSlug),
      }
    );
  } catch (error) {
    if (isAuthoritativePublicAbsence(error)) {
      return null;
    }

    throw error;
  }
}

function attachSeoAuthorityToBundle(
  bundle: CareerJobBundleResponseRaw,
  seoAuthority: CareerJobSeoAuthorityResponseRaw | null
): CareerJobBundleResponseRaw {
  if (!seoAuthority || !isRecord(bundle)) {
    return bundle;
  }

  if (isRecord(bundle.data)) {
    return {
      ...bundle,
      seo_authority_v1: seoAuthority,
      data: {
        ...bundle.data,
        seo_authority_v1: seoAuthority,
      },
    };
  }

  return {
    ...bundle,
    seo_authority_v1: seoAuthority,
  };
}

export async function fetchCareerJobBundle(
  input: FetchCareerJobBundleInput
): Promise<CareerJobBundleResponseRaw | null> {
  const normalizedSlug = String(input.slug ?? "").trim().toLowerCase();
  if (!normalizedSlug) {
    return null;
  }

  const locale = careerDetailApiLocale(input.locale);
  const projectionContract = resolveProjectionContract(input, normalizedSlug);
  const key = JSON.stringify([locale, normalizedSlug, input.includeSeoAuthority === true, projectionContract]);
  const renderKey = input.pageRequestId ? JSON.stringify([input.pageRequestId, key]) : null;
  const rememberedTimeout = renderKey ? renderTimeouts.get(renderKey) : undefined;
  if (rememberedTimeout) throw rememberedTimeout;

  const trace = process.env.FERMAT_CAREER_READ_TIMING === "1";
  const existing = inFlightDetails.get(key);
  const requestId = existing?.requestId ?? randomUuid();
  const promise = existing?.promise ?? readCareerJobBundle(input, normalizedSlug, projectionContract, requestId, trace);
  if (existing && trace) {
    console.info(JSON.stringify({ event: "career_detail_web_join", requestId, at: Date.now() }));
  }
  if (!existing) inFlightDetails.set(key, { requestId, promise });
  try {
    return await promise;
  } catch (error) {
    // Next can re-render after a rejected metadata read. Reuse only this request's timeout.
    if (renderKey && error instanceof PublicReadError && error.kind === "timeout" && !renderTimeouts.has(renderKey)) {
      if (renderTimeouts.size >= 1024) {
        const oldest = renderTimeouts.keys().next().value;
        if (oldest) renderTimeouts.delete(oldest);
      }
      renderTimeouts.set(renderKey, error);
      setTimeout(() => {
        if (renderTimeouts.get(renderKey) === error) renderTimeouts.delete(renderKey);
      }, 15_000).unref?.();
    }
    throw error;
  } finally {
    if (!existing) inFlightDetails.delete(key);
  }
}

async function readCareerJobBundle(
  input: FetchCareerJobBundleInput,
  normalizedSlug: string,
  projectionContract: string,
  requestId: string,
  trace: boolean,
): Promise<CareerJobBundleResponseRaw | null> {
  try {
    const sample = sampleCareerRead(requestId);
    const freshRead = { ...bundleCacheOptions() };
    const relativePath = `/v0.5/career/jobs/${encodeURIComponent(normalizedSlug)}${buildQuery(input.locale, projectionContract)}`;
    const transport = resolveCareerPublicApiTransport(relativePath);
    const requestTarget = transport.transportMode === "vpc_internal" ? transport.url : relativePath;
    const bundle = await apiClient.getPublic<CareerJobBundleResponseRaw>(
      requestTarget,
      {
        locale: input.locale,
        timeoutMs: CAREER_JOB_DETAIL_FETCH_TIMEOUT_MS,
        skipAuth: true,
        includeResponseBodyInTimeout: true,
        retryTransportOnce: "early-connection-reset",
        ...freshRead,
        headers: {
          ...freshRead.headers,
          "X-Request-Id": requestId,
          ...(trace ? { "X-Fermat-Career-Timing": "1" } : {}),
        },
        onReadTiming: (timing) => {
          sample?.(timing);
          if (typeof window === "undefined" && input.pageRequestId && Date.now() < Date.parse("2026-12-25T00:00:00+08:00")) {
            const { attempt, phase, elapsedMs, headersMs, bodyMs, jsonMs, status, timedOut } = timing;
            try {
              console.info(JSON.stringify({
                event: "career_v2_canary", at: Date.now(), projectionContract,
                locale: careerDetailApiLocale(input.locale), pid: process.pid,
                attempt, phase, elapsedMs, headersMs, bodyMs, jsonMs, status, timedOut,
              }));
            } catch {
              // Diagnostics must never interrupt a worker or a page read.
            }
          }
          if (!trace) return;
          const { serverTiming, ...measurement } = timing;
          const apiTiming = serverTiming?.match(/\bcareer_(?:php|read|encode);dur=\d+(?:\.\d+)?/g) ?? [];
          console.info(JSON.stringify({
            event: "career_detail_web_read", requestId, at: Date.now(), transport: transport.transportMode, ...measurement, apiTiming,
          }));
        },
      }
    );
    if (!isRecord(bundle)) throw new Error("CAREER_PAGE_CONTRACT_INVALID");
    const raw = isRecord(bundle.data) ? bundle.data : bundle;
    // Current metadata belongs to the same immutable page response in both locales.
    // Do not start an independent SEO read that can replay a different decision.
    if (input.includeSeoAuthority !== true ||
        (Object.prototype.hasOwnProperty.call(raw, "career_page") ||
          raw.bundle_version === CAREER_DETAIL_PROJECTION_CACHE_VERSION ||
          raw.bundle_version === CAREER_DETAIL_LIGHTWEIGHT_PROJECTION_VERSION)) {
      return bundle;
    }
    return attachSeoAuthorityToBundle(bundle, await fetchCareerJobSeoAuthority({ ...input, normalizedSlug }));
  } catch (error) {
    if (isAuthoritativePublicAbsence(error)) {
      return null;
    }
    if (error instanceof PublicReadError && error.message) {
      const sanitized = sanitizeCareerTransportMessage(error.message);
      if (sanitized !== error.message) {
        const safeError = new PublicReadError({
          kind: error.kind,
          status: error.status,
          errorCode: error.errorCode,
        });
        safeError.message = sanitized;
        throw safeError;
      }
    }

    throw error;
  }
}
