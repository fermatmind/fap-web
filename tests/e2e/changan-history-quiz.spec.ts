import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

for (const locale of ["en", "zh", "zh-TW"] as const) {
  test(`@release Chang’an ${locale} shows one illustrated result and downloads a PNG`, async ({ page }) => {
    const traditional = locale === "zh-TW";
    const zh = locale !== "en";
    if (zh) await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/${locale}/tests/explore/changan-history-quiz`);
    // The foundation landing mounts the original city-gate scene directly.
    // Exercise the actual start control, not the retired intermediary intro.
    const gate = traditional ? /推開長安城門/ : zh ? /推开长安城门/ : /Enter Chang’an/;
    await expect(page.locator('[data-stage="intro"]').getByRole("button", { name: gate })).toBeVisible();
    await page.locator('[data-stage="intro"]').getByRole("button", { name: gate }).click();
    for (let index = 0; index < 6; index += 1) {
      if (index === 4) await page.getByRole("button", { name: zh ? /去西市/ : /Visit the market/ }).click();
      const answerStage = page.locator('[data-stage="answer"]');
      await expect(answerStage).toContainText(zh ? `第 ${index + 1} / 6 ${traditional ? "題" : "题"}` : `Question ${index + 1} of 6`);
      const options = answerStage.getByRole("button");
      await expect(options).toHaveCount(4);
      await options.first().click();
    }

    // The first option in each scene supports a different figure. All six
    // tie, so the figure supported first is the sole result in either locale.
    const result = page.locator("[data-changan-result]");
    await expect(result).toHaveCount(1);
    await expect(result).toHaveAttribute("data-changan-result", "wu-zetian");
    await expect(result.getByRole("heading", { level: 2 })).toHaveText(traditional ? "武則天" : zh ? "武则天" : "Wu Zetian");
    if (traditional) {
      await expect(result.getByRole("link", { name: "閱讀完整人物指南" })).toHaveAttribute("href", "/zh-TW/tests/explore/changan-history-quiz/results/wu-zetian");
    }
    const card = page.locator('[data-archetype-honor-group="changan-history-quiz"]');
    const portrait = card.locator('[data-archetype-art="portrait"] img');
    await expect(portrait).toBeVisible();
    await expect.poll(() => portrait.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(720);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(zh ? 390 : 1280);

    const save = card.getByRole("button", { name: traditional ? "儲存高畫質圖卡" : zh ? "保存高清图卡" : "Save PNG Card", exact: true });
    const [download] = await Promise.all([page.waitForEvent("download"), save.click()]);
    expect(download.suggestedFilename()).toBe(`fermatmind-changan-history-quiz-${locale}.png`);
    const image = await readFile(await download.path());
    expect(image.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
    expect([image.readUInt32BE(16), image.readUInt32BE(20)]).toEqual([1080, 1440]);
    await card.getByRole("button", { name: traditional ? "打開圖片 / 長按儲存" : zh ? "打开图片 / 长按保存" : "Open image to save", exact: true }).click();
    const preview = card.getByRole("dialog");
    await expect(preview.getByRole("img")).toBeVisible();
    const previewUrl = await preview.getByRole("img").getAttribute("src");
    expect(previewUrl).toMatch(/^blob:/);
    await page.keyboard.press("Escape");
    await expect(preview).toBeHidden();
    await card.getByRole("button", { name: traditional ? "再測一次" : zh ? "再测一次" : "Retake", exact: true }).click();
    await expect(page.locator("[data-changan-result]")).toHaveCount(0);
    await expect(page.getByRole("button", { name: gate })).toBeVisible();
  });
}
