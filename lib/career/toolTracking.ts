"use client";

import { getOrCreateAnonId } from "@/lib/anon";
import { deriveSearchIntelligenceTrafficLabels, readStoredTrackingAttributionPayload } from "@/lib/tracking/attribution";
import { getAnalyticsDeploymentEnvironment } from "@/lib/tracking/internalTraffic";
import { trackEvent } from "@/lib/analytics";
import { hasAnalyticsConsent } from "@/lib/consent/store";
import type { Locale } from "@/lib/i18n/locales";

export type CareerToolEvent =
  | "career_compare_entered" | "career_compare_succeeded"
  | "career_worksheet_entered" | "career_worksheet_started"
  | "career_worksheet_output_requested" | "career_worksheet_copy_succeeded"
  | "career_worksheet_download_requested" | "career_worksheet_print_requested";

export type CareerOfficialResource = "onet_interest_profiler" | "mynextmove" | "onet_online"
  | "england_profiles" | "england_courses" | "england_skills" | "england_support";

/** Outbound click observation; never represents completing an external tool. */
export function trackCareerOfficialResourceClick(locale: Locale, resourceKey: CareerOfficialResource): void {
  if (!hasAnalyticsConsent()) return;
  trackEvent("career_support_link_click", {
    locale, entry_surface: "career_tests_official_tools", source_page_type: "landing",
    target_action: "open_official_resource", landing_path: `/${locale}/career/tests`,
    route_family: "landing", subject_kind: "none", query_mode: "non_query", resource_key: resourceKey,
  });
}

export function trackCareerToolEvent(eventName: CareerToolEvent, {
  locale, toolRunId, outputFormat,
}: { locale: Locale; toolRunId: string; outputFormat?: "text" | "markdown" | "print" }): void {
  if (!hasAnalyticsConsent()) return;
  const attribution = readStoredTrackingAttributionPayload();
  const traffic = deriveSearchIntelligenceTrafficLabels({
    payload: attribution,
    environment: getAnalyticsDeploymentEnvironment(),
    userAgent: navigator.userAgent,
  });
  if (traffic.is_qa || traffic.is_bot || traffic.is_internal ||
    attribution.utm_source?.toLowerCase() === "fermatmind_qa" ||
    getOrCreateAnonId().toLowerCase().startsWith("codex_probe_")) return;
  // Only attribute embedded tools to canonical public type pages. Never take
  // query parameters, fragments or worksheet input into the landing path.
  const profile = typeof window !== "undefined"
    ? /^\/(zh-TW|zh|en)\/personality\/[ei][sn][tf][jp]$/.exec(window.location.pathname)
    : null;
  const compare = eventName.startsWith("career_compare_");
  const surface = compare ? "career_compare" : "career_worksheet";
  trackEvent(eventName, {
    locale: profile?.[1] ?? locale,
    entry_surface: surface,
    source_page_type: surface,
    target_action: eventName.slice(7),
    landing_path: profile?.[0] ?? (compare ? `/${locale}/career/compare` : `/${locale}/career/interest-worksheet`),
    route_family: compare ? "compare" : "worksheet",
    subject_kind: "none",
    query_mode: "non_query",
    tool_run_id: toolRunId,
    ...(outputFormat ? { output_format: outputFormat } : {}),
  });
}
