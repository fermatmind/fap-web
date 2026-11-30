import { expect, test, type BrowserContext, type Page } from "@playwright/test";

const origin = process.env.WAFFO_E2E_ORIGIN || "http://127.0.0.1:3000";
const attempt = "11111111-2222-4333-8444-555555555555";
const order = "ord_local_waffo_mobile";
const resumeToken = "synthetic_checkout_resume." + "x".repeat(43);
const cashier = "https://pancake.waffo.ai/store/fixture/checkout/cs_mobile";
const resultPath = "/zh/career/assessment/result/" + attempt;
const options = [
  { provider: "waffo", currency: "CNY", sku: "CAREER94_REPORT_CNY_299", amount_cents: 299 },
  { provider: "alipay", currency: "CNY", sku: "CAREER94_REPORT_CNY_299", amount_cents: 299 },
  { provider: "waffo", currency: "USD", sku: "CAREER94_REPORT_USD_299", amount_cents: 299 },
];
const userAgents = {
  wechat: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 MicroMessenger/8.0.51",
  android: "Mozilla/5.0 (Linux; Android 14; Pixel 8; wv) AppleWebKit/537.36 Version/4.0 Chrome/131.0.0.0 Mobile Safari/537.36",
  safari: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1",
};
type State = { created: number; hosted: number; paid: boolean; observations: string[]; usedHeader: boolean; resultHeader: boolean };

async function routePayment(context: BrowserContext, state: State) {
  await context.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin === origin || url.protocol === "data:") return route.continue();
    if (route.request().url() === cashier) {
      state.hosted++;
      state.paid = true;
      return route.fulfill({ status: 302, headers: { location: origin + "/zh/pay/wait?order_no=" + order } });
    }
    return route.abort();
  });
  await context.route("**/api/**", route => {
    const url = new URL(route.request().url());
    const headers = route.request().headers();
    if (url.pathname.endsWith("/auth/guest")) return route.fulfill({ json: { ok: true, token: "fm_local_guest" } });
    if (url.pathname.endsWith("/orders/payment-observation") || /\/api\/v0\.[34]\/(?:events|track)(?:\/|$)/.test(url.pathname)) {
      state.observations.push(route.request().postDataJSON()?.stage ?? "other");
      return route.fulfill({ status: 204 });
    }
    if (url.pathname.endsWith("/career-assessment/results/" + attempt)) {
      const unlocked = state.paid && headers["x-result-access-token"] === resumeToken;
      state.resultHeader ||= unlocked;
      return route.fulfill({ json: {
        result: { riasec_public_projection_v1: { top_code: "IAR", scores_0_100: { I: 80, A: 70, R: 60, S: 50, E: 40, C: 30 } } },
        attempt_id: attempt, offers: unlocked ? [] : options, order_no: null, payment_state: unlocked ? "paid" : null,
        unlocked, ...(unlocked ? { premium: { dimensions: [], preferences: [], actions: [], condition_note: "本地续付完成", ai_prompt: "" } } : {}),
      } });
    }
    if (url.pathname.endsWith("/orders/checkout")) {
      state.created++;
      expect(route.request().postDataJSON()).toMatchObject({ provider: "waffo", attempt_id: attempt });
      return route.fulfill({ json: {
        ok: true, order_no: order, provider: "waffo", status: "pending", payment_resume_token: resumeToken,
        pay: { type: "redirect", value: cashier, provider: "waffo" },
      } });
    }
    if (url.pathname.endsWith("/orders/" + order)) {
      expect(url.searchParams.has("payment_recovery_token")).toBe(false);
      expect(headers["x-payment-recovery-token"]).toBe(resumeToken);
      state.usedHeader = true;
      return route.fulfill({ json: {
        ok: true, order_no: order, provider: "waffo", status: state.paid ? "paid" : "pending",
        attempt_id: attempt, result_url: resultPath,
        ...(state.paid ? { exact_result_entry: { attempt_id: attempt, access_state: "ready", report_state: "ready", actions: { page_href: resultPath } } }
          : { pay: { type: "redirect", value: cashier, provider: "waffo" } }),
      } });
    }
    return route.fulfill({ json: { ok: true } });
  });
}

async function deny(page: Page) {
  const banner = page.getByTestId("cookie-banner-decline");
  await expect(banner).toBeVisible();
  await banner.click();
  await expect(banner).toBeHidden();
}

