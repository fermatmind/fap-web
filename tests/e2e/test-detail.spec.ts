import { startPublicContentApiFixture } from "./helpers/public-content-api-fixture";
import { expect, test } from "@playwright/test";

let stopPublicApiFixture: (() => Promise<void>) | undefined;
test.beforeAll(async () => { stopPublicApiFixture = await startPublicContentApiFixture(); });
test.afterAll(async () => { await stopPublicApiFixture?.(); });

for (const locale of ["en", "zh"] as const) {
  test(`${locale} Big Five landing exposes the free 90-item form and its OCEAN report preview`, async ({ page }) => {
    const slug = "big-five-personality-test-ocean-model";
    await page.goto(`/${locale}/tests/${slug}`);
    const hero = page.getByTestId("entry-hero");
    const heading = locale === "en" ? "Free Big Five Test — Explore Your OCEAN Profile" : "大五人格免费测试 — 测出你的完整 五维人格剖面。";
    await expect(hero.getByRole("heading", { level: 1, name: heading, exact: true })).toBeVisible();
    await expect(hero.locator("p").first()).toContainText(locale === "en" ? "90-item Big Five personality questionnaire" : "完成 90 题自评");
    const start = hero.getByRole("link", { name: locale === "en" ? "Start free test" : "免费开始 90 题测试", exact: true });
    await expect(start).toBeVisible();
    await expect(start).toHaveAttribute("href", `/${locale}/tests/${slug}/take?form=big5_90`);
    await expect(hero.locator('a[href*="form=big5_120"]')).toHaveCount(0);
    const preview = hero.locator("#scored-report-example");
    await expect(preview).toBeVisible();
    await expect(preview.getByRole("tab")).toHaveCount(3);
    const panel = preview.getByRole("tabpanel");
    await expect(panel.locator("#trio-report-view dl dt")).toHaveText(locale === "en"
      ? ["O Openness", "C Conscientiousness", "E Extraversion", "A Agreeableness", "N Neuroticism"]
      : ["O 开放性", "C 尽责性", "E 外向性", "A 宜人性", "N 神经质"]);
    await expect(panel.locator("#trio-report-view dl dd")).toHaveText(locale === "en"
      ? ["38", "43", "28", "44", "17"] : ["42", "39", "30", "47", "13"]);
    await expect(panel.locator("#trio-report-view dl [data-track]")).toHaveCount(5);
    for (const track of await panel.locator("#trio-report-view dl [data-track]").all())
      await expect(track).toHaveAttribute("aria-hidden", "true");
  });
}
