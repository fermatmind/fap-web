import { expect, test } from "@playwright/test";
import { startPublicContentApiFixture } from "./helpers/public-content-api-fixture";

const hostQuery = "use_xbridge3=true&loader_name=forest&need_sec_link=1&sec_link_scene=im&theme=light&unknown_host_parameter=1";
const production = process.env.PLAYWRIGHT_SERVER_MODE === "production";
const assessments = [
  { slug: "mbti-personality-test-16-personality-types", form: "mbti_36", scale: "MBTI", count: 36 },
  { slug: "holland-career-interest-test-riasec", form: "riasec_60", scale: "RIASEC", count: 60 },
  { slug: "iq-test-intelligence-quotient-assessment", form: "IQ_OWNER_ORIGINAL_30", scale: "IQ_RAVEN", count: 2 },
] as const;

test.use({
  userAgent: "Mozilla/5.0 (Linux; Android 12; wv) AppleWebKit/537.36 Chrome/100.0.4896.127 Mobile Safari/537.36 BytedanceWebview",
  locale: "zh-CN",
  viewport: { width: 390, height: 844 },
});

let stopFixture: () => Promise<void>;
test.beforeAll(async () => { stopFixture = await startPublicContentApiFixture(); });
test.afterAll(async () => { await stopFixture?.(); });

