import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LocaleProvider } from "@/components/i18n/LocaleContext";
import { SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";
import { CookieBanner } from "@/components/legal/CookieBanner";
import { COOKIE_BANNER_ENABLED } from "@/components/layout/siteChromeRules";

const CONSENT_KEY = "fm_consent_v1";
const route = vi.hoisted(() => ({ pathname: "/zh" }));

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams(window.location.search), usePathname: () => route.pathname }));

afterEach(() => {
  vi.restoreAllMocks();
  window.localStorage.clear();
  window.sessionStorage.clear();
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
    "/zh-TW/tests/explore/seven-sins-virtues-test",
    "/zh/attempts/123/report",
    "/zh/career/assessment/report",
    "/en/orders/123",
    "/en/cms-preview/articles",
    "/en/ad-placement/answer/explore/example",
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
    `/${locale}/tests/disc-behavioral-style-test`,
    `/${locale}/tests/enneagram-personality-test-nine-types`,
    `/${locale}/tests/jung-archetypes`,
    `/${locale}/tests/iq-test-intelligence-quotient-assessment/take`,
    `/${locale}/career/interests/cri`,
    `/${locale}/reports/samples/mbti`,
    `/${locale}/blog/example`,
    ...(["MBTI", "BIG5_OCEAN", "RIASEC", "IQ_RAVEN", "EQ_60"] as const).map(
      scale => `/${locale}/tests/${SCALE_CANONICAL_SLUG_MAP[scale]}`,
    ),
  ]);

  it.each(firstVisitPaths)("offers consent on %s", async pathname => {
    route.pathname = pathname;
    render(<LocaleProvider locale="zh"><CookieBanner /></LocaleProvider>);
    expect(await screen.findByTestId("cookie-banner-decline")).toBeVisible();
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

  it("remembers a refusal in session storage when persistent writes fail", async () => {
    const write = Storage.prototype.setItem;
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(function (this: Storage, key, value) {
      if (this === localStorage) throw new Error("blocked");
      write.call(this, key, value);
    });
    render(<LocaleProvider locale="zh"><CookieBanner /></LocaleProvider>);
    fireEvent.click(await screen.findByTestId("cookie-banner-decline"));
    expect(screen.queryByTestId("cookie-banner-decline")).toBeNull();
    expect(JSON.parse(sessionStorage.getItem(CONSENT_KEY)!)).toMatchObject({ analytics: "denied" });
  });

  it("allows a previously declined choice to be changed on the privacy page", async () => {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ analytics: "denied" }));
    route.pathname = "/zh/privacy";
    render(<LocaleProvider locale="zh"><CookieBanner /></LocaleProvider>);
    fireEvent.click(await screen.findByText("更改分析 Cookie 设置"));
    fireEvent.click(await screen.findByTestId("cookie-banner-accept"));
    expect(JSON.parse(localStorage.getItem(CONSENT_KEY)!)).toMatchObject({ analytics: "granted" });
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
