import { expect, test, type BrowserContext, type Page } from "@playwright/test";
import { canonicalReport } from "../contracts/fixtures/riasec/canonicalReport";

const origin = process.env.WAFFO_E2E_ORIGIN || "http://127.0.0.1:3000";
const attempt = "11111111-2222-4333-8444-555555555555";
const order = "ord_local_checkout_resume";
const token = "synthetic_checkout_resume." + "x".repeat(43);
const reportToken = "synthetic_report." + "y".repeat(43);
const browserPath = "/api/commerce/waffo/" + order;
const resultPath = "/zh/career/assessment/result/" + attempt;
const returnPath = "/zh/pay/wait?order_no=" + order;
const cashier = {
  waffo: "https://pancake.waffo.ai/store/fixture/checkout/cs_mobile",
  alipay: "https://openapi.alipay.com/gateway.do?sign=fixture",
};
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
const device = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true };
type Provider = keyof typeof cashier;
type State = {
  provider: Provider; created: number; hosted: number; paid: boolean; observations: string[];
  usedHeader: boolean; resultHeader: boolean; launchAttempts: number; delayGrant?: boolean; failFirstLaunch?: boolean; ingressProtected?: boolean; scale?: "BIG5_OCEAN" | "MBTI" | "RIASEC";
};

function fixture(provider: Provider, failFirstLaunch = false): State {
  return { provider, created: 0, hosted: 0, paid: false, observations: [], usedHeader: false, resultHeader: false,
    launchAttempts: 0, failFirstLaunch };
}

