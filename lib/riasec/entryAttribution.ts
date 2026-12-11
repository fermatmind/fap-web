import { hasAnalyticsConsent } from "@/lib/consent/store";
import { extractAttributionParamsFromSearchParams } from "@/lib/tracking/attribution";
import { extractSeoCtaContextParamsFromSearchParams } from "@/lib/tracking/seoCtaAttribution";
import { SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";

export const TRADITIONAL_HOLLAND_LANDING = `/zh-TW/tests/${SCALE_CANONICAL_SLUG_MAP.RIASEC}`;
const storageKey = "fm_traditional_holland_entry_v1";
const maxAgeMs = 15 * 60 * 1000;

export function rememberTraditionalHollandEntry(query: string): void {
  if (typeof window === "undefined" || !hasAnalyticsConsent()) return;
  try {
    window.sessionStorage.removeItem(storageKey);
    const params = new URLSearchParams(query);
    const context = extractSeoCtaContextParamsFromSearchParams(params);
    if (!context.landing_path || !/^\/zh-TW\/(?:career\/jobs|articles)\/[a-z0-9-]+(?:\?|$)/u.test(context.landing_path)) return;

    window.sessionStorage.setItem(storageKey, JSON.stringify({
      expiresAt: Date.now() + maxAgeMs,
      query: new URLSearchParams({ ...extractAttributionParamsFromSearchParams(params), ...context }).toString(),
    }));
  } catch {
    // Navigation and assessment availability do not depend on analytics storage.
  }
}

export function traditionalHollandEntryParams(pathname: string, params: URLSearchParams): URLSearchParams {
  if (typeof window === "undefined" || !hasAnalyticsConsent()
    || params.has("entry_surface") || params.has("source_page_type") || params.has("entrypoint")
    || (pathname !== TRADITIONAL_HOLLAND_LANDING && pathname !== `${TRADITIONAL_HOLLAND_LANDING}/take`)) return params;

  try {
    const saved = JSON.parse(window.sessionStorage.getItem(storageKey) ?? "null") as {
      expiresAt?: number;
      query?: string;
    } | null;
    if (!saved?.expiresAt || Date.now() >= saved.expiresAt || !saved.query) return params;
    const merged = new URLSearchParams(saved.query);
    params.forEach((value, key) => merged.set(key, value));
    return merged;
  } catch {
    return params;
  }
}
