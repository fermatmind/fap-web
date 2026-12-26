import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { enterMentalAge, finishMentalAge } from "./helpers/mental-age";

for (const locale of ["en", "zh"] as const) {
  test(`@release mental-age ${locale}: private real age, three PNG formats, hidden score and clipboard fallback`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: { writeText: async () => { throw new Error("Synthetic clipboard denial"); } },
      });
    });
    await enterMentalAge(page, locale);
    await finishMentalAge(page, locale);
    const save = page.locator("#save");
    await expect(save).toBeEnabled();
    const pixels = () => page.locator(".frame canvas").evaluate(el => (el as HTMLCanvasElement).toDataURL());
    const initial = await pixels();
    await page.locator("#age").fill("35");
    await expect(page.locator("#gap")).toContainText("5");
    expect(await pixels()).toBe(initial);
    for (const [index, dimensions] of [[1080, 1080], [1200, 630], [1080, 1920]].entries()) {
      await page.locator(".formats button").nth(index).click();
      const [w, h] = dimensions;
      await expect(page.locator(".frame canvas")).toHaveAttribute("width", String(w));
      await expect(page.locator(".frame canvas")).toHaveAttribute("height", String(h));
      const [download] = await Promise.all([page.waitForEvent("download"), save.click()]);
      const png = await readFile(await download.path());
      expect(png.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
      expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual(dimensions);
      expect(download.suggestedFilename()).toBe(`FermatMind-${locale}-40-${w}x${h}.png`);
    }
    const status = page.locator(".social output");
    for (const masked of [false, true]) {
      if (masked) await page.locator("#mask").click();
      await page.locator("#copy").click();
      await expect(status).toContainText(`https://fermatmind.com/${locale}/tests/explore/mental-age`);
      const caption = await status.innerText();
      expect(caption).not.toMatch(/\b35\b|actualAge|MAC_\d|[?&](?:score|answers)/);
      expect(caption.includes("40")).toBe(!masked);
    }
    await page.locator("#mask").click();
    await expect(page.locator("#mental-card-heading")).toHaveText(/^40 /);
  });
}