async function routePayment(context: BrowserContext, state: State, originalBrowser = false) {
  const reportPath = state.scale ? "/zh/result/" + attempt : resultPath;
  const reportOffers = state.scale ? options.map(offer => ({ ...offer, sku: state.scale + "_WEB_REPORT_" + offer.currency + "_299" })) : options;
  await context.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin === origin && url.pathname.endsWith("/pay/resume") && route.request().method() === "HEAD") {
      expect(url.searchParams.has("resume_token")).toBe(false);
      return route.fulfill({ status: 200, headers: state.ingressProtected === false ? {} : { "X-Checkout-Resume-Protection": "v1" } });
    }
    if (url.origin === origin || url.protocol === "data:") return route.continue();
    if (route.request().url() === cashier[state.provider]) {
      expect(route.request().headers()["referer"]).toBeUndefined();
      expect(route.request().url()).not.toContain(token);
      state.hosted++;
      if (!state.delayGrant) state.paid = true;
      return route.fulfill({ status: 302, headers: { location: origin + returnPath } });
    }
    return route.abort();
  });
  await context.route("**/api/**", async route => {
    const url = new URL(route.request().url());
    const headers = route.request().headers();
    expect(url.href).not.toContain(token);
    if (url.pathname === browserPath) {
      if (route.request().method() === "POST") {
        expect(headers["x-payment-recovery-token"]).toBe(token);
        const cookie = "__Secure-fm_waffo_checkout=fixture; HttpOnly; Secure; SameSite=Lax; Path=" + browserPath;
        return route.fulfill({ status: 204, headers: { "Set-Cookie": cookie } });
      }
      const stored = (await route.request().allHeaders()).cookie;
      if (!stored?.includes("__Secure-fm_waffo_checkout=fixture")) return route.fulfill({ status: 404 });
      return route.fulfill({ json: {
        ok: true, provider: "waffo", status: state.paid ? "paid" : "pending",
        ...(state.paid ? { exact_result_entry: {
          attempt_id: attempt, access_state: "ready", report_state: "ready",
          actions: { page_href: reportPath }, result_access_token: reportToken,
        } } : {}),
      } });
    }
    if (url.pathname.endsWith("/auth/guest")) return route.fulfill({ json: { ok: true, token: "fm_local_guest" } });
    if (url.pathname.endsWith("/orders/payment-observation") || /\/api\/v0\.[34]\/(?:events|track)(?:\/|$)/.test(url.pathname)) {
      state.observations.push(route.request().postDataJSON()?.stage ?? "other");
      return route.fulfill({ status: 204 });
    }
    if (url.pathname.endsWith("/career-assessment/results/" + attempt)) {
      const hasReportProof = [token, reportToken].includes(headers["x-result-access-token"]);
      const ownsOriginalReport = originalBrowser && headers["x-career-guest-token"] === "a".repeat(64);
      const unlocked = state.paid && (hasReportProof || ownsOriginalReport);
      state.resultHeader ||= state.paid && hasReportProof;
      return route.fulfill({ json: {
        result: { riasec_public_projection_v1: { top_code: "IAR", scores_0_100: { I: 80, A: 70, R: 60, S: 50, E: 40, C: 30 } } },
        attempt_id: attempt, offers: state.created ? [] : options, order_no: state.created ? order : null,
        payment_state: unlocked ? "paid" : state.created ? "pending" : null,
        unlocked, ...(unlocked ? { premium: { dimensions: [], preferences: [], actions: [], condition_note: "本地续付完成", ai_prompt: "" } } : {}),
      } });
    }
    if (state.scale && url.pathname.startsWith("/api/v0.3/attempts/" + attempt + "/")) {
      const unlocked = state.paid && [token, reportToken].includes(headers["x-result-access-token"]);
      state.resultHeader ||= unlocked;
      const purchase = {
        attempt_id: attempt, unlocked, offers: state.created ? [] : reportOffers,
        order_no: state.created ? order : null, payment_state: unlocked ? "paid" : state.created ? "pending" : null,
      };
      const projection = {
        ok: true, attempt_id: attempt, scale_code: state.scale,
        ...(state.scale === "RIASEC" ? { riasec_purchase: purchase } : { report_purchase: purchase }),
      };
      if (url.pathname.endsWith("/report-access")) {
        return route.fulfill({ json: {
          ...projection, access_state: unlocked ? "ready" : "locked", report_state: "ready", pdf_state: "missing",
          reason_code: unlocked ? "payment_verified" : "payment_required",
          actions: { page_href: "/result/" + attempt }, payload: { locked: !unlocked },
        } });
      }
      if (state.scale === "RIASEC") {
        const riasec = canonicalReport().riasec_public_projection_v2;
        return route.fulfill({ json: {
          ...projection, meta: { scale_code: "RIASEC" },
          result: { scale_code: "RIASEC", type_code: "RIA" },
          riasec_public_projection_v2: { ...riasec, private_result_authority: undefined },
        } });
      }
      return route.fulfill({ json: {
        ...projection, meta: { scale_code: state.scale }, locked: !unlocked, access_level: unlocked ? "premium" : "free",
        free_full_report_mode: false, paywall_suppressed: false,
        result: { scale_code: state.scale, type_code: "OCEAN", scores_pct: { O: 80, C: 70, E: 60, A: 55, N: 50 } },
      } });
    }
    const internalLaunch = "/api/v0.3/orders/" + order + "/pay/alipay";
    const pay = state.provider === "alipay"
      ? { type: "html", value: internalLaunch + "?scene=mobile", provider: "alipay" }
      : { type: "redirect", value: cashier.waffo, provider: "waffo" };
    if (url.pathname.endsWith("/orders/checkout")) {
      state.created++;
      expect(route.request().postDataJSON()).toMatchObject({ provider: state.provider, attempt_id: attempt });
      return route.fulfill({ json: { ok: true, order_no: order, provider: state.provider, status: "pending", payment_resume_token: token, pay } });
    }
    if (url.pathname === internalLaunch) {
      state.launchAttempts++;
      expect(headers["x-payment-recovery-token"]).toBe(token);
      if (state.failFirstLaunch && state.launchAttempts === 1) return route.fulfill({ status: 503 });
      return route.fulfill({ json: { ok: true, redirect_url: cashier.alipay } });
    }
    if (url.pathname.endsWith("/orders/" + order)) {
      if (headers["x-payment-recovery-token"] !== token) {
        return route.fulfill({ status: 404, json: { ok: false, error_code: "NOT_FOUND" } });
      }
      state.usedHeader = true;
      return route.fulfill({ json: {
        ok: true, order_no: order, provider: state.provider, status: state.paid ? "paid" : "pending",
        attempt_id: attempt, result_url: reportPath,
        ...(state.paid ? { exact_result_entry: { attempt_id: attempt, access_state: "ready", report_state: "ready", actions: { page_href: reportPath } } } : { pay }),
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

function buy(page: Page, provider: Provider) {
  return page.getByRole("button", { name: provider === "waffo" ? "微信支付 · ¥2.99" : "支付宝 · ¥2.99" });
}

async function expectUnlocked(page: Page, state: State) {
  await expect(page).toHaveURL(origin + resultPath, { timeout: 15000 });
  await expect.poll(() => state.resultHeader, { timeout: 15000 }).toBe(true);
  expect(state.usedHeader).toBe(true);
  expect(state.hosted).toBe(1);
  expect(state.created).toBe(1);
}

for (const provider of ["waffo", "alipay"] as const) {
  test("390 × 844 WeChat guide and blank-browser continuation for " + provider, async ({ browser }) => {
    const state = fixture(provider, provider === "alipay");
    const wechat = await browser.newContext({ ...device, userAgent: userAgents.wechat });
    await routePayment(wechat, state, true);
    await wechat.addInitScript(() => {
      localStorage.setItem("fm_career_guest_key_v1", "a".repeat(64));
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => { throw new Error("denied"); } } });
    });
    const page = await wechat.newPage();
    await page.goto(origin + resultPath);
    await expect(buy(page, provider)).toBeVisible();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await buy(page, provider).click();
    await expect(page).toHaveURL(/\/pay\/resume\?.*resume_token=/, { timeout: 15000 });
    const guide = page.getByRole("dialog", { name: "去浏览器完成支付，自动解锁报告" });
    await expect(guide).toBeVisible();
    await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
    const guideRect = await guide.boundingBox();
    expect(guideRect).toMatchObject({ x: 0, y: 0, width: 390, height: 844 });
    const arrow = await guide.getByTestId("checkout-guide-arrow").boundingBox();
    expect(arrow!.x + arrow!.width).toBeGreaterThan(375);
    expect(arrow!.y).toBeLessThan(20);
    if (provider === "waffo" && process.env.WAFFO_EVIDENCE_DIR) {
      await page.screenshot({ path: process.env.WAFFO_EVIDENCE_DIR + "/微信续付引导-390x844.png" });
    }
    await guide.getByRole("button", { name: "复制续付链接" }).click();
    await expect(guide.getByRole("textbox")).toHaveValue(page.url());
    await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: {
      writeText: async (value: string) => { document.body.dataset.copiedFixture = value; },
    } }));
    await guide.getByRole("button", { name: "复制续付链接" }).click();
    await expect(guide.getByText("已复制续付链接")).toBeVisible();
    await expect(page.locator("body")).toHaveAttribute("data-copied-fixture", page.url());
    const copiedUrl = page.url();
    expect(state.hosted).toBe(0);
    expect(state.launchAttempts).toBe(0);
    if (provider === "waffo") await page.keyboard.press("Escape");
    else await guide.getByRole("button", { name: "返回结果页" }).click();
    await expect(page).toHaveURL(origin + resultPath, { timeout: 15000 });
    await expect(guide).toBeHidden();
    await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
    for (const id of ["cookie-banner-accept", "cookie-banner-decline"]) {
      const hit = await page.getByTestId(id).evaluate(el => {
        const box = el.getBoundingClientRect();
        return el.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2));
      });
      expect(hit).toBe(true);
    }
    await deny(page);

    const outside = await browser.newContext({ ...device, userAgent: userAgents.safari });
    expect((await outside.storageState()).origins).toEqual([]);
    await routePayment(outside, state);
    const external = await outside.newPage();
    await external.addInitScript(() => localStorage.setItem("fm_consent_v1", JSON.stringify({ analytics: "denied" })));
    const cleanUrl = external.waitForURL(url => url.pathname.endsWith("/pay/resume") && !url.searchParams.has("resume_token"), { waitUntil: "commit" });
    const response = await external.goto(copiedUrl);
    expect(response?.headers()["cache-control"]).toMatch(/\bno-store\b/);
    expect(response?.headers()["referrer-policy"]).toBe("no-referrer");
    await cleanUrl;
    await expect(external.getByRole("dialog")).toHaveCount(0);
    if (provider === "alipay") {
      await expect(external.getByText("收银台暂时未打开，请点击继续支付原订单。")).toBeVisible();
      await external.getByRole("button", { name: "继续支付原订单" }).click();
      await expect.poll(() => state.launchAttempts).toBe(2);
    }
    await expectUnlocked(external, state);
    const originalReport = page.waitForResponse(response =>
      response.url().includes("/career-assessment/results/" + attempt) && response.ok()
    );
    await page.reload();
    const originalResponse = await originalReport;
    expect(originalResponse.request().headers()["x-result-access-token"]).toBeUndefined();
    expect(await originalResponse.json()).toMatchObject({ unlocked: true, attempt_id: attempt });
    await expect(page.getByText("保存到我的账户", { exact: true })).toBeVisible();
    expect(state.created).toBe(1);
    expect(state.hosted).toBe(1);
    expect(state.observations).toEqual([]);
  });
}

