import { test, expect } from "@playwright/test";
import {
  languages,
  test as entry,
  objects,
  origin,
} from "../../lib/sevenSinsLocal/registry";
const preview =
  process.env.SINS_LOCAL_PREVIEW === "1" &&
  process.env.PLAYWRIGHT_SERVER_MODE !== "production";
if (!preview) {
  for (const locale of languages)
    test(`unreleased seven sins routes stay closed for ${locale}`, async ({
      request,
    }) => {
      for (const suffix of [...objects, entry + "/take"]) {
        const path = "/" + locale + suffix;
        const response = await request.get(path, { maxRedirects: 0 });
        expect(response.status(), path).toBe(404);
        await response.dispose();
      }
    });
}

test.describe("isolated seven sins preview", () => {
  test.skip(
    !preview,
    "Requires isolated preview with local CMS fixtures",
  );
  test.use({ viewport: { width: 390, height: 844 } });
  for (const locale of languages)
    test(locale, async ({ page }) => {
      const tracking: string[] = [];
      page.on("request", (r) => {
        if (/\/api\/track|google-analytics|consent/i.test(r.url()))
          tracking.push(r.url());
      });
      for (const suffix of objects) {
        const path = "/" + locale + suffix;
        expect((await page.goto(path))?.status()).toBe(200);
        await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
          "href",
          origin + path,
        );
        await expect(page.locator("link[hreflang]")).toHaveCount(12);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        ).toBe(true);
      }
      await page.goto("/" + locale + entry + "/take");
      await expect(page.locator("meta[name=robots]")).toHaveAttribute(
        "content",
        /noindex/,
      );
      await expect(page.locator("link[hreflang]")).toHaveCount(0);
      for (let i = 0; i < 28; i++) {
        await page.locator("button[aria-pressed]").nth(4).click();
        await page.locator("main > button").last().click();
      }
      await expect(page.locator("main details")).toHaveCount(7);
      const dl = page.waitForEvent("download");
      await page.locator("main > button").first().click();
      expect((await dl).suggestedFilename()).toBe(
        "fermatmind-seven-sins-" + locale + ".png",
      );
      await expect(page.locator("main img")).toHaveJSProperty(
        "naturalWidth",
        1080,
      );
      await expect(page.locator("main img")).toHaveJSProperty(
        "naturalHeight",
        1440,
      );
      expect(
        await page.evaluate(() => [document.cookie, Object.keys(localStorage)]),
      ).toEqual(["", []]);
      expect(tracking).toEqual([]);
    });
});
