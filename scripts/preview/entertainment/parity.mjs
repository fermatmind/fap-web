import { chromium } from "@playwright/test";
import { out, read, json, put } from "./compile.mjs";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { isDeepStrictEqual as equal } from "node:util";
const browser = await chromium.launch(),
  rows = [];
const url = "http://127.0.0.1:" + (process.env.PORT || 4387);
function snapshot(html) {
  const d = new JSDOM(html).window.document,
    main = d.querySelector("main.launch");
  const texts = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const fields = {
    title: d.title,
    description: d.querySelector("meta[name=description]").content,
    canonical: d.querySelector("link[rel=canonical]").href,
    alternates: [...d.querySelectorAll("link[hreflang]")]
      .map((a) => a.hreflang + " " + a.href)
      .sort(),
    schema: [...d.querySelectorAll('script[type="application/ld+json"]')].map(
      (s) => JSON.parse(s.textContent),
    ),
    headings: [...main.querySelectorAll("h1,h2,h3,summary")].map(texts),
    tables: [...main.querySelectorAll("table")].map(texts),
    links: [...main.querySelectorAll("a")].map((a) => a.getAttribute("href")),
  };
  main.querySelectorAll("script").forEach((n) => n.remove());
  fields.body = texts(main);
  return fields;
}
try {
  for (const lang of ["zh", "en", "zh-TW"]) {
    const path = url + "/" + lang + "/tests/explore/mental-age";
    const base = snapshot(read(out + "/" + lang + ".html")),
      local = snapshot(await (await fetch(path)).text());
    // v1.2 adds exactly one band list, verified separately against the five live SSR rows.
    const lists = local.schema.filter((x) => x["@type"] === "ItemList");
    if (lists.length !== 1 || lists[0].numberOfItems !== 5)
      throw Error("Missing age bands");
    local.schema = local.schema.filter((x) => x !== lists[0]);
    const differences = Object.keys(base).filter(
      (k) => !equal(base[k], local[k]),
    );
    if (differences.length)
      console.log(
        lang,
        differences,
        differences.map((k) => [
          JSON.stringify(base[k]).slice(0, 85),
          JSON.stringify(local[k]).slice(0, 85),
        ]),
      );
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(path);
    await page.waitForTimeout(750);
    for (const width of [1440, 390, 360]) {
      const id = lang + width;
      await page.setViewportSize({ width, height: width === 1440 ? 900 : 820 });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(450);
      const main = page.locator(".fm-mental122 .launch");
      await main.evaluate(async (n) => {
        await Promise.all(
          [...n.querySelectorAll("img")].map((i) => {
            i.loading = "eager";
            return i.decode();
          }),
        );
      });
      const img = await main.screenshot({
        path: out + "/preview-" + id + ".png",
        animations: "disabled",
      });
      const geometry = await main.evaluate((e) =>
        [...e.children]
          .filter((x) => x.tagName !== "SCRIPT")
          .map((x) => [x.offsetTop, x.offsetHeight, x.offsetWidth]),
      );
      const before = json(out + "/live-" + id + ".json").map((x) => x.slice(1));
      const pixels = await page.evaluate(
        async (args) => {
          const pair = await Promise.all(
            args.map(async (x) => {
              const i = new Image();
              i.src = "data:image/png;base64," + x;
              await i.decode();
              const c = document.createElement("canvas");
              c.width = i.width;
              c.height = i.height;
              const ctx = c.getContext("2d");
              ctx.drawImage(i, 0, 0);
              return ctx.getImageData(0, 0, c.width, c.height);
            }),
          );
          const [a, b] = pair;
          if (a.width !== b.width || a.height !== b.height)
            return [a.width, a.height, b.width, b.height];
          let n = 0;
          const ranges = {};
          for (let j = 0; j < a.data.length; j += 4)
            if ([0, 1, 2].some((k) => a.data[j + k] !== b.data[j + k])) {
              n++;
              const y = Math.floor(j / (4 * a.width * 200));
              ranges[y] = (ranges[y] || 0) + 1;
            }
          return { n, pct: (n * 100) / a.width / a.height, ranges };
        },
        [
          readFileSync(out + "/live-" + id + ".png").toString("base64"),
          img.toString("base64"),
        ],
      );
      console.log(id, equal(geometry, before), pixels);
      rows.push({ id, differences, geometry, before, pixels });
    }
    await page.close();
  }
  put("parity.json", rows);
  if (
    rows.some(
      (r) =>
        r.differences.length ||
        r.pixels.n !== 0 ||
        !equal(r.before, r.geometry),
    )
  )
    process.exitCode = 1;
} finally {
  await browser.close();
}
