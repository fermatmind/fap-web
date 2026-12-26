import { startPublicContentApiFixture } from "./helpers/public-content-api-fixture";
import { expect, test } from "@playwright/test";
const illustratedSlugs = [
  "mbti-personality-test-16-personality-types",
  "big-five-personality-test-ocean-model",
  "iq-test-intelligence-quotient-assessment",
  "eq-test-emotional-intelligence-assessment",
];
const clinicalSlug = "clinical-depression-anxiety-assessment-professional-edition";
const sdsSlug = "depression-screening-test-standard-edition";

let stopPublicApiFixture: (() => Promise<void>) | undefined;
test.beforeAll(async () => { stopPublicApiFixture = await startPublicContentApiFixture(); });
test.afterAll(async () => { await stopPublicApiFixture?.(); });

for (const locale of ["en", "zh"] as const) {
  for (const slug of illustratedSlugs) {
    test(`${locale} ${slug} keeps editorial, references and FAQ in its illustrated landing`, async ({ page }) => {
      const response = await page.goto(`/${locale}/tests/${slug}`);
      expect(response?.status()).toBe(200);
      const main = page.getByRole("main");
      await expect(main.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(main.locator("article").first()).toBeVisible();
      await expect(main.locator("details summary").first()).toBeVisible();
      await expect(main.locator("details[open] p").first()).not.toBeEmpty();
      await expect(main.locator('a[href^="https://"]:not([href^="https://fermatmind.com"])').first()).toBeVisible();
      if (slug === "iq-test-intelligence-quotient-assessment") {
        await expect(main.locator("#take-the-test")).toBeVisible();
      } else {
        await expect(main.locator(`a[href*="/tests/${slug}/take"]:visible`).first()).toBeVisible();
      }
      await expect(page.getByTestId("tests-related-articles-section")).toHaveCount(0);
    });
  }
  for (const slug of [clinicalSlug, sdsSlug]) {
    test(`${locale} held ${slug} remains unavailable without fabricated related articles`, async ({ page }) => {
      const response = await page.goto(`/${locale}/tests/${slug}`);
      expect(response?.status()).toBe(200);
      const unavailable = locale === "en" ? "Assessment temporarily unavailable" : "测评暂不可用";
      await expect(page.getByRole("status").filter({ hasText: unavailable })).toBeVisible();
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      await expect(page.getByTestId("tests-related-articles-section")).toHaveCount(0);
      await expect(page.locator('main a[href*="/articles/"]')).toHaveCount(0);
      await expect(page.locator('main a[href*="/take"]')).toHaveCount(0);
    });
  }
}
