import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LocaleProvider } from "@/components/i18n/LocaleContext";
import { CookieBanner } from "@/components/legal/CookieBanner";
import { TraditionalConsent } from "@/components/legal/TraditionalConsent";
import { AnalyticsPageViewTracker } from "@/hooks/useAnalytics";
import { Providers } from "@/app/providers";

const hoisted = vi.hoisted(() => ({
  pathname: "/zh",
  initAnalytics: vi.fn(),
  trackLandingPageView: vi.fn(),
  trackEvent: vi.fn(),
  trackReturnToPublicContentIfEligible: vi.fn(),
  trackVibeCafePageView: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(window.location.search), usePathname: () => hoisted.pathname,
}));

vi.mock("@/lib/analytics", () => ({
  initAnalytics: hoisted.initAnalytics,
  trackLandingPageView: hoisted.trackLandingPageView,
  trackEvent: hoisted.trackEvent,
  trackReturnToPublicContentIfEligible: hoisted.trackReturnToPublicContentIfEligible,
}));

vi.mock("@/lib/observability/sentry", () => ({
  initSentry: vi.fn(),
}));

vi.mock("@/lib/tracking/vibeCafe", () => ({
  trackVibeCafePageView: hoisted.trackVibeCafePageView,
}));

afterEach(() => {
  window.localStorage.clear();
  hoisted.pathname = "/zh";
  hoisted.initAnalytics.mockReset();
  hoisted.trackLandingPageView.mockReset();
  hoisted.trackEvent.mockReset();
  hoisted.trackReturnToPublicContentIfEligible.mockReset();
  hoisted.trackVibeCafePageView.mockReset();
});

describe("analytics consent page view replay contract", () => {
  it("does not send page view before consent and replays once after accept", async () => {
    const cookie = vi.spyOn(document, "cookie", "set");
    render(
      <Providers>
        <LocaleProvider locale="zh">
          <AnalyticsPageViewTracker eventName="view_landing" properties={{ locale: "zh" }} />
          <CookieBanner />
        </LocaleProvider>
      </Providers>
    );

    expect(hoisted.trackLandingPageView).not.toHaveBeenCalled();
    expect(hoisted.trackVibeCafePageView).not.toHaveBeenCalled();
    expect(hoisted.initAnalytics).toHaveBeenCalledTimes(1);
    expect(cookie).not.toHaveBeenCalled();

    fireEvent.click(screen.getByTestId("cookie-banner-accept"));

    await waitFor(() => {
      expect(hoisted.trackLandingPageView).toHaveBeenCalledTimes(1);
      expect(hoisted.trackVibeCafePageView).toHaveBeenCalledTimes(1);
      expect(hoisted.initAnalytics).toHaveBeenCalledTimes(2);
    });
    expect(hoisted.trackLandingPageView).toHaveBeenCalledWith({ locale: "zh" });
    expect(hoisted.trackEvent).not.toHaveBeenCalled();
    expect(cookie).toHaveBeenCalledWith("fm_uv_consent=1; Path=/; Max-Age=31536000; SameSite=Lax; Secure");

    window.dispatchEvent(new CustomEvent("fm:analytics-consent-updated", { detail: { analytics: "granted" } }));
    expect(hoisted.trackLandingPageView).toHaveBeenCalledTimes(1);
    expect(hoisted.initAnalytics).toHaveBeenCalledTimes(3);
  });

  it("does not replay page view after denied consent", async () => {
    const cookie = vi.spyOn(document, "cookie", "set");
    vi.spyOn(document, "cookie", "get").mockReturnValue("fm_uv_consent=1");
    render(
      <Providers>
        <LocaleProvider locale="zh">
          <AnalyticsPageViewTracker eventName="view_landing" properties={{ locale: "zh" }} />
          <CookieBanner />
        </LocaleProvider>
      </Providers>
    );

    fireEvent.click(screen.getByTestId("cookie-banner-decline"));

    await waitFor(() => {
      expect(screen.queryByRole("button", { name: "拒绝" })).toBeNull();
    });
    expect(hoisted.trackLandingPageView).not.toHaveBeenCalled();
    expect(hoisted.trackVibeCafePageView).not.toHaveBeenCalled();
    expect(hoisted.trackEvent).not.toHaveBeenCalled();
    expect(hoisted.initAnalytics).toHaveBeenCalledTimes(1);
    expect(cookie).toHaveBeenCalledWith("fm_uv_consent=; Path=/; Max-Age=0; SameSite=Lax; Secure");
  });
});

it("offers consent on a Taiwan test landing after an entertainment visit and records once on acceptance", async () => {
  const wrap = () => (
    <LocaleProvider locale="zh">
      <TraditionalConsent />
    </LocaleProvider>
  );
  hoisted.pathname = "/zh-TW/tests/explore/seven-sins-virtues-test";
  const view = render(wrap());

  expect(screen.queryByRole("button", { name: "同意分析 Cookie" })).not.toBeInTheDocument();
  expect(hoisted.trackLandingPageView).not.toHaveBeenCalled();
  expect(window.localStorage.getItem("fm_consent_v1")).toBeNull();

  hoisted.pathname = "/zh-TW/tests/mbti-personality-test-16-personality-types";
  view.rerender(wrap());
  const accept = await screen.findByRole("button", { name: "同意分析 Cookie" });
  expect(hoisted.trackLandingPageView).not.toHaveBeenCalled();
  fireEvent.click(accept);
  expect(hoisted.trackLandingPageView).toHaveBeenCalledTimes(1);
  expect(hoisted.trackVibeCafePageView).not.toHaveBeenCalled();

  window.dispatchEvent(new CustomEvent("fm:analytics-consent-updated", { detail: { analytics: "granted" } }));
  expect(hoisted.trackLandingPageView).toHaveBeenCalledTimes(1);

  hoisted.pathname = "/zh-TW/tests";
  view.rerender(wrap());
  expect(screen.queryByRole("button", { name: "同意分析 Cookie" })).not.toBeInTheDocument();
  expect(hoisted.trackLandingPageView).toHaveBeenCalledTimes(2);
});

it("keeps a withdrawal after navigating away from the storage fallback fragment", async () => {
  const { hasAnalyticsConsent, setAnalyticsConsent } = await import("@/lib/consent/store");
  const previous = window.location.href;
  try {
    setAnalyticsConsent("granted");
    expect(hasAnalyticsConsent()).toBe(true);
    window.history.replaceState(null, "", "/en/privacy#analytics-off");
    expect(hasAnalyticsConsent()).toBe(false);
    window.history.replaceState(null, "", "/en/tests");
    expect(hasAnalyticsConsent()).toBe(false);
  } finally {
    window.history.replaceState(null, "", previous);
    setAnalyticsConsent("unknown");
    window.localStorage.removeItem("fm_consent_v1");
  }
});