for (const [environment, userAgent] of Object.entries({ ...userAgents, consentGranted: userAgents.android })) {
  test("390 × 844 Waffo continuation in " + environment, async ({ browser }) => {
    test.skip(environment === "consentGranted" && process.env.NEXT_PUBLIC_ANALYTICS_ENABLED !== "true", "Analytics is disabled for this server");
    const spec = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true };
    const state: State = { created: 0, hosted: 0, paid: false, observations: [], usedHeader: false, resultHeader: false };
    const original = await browser.newContext({ ...spec, userAgent });
    await routePayment(original, state);
    await original.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => { throw new Error("denied"); } } });
    });
    const page = await original.newPage();
    await page.goto(origin + resultPath);
    await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
    const buy = page.getByRole("button", { name: "微信支付 · ¥2.99" });
    const alipay = page.getByRole("button", { name: "支付宝 · ¥2.99" });
    await expect(buy).toBeVisible();
    await expect(alipay).toBeVisible();
    const sequence = await page.getByRole("button", { name: /微信支付 ·|支付宝 ·/ }).allTextContents();
    expect(sequence[0]).toContain("支付宝");
    if (environment === "android" && process.env.WAFFO_EVIDENCE_DIR) {
      await buy.scrollIntoViewIfNeeded();
      await page.screenshot({ path: process.env.WAFFO_EVIDENCE_DIR + "/移动支付选项-390x844.png" });
    }
    if (environment === "consentGranted") {
      await page.getByTestId("cookie-banner-accept").click();
    } else if (environment !== "wechat") {
      await deny(page);
    }
    await buy.click();
    await expect(page).toHaveURL(new RegExp("order_no=" + order + "#checkout_resume="));
    expect(state.created).toBe(1);

    let payment = page;
    if (environment === "wechat") {
      const guide = page.getByRole("region", { name: "请在外部浏览器继续付款" });
      await expect(guide).toBeVisible();
      await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
      const banner = page.locator("[data-cookie-banner]");
      await expect(banner).toBeVisible();
      const guideBox = await guide.boundingBox();
      const bannerBox = await banner.boundingBox();
      expect(guideBox!.y).toBeGreaterThanOrEqual(0);
      expect(guideBox!.y + guideBox!.height).toBeLessThan(bannerBox!.y);
      if (process.env.WAFFO_EVIDENCE_DIR) {
        await page.screenshot({ path: process.env.WAFFO_EVIDENCE_DIR + "/微信续付引导-390x844.png" });
      }
      for (const id of ["cookie-banner-accept", "cookie-banner-decline"]) {
        const hit = await page.getByTestId(id).evaluate(el => {
          const box = el.getBoundingClientRect();
          return el.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2));
        });
        expect(hit).toBe(true);
      }
      await deny(page);
      await guide.getByRole("button", { name: "复制结果/续付链接" }).click();
      const manual = guide.getByRole("textbox");
      await expect(manual).toHaveValue(page.url());
      await page.evaluate(() => {
        Object.defineProperty(navigator, "clipboard", { configurable: true, value: {
          writeText: async (value: string) => { document.body.dataset.copiedFixture = value; },
        } });
      });
      await guide.getByRole("button", { name: "复制结果/续付链接" }).click();
      await expect(guide.getByText("已复制，可在外部浏览器粘贴。")).toBeVisible();
      await expect(page.locator("body")).toHaveAttribute("data-copied-fixture", page.url());
      expect(state.hosted).toBe(0);

      const outside = await browser.newContext({ ...spec, userAgent: userAgents.safari });
      await outside.addInitScript(() => {
        document.documentElement?.setAttribute("data-empty-local-storage", String(localStorage.length === 0));
      });
      expect((await outside.storageState()).origins).toEqual([]);
      await routePayment(outside, state);
      payment = await outside.newPage();
      await payment.goto(page.url());
      await deny(payment);
    }
    await expect(payment.getByRole("button", { name: "继续当前订单支付" })).toBeVisible();
    await payment.getByRole("button", { name: "继续当前订单支付" }).click();
    await expect(payment).toHaveURL(origin + resultPath);
    await expect.poll(() => state.resultHeader).toBe(true);
    expect(state.usedHeader).toBe(true);
    expect(state.created).toBe(1);
    expect(state.hosted).toBe(1);
    if (environment === "consentGranted") {
      expect(state.observations).toEqual(expect.arrayContaining(["attempt_open", "return", "resume"]));
    } else {
      expect(state.observations).toEqual([]);
    }
  });
}
