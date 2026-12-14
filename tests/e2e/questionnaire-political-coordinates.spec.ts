import { test, expect } from "@playwright/test";
import form from "../../lib/questionnaires/data/political-coordinates.json";
import profiles from "../../lib/questionnaires/data/coordinateProfiles.json";

for (const locale of ["en", "zh", "zh-TW"] as const) {
  const base = "/" + locale + "/tests/explore/",
    entry = base + "political-coordinates";
  test(locale + " static first question without JavaScript", async ({ browser, baseURL }) => {
    const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
    try {
      await page.goto(entry);
      const first = page.locator("#pcInline");
      await expect(first).toContainText(form.questions[0].prompt[locale], { useInnerText: true });
      for (const plan of form.questions[0].plans) await expect(first).toContainText(plan[locale], { useInnerText: true });
      await expect(first.locator("button:visible")).toHaveCount(0);
    } finally {
      await page.close();
    }
  });
  test(locale + " public SSR, four geometric guides and 8values", async ({ page }) => {
    for (const id of ["", ...form.profiles.map((p) => p.id)]) {
      const path = entry + (id ? "/results/" + id : "");
      const res = await page.goto(path, { waitUntil: "domcontentloaded" });
      expect(res?.status()).toBe(200);
      expect(res?.request().redirectedFrom()).toBeNull();
      expect(res?.headers()["x-robots-tag"] || "").not.toContain("noindex");
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://fermatmind.com" + path);
      await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
      for (const code of ["en", "zh-CN", "zh-TW", "x-default"])
        await expect(page.locator('link[hreflang="' + code + '"]')).toHaveAttribute(
          "href",
          "https://fermatmind.com" +
            path.replace(
              "/" + locale + "/",
              "/" + (code === "zh-CN" ? "zh" : code === "x-default" ? "en" : code) + "/",
            ),
        );
      const graph = await page
        .locator('script[type="application/ld+json"]')
        .evaluateAll((nodes) => nodes.flatMap((n) => JSON.parse(n.textContent || "{}")["@graph"] ?? []));
      expect(graph.map((n) => n["@type"])).toEqual(
        expect.arrayContaining(["BreadcrumbList", id ? "WebPage" : "WebApplication"]),
      );
      await expect(page.locator('script[src*="adsbygoogle"]')).toHaveCount(0);
      await expect(page.locator(".pcReadingSlot")).toHaveCount(1);
      await expect(page.locator(".pcReadingSlot")).toBeHidden();
      await expect(page.locator("[data-entertainment-ad-slot], ins.adsbygoogle")).toHaveCount(0);
      if (id) {
        await expect(page.locator('.pcGuide a[href="' + entry + '"]')).toHaveCount(1);
        await expect(page.locator(".pcGuide")).toContainText("17–36");
        await expect(page.locator(".pcGuide")).not.toContainText("NA");
      } else {
        expect(await page.title()).toBe(form.seoTitle[locale]);
        await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", form.description[locale]);
        await expect(page.locator("h1")).toHaveCount(1);
        if (locale === "en") await expect(page.locator("h1")).toHaveText("Free Political Compass Test");
        await expect(page.locator(".pcArticle .chapter")).toHaveCount(9);
        await expect(page.locator("#faq details")).toHaveCount(5);
        const faq = graph.find((n) => n["@type"] === "FAQPage").mainEntity;
        expect(faq).toHaveLength(5);
        for (const [j, item] of form.faq.entries()) {
          expect(faq[j].name).toBe(item.question[locale]);
          const norm = (s: string) => s.replace(/\s/g, "");
          expect(norm((await page.locator("#faq details").nth(j).textContent()) || "")).toContain(
            norm(faq[j].acceptedAnswer.text),
          );
        }
        for (const p of form.profiles)
          await expect(page.locator('#map a[href="' + entry + "/results/" + p.id + '"]')).toHaveCount(1);
        await expect(page.locator('#compare a[href="' + base + '8-values-political"]')).toHaveCount(1);
      }
    }
    await page.goto(base + "8-values-political", { waitUntil: "domcontentloaded" });
    await expect(page.locator('a[href="' + entry + '"]').first()).toBeVisible();
  });
  test(locale + " inline choice, private route, full report, edit, invitation and result", async ({ page }) => {
    const errors: string[] = [],
      external: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    await page.setViewportSize({ width: locale === "en" ? 1440 : 390, height: 960 });
    await page.goto(entry);
    await expect(page.locator("#gallery [data-name]")).toHaveCount(32);
    expect(await page.evaluate(() => {
      const hero = document.querySelector<HTMLCanvasElement>("#heroPoster")!;
      const example = document.querySelector<HTMLCanvasElement>("#example")!;
      return hero.toDataURL() === example.toDataURL() && hero.toDataURL().length > 50000;
    })).toBe(true);
    const table = page.locator("#compare .table");
    expect(await table.evaluate((node) => node.getBoundingClientRect().width === node.parentElement?.getBoundingClientRect().width)).toBe(true);
    await page.locator("#slideY").fill("3");
    await expect(page.locator("#region")).toContainText(profiles[locale].names[4][0]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    const radio = page.getByRole("radio");
    await expect(radio).toHaveCount(5);
    const tops = await radio.evaluateAll((nodes) => nodes.map((n) => n.getBoundingClientRect().top));
    expect(new Set(tops).size).toBe(locale === "en" ? 1 : 5);
    page.on("request", (r) => {
      if (new URL(r.url()).origin !== new URL(page.url()).origin && !r.url().startsWith("data:"))
        external.push(new URL(r.url()).hostname);
    });
    await radio.first().click();
    await page.waitForURL("**/political-coordinates/take");
    await expect(page.locator("#pc-title-1")).toBeVisible();
    expect(
      await page.evaluate(() => Object.keys(sessionStorage).filter((k) => k.startsWith("fm:coordinates"))),
    ).toEqual([]);
    await expect(page.locator("meta[name=robots]")).toHaveAttribute("content", /noindex/);
    await expect(page.locator('script[src*="adsbygoogle"]')).toHaveCount(0);
    for (let i = 1; i < 36; i++) {
      await expect(page.locator("#pc-title-" + i)).toBeVisible();
      await radio.nth(i < 3 ? form.questions[i].options.findIndex((o) => o.score === 2) : 2).click();
    }
    const result = page.locator("#take-test");
    await expect(result.locator("h2").first()).toContainText(profiles[locale].names[9][0]);
    await expect(result.locator(".row21")).toHaveCount(36);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    await result.locator("[data-seven-sins-download-actions] button").last().click();
    const dialog = page.locator("#pcDialog");
    await expect(dialog.locator("button").nth(1)).toHaveAttribute("aria-pressed", "true");
    const url = () => dialog.locator("canvas").evaluate((c) => (c as HTMLCanvasElement).toDataURL());
    const invite = await url();
    await dialog.locator("button").nth(2).click();
    expect((await url()) !== invite).toBeTruthy();
    expect(
      (await url()) === (await result.locator("canvas").evaluate((c) => (c as HTMLCanvasElement).toDataURL())),
    ).toBeTruthy();
    await dialog.locator("button").nth(4).click();
    await expect(dialog.locator("canvas")).toHaveAttribute("height", "1920");
    await page.keyboard.press("Escape");
    await result.locator("details:has(.row21) summary").first().click();
    await result.locator(".row21 button").first().click();
    await expect(page.locator("#pc-title-0")).toBeVisible();
    await radio.last().click();
    await expect(result.locator("h2").first()).toContainText(profiles[locale].names[0][0]);
    expect(new URL(page.url()).pathname).toEqual(entry + "/take");
    expect(new URL(page.url()).search + new URL(page.url()).hash).toBe("");
    expect(errors).toEqual([]);
    expect(external).toEqual([]);
  });
}

test("all neutral stays private and has no directional nickname", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  await page.goto("/zh/tests/explore/political-coordinates/take");
  for (let i = 0; i < 36; i++) {
    await expect(page.locator("#pc-title-" + i)).toBeVisible();
    await page.getByRole("radio").nth(2).click();
  }
  await expect(page.locator("#take-test h2").first()).toContainText("双轴持平");
  await expect(page.locator("#take-test .row21")).toHaveCount(36);
  await expect(page.locator("#take-test")).not.toContainText(/undefined|NaN|PC00/);
  expect(errors).toEqual([]);
});
