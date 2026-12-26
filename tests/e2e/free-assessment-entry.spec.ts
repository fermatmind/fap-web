import { expect, test } from "@playwright/test";
import { startPublicContentApiFixture } from "./helpers/public-content-api-fixture";

let stopPublicApiFixture: (() => Promise<void>) | undefined;
test.beforeAll(async () => { stopPublicApiFixture = await startPublicContentApiFixture(); });
test.afterAll(async () => { await stopPublicApiFixture?.(); });

test("@release public fixture rejects unmapped reads and commerce writes", async ({ request }) => {
  const missing = await request.get("http://127.0.0.1:8000/api/v0.3/unmapped-e2e-contract");
  expect(missing.status()).toBe(404);
  expect(await missing.json()).toMatchObject({ error_code: "UNMOCKED_PUBLIC_REQUEST" });
  const order = await request.post("http://127.0.0.1:8000/api/v0.3/orders", { data: {} });
  expect(order.status()).toBe(404);
  expect(await order.json()).toMatchObject({ error_code: "UNMOCKED_PUBLIC_REQUEST" });
});

const slugs = [
  "mbti-personality-test-16-personality-types",
  "big-five-personality-test-ocean-model",
  "enneagram-personality-test-nine-types",
  "holland-career-interest-test-riasec",
  "iq-test-intelligence-quotient-assessment",
  "eq-test-emotional-intelligence-assessment",
];

for (const locale of ["en", "zh"] as const) {
  for (const slug of slugs) {
    test(`@release @free ${locale} ${slug} exposes free assessment entry without checkout`, async ({ page, request }) => {
      const lookupResponse = await request.get(
        `http://127.0.0.1:8000/api/v0.3/scales/lookup?slug=${slug}&locale=${locale}`
      );
      expect(lookupResponse.status()).toBe(200);
      const lookup = await lookupResponse.json();
      expect(lookup.capabilities.paywall_mode).toBe("free_only");
      expect(lookup.commercial).toMatchObject({
        price_tier: "FREE",
        report_unlock_sku: null,
        upgrade_sku: null,
        offers: [],
      });

      const commerceRequests: string[] = [];
      page.on("request", (req) => {
        if (/\/(?:orders|payments|checkout)(?:[/?]|$)/.test(new URL(req.url()).pathname)) {
          commerceRequests.push(req.url());
        }
      });
      const response = await page.goto(`/${locale}/tests/${slug}`);
      expect(response?.status()).toBe(200);
      await expect(page.locator("main h1")).toBeVisible();
      // A preceding backend-off scenario must not poison this published entry.
      await expect(page.locator("main").getByRole("status").filter({
        hasText: /temporarily unavailable|暂不可用|暂停开放/i,
      })).toHaveCount(0);
      if (slug.startsWith("iq-")) {
        // The 52-question entry now starts in-place. This public-content fixture
        // intentionally does not supply private auth/attempt/question responses.
        await expect(page.locator('main a[href="#take-the-test"]:visible').first()).toBeVisible();
        await expect(page.locator('main #take-the-test')).toBeVisible();
      } else {
        const entry = page.locator(`main a[href^="/${locale}/tests/${slug}/take"]:visible`).first();
        await expect(entry).toBeVisible();
        if (slug.startsWith("mbti-")) {
          // Both public form choices are now visible in the landing navigation.
          await expect(page.locator(`main a[href="/${locale}/tests/${slug}/take?form=mbti_144"]:visible`).first()).toBeVisible();
          await expect(page.locator(`main a[href="/${locale}/tests/${slug}/take?form=mbti_36"]:visible`).first()).toBeVisible();
        }
      }
      await expect(page.getByRole("button", { name: /unlock (?:full |the )?report|buy now|checkout|解锁报告|立即购买|支付解锁/i })).toHaveCount(0);
      await expect(page.locator('main a[href*="/checkout"], main a[href*="/orders/new"]')).toHaveCount(0);
      expect(commerceRequests).toEqual([]);
    });
  }
}

for (const slug of slugs) {
  test(`@release ${slug} uses the complete Traditional landing shell and switches in place`, async ({ page }) => {
    const suffix = `/tests/${slug}`;
    await page.setViewportSize({ width: 1430, height: 940 });
    await page.goto(`/zh${suffix}`);
    await expect(page.locator("[data-site-header-ready=true]")).toBeVisible();
    const language = page.locator('button[aria-controls="site-language-menu"]');
    await language.click();
    const target = `/zh-TW${suffix}`;
    const traditional = page.getByRole("menuitem", { name: "繁體中文" });
    await expect(traditional).toHaveAttribute("href", target);
    await traditional.click();
    await page.waitForURL(url => url.pathname === target);
    await expect(page.locator("html")).toHaveAttribute("lang", "zh-TW");
    const main = page.locator("main[data-test-landing-read-source]");
    await expect(main.locator("h1")).toBeVisible();
    const faqHeading = main.locator(slug.startsWith("mbti-") ? "#assessment-faq h2" : slug.startsWith("holland-") ? "#holland-faq h2" : "#faq h2");
    await expect(faqHeading).toBeVisible();
    if (slug.startsWith("iq-")) {
      await expect(main.locator('a[href="#take-the-test"]:visible').first()).toBeVisible();
      await expect(main.locator('#take-the-test')).toBeVisible();
    } else {
      const cta = main.locator(`a[href^="/zh-TW${suffix}/take"]:visible`).first();
      await expect(cta).toBeVisible();
    }
    if (slug.startsWith("mbti")) await expect(main.getByRole("group", { name: "切換報告範例" }).getByRole("button")).toHaveCount(3);
    if (slug.startsWith("iq")) {
      const practice = main.locator("#how-it-works");
      const choices = practice.getByRole("group", { name: "選擇下一格的指針方向", exact: true });
      await expect(choices.getByRole("button")).toHaveCount(3);
      await expect(practice.getByText("點選一個方向試試，練習不計分。", { exact: true })).toBeVisible();
      const writes: string[] = [];
      page.on("request", req => {
        if (req.method() === "POST" && /\/(?:attempts|orders|payments)(?:[/?]|$)/.test(new URL(req.url()).pathname)) writes.push(req.url());
      });
      const correct = choices.getByRole("button", { name: "朝左", exact: true });
      await correct.click();
      await expect(correct).toHaveAttribute("aria-pressed", "true");
      await expect(practice.getByText("答對了！每次順時針轉 90°，下一格朝左。", { exact: true })).toBeVisible();
      expect(writes).toEqual([]);
    }
    if (slug.startsWith("holland")) await expect(main.getByRole("link", { name: "查看 60 題報告範例", exact: true })).toHaveAttribute("href", "/zh-TW/reports/samples/holland");
    for (const width of [1430, 390]) {
      await page.setViewportSize({ width, height: 940 });
      const faq = await faqHeading.boundingBox();
      expect(faq?.x).toBeGreaterThan(0);
    }
  });
}
