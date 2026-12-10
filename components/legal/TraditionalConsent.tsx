"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { buildAnalyticsBootstrapScript, getAnalyticsScriptConfig } from "@/components/analytics/AnalyticsScripts";
import { DeferredCookieBanner } from "@/components/legal/DeferredCookieBanner";
import { useAnalyticsPageView } from "@/hooks/useAnalytics";
import { shouldSuppressServerAnalyticsBootstrap } from "@/lib/tracking/browserAnalyticsSuppression";
import { isCookieBannerPath, TRADITIONAL_COOKIE_BANNER_PATHS } from "@/lib/consent/bannerPaths";

export function TraditionalConsent() {
  const pathname = usePathname() ?? "";
  const eligible = isCookieBannerPath(pathname);

  useLayoutEffect(() => {
    if (!eligible || document.getElementById("fm-analytics-bootstrap")) return;
    if (shouldSuppressServerAnalyticsBootstrap({ pathname, search: window.location.search })) return;
    const config = getAnalyticsScriptConfig();
    if (!config.enabled || (!config.gaMeasurementId && !config.baiduTongjiId)) return;

    // The Traditional layout persists through client navigation. Use the nonce
    // from the current document, including when the first eligible page is reached later.
    const nonce = document.querySelector<HTMLScriptElement>("script[nonce]")?.nonce;
    const script = document.createElement("script");
    script.id = "fm-analytics-bootstrap";
    script.dataset.analyticsBootstrap = "true";
    if (nonce) script.nonce = nonce;
    script.text = buildAnalyticsBootstrapScript(
      { ...config, googleAdsConversionId: "" },
      TRADITIONAL_COOKIE_BANNER_PATHS,
    );
    document.head.appendChild(script);
  }, [eligible, pathname]);

  useAnalyticsPageView("landing_pv", undefined, eligible, undefined, false);

  return eligible ? <DeferredCookieBanner locale="zh" traditional /> : null;
}