for (const [environment, agent] of [["android", userAgents.android], ["safari", userAgents.safari]]) {
  test("390 × 844 direct checkout outside WeChat in " + environment, async ({ browser }) => {
    const state = fixture("waffo");
    const context = await browser.newContext({ ...device, userAgent: agent });
    await routePayment(context, state);
    const page = await context.newPage();
    await page.goto(origin + resultPath);
    await expect(buy(page, "waffo")).toBeVisible();
    const orderButtons = await page.getByRole("button", { name: /微信支付 ·|支付宝 ·/ }).allTextContents();
    expect(orderButtons[0]).toContain("支付宝");
    if (environment === "android" && process.env.WAFFO_EVIDENCE_DIR) {
      await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
      await buy(page, "waffo").scrollIntoViewIfNeeded();
      await page.screenshot({ path: process.env.WAFFO_EVIDENCE_DIR + "/移动支付选项-390x844.png" });
    }
    await deny(page);
    await buy(page, "waffo").click();
    await expectUnlocked(page, state);
    await expect(page.getByRole("dialog")).toHaveCount(0);
    expect(state.observations).toEqual([]);
  });
}

test("390 × 844 legacy fragment link resumes with consent and single launch", async ({ browser }) => {
  test.skip(process.env.NEXT_PUBLIC_ANALYTICS_ENABLED !== "true", "Analytics is disabled for this server");
  const state = fixture("waffo");
  state.created = 1;
  const context = await browser.newContext({ ...device, userAgent: userAgents.android });
  await context.addInitScript(() => localStorage.setItem("fm_consent_v1", JSON.stringify({ analytics: "granted" })));
  await routePayment(context, state);
  const page = await context.newPage();
  await page.goto(origin + returnPath + "#checkout_resume=" + token);
  await expectUnlocked(page, state);
  await expect.poll(() => state.observations, { timeout: 15000 }).toEqual(expect.arrayContaining(["attempt_open", "resume"]));
});

