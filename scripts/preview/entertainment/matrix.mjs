import { chromium } from "@playwright/test";
import { json, out, put } from "./compile.mjs";
import assert from "node:assert/strict";
const browser = await chromium.launch();
const url = "http://127.0.0.1:" + (process.env.PORT || 4387);
const rows = [],
  faults = [],
  routes = json(out + "/routes.json");
async function test(path, { lang, bundle }, width) {
  const page = await browser.newPage({
    viewport: { width, height: width === 1440 ? 900 : 820 },
  });
  page.setDefaultTimeout(5000);
  const errors = [],
    scripts = [];
  page.on("pageerror", (e) => errors.push(e.message.slice(0, 140)));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 140));
  });
  page.on("response", (r) => {
    if (!r.ok()) errors.push(r.url());
    if (r.url().endsWith(".js")) scripts.push(r.url().split("/").pop());
  });
  try {
    const res = await page.goto(url + path);
    assert.equal(res.status(), 200);
    const raw = await res.text();
    assert(
      raw.includes("data-ent-master") &&
        raw.includes("<table") &&
        raw.includes("<details"),
    );
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    const info = await page.evaluate(() => {
      const root = document.querySelector("main[data-ent-master]");
      const schema = [
        ...document.querySelectorAll('script[type="application/ld+json"]'),
      ].map((x) => JSON.parse(x.textContent));
      const faq = schema.find((s) => s["@type"] === "FAQPage").mainEntity;
      return {
        title: root.querySelector("h1").innerText,
        canonical: document.querySelector("link[rel=canonical]").href,
        alternates: Object.fromEntries(
          [...document.querySelectorAll("link[hreflang]")].map((x) => [
            x.hreflang,
            x.href,
          ]),
        ),
        faq:
          faq.length ===
            root.querySelectorAll("details:not([data-result-details])")
              .length &&
          faq.every((q, i) => {
            const e = root.querySelectorAll(
              "details:not([data-result-details])",
            )[i];
            return (
              q.name === e.querySelector("summary").textContent &&
              q.acceptedAnswer.text === e.querySelector("p").textContent
            );
          }),
        overflow: document.documentElement.scrollWidth - innerWidth,
        tags: schema.flatMap((s) =>
          (s["@graph"] || [s]).map((x) => x["@type"]),
        ),
      };
    });
    assert.equal(info.canonical, "https://fermatmind.com" + path);
    assert.deepEqual(
      info.alternates,
      json(out + "/pages/" + bundle + "." + lang + ".json").alternates,
    );
    assert(info.faq && info.title);
    assert(info.overflow <= 1, "overflow " + info.overflow);
    if (bundle === "moon") assert(!info.tags.includes("Quiz"));
    assert(scripts.includes(bundle + ".js"));
    assert(
      !scripts.some((x) =>
        Object.values(routes).some(
          (r) => r.bundle !== bundle && x === r.bundle + ".js",
        ),
      ),
    );
    await page.screenshot({
      path: out + "/" + bundle + "-" + lang + width + ".png",
    });
    const button = page
      .locator(
        bundle === "mental" ? ".taste [role=radio]" : "[data-entry] button",
      )
      .first();
    await button.click({ trial: true });
    if (bundle === "mental") {
      const first = await page.locator("#mental-inline-title").textContent();
      await button.click();
      await page.waitForFunction(
        (first) =>
          document.querySelector("#mental-inline-title").textContent !== first,
        first,
      );
    } else if (bundle === "friend") {
      await button.click();
      await page.locator("[data-choice]").first().waitFor();
    } else if (bundle === "moon") {
      await page.fill("#date", "2024-04-08");
      await button.click();
      await page.waitForSelector("output");
      assert.match(await page.locator("output").textContent(), /新月|New moon/);
    } else {
      await button.click();
      await page.waitForSelector('[data-step="2"]');
    }
    assert.deepEqual(errors, []);
    rows.push({ path, width, scripts, ...info });
  } catch (e) {
    faults.push([path, width, String(e).slice(0, 230), errors.slice(0, 2)]);
    console.log(faults.at(-1));
  } finally {
    await page.close();
  }
}
const work = Object.entries(routes).flatMap(([p, d]) =>
  [1440, 390, 360].map((w) => [p, d, w]),
);
async function worker() {
  while (work.length) await test(...work.shift());
}
try {
  await Promise.all([worker(), worker(), worker()]);
} finally {
  await browser.close();
}
put("matrix.json", { rows, faults });
console.log(rows.length, faults.length);
assert.equal(rows.length, 45);
