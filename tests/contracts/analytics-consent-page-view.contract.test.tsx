import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LocaleProvider } from "@/components/i18n/LocaleContext";
import { CookieBanner } from "@/components/legal/CookieBanner";
import { AnalyticsPageViewTracker } from "@/hooks/useAnalytics";
import { Providers } from "@/app/providers";

const hoisted = vi.hoisted(() => ({
  pathname: "/zh/tests/mbti-personality-test-16-personality-types",
  initAnalytics: vi.fn(),
  trackLandingPageView: vi.fn(),
  trackEvent: vi.fn(),
  trackReturnToPublicContentIfEligible: vi.fn(),
  trackVibeCafePageView: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => hoisted.pathname,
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
  hoisted.pathname = "/zh/tests/mbti-personality-test-16-personality-types";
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

  it("reserves the measured assessment banner space and releases it after a choice", async () => {
    const box = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockReturnValue(new DOMRect(25, window.innerHeight - 154, 340, 142));
    const property = "--fm-assessment-cookie-clearance";
    try {
      render(<LocaleProvider locale="zh"><CookieBanner /></LocaleProvider>);
      const root = document.documentElement;
      expect(root.style.getPropertyValue(property)).toBe("162px");
      fireEvent.click(screen.getByTestId("cookie-banner-decline"));
      await waitFor(() => expect(root.style.getPropertyValue(property)).toBe(""));
    } finally {
      box.mockRestore();
    }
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

it("emits the direct Taiwan MBTI page view only after the localized consent choice", async () => {
  hoisted.pathname = "/zh-TW/tests/mbti-personality-test-16-personality-types";
  render(
    <LocaleProvider locale="zh">
      <AnalyticsPageViewTracker eventName="landing_view" properties={{ landing_path: hoisted.pathname }} />
      <CookieBanner traditional />
    </LocaleProvider>,
  );

  expect(hoisted.trackLandingPageView).not.toHaveBeenCalled();
  fireEvent.click(await screen.findByRole("button", { name: "同意分析 Cookie" }));
  await waitFor(() => expect(hoisted.trackLandingPageView).toHaveBeenCalledTimes(1));
  expect(hoisted.trackLandingPageView).toHaveBeenCalledWith({ landing_path: hoisted.pathname });
});
