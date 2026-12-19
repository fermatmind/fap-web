// Exercise the public document and its real /take route on a local build.
// CHANNEL=chrome PORT=4532 node scripts/preview/entertainment/foundation.mjs
import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: process.env.CHANNEL });
const origin = "http://127.0.0.1:" + Number(process.env.PORT || 4532);
const widths = [1440, 390, 360, 700, 701, 840, 841, 1806];
const reference = new Map();
async function verify(lang) {
  const ja = lang === "ja";
  const slug = ja ? "seven-sins-virtues-test" : "mental-age";
  const path = "/" + lang + "/tests/explore/" + slug;
  const p = await browser.newPage({ reducedMotion: "reduce" });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.route("**/*", (r) =>
    r
      .request()
      .url()
      .startsWith(origin + "/") &&
    !r
      .request()
      .url()
      .startsWith(origin + "/api/")
      ? r.continue()
      : r.abort(),
  );
  try {
    const r = await p.goto(origin + path, {
      waitUntil: "load",
      timeout: 50000,
    });
    assert.equal(r.status(), 200);
    await p.locator(".taste [role=radio]:enabled").first().waitFor();
    for (const width of widths) {
      await p.setViewportSize({ width, height: 900 });
      const measured = await p.evaluate(async () => {
        await document.fonts.ready;
        await new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        );
        const box = (s) => {
          const e = document.querySelector(s);
          if (!e || e.getBoundingClientRect().height <= 0) throw Error(s);
          return e.getBoundingClientRect();
        };
        const items = [
          ".sky",
          ".taste",
          ".jumpLinks",
          ".benefits",
          ".meaning",
          ".demoScore",
          ".bands",
          ".gapread",
          ".alternatives",
          ".questions",
          ".closing",
        ];
        let bottom = 0;
        const geometry = items.map((s) => {
          const b = box(s);
          if (b.top < bottom - 1) throw Error("out of order: " + s);
          bottom = b.bottom;
          return [
            Math.round(b.x),
            Math.round(b.width),
            getComputedStyle(document.querySelector(s)).backgroundColor,
          ];
        });
        const anchors = [...document.querySelectorAll(".jumpLinks a")].map(
          (a) => a.hash.slice(1),
        );
        const headings = [
          ...document.querySelectorAll("[data-ent-foundation] section[id]"),
        ].map((s) => s.id);
        const issues = [
          ...document.querySelectorAll(
            ".taste button, .heroLinks a, .switch button,.jumpLinks a,.weighted,.features article,.questions summary",
          ),
        ]
          .filter(
            (e) =>
              e.scrollWidth > e.clientWidth + 2 ||
              e.scrollHeight > e.clientHeight + 2,
          )
          .map((e) => e.textContent.slice(0, 20));
        return {
          geometry,
          anchors,
          headings,
          issues,
          overflow: document.documentElement.scrollWidth - innerWidth,
        };
      });
      assert.equal(measured.overflow, 0, lang + width);
      assert.deepEqual(measured.issues, [], lang + width);
      assert.deepEqual(measured.anchors, measured.headings);
      assert.equal(measured.anchors.length, ja ? 7 : 8);
      if (lang === "zh") reference.set(width, measured.geometry);
      else
        assert.deepEqual(measured.geometry, reference.get(width), lang + width);
    }
    await p.locator(".switch button").last().click();
    assert.equal(
      await p.locator(".switch button").last().getAttribute("aria-pressed"),
      "true",
    );
    const options = p.locator(".taste [role=radio]");
    assert.equal(await options.count(), 5);
    const choices = ja ? [4] : [4, 1, 3];
    for (const [i, answer] of choices.entries()) {
      const q = await p.locator(".taste h2").innerText();
      await options.nth(answer).click();
      if (i < choices.length - 1)
        await p.waitForFunction(
          (text) => document.querySelector(".taste h2")?.innerText !== text,
          q,
        );
    }
    await p.waitForURL((url) => url.pathname === path + "/take", {
      waitUntil: "domcontentloaded",
    });
    if (ja) {
      await p
        .locator("main bdi")
        .filter({ hasText: "2 / 28" })
        .first()
        .waitFor();
      await p.locator("main > button").last().click();
      assert.equal(
        await p
          .locator("[role=group] button")
          .nth(choices[0])
          .getAttribute("aria-pressed"),
        "true",
      );
    } else {
      await p.locator("[data-question-id=MAC_04]").first().waitFor();
      for (const answer of choices.reverse()) {
        await p
          .locator("[data-questionnaire-next]")
          .evaluate((e) => e.previousElementSibling.click());
        await p.locator("[role=radio][aria-checked=true]").waitFor();
        assert.equal(
          await p
            .locator("[role=radio]")
            .nth(answer)
            .getAttribute("aria-checked"),
          "true",
        );
      }
    }
    assert.equal(new URL(p.url()).search, "");
    assert.deepEqual(errors, []);
    console.log(lang, widths.length, "layouts and handoff passed");
  } finally {
    await p.close();
  }
}
try {
  for (const lang of ["zh", "zh-TW", "en", "ja"]) await verify(lang);
} finally {
  await browser.close();
}