test("390 × 844 Alipay automatically opens the original cashier", async ({ browser }) => {
  const state = fixture("alipay");
  state.created = 1;
  const context = await browser.newContext({ ...device, userAgent: userAgents.safari });
  await routePayment(context, state);
  const page = await context.newPage();
  await page.goto(origin + "/zh/pay/resume?order_no=" + order + "&resume_token=" + token);
  await expectUnlocked(page, state);
  expect(state.launchAttempts).toBe(1);
});

test("Waffo return authorizes another tab and waits for the paid grant without creating a new order", async ({ browser }) => {
  const state = fixture("waffo");
  state.created = 1;
  state.delayGrant = true;
  const context = await browser.newContext({ ...device, userAgent: userAgents.safari });
  expect(await context.storageState()).toEqual({ cookies: [], origins: [] });
  await routePayment(context, state);
  const checkout = await context.newPage();
  await checkout.goto(origin + "/zh/pay/resume?order_no=" + order + "&resume_token=" + token);
  await expect.poll(() => state.hosted).toBe(1);
  const otherTab = await context.newPage();
  const pending = otherTab.waitForResponse(response => response.url().includes(browserPath) && response.ok());
  await otherTab.goto(origin + returnPath);
  expect(await (await pending).json()).toEqual({ ok: true, provider: "waffo", status: "pending" });
  expect(state.resultHeader).toBe(false);
  state.paid = true;
  await expectUnlocked(otherTab, state);
  await expect(otherTab.getByText("保存到我的账户", { exact: true })).toBeVisible();
  expect(state.launchAttempts).toBe(0);
  await context.close();
});

