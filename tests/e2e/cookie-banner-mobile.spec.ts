import { expect, test, type Locator } from "@playwright/test";
import quiz from "../../lib/questionnaires/data/seven-sins-virtues-test.json";

test.use({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" });

async function expectUnobstructed(control: Locator) {
  await expect(control).toBeVisible();
  await expect.poll(() => control.evaluate(element => {
    const rect = element.getBoundingClientRect();
    const banner = document.querySelector('[data-cookie-banner="true"]')!.getBoundingClientRect();
    const x = (rect.left + rect.right) / 2;
    const y = (rect.top + rect.bottom) / 2;
    return {
      inViewport: rect.top >= 0 && rect.bottom <= innerHeight && rect.left >= 0 && rect.right <= innerWidth,
      overlap: rect.left < banner.right && rect.right > banner.left
        ? Math.max(0, Math.min(rect.bottom, banner.bottom) - Math.max(rect.top, banner.top))
        : 0,
      receivesPointer: element.contains(document.elementFromPoint(x, y)),
    };
  })).toEqual({ inViewport: true, overlap: 0, receivesPointer: true });
}

test("390px CookieBanner clears the English Seven Sins first question and result actions", async ({ page }) => {
  await page.goto(`/en/tests/explore/${quiz.slug}/take?start=1`);
  const banner = page.locator('[data-cookie-banner="true"]');
  await expect(banner).toBeVisible();
  await expect(banner).toBeInViewport({ ratio: 1 });
  await expectUnobstructed(page.getByRole("button", { name: "Next", exact: true }));

  for (const question of quiz.questions) {
    const choice = page.locator(`input[name="${question.id}"][value="3"]`);
    await choice.click();
    await expect(choice).toHaveCount(0);
  }

  const buttons = page.locator("[data-mini-virtues-actions]").getByRole("button");
  await expect(buttons).toHaveCount(4);
  await expectUnobstructed(buttons.nth(0));
  await expectUnobstructed(buttons.nth(2));

  const cta = page.locator("[data-seven-sins-big-five]").getByRole("link");
  await expect(cta).toHaveAttribute("href", "/en/tests/big-five-personality-test-ocean-model");
  expect(await cta.evaluate(element => !!(element.compareDocumentPosition(
    document.querySelector("[data-seven-sins-axis]")!
  ) & Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true);

  await page.getByTestId("cookie-banner-decline").click();
  await expect(banner).toHaveCount(0);
});
