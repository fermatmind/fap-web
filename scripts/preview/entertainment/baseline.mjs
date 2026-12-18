// Local reference only. Keep site chrome separate from the React application under test.
import { chromium } from "@playwright/test";
import { out, put, read } from "./compile.mjs";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
const browser = await chromium.launch();
try {
  for (const lang of ["zh", "en", "zh-TW"]) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    const assets = [];
    await page.route("**/*", (r) => {
      const u = new URL(r.request().url());
      if (
        r.request().method() !== "GET" ||
        u.hostname !== "fermatmind.com" ||
        ["fetch", "xhr", "ping"].includes(r.request().resourceType())
      )
        return r.abort();
      return r.continue();
    });
    page.on("response", (res) => {
      const path = new URL(res.url()).pathname;
      if (/^\/_next\/static\/[\w./-]+\.(css|woff2)$/.test(path) && res.ok())
        assets.push(
          res.body().then((b) => {
            mkdirSync(dirname(out + path), { recursive: true });
            writeFileSync(out + path, b);
          }),
        );
    });
    const res = await page.goto(
      "https://fermatmind.com/" + lang + "/tests/explore/mental-age",
      { waitUntil: "load", timeout: 60000 },
    );
    if (!res.ok()) throw Error("Baseline unavailable");
    writeFileSync(out + "/" + lang + ".html", await res.body());
    await page.waitForSelector("[data-site-header]");
    await page.waitForTimeout(850);
    const chrome = await page.evaluate(() => {
      function clean(sel) {
        const n = document.querySelector(sel)?.cloneNode(true);
        if (!n) return "";
        n.querySelectorAll(
          "script,iframe,form,object,embed,template,noscript",
        ).forEach((e) => e.remove());
        for (const el of [n, ...n.querySelectorAll("*")])
          for (const a of [...el.attributes]) {
            if (/^on|nonce/i.test(a.name) || /javascript:/i.test(a.value))
              el.removeAttribute(a.name);
          }
        return n.outerHTML;
      }
      return {
        header: clean("[data-site-header]"),
        footer: clean("[data-site-footer]"),
        body: document.body.className,
        wrap: document.querySelector(".fm-mental122").parentElement.className,
        css: [...document.querySelectorAll('link[rel="stylesheet"]')]
          .map((x) => x.getAttribute("href"))
          .filter((x) => x.startsWith("/_next/static/")),
      };
    });

    console.log(lang, chrome.wrap, chrome.css.length, chrome.header.length);
    for (const width of [1440, 390, 360]) {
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
      await main.screenshot({
        path: out + "/live-" + lang + width + ".png",
        animations: "disabled",
        timeout: 15000,
      });
      put(
        "live-" + lang + width + ".json",
        await main.evaluate((e) =>
          [...e.children]
            .filter((x) => x.tagName !== "SCRIPT")
            .map((x) => [
              x.className,
              x.offsetTop,
              x.offsetHeight,
              x.offsetWidth,
            ]),
        ),
      );
    }
    await Promise.all(assets);
    chrome.css = chrome.css.filter(
      (path) => !read(out + path).startsWith(".fm-mental122 "),
    );
    put(lang + "-chrome.json", chrome);
    await page.close();
  }
} finally {
  await browser.close();
}