test("A paid Waffo order number alone does not expose the private report", async ({ browser }) => {
  const state = fixture("waffo");
  state.paid = true;
  const context = await browser.newContext({ ...device, userAgent: userAgents.safari });
  await routePayment(context, state);
  const page = await context.newPage();
  await page.goto(origin + returnPath);
  await expect(page.getByTestId("order-recovery-lookup-link")).toBeVisible();
  await expect(page.getByText(/无需再次付款/)).toBeVisible();
  await expect(page).toHaveURL(origin + returnPath);
  expect(state.resultHeader).toBe(false);
  expect(state.hosted).toBe(0);
  expect(state.created).toBe(0);
  await context.close();
});

test("Waffo browser authorization rejects a cross-site caller", async ({ request }) => {
  const response = await request.post(origin + browserPath, {
    headers: {
      Origin: "https://unrelated.example",
      "Sec-Fetch-Site": "cross-site",
      "X-Payment-Recovery-Token": token,
    },
  });

  expect(response.status()).toBe(403);
  expect(response.headers()["set-cookie"]).toBeUndefined();
});

test("390 × 844 a paid continuation goes directly to its private result", async ({ browser }) => {
  const state = fixture("alipay");
  state.created = 1;
  state.paid = true;
  const context = await browser.newContext({ ...device, userAgent: userAgents.safari });
  await routePayment(context, state);
  const page = await context.newPage();
  await page.goto(origin + "/zh/pay/resume?order_no=" + order + "&resume_token=" + token);
  await expect(page).toHaveURL(origin + resultPath, { timeout: 15000 });
  await expect.poll(() => state.resultHeader, { timeout: 15000 }).toBe(true);
  expect(state.launchAttempts).toBe(0);
  expect(state.hosted).toBe(0);
});

test("390 × 844 Holland report opens after a payment return without the checkout cookie", async ({ browser }) => {
  const state = { ...fixture("waffo"), created: 1, paid: true, scale: "RIASEC" as const };
  const context = await browser.newContext({ ...device, userAgent: userAgents.safari });
  await routePayment(context, state);
  const page = await context.newPage();
  await page.addInitScript(({ orderNo, proof }) => {
    sessionStorage.setItem("fm.checkout_access." + orderNo, proof);
  }, { orderNo: order, proof: token });

  const browserMiss = page.waitForResponse(response =>
    new URL(response.url()).pathname === browserPath && response.status() === 404
  );
  await page.goto(origin + returnPath);
  await browserMiss;

  await expect(page).toHaveURL(origin + "/zh/result/" + attempt, { timeout: 30000 });
  await expect(page.getByTestId("riasec-reading-report")).toBeVisible({ timeout: 15000 });
  expect(state.usedHeader).toBe(true);
  expect(state.resultHeader).toBe(true);
  expect(state.created).toBe(1);
  expect(state.hosted).toBe(0);
  await context.close();
});

