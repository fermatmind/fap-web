import { expect, type Page } from "@playwright/test";

export type MentalLocale = "en" | "zh" | "zh-TW";

export async function enterMentalAge(page: Page, locale: MentalLocale) {
  const entry = `/${locale}/tests/explore/mental-age`;
  await page.goto(entry);
  const start = page.locator('.heroLinks a[data-ent-start]').first();
  await expect(start).toHaveAttribute("href", entry + "/take");
  await start.click();
  await expect(page).toHaveURL(url => url.pathname === entry + "/take");
  await expect(page.locator('[data-question-id="MAC_01"]')).toBeVisible();
  await expect(page.locator("#age")).toHaveCount(0);
}

export async function finishMentalAge(page: Page, locale: MentalLocale) {
  // Thirty neutral answers map to the fixed 60 -> 40 calibration anchor.
  const next = page.locator("[data-questionnaire-next]");
  await expect(next).toBeDisabled();
  for (let i = 1; i <= 30; i++) {
    const scale = page.locator(`[data-question-id="MAC_${String(i).padStart(2, "0")}"]`);
    await expect(scale).toBeVisible();
    await expect(page.locator("#question")).toHaveText(/\S/);
    await expect(page.getByRole("progressbar")).toHaveAttribute("max", "30");
    await expect(page.getByRole("progressbar")).toHaveAttribute("value", String(i - 1));
    const choices = scale.getByRole("radio");
    await expect(choices).toHaveCount(5);
    await expect(scale.getByRole("radio", { checked: true })).toHaveCount(0);
    if (i === 1) {
      await choices.nth(2).focus();
      await page.keyboard.press("Space");
      await expect(page.locator('[data-question-id="MAC_02"]')).toBeVisible();
      await page.getByRole("button", { name: locale === "en" ? "Back" : "上一题", exact: true }).click();
      await expect(choices.nth(2)).toBeChecked();
      await next.click();
    } else {
      await choices.nth(2).click();
    }
  }
  await expect(page.locator("#mental-card-heading")).toHaveText(/^40 (years|岁|歲) · .+/);
  await expect(page.locator("#age")).toHaveValue("");
  await expect(page.locator("#gap")).toBeEmpty();
}
