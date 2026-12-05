import { captureHistoryReferral, historyDestinationPath, historySourcePath, historyStartAttribution, rememberHistoryCta } from "@/lib/entertainment/global-history/ai-referrer";
import { hasAnalyticsConsent } from "@/lib/consent/store";
import { entertainmentActivityDefinitions } from "@/lib/entertainment/activityDefinitions";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { trackClientEvent } from "@/lib/tracking/client";
import { isPublicResultCtaAction, TRACKING_EVENTS } from "@/lib/tracking/events";
import { shouldAllowBrowserAnalyticsRuntime } from "@/lib/tracking/internalTraffic";
import { shouldHardStopPublicAnalyticsForUrl } from "@/lib/tracking/privacy";

const ANALYTICS_ENABLED = process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true";

export function trackPublicResultCta(locale: DisplayLocale, href: string, targetAction: string, scaleCode?: string): void {
  if (typeof window === "undefined" || !hasAnalyticsConsent() ||
      !shouldAllowBrowserAnalyticsRuntime({ analyticsEnabled: ANALYTICS_ENABLED }).allowed) return;

  const source = /^(\/(?:en|zh|zh-TW)\/tests\/(?:explore|play)\/([a-z0-9-]+))(?:\/take)?\/?$/.exec(window.location.pathname);
  const target = /^\/(?:en|zh|zh-TW)\/tests\/([a-z0-9-]+)(?:[?#]|$)/.exec(href);
  if (!source || !target || !isPublicResultCtaAction(targetAction)) return;
  const [, path, sourceSlug] = source;
  const [, testSlug] = target;
  const definition = entertainmentActivityDefinitions.find((item) => item.slug === sourceSlug);
  if (definition?.privacy !== "analytics_consent" || shouldHardStopPublicAnalyticsForUrl(path)) return;

  void trackClientEvent({
    eventName: TRACKING_EVENTS.ARTICLE_TO_TEST_CLICK,
    anonymousId: "",
    path,
    referrerPolicy: "no-referrer",
    payload: {
      locale,
      lang: locale,
      url: path,
      source_url: path,
      landing_path: path,
      page_type: "test_detail",
      source_page_type: "test_detail",
      entry_surface: "test_detail_seo_cta",
      target_action: targetAction,
      target_test: testSlug,
      test_slug: testSlug,
      scale_code: scaleCode,
      referrer: "",
    },
  });
}

/** GA4 visibility signal. The first-party SEO endpoint accepts the click only. */
export function trackSevenSinsBigFiveView(locale: DisplayLocale): boolean {
  if (typeof window === "undefined" || !hasAnalyticsConsent() ||
      !shouldAllowBrowserAnalyticsRuntime({ analyticsEnabled: ANALYTICS_ENABLED }).allowed) return false;

  const source = /^\/(en|zh|zh-TW)\/tests\/(?:explore|play)\/seven-sins-virtues-test\/take\/?$/.exec(window.location.pathname);
  if (!source || shouldHardStopPublicAnalyticsForUrl(window.location.href)) return false;
  const path = `/${source[1]}/tests/explore/seven-sins-virtues-test`;

  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag !== "function") return false;
  try {
    gtag("event", "seven_sins_big_five_cta_view", {
      locale,
      target_action: "questionnaire_result_bigfive",
      page_location: `${window.location.origin}${path}`,
      page_referrer: "",
    });
    return true;
  } catch {
    return false;
  }
}


export function trackHistoryResultCta(locale: DisplayLocale, source: string, destination: string): void {
  if (typeof window === "undefined" || !hasAnalyticsConsent()
    || !shouldAllowBrowserAnalyticsRuntime({ analyticsEnabled: ANALYTICS_ENABLED }).allowed) return;
  if (!historySourcePath(source) || !historyDestinationPath(destination)
    || !destination.startsWith(`/${locale}/`) || source !== window.location.pathname) return;

  const referral = captureHistoryReferral(document.referrer, window.location.origin);
  rememberHistoryCta(source, destination, referral);
  void trackClientEvent({
    eventName: TRACKING_EVENTS.ARTICLE_TO_TEST_CLICK,
    anonymousId: "",
    path: source,
    referrerPolicy: "no-referrer",
    payload: { source_path: source, destination_path: destination, referral_source: referral },
  });
}


/** Career94 has its own questionnaire runtime and no shared start-attempt event. */
export function trackHistoryCoreStart(): void {
  if (typeof window === "undefined" || !hasAnalyticsConsent()
    || !shouldAllowBrowserAnalyticsRuntime({ analyticsEnabled: ANALYTICS_ENABLED }).allowed) return;
  const path = window.location.pathname;
  if (!/^\/(zh|en)\/career\/assessment\/take$/.test(path)) return;
  const attribution = historyStartAttribution(path);
  if (!attribution) return;
  void trackClientEvent({
    eventName: TRACKING_EVENTS.START_TEST,
    anonymousId: "",
    path,
    payload: attribution,
  });
}
