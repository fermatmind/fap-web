import { test, expect } from "@playwright/test";
import {
  languages,
  active,
  test as entry,
  objects,
  origin,
} from "../../lib/sevenSinsLocal/registry";
const preview =
  process.env.SINS_LOCAL_PREVIEW === "1" &&
  process.env.PLAYWRIGHT_SERVER_MODE !== "production";
if (!preview) {
  for (const locale of languages)
    test(`seven sins release boundary for ${locale}`, async ({ request }) => {
      for (const suffix of [...objects, entry + "/take"]) {
        const path = "/" + locale + suffix;
        const response = await request.get(path, { maxRedirects: 0 });
        expect(response.status(), path).toBe(
          active().some((l) => l === locale) ? 200 : 404,
        );
        await response.dispose();
      }
    });
}

test.describe("isolated seven sins preview", () => {
  test.skip(!preview, "Requires isolated preview with local CMS fixtures");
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
        if (suffix === entry) {
          const label = page.locator("[data-sample-label]");
          await expect(label).toBeVisible();
          for (const option of await page
            .locator("[data-ent-sample-choice]")
            .all()) {
            await option.click();
            await expect(option).toHaveAttribute("aria-pressed", "true");
            await expect(label).toBeVisible();
          }
        }
        await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
          "href",
          origin + path,
        );
        await expect(page.locator("link[hreflang]")).toHaveCount(18);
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
        await expect(page.locator("progress")).toHaveAttribute("value", String(i));
        // Exercise distinct taps outside the accidental double-click window.
        if (i) await page.waitForTimeout(300);
        await page.locator("button[aria-pressed]").nth(4).click();
      }
      await expect(page.locator("main details")).toHaveCount(7);
      await expect(page.locator("main h1")).toBeFocused();
      await expect(page.locator("[data-pattern]")).toHaveAttribute(
        "data-pattern",
        "same",
      );
      await expect(page.locator("[data-tie]")).toHaveCount(2);
      await expect(
        page.locator("main [data-pair] a[href*='/results/']"),
      ).toHaveCount(7);
      await expect(page.locator("main table td")).toHaveCount(14);
      await page.locator("select").selectOption("pair-6");
      await expect(page.locator("#pair-6")).toBeFocused();
      const dl = page.waitForEvent("download");
      await page.locator("main > button").first().click();
      expect((await dl).suggestedFilename()).toBe(`fermatmind-seven-sins-result-${locale}.png`);
      const previewButton = page.locator("main > button").nth(1);
      await previewButton.click();
      await expect(page.locator("dialog")).toBeVisible();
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
      await page.keyboard.press("Escape");
      await expect(previewButton).toBeFocused();
      await page.locator("main > button").last().click();
      await expect(page.locator("progress")).toHaveAttribute("value", "0");
      await expect(page.locator("button[aria-pressed=true]")).toHaveCount(0);
      expect(tracking).toEqual([]);
    });
});

test("locales outside the cluster stay closed", async ({ request }) => {
  for (const lang of ["ja-JP", "ko-KR", "th-TH", "vi-VN", "ru-RU", "ar-SA"])
    for (const suffix of objects) {
      const path = "/" + lang + suffix;
      const response = await request.get(path, { maxRedirects: 0 });
      expect(response.status(), path).toBe(404);
      await response.dispose();
    }
});
test("relative cluster rewrite stays on the incoming origin", async ({
  request,
  baseURL,
}) => {
  test.skip(!preview);
  const port = new URL(baseURL!).port;
  for (const host of [
    "localhost:" + port,
    "127.0.0.1:" + port,
    "staging.fermatmind.com",
    "fermatmind.com",
  ]) {
    const headers = {
      host,
      "x-forwarded-host": host,
      "x-forwarded-proto": host.endsWith(".com") ? "https" : "http",
    };
    for (const lang of ["es", ...languages.slice(8)])
      for (const suffix of [entry, objects[1], objects[8], entry + "/take"]) {
        const path = "/" + lang + suffix;
        const response = await request.get(path, { headers, maxRedirects: 0 });
        expect(response.status(), host + path).toBe(200);
        await response.dispose();
      }
  }
  const forged = await request.get("/sins-local/es" + entry, {
    headers: { "x-sins-local-path": "/es" + entry },
    maxRedirects: 0,
  });
  expect(forged.status()).toBe(404);
});
