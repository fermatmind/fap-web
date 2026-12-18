import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { strict as assert } from "node:assert";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
});
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(3500);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.route(/^https?:/, (r) => {
    errors.push("unexpected network access");
    return r.abort();
  });
  await page.goto(
    pathToFileURL(process.argv[2] ?? "entertainment-preview.html").href,
  );
  const tabs = page.locator("body>div>header button");
  assert.equal(await tabs.count(), 3);
  for (const locale of ["zh", "zh-TW", "en"]) {
    await page.selectOption("select", locale);
    for (const [index, slug] of [
      "mental-age",
      "flower",
      "difficult-person-test",
    ].entries()) {
      await tabs.nth(index).click();
      assert.equal(
        await page.locator("main").getAttribute("data-product"),
        slug,
      );
      assert.equal(
        await page.locator("main").getAttribute("lang"),
        locale === "zh" ? "zh-CN" : locale,
      );
      assert.equal(
        await page.locator("#profiles tbody tr").count(),
        [5, 6, 7][index],
      );
      assert.equal(await page.locator("h1").count(), 1);
      const faq = await page
        .locator("#reference details")
        .evaluateAll((ds) =>
          ds.map((d) => [
            d.querySelector("summary").textContent,
            d.querySelector("p").textContent,
          ]),
        );
      const ld = JSON.parse(
        await page.locator("#entertainment-faq").textContent(),
      );
      assert.deepEqual(
        ld.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
        faq,
      );
      for (const [width, height] of [
        [1440, 900],
        [390, 844],
        [360, 800],
      ]) {
        await page.setViewportSize({ width, height });
        assert.ok(
          await page.evaluate(
            () =>
              document.documentElement.scrollWidth <= innerWidth &&
              [...document.querySelectorAll("main nav a")].every((a) =>
                document.querySelector(a.hash),
              ),
          ),
        );
        const btn = page
          .locator("main [role=group] button")
          .nth(width === 1440 ? 1 : width === 390 ? 2 : 0);
        await btn.click();
        assert.equal(await btn.getAttribute("aria-pressed"), "true");
      }
      await page.locator('main header a[href="#play"]').click();
      const play = page.locator("#play");
      const count = [30, 18, 28][index];
      const option = play.locator("button").nth(index === 0 ? 2 : 0);
      await option.click();
      await play.locator("button").last().click();
      assert.equal(await play.locator("progress").getAttribute("value"), "0");
      for (let i = 0; i < count; i++) await option.click();
      const result = await play.innerText();
      assert.ok(result.includes("100%"));
      if (index === 0) assert.match(result, /40 (岁|歲|years)/);
      if (index === 1) assert.equal(result.split("★").length - 1, 6);
      if (index === 2) assert.equal(await play.locator("p").count(), 7);
      await play.locator("button").first().click();
      assert.equal(await play.locator("progress").getAttribute("value"), "0");
      console.log(locale, slug, "OK");
    }
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
