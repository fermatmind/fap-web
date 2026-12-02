"use client";

import { randomUuid } from "@/lib/browser/compat";
import { entertainmentActivityDefinitions as catalog } from "./activityDefinitions";
import { GLOBAL_HISTORY_SLUG } from "./global-history/config";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { hasAnalyticsConsent } from "@/lib/consent/store";
import { getAnalyticsDeploymentEnvironment, shouldAllowFirstPartyAnalyticsRuntime } from "@/lib/tracking/internalTraffic";

export type ActivityAction = "start" | "complete" | "result_view" | "share";
export type ActivityRole = "single" | "creator" | "friend" | "solo";
export type ShareMethod = "copy" | "system" | "image" | "link_open";

const definitions = new Map(catalog.map(item => [item.slug, item]));

/** Anonymous activity only: no participant IDs, URLs, input, score or answer arguments. */
export function recordEntertainmentActivity(slug: string, version: string, locale: DisplayLocale, action: ActivityAction, role: ActivityRole = "single", method?: ShareMethod, activityOptIn = false): void {
  const definition = definitions.get(slug);
  if (typeof window === "undefined" || !definition || !definition.roles.includes(role)) return;
  if (definition.privacy === "explicit_opt_in" && !activityOptIn) return;
  if (!hasAnalyticsConsent()) return;
  if ((action === "share") !== Boolean(method)) return;
  // Preserve the history cohort attribution until its active observation window ends.
  const activityLocale = slug !== GLOBAL_HISTORY_SLUG && /^\/zh-TW(?:\/|$)/.test(window.location.pathname) ? "zh-TW" : locale;
  const path = `/${activityLocale}${definition.path}`;
  // Explicit anonymous activity permission does not enable ordinary/private-page analytics.
  const gatePath = definition.privacy === "explicit_opt_in" ? `/${activityLocale}/tests` : path;
  if (!shouldAllowFirstPartyAnalyticsRuntime({ analyticsEnabled: process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true", deploymentEnvironment: getAnalyticsDeploymentEnvironment(), hostname: window.location.hostname, pathname: gatePath, search: window.location.search, referrer: "", allowedHosts: process.env.NEXT_PUBLIC_ANALYTICS_ALLOWED_HOSTS }).allowed) return;
  const envelope = {
    requestId: randomUuid(), eventName: `fun_${action}`, anonymousId: "", path: gatePath,
    payload: { slug, form_code: version, locale: activityLocale, entry_surface: role, target_action: method ?? "none",
      consent_state: definition.privacy === "explicit_opt_in" ? "activity_opt_in" : "analytics_granted" },
  };
  void fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" },
    credentials: "omit", referrerPolicy: "no-referrer", keepalive: true, body: JSON.stringify(envelope) }).catch(() => {});
}