test("390 × 844 an unprotected ingress keeps the credential in the fragment", async ({ browser }) => {
  const state = fixture("waffo");
  state.ingressProtected = false;
  const context = await browser.newContext({ ...device, userAgent: userAgents.wechat });
  await routePayment(context, state);
  const page = await context.newPage();
  await page.goto(origin + resultPath);
  const readiness = page.waitForResponse(response => response.url().includes("/pay/resume") && response.request().method() === "HEAD");
  await buy(page, "waffo").click();
  await readiness;
  await expect(page.getByRole("dialog")).toBeVisible();
  expect(new URL(page.url()).searchParams.has("resume_token")).toBe(false);
  expect(new URL(page.url()).hash).toBe("#checkout_resume=" + token);
  expect(state.hosted).toBe(0);
});


for (const [scale, provider] of [
  ["BIG5_OCEAN", "alipay"], ["BIG5_OCEAN", "waffo"], ["MBTI", "alipay"], ["MBTI", "waffo"],
] as const) {
  test(`390 × 844 ${scale} uses the shared checkout for ${provider}`, async ({ browser }) => {
    const state = { ...fixture(provider), scale };
    const context = await browser.newContext({ ...device, userAgent: userAgents.wechat });
    await routePayment(context, state);
    const page = await context.newPage();
    await page.goto(origin + "/zh/result/" + attempt);
    const result = page.getByTestId("mainstream-paid-result");
    const paymentButtons = result.getByRole("button", { name: /^(支付宝|微信支付|海外银行卡) ·/ });
    await expect(paymentButtons).toHaveText(["支付宝 · ¥2.99", "微信支付 · ¥2.99", "海外银行卡 · US$2.99"]);
    await expect(result.getByText(/接收收据的邮箱/)).toBeVisible();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    expect(state.created).toBe(0);
    await deny(page);
    if (scale === "BIG5_OCEAN" && provider === "alipay" && process.env.WAFFO_EVIDENCE_DIR) {
      await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
      await result.getByText(/接收收据的邮箱/).scrollIntoViewIfNeeded();
      await page.screenshot({ path: process.env.WAFFO_EVIDENCE_DIR + "/大五支付选项-390x844.png" });
    }
    await buy(page, provider).click();
    await expect(page).toHaveURL(/\/pay\/resume\?.*resume_token=/, { timeout: 15000 });
    const guide = page.getByRole("dialog", { name: "去浏览器完成支付，自动解锁报告" });
    await expect(guide).toBeVisible();
    expect(await guide.boundingBox()).toMatchObject({ x: 0, y: 0, width: 390, height: 844 });
    expect(state.hosted).toBe(0);

    const outside = await browser.newContext({ ...device, userAgent: userAgents.safari });
    expect((await outside.storageState()).origins).toEqual([]);
    await routePayment(outside, state);
    const external = await outside.newPage();
    const cleanUrl = external.waitForURL(url => url.pathname.endsWith("/pay/resume") && !url.searchParams.has("resume_token"), { waitUntil: "commit" });
    await external.goto(page.url());
    await cleanUrl;
    await expect(external).toHaveURL(origin + "/zh/result/" + attempt, { timeout: 15000 });
    await expect.poll(() => state.resultHeader, { timeout: 15000 }).toBe(true);
    expect(state.created).toBe(1);
    expect(state.hosted).toBe(1);
    if (provider === "alipay") expect(state.launchAttempts).toBe(1);
    expect(state.observations).toEqual([]);
    await outside.close();
    await context.close();
  });
}
