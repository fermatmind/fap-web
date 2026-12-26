import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";
import bank from "../../lib/questionnaires/data/8-values-political.json";

for (const locale of ["zh", "zh-TW", "en"] as const) {
  const entry = "/" + locale + "/tests/explore/8-values-political";
  test(locale + " landing and eight public guides", async ({ page }) => {
    for (const suffix of ["", ...bank.profiles.map((p) => "/results/" + p.id)]) {
      const path = entry + suffix;
      const response = await page.goto(path, { waitUntil: "domcontentloaded" });
      expect(response?.status()).toBe(200);
      expect(response?.request().redirectedFrom()).toBeNull();
      await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", "https://fermatmind.com" + path);
      for (const [code, language] of Object.entries({ en: "en", "zh-CN": "zh", "zh-TW": "zh-TW", "x-default": "en" })) {
        await expect(page.locator('link[hreflang="' + code + '"]')).toHaveAttribute(
          "href",
          "https://fermatmind.com" + path.replace("/" + locale + "/", "/" + language + "/"),
        );
      }
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("meta[name=robots][content*=noindex],script[src*=adsbygoogle]")).toHaveCount(0);
      const schema = await page.locator('script[type="application/ld+json"]').evaluateAll((els) =>
        els.flatMap((el) => {
          const obj = JSON.parse(el.textContent || "{}");
          return obj["@graph"] ?? [obj];
        }),
      );
      expect(schema.map((e) => e["@type"])).toEqual(
        expect.arrayContaining(["BreadcrumbList", suffix ? "WebPage" : "WebApplication"]),
      );
      if (suffix) {
        await expect(page.locator('a[href^="' + entry + '#8V-"]')).toHaveCount(3);
        await expect(page.locator('main a[href="' + entry + '/take"]').first()).toBeVisible();
        continue;
      }
      await expect(page.locator(".vChapter")).toHaveCount(11);
      await expect(page.locator("#axes a")).toHaveCount(8);
      for (const p of bank.profiles)
        await expect(page.locator('#axes a[href="' + entry + "/results/" + p.id + '"]')).toHaveCount(1);
      await expect(
        page.locator('#compare a[href="' + entry.replace("8-values-political", "political-coordinates") + '"]'),
      ).toHaveCount(1);
      const faqs = schema.find((e) => e["@type"] === "FAQPage").mainEntity;
      expect(faqs).toHaveLength(8);
      for (const [i, q] of faqs.entries()) {
        const dom = page.locator("#faq details").nth(i);
        await expect(dom.locator("summary")).toHaveText(q.name);
        await expect(dom.locator("p")).toHaveText(q.acceptedAnswer.text);
      }
      await expect(page.locator("#example .vPair")).toContainText("51.3%");
      await expect(page.locator("#example .vPair")).toContainText("48.4%");
      for (const [i, n] of [
        [0, 1],
        [2, 4],
        [1, 2],
      ]) {
        await page.locator("#example button").nth(i).click();
        await expect(page.locator("#example .vPair strong")).toHaveCount(n);
      }
      await page.locator("#example button").nth(5).click();
      await expect(page.locator("#example .vPair")).toContainText("50.0%");
    }
  });
  test(locale + " static question with no broken controls", async ({ browser, baseURL }) => {
    const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
    try {
      await page.goto(entry);
      await expect(page.locator("#vQuestion")).toBeVisible();
      await expect(page.locator("#vFirst button:visible")).toHaveCount(0);
      await expect(page.locator(".vHero .vPoster svg[role=img]")).toBeVisible();
    } finally {
      await page.close();
    }
  });
  test(locale + " 70 items, signed contributions, private export and edit", async ({ page }, testInfo) => {
    test.setTimeout(130000);
    const errors: string[] = [],
      external: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.setViewportSize({ width: locale === "en" ? 1440 : 390, height: 1000 });
    await page.goto(entry);
    const choices = page.getByRole("radio");
    await expect(choices).toHaveCount(5);
    const tops = await choices.evaluateAll((nodes) => nodes.map((n) => n.getBoundingClientRect().top));
    expect(new Set(tops).size).toEqual(locale === "en" ? 1 : 5);
    const origin = new URL(page.url()).origin;
    page.on("request", (r) => {
      if (/^https?:/.test(r.url()) && new URL(r.url()).origin !== origin) external.push(new URL(r.url()).hostname);
    });
    await choices.nth(2).click();
    await page.waitForURL("**/8-values-political/take");
    await expect(page.locator("meta[name=robots]")).toHaveAttribute("content", /noindex/);
    await expect(page.locator("progress")).toHaveAttribute("value", "1");
    expect(await page.evaluate(() => Object.keys(sessionStorage).filter((k) => k.startsWith("fm:8values")))).toEqual(
      [],
    );
    for (let i = 1; i < 70; i++) {
      await expect(page.locator("progress")).toHaveAttribute("value", String(i));
      await expect(page.locator("#vQuestion")).toHaveText(locale === "zh-TW" ? /.+/ : bank.questions[i].prompt[locale]);
      const current = await page.locator("#vQuestion").innerText();
      await choices.nth(i === 5 ? 4 : 2).click();
      if (i < 69) await expect(page.locator("#vQuestion")).not.toHaveText(current);
    }
    const report = page.locator(".vReport");
    await expect(report).toBeVisible();
    await expect(report.locator("[data-review]")).toHaveCount(70);
    await expect(report.locator("#vRead details")).toHaveCount(8);
    await expect(report.locator("[data-eight-values-axis]")).toHaveCount(4);
    await expect(report.locator("[data-eight-values-axis=econ]")).toContainText("51.3%");
    await expect(report.locator("[data-eight-values-axis=govt]")).toContainText("48.4%");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath("result.png") });
    await report.locator(".vResultTop button").click();
    const modal = page.locator("dialog"),
      poster = modal.locator("svg[role=img]");
    await expect(poster).not.toContainText("%");
    for (let j = 0; j < 2; j++) {
      if (j) {
        await modal.locator("button").nth(2).click();
        await modal.locator("button").nth(4).click();
        await expect(poster).toContainText("51.3%");
      }
      const wait = page.waitForEvent("download", { timeout: 10000 });
      await modal.locator(".vBtn").click();
      const dl = await wait,
        buf = await readFile(await dl.path());
      expect(buf.readUInt32BE(16)).toBe(1080);
      expect(buf.readUInt32BE(20)).toBe(j ? 1920 : 1440);
      await dl.saveAs(testInfo.outputPath(dl.suggestedFilename()));
    }
    await page.keyboard.press("Escape");
    await report.locator("#vReview summary").first().click();
    await report.locator("[data-review='6'] button").click();
    await expect(page.locator("#vQuestion")).toBeVisible();
    await choices.nth(2).click();
    await expect(report).toBeVisible();
    await expect(report.locator(".vEnds a").filter({ hasText: "50.0%" })).toHaveCount(8);
    await expect(page.locator("script[src*=adsbygoogle]")).toHaveCount(0);
    expect(page.url()).toEqual(origin + entry + "/take");
    expect(errors).toEqual([]);
    expect(external).toEqual([]);
    await report.locator(".vFoot button").click();
    await expect(page.locator("progress")).toHaveAttribute("value", "0");
  });
}
