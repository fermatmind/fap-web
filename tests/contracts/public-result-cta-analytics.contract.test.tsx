// @vitest-environment-options {"url":"https://fermatmind.com"}
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

function grantAnalyticsConsent() {
  window.localStorage.setItem("fm_consent_v1", JSON.stringify({
    analytics: "granted",
    updatedAt: "2026-11-27T00:00:00.000Z",
  }));
}

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_ANALYTICS_ENABLED", "true");
  vi.stubEnv("NEXT_PUBLIC_ANALYTICS_ENV", "production");
  vi.stubEnv("TRACK_INGEST_TOKEN", "track-test-token");
  vi.stubEnv("TRACK_INGEST_API_ORIGIN", "https://api.fermatmind.com");
  vi.stubEnv("MBTI_ATTRIBUTION_INGEST_ENDPOINT", "https://api.fermatmind.com/api/v0.3/analytics/mbti-attribution-events");
  for (const key of ["ANALYTICS_ENDPOINT", "EDM_ENDPOINT"]) {
    vi.stubEnv(key, undefined);
  }
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  window.sessionStorage.clear();
  window.history.replaceState({}, "", "/");
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("public post-result assessment CTA", () => {
  it.each(["en", "zh", "zh-TW"] as const)("one %s click sends exactly one click through the Web proxy", async (locale) => {
    grantAnalyticsConsent();
    const source = `/${locale}/tests/play/woodland-animal`;
    window.history.replaceState({}, "", `${source}/take?utm_source=example`);
    const { POST } = await import("@/app/api/track/route");
    const { ResultCoreBridge } = await import("@/components/questionnaires/ResultCoreBridge");
    const received: Array<{ url: string; body: Record<string, unknown> }> = [];
    const fetchMock = vi.fn(async (url: string, init: RequestInit) => {
      if (url === "/api/track") {
        const headers = new Headers(init.headers);
        headers.set("x-forwarded-for", "198.51.100.77");
        return POST(new NextRequest("https://fermatmind.com/api/track", {
          method: init.method,
          headers,
          body: String(init.body),
        }));
      }
      received.push({ url, body: JSON.parse(String(init.body)) });
      return new Response(null, { status: 202 });
    });
    vi.stubGlobal("fetch", fetchMock);
    render(<ResultCoreBridge locale={locale} target="MBTI" />);
    const link = screen.getByRole("link");
    // Avoid a real document navigation in jsdom while letting React handle the CTA.
    window.addEventListener("click", (event) => event.preventDefault(), { once: true });
    fireEvent.click(link);

    await vi.waitFor(() => expect(received).toHaveLength(1));
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[0][1].referrerPolicy).toBe("no-referrer");
    expect(new Headers(fetchMock.mock.calls[1][1].headers).has("X-FermatMind-IP-Day-Hash")).toBe(false);
    expect(received[0]).toMatchObject({
      url: "https://api.fermatmind.com/api/v0.5/seo/attribution/events",
      body: {
        eventName: "article_to_test_click",
        anonymousId: "",
        path: source,
        payload: {
          locale,
          lang: locale,
          landing_path: source,
          source_url: source,
          target_action: "questionnaire_result_mbti",
          target_test: "mbti-personality-test-16-personality-types",
        },
      },
    });
    expect(received[0].body.payload).not.toHaveProperty("session_id");
    expect(JSON.stringify(received)).not.toContain("utm_source");
  });

  it.each([
    ["/en/tests/play/woodland-animal/take", false],
    ["/en/tests/explore/four-axes-test", true],
    ["/en/tests/explore/natal-chart", true],
    ["/en/tests/play/woodland-animal/results/private-attempt", true],
    ["/en/results/private-attempt", true],
    ["/en/tests/play/woodland-animal/take?token=private", true],
  ] as const)("keeps tracking suppressed at %s (consent: %s)", async (path, consent) => {
    if (consent) grantAnalyticsConsent();
    window.history.replaceState({}, "", path);
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const { trackPublicResultCta } = await import("@/lib/tracking/publicResultCta");
    trackPublicResultCta("en", "/en/tests/mbti-personality-test-16-personality-types", "questionnaire_result_mbti", "MBTI");
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("Seven Sins Big Five CTA visibility", () => {
  it.each(["en", "zh", "zh-TW"] as const)("emits the %s visibility only with consent and a canonical quiz identity", async locale => {
    const path = `/${locale}/tests/explore/seven-sins-virtues-test`;
    window.history.replaceState({}, "", `${path}/take?utm_source=example`);
    const gtag = vi.fn();
    vi.stubGlobal("gtag", gtag);
    const { trackSevenSinsBigFiveView } = await import("@/lib/tracking/publicResultCta");
    expect(trackSevenSinsBigFiveView(locale)).toBe(false);
    grantAnalyticsConsent();
    expect(trackSevenSinsBigFiveView(locale)).toBe(true);
    window.history.replaceState({}, "", `${path}/take?token=private`);
    expect(trackSevenSinsBigFiveView(locale)).toBe(false);
    window.history.replaceState({}, "", `${path}/results/private-attempt`);
    expect(trackSevenSinsBigFiveView(locale)).toBe(false);
    expect(gtag).toHaveBeenCalledExactlyOnceWith("event", "seven_sins_big_five_cta_view", {
      locale,
      target_action: "questionnaire_result_bigfive",
      page_location: `https://fermatmind.com${path}`,
      page_referrer: "",
    });
  });
  it("records switched display language while retaining the actual quiz entry", async () => {
    window.history.replaceState({}, "", "/en/tests/explore/seven-sins-virtues-test/take");
    grantAnalyticsConsent();
    const gtag = vi.fn();
    vi.stubGlobal("gtag", gtag);
    const { trackSevenSinsBigFiveView } = await import("@/lib/tracking/publicResultCta");
    expect(trackSevenSinsBigFiveView("zh-TW")).toBe(true);
    expect(gtag).toHaveBeenCalledWith("event", "seven_sins_big_five_cta_view", {
      locale: "zh-TW",
      target_action: "questionnaire_result_bigfive",
      page_location: "https://fermatmind.com/en/tests/explore/seven-sins-virtues-test",
      page_referrer: "",
    });
  });

  it("counts one visible view per result and keeps the existing click event", async () => {
    window.history.replaceState({}, "", "/en/tests/explore/seven-sins-virtues-test/take");
    const gtag = vi.fn();
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 202 }));
    vi.stubGlobal("gtag", gtag);
    vi.stubGlobal("fetch", fetchMock);
    const callbacks = new Map<number, FrameRequestCallback>();
    let frame = 0;
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
      callbacks.set(++frame, callback);
      return frame;
    });
    vi.stubGlobal("cancelAnimationFrame", (id: number) => callbacks.delete(id));
    const paint = () => {
      for (const [id, callback] of [...callbacks]) {
        callbacks.delete(id);
        callback(0);
      }
    };
    const { SevenSinsBigFiveCta } = await import("@/components/questionnaires/SevenSinsBigFiveCta");
    render(<SevenSinsBigFiveCta locale="en" />);
    const link = screen.getByRole("link");
    vi.spyOn(link, "getBoundingClientRect").mockReturnValue(new DOMRect(20, 20, 100, 44));
    const originalHitTest = Object.getOwnPropertyDescriptor(document, "elementFromPoint");
    const hitTest = vi.fn().mockReturnValue(document.body);
    Object.defineProperty(document, "elementFromPoint", { configurable: true, value: hitTest });
    try {
      paint();
      expect(gtag).not.toHaveBeenCalled();
      grantAnalyticsConsent();
      window.dispatchEvent(new Event("fm:analytics-consent-updated"));
      paint();
      expect(gtag).not.toHaveBeenCalled();
      hitTest.mockReturnValue(link);
      window.dispatchEvent(new Event("scroll"));
      paint();
      window.dispatchEvent(new Event("scroll"));
      paint();
      expect(gtag.mock.calls.filter(([, event]) => event === "seven_sins_big_five_cta_view")).toHaveLength(1);

      window.addEventListener("click", event => event.preventDefault(), { once: true });
      fireEvent.click(link);
      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({
        eventName: "article_to_test_click",
        payload: { target_action: "questionnaire_result_bigfive", locale: "en" },
      });
    } finally {
      if (originalHitTest) Object.defineProperty(document, "elementFromPoint", originalHitTest);
      else Reflect.deleteProperty(document, "elementFromPoint");
    }
  });
});
