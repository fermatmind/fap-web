import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import { trackEvent } from "@/lib/analytics";
import { hasAnalyticsConsent } from "@/lib/consent/store";
import type { DisplayLocale } from "@/lib/i18n/locales";
import {
  ATTRIBUTION_QUERY_KEYS,
  extractAttributionParamsFromRecord,
  extractAttributionParamsFromSearchParams,
  readStoredTrackingAttributionPayload,
} from "@/lib/tracking/attribution";
import { shouldAllowBrowserAnalyticsRuntime } from "@/lib/tracking/internalTraffic";
import {
  buildSeoCtaTrackingPayload,
  SEO_CTA_CONTEXT_QUERY_KEYS,
  type SeoCtaAttributionInput,
} from "@/lib/tracking/seoCtaAttribution";

export const CAREER94_TEST_SLUG = "career-planning-and-work-style-test";
const STORAGE_KEY = "fm_career94_entry_v1";
const ENTRY_TTL_MS = 15 * 60 * 1000;
const attributionKeys = new Set<string>([
  ...ATTRIBUTION_QUERY_KEYS,
  ...SEO_CTA_CONTEXT_QUERY_KEYS,
]);
const observedClicks = new WeakSet<Event>();

export function career94PublicEntryHref(href: string, locale: DisplayLocale): string | null {
  if (!/^(?:\/(?!\/)|https:\/\/)/i.test(href) || /[\s\\\u0000-\u001f]/u.test(href)) return null;

  try {
    const url = new URL(href, "https://fermatmind.com");
    if (url.protocol !== "https:" || !["fermatmind.com", "www.fermatmind.com"].includes(url.hostname)
      || url.port || url.username || url.password) return null;

    const pathname = url.pathname.replace(/^\/(?:en|zh(?:-TW)?)(?=\/)/u, "").replace(/\/$/u, "");
    if (pathname !== CAREER_ASSESSMENT_LANDING_PATH && pathname !== "/career/assessment") return null;

    const keys = [...url.searchParams.keys()];
    if (keys.some(key => attributionKeys.has(key))) {
      for (const key of keys) {
        if (attributionKeys.has(key)) url.searchParams.delete(key);
      }
    }
    return `/${locale}${CAREER_ASSESSMENT_LANDING_PATH}${url.search}${url.hash}`;
  } catch {
    return null;
  }
}

/** Operates on the sanitizer's quoted attributes, after all unsafe HTML has been removed. */
export function cleanCareer94AnchorsInSanitizedHtml(html: string, locale: DisplayLocale): string {
  return html.replace(/<a(?=\s|>)(?:[^"'<>]|"[^"]*"|'[^']*')*>/giu, tag =>
    tag.replace(/(\s[\w:.-]+)="([^"]*)"/gu, (attribute, name: string, value: string) => {
      if (name !== " href") return attribute;
      const href = career94PublicEntryHref(value.replaceAll("&amp;", "&"), locale);
      return href ? `${name}="${href.replaceAll("&", "&amp;").replaceAll('"', "&quot;")}"` : attribute;
    }),
  );
}

type Career94Click = Omit<SeoCtaAttributionInput, "locale"> & { locale: DisplayLocale };

export function trackCareer94Entry(event: MouseEvent, anchor: HTMLAnchorElement, input: Career94Click): void {
  if (!hasAnalyticsConsent()
    || !shouldAllowBrowserAnalyticsRuntime({ analyticsEnabled: process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true" }).allowed
    || observedClicks.has(event)) return;

  const destination = career94PublicEntryHref(input.href, input.locale);
  if (!destination) return;

  observedClicks.add(event);
  const currentPath = `${window.location.pathname}${window.location.search}`;
  const attributionPayload = {
    ...extractAttributionParamsFromRecord(readStoredTrackingAttributionPayload(currentPath)),
    ...extractAttributionParamsFromRecord(input.attributionPayload ?? {}),
    ...extractAttributionParamsFromSearchParams(new URL(input.href, "https://fermatmind.com").searchParams),
    ...extractAttributionParamsFromSearchParams(new URLSearchParams(window.location.search)),
  };
  const payload = {
    ...buildSeoCtaTrackingPayload({
      ...input,
      locale: input.locale === "zh-TW" ? "zh" : input.locale,
      href: destination,
      targetTestSlug: CAREER94_TEST_SLUG,
      attributionPayload,
    }),
    locale: input.locale,
    destination_path: destination.split(/[?#]/u, 1)[0],
  };

  trackEvent(input.sourceRouteFamily === "article_detail" ? "article_to_test_click" : "start_attempt", payload);

  // Cross-tab and modified clicks still use the public URL without transferring this tab's entry.
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey
    || (anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) return;

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ expiresAt: Date.now() + ENTRY_TTL_MS, ...payload }));
  } catch {
    // Navigation remains available when browser storage is blocked.
  }
}