test("keeps the Chinese homepage and assessment entries usable in a restricted WebView @release", async ({ page, baseURL }) => {
  const errors: string[] = [];
  const origin = new URL(baseURL!).origin;
  const blockedScripts = new Set<string>();
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    const reportOnlyNotice = "The Content Security Policy directive 'upgrade-insecure-requests' is ignored when delivered in a report-only policy.";
    if (message.type() === "error" && message.text() !== reportOnlyNotice && !blockedScripts.has(message.location().url)) {
      errors.push(message.text());
    }
  });
  await page.route("**/*", (route) => {
    const request = route.request();
    if (request.resourceType() === "script" && new URL(request.url()).origin !== origin) {
      blockedScripts.add(request.url());
      return route.abort();
    }
    return route.continue();
  });
  await page.addInitScript((isProduction) => {
    const omit = (target: object, keys: string[]) => {
      for (const key of keys) Object.defineProperty(target, key, { value: undefined, configurable: true });
    };
    omit(Map, ["groupBy"]);
    omit(Object, ["groupBy", "hasOwn"]);
    omit(Array.prototype, ["at", "toSorted", "toReversed", "toSpliced", "with", "findLast", "findLastIndex"]);
    omit(Promise, ["withResolvers"]);
    omit(AbortSignal, ["timeout", "any"]);
    omit(URLSearchParams.prototype, ["size"]);
    omit(Set.prototype, ["union", "intersection", "difference", "symmetricDifference", "isSubsetOf", "isSupersetOf", "isDisjointFrom"]);
    omit(window, ["structuredClone"]);
    omit(crypto, ["randomUUID"]);
    // Next's development-only HMR client calls URL.canParse.
    if (isProduction) omit(URL, ["canParse"]);

    const deny = () => { throw new DOMException("Storage unavailable", "SecurityError"); };
    for (const storage of ["localStorage", "sessionStorage"]) {
      Object.defineProperty(window, storage, { get: deny });
    }
    Object.defineProperty(document, "cookie", { get: deny, set: deny });
  }, production);

  const home = `/?${hostQuery}`;
  expect((await page.goto(home))?.status()).toBe(200);
  await expect(page).toHaveURL(new URL(home, origin).href);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh");
  await expect(page.getByTestId("cookie-banner-decline")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1, name: "看清自己，走好每一步" })).toBeVisible();
  await page.getByRole("button", { name: "菜单", exact: true }).click();
  await expect(page.getByRole("dialog", { name: "菜单" })).toBeVisible();

  await page.route("**/api/v0.3/auth/guest*", route => route.fulfill({ json: { ok: true, fm_token: "fm_webview_synthetic_123456" } }));
  await page.route("**/api/v0.3/me/attempts/link-anon*", route => route.fulfill({ json: { ok: true, linked_attempt_ids: [] } }));
  await page.route("**/api/v0.3/attempts/start", route => {
    const data = route.request().postDataJSON();
    expect(route.request().headers()["x-career-guest-token"]).toMatch(/^[a-f0-9]{64}$/);
    return route.fulfill({ json: { ok: true, attempt_id: "webview-safe-test", scale_code: data.scale_code, form_code: data.form_code, question_count: 2 } });
  });
  for (const { slug, form, scale, count } of assessments) {
    const landing = `/zh/tests/${slug}`;
    const svg = { view_box: "0 0 20 20", paths: [{ d: "M 2 2 L 18 18", stroke: "#000" }] };
    const items = Array.from({ length: count }, (_, index) => ({
      question_id: `webview-${index + 1}`,
      order: index + 1,
      text: `兼容样本题 ${index + 1}`,
      text_zh: `兼容样本题 ${index + 1}`,
      ...(scale === "IQ_RAVEN" ? { stem: { prompt_zh: `兼容样本题 ${index + 1}`, svg } } : {}),
      options: (scale === "RIASEC" ? ["1", "2", "3", "4", "5"] : scale === "MBTI" ? ["A", "B", "C", "D", "E"] : ["A", "B"]).map(code => ({
        code, text: `选项 ${code}`, text_zh: `选项 ${code}`, ...(scale === "IQ_RAVEN" ? { svg } : {}),
      })),
    }));
    await page.route(`**/api/v0.3/scales/${scale}/questions*`, route => route.fulfill({ json: { ok: true, scale_code: scale, form_code: form, questions: { items } } }));
    if (scale === "IQ_RAVEN") {
      await page.route("**/api/v0.3/scales/IQ_INTELLIGENCE_QUOTIENT/questions*", route => route.fulfill({ json: { ok: true, scale_code: scale, questions: { items } } }));
      await page.route("**/api/v0.3/attempts/webview-safe-test/questions*", route => {
        const corsHeaders = {
          "access-control-allow-origin": origin,
          "access-control-allow-headers": "authorization, content-type, x-career-guest-token, x-anon-id, x-fm-locale",
          "access-control-allow-methods": "GET, OPTIONS",
        };
        if (route.request().method() === "OPTIONS") {
          return route.fulfill({ status: 204, headers: corsHeaders });
        }
        expect(route.request().headers().authorization).toBe("Bearer fm_webview_synthetic_123456");
        expect(route.request().headers()["x-career-guest-token"]).toMatch(/^[a-f0-9]{64}$/);
        const index = Number(new URL(route.request().url()).searchParams.get("index") ?? "0");
        return route.fulfill({
          headers: corsHeaders,
          json: {
            ok: true, schema_version: "fm.iq.question_delivery.v1", attempt_id: "webview-safe-test",
            scale_code: "IQ_INTELLIGENCE_QUOTIENT", scale_code_legacy: scale, bank_id: form, form_code: form, question_count: count,
            delivery: { mode: "current_question", index, window_size: 1, has_previous: index > 0, has_next: index < count - 1 },
            questions: { schema: "fm.iq.owner_image_bank.items.public.v1", items: [items[index]] },
            meta: { source: "attempt_bound_owner_bank", public_payload: true },
          },
        });
      });
    }
    expect((await page.goto(`${landing}?${hostQuery}`))?.status()).toBe(200);
    await expect(page.locator("main h1")).toBeVisible();
    await expect(page.getByTestId("cookie-banner-decline")).toBeVisible();
    if (scale === "IQ_RAVEN") {
      await expect(page.locator("main #take-the-test")).toBeVisible();
    } else {
      await expect(page.locator(`main a[href^="${landing}/take"]:visible`).first()).toBeVisible();
    }
    if (scale === "MBTI") {
      expect((await page.goto(`${landing}/take?form=mbti_93`))?.status()).toBe(200);
      await expect(page.getByRole("status").filter({ hasText: "93 题版仅供续答" })).toBeVisible();
      const quick = page.getByRole("link", { name: "免费开始 36 题快速版", exact: true });
      await expect(quick).toHaveAttribute("href", `${landing}/take?form=${form}`);
      await quick.click();
      await expect(page).toHaveURL(`${landing}/take?form=${form}`);
    } else {
      expect((await page.goto(`${landing}/take?form=${form}`))?.status()).toBe(200);
    }
    await expect(page.getByText("兼容样本题 1", { exact: true }).first()).toBeVisible();
    await page.getByRole("radio").first().click();
    if (scale === "IQ_RAVEN") {
      await expect(page.getByRole("radio").first()).toHaveAttribute("aria-checked", "true");
    } else {
      await expect(page.getByText("兼容样本题 2", { exact: true }).first()).toBeVisible();
    }
  }
  expect(errors).toEqual([]);
});
