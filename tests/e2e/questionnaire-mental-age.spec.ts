import { test, expect } from "@playwright/test";
import { enterMentalAge, finishMentalAge } from "./helpers/mental-age";

for (const locale of ["en", "zh"] as const) for (const width of [390, 1280]) {
  test(`@release mental-age ${locale} ${width}: 30 choices, private comparison, language isolation and restart`, async ({ page, context }) => {
    const zh = locale === "zh";
    await page.setViewportSize({ width, height: 900 });
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    const leaks: string[] = [];
    page.on("request", r => {
      if (r.method() === "POST" && /MAC_\d|MAGE_\d|actualAge|"answers"|"gender"/.test(r.postData() ?? "")) leaks.push(r.url());
    });
    await enterMentalAge(page, locale);
    await finishMentalAge(page, locale);
    const age = page.locator("#age"), gap = page.locator("#gap");
    for (const invalid of ["0", "126", "1.5"]) {
      await age.fill(invalid);
      await expect(gap).toHaveText(zh ? "请输入 1–125 的整数" : "Enter a whole number from 1 to 125.");
    }
    await age.fill("35");
    await expect(gap).toContainText(zh ? "大5岁" : "5 years older");
    await age.fill("125");
    await expect(gap).toContainText(zh ? "小85岁" : "85 years younger");
    await expect(page.locator("#mental-card-heading")).toHaveText(/^40 /);
    await page.locator("#copy").click();
    const shared = await page.evaluate(() => navigator.clipboard.readText());
    expect(shared).toContain("40");
    expect(shared).not.toMatch(/\b35\b|\b125\b|actualAge|MAC_\d|[?&](?:score|answers)/);
    expect(shared.split("\n").at(-1)).toBe(`https://fermatmind.com/${locale}/tests/explore/mental-age`);
    expect(new URL(page.url()).search).toBe("");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.locator(".agebox button").click();
    await expect(gap).toBeEmpty();
    await page.locator("#again").click();
    await expect(page.locator('[data-question-id="MAC_01"]')).toBeVisible();
    await expect(page.getByRole("radio", { checked: true })).toHaveCount(0);
    await expect(page.locator("#mental-card-heading")).toHaveCount(0);
    for (const language of [zh ? "en" : "zh", "zh-TW"]) {
      await page.goto(`/${language}/tests/explore/mental-age/take`);
      await expect(page.locator('[data-question-id="MAC_01"]')).toBeVisible();
      await expect(page.getByRole("radio", { checked: true })).toHaveCount(0);
      expect(await page.evaluate(() => sessionStorage.getItem("fm_questionnaire_draft:mental-age"))).toBeNull();
    }
    expect(leaks).toEqual([]);
  });
}
