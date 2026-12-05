import { expect, test } from "@playwright/test";
import quiz from "../../lib/questionnaires/data/seven-sins-virtues-test.json";

test.use({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" });

test("390px English Seven Sins can be completed without a CookieBanner or consent choice", async ({ page }) => {
  await page.goto(`/en/tests/explore/${quiz.slug}/take?start=1`);
  const banner = page.locator('[data-cookie-banner="true"]');
  await expect(banner).toHaveCount(0);
  await page.getByRole("button", { name: "Next", exact: true }).click({ trial: true });

  for (const question of quiz.questions) {
    const choice = page.locator(`input[name="${question.id}"][value="3"]`);
    await choice.click();
    await expect(choice).toHaveCount(0);
  }

  const buttons = page.locator("[data-mini-virtues-actions]").getByRole("button");
  await expect(buttons).toHaveCount(2);
  await buttons.nth(0).click({ trial: true });
  await buttons.nth(1).click({ trial: true });

  const cta = page.locator("[data-seven-sins-big-five]").getByRole("link");
  await expect(cta).toHaveAttribute("href", "/en/tests/big-five-personality-test-ocean-model");
  expect(await cta.evaluate(element => !!(element.compareDocumentPosition(
    document.querySelector("[data-seven-sins-axis]")!
  ) & Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true);

  await expect(banner).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem("fm_consent_v1"))).toBeNull();
});

test("1280px English Death Note can advance a fresh answer with no consent choice", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/en/tests/explore/death-note");
  await page.getByRole("button", { name: "Start test", exact: true }).click();
  const firstQuestion = await page.locator("legend").first().textContent();
  await page.locator('input[value="B"]').check();
  await page.getByRole("button", { name: "Next", exact: true }).click({ timeout: 10000 });
  await expect(page.locator("legend").first()).not.toHaveText(firstQuestion!);
  await expect(page.locator('[data-cookie-banner="true"]')).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem("fm_consent_v1"))).toBeNull();
});
