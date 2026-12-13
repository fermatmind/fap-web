import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LocaleProvider } from "@/components/i18n/LocaleContext";
import { SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";
import { CookieBanner } from "@/components/legal/CookieBanner";
import { COOKIE_BANNER_ENABLED } from "@/components/layout/siteChromeRules";

const CONSENT_KEY = "fm_consent_v1";
const route = vi.hoisted(() => ({ pathname: "/zh" }));

vi.mock("next/navigation", () => ({ usePathname: () => route.pathname }));

afterEach(() => {
  window.localStorage.clear();
  route.pathname = "/zh";
});

describe("cookie banner gate contract", () => {
  it("renders the cookie banner while analytics consent is unknown after hydration", async () => {
    expect(COOKIE_BANNER_ENABLED).toBe(true);

    render(
      <LocaleProvider locale="zh">
        <CookieBanner />
      </LocaleProvider>
    );

    expect(await screen.findByText(/我们使用 Cookie 和分析工具来提升服务质量。/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "接受" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "拒绝" })).toBeInTheDocument();
  });

  it.each([
    "/zh/tests/explore/chiikawa",
    "/en/tests/explore/death-note/take",
    "/zh-TW/tests/explore/gta-6-character-quiz/results/lucia-caminos",
    "/zh/tests/play/global-history-quiz/take",
    "/en/share/friendship/example/manage",
    "/zh/tests/explore/disc/take",
    "/zh/tests/disc-behavioral-style-test",
    "/zh/tests/enneagram-personality-test-nine-types",
    "/en/tests/enneagram-personality-test-nine-types",
    "/zh-TW/tests/enneagram-personality-test-nine-types",
    "/zh/tests/big-five-personality-test-ocean-model",
    "/zh/tests/big-five-personality-test-ocean-model/",
    "/en/tests/big-five-personality-test-ocean-model",
    "/zh-TW/tests/big-five-personality-test-ocean-model",
    "/en/tests/jung-archetypes",
    "/zh-TW/tests/mbti-test",
    "/en/tests-extra",
    "/zh-TW/tests/explore/seven-sins-virtues-test",
    "/en/tests/big-five-personality-test-ocean-model/take",
    "/zh/tests/iq-test-intelligence-quotient-assessment/take",
    "/zh-TW/result/preview",
    "/zh/pay/resume",
  ])("hides the banner on %s without storing an analytics decision", (pathname) => {
    route.pathname = pathname;

    render(<LocaleProvider locale="zh"><CookieBanner /></LocaleProvider>);

    expect(screen.queryByTestId("cookie-banner-decline")).not.toBeInTheDocument();
    expect(window.localStorage.getItem(CONSENT_KEY)).toBeNull();
  });

  it.each(["/", "/zh", "/en", "/zh-TW", "/en/"])("keeps the analytics choice on the homepage at %s", async (pathname) => {
    route.pathname = pathname;

    render(<LocaleProvider locale="zh"><CookieBanner /></LocaleProvider>);

    expect(await screen.findByTestId("cookie-banner-decline")).toBeVisible();
  });

  const firstVisitPaths = ["zh", "en", "zh-TW"].flatMap(locale => [
    `/${locale}/tests`,
    ...(["MBTI", "BIG5_OCEAN", "RIASEC", "IQ_RAVEN", "EQ_60"] as const).map(
      scale => `/${locale}/tests/${SCALE_CANONICAL_SLUG_MAP[scale]}`,
    ),
  ]).filter(path => !path.endsWith("/big-five-personality-test-ocean-model"));

  it.each(firstVisitPaths)("keeps the consent prompt off %s", async pathname => {
    route.pathname = pathname;
    render(<LocaleProvider locale="zh"><CookieBanner /></LocaleProvider>);
    expect(screen.queryByTestId("cookie-banner-decline")).toBeNull();
    expect(window.localStorage.getItem(CONSENT_KEY)).toBeNull();
  });

  it.each(["granted", "denied"])("keeps a stored %s choice across eligible locales", async analytics => {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify({ analytics }));
    const view = render(<LocaleProvider locale="zh"><CookieBanner /></LocaleProvider>);
    route.pathname = "/zh-TW/tests";
    view.rerender(<LocaleProvider locale="zh"><CookieBanner traditional /></LocaleProvider>);
    expect(screen.queryByTestId("cookie-banner-decline")).not.toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem(CONSENT_KEY) || "{}")).toMatchObject({ analytics });
  });

  it("stores granted analytics consent and hides after accept", async () => {
    render(
      <LocaleProvider locale="zh">
        <CookieBanner />
      </LocaleProvider>
    );

    fireEvent.click(await screen.findByRole("button", { name: "接受" }));

    expect(JSON.parse(window.localStorage.getItem(CONSENT_KEY) || "{}")).toMatchObject({
      analytics: "granted",
    });
    await waitFor(() => expect(screen.queryByRole("button", { name: "接受" })).toBeNull());
  });

  it("does not render a pre-hydration clickable banner before reading browser consent state", () => {
    window.localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ analytics: "granted", updatedAt: "2026-05-28T00:00:00.000Z" })
    );

    render(
      <LocaleProvider locale="zh">
        <CookieBanner />
      </LocaleProvider>
    );

    expect(screen.queryByRole("button", { name: "接受" })).toBeNull();
  });
});
