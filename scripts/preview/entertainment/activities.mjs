// NEXT_PUBLIC_ENT_ACTIVITY_PREVIEW=1 before local compilation. No production or external requests.
import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const origin = "http://127.0.0.1:" + Number(process.env.PORT || 4532);
const b = await chromium.launch({ channel: process.env.CHANNEL });
const routes = [
  "inkblot-personality-quiz",
  "color-season",
  "aesthetic-core-test",
  "love-personality",
  "grammar-test",
  "apology-language",
  "conservatism",
  "8-values-political",
  "gta-6-character-quiz",
  "life-path-number",
  "natal-chart",
  "data-entry",
  "aphantasia-test",
  "autobattler-playstyle-quiz",
  "reaction-time-test",
  "cps-test",
  "would-you-rather",
];
async function verify(s, mode = "regular") {
  const p = await b.newPage({ reducedMotion: "reduce" });
  p.setDefaultTimeout(14000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  try {
    await p.route("**/*", (r) =>
      r
        .request()
        .url()
        .startsWith(origin + "/") &&
      !(mode === "offline" && r.request().resourceType() === "image")
        ? r.continue()
        : r.abort(),
    );
    if (mode === "denied")
      await p.addInitScript(() => {
        Storage.prototype.setItem = () => {
          throw Error("unavailable");
        };
      });
    await p.goto(origin + "/zh/tests/explore/" + s, { timeout: 45000 });
    await p.locator(".taste").waitFor();
    for (const width of [1440, 390, 320, 768, 1806]) {
      await p.setViewportSize({ width, height: 900 });
      await p.evaluate(async () => {
        await document.fonts.ready;
        await new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        );
      });
      const metrics = await p.evaluate(() => {
        const main = document.querySelector("[data-ent-foundation]");
        const order = [
          "[data-visual-hero]",
          ".taste",
          ".jumpLinks",
          ".benefits",
          ".meaning",
          ".demoScore",
          ".gapread",
          ".questions",
          ".closing",
        ].map((x) => main.querySelector(x));
        return [
          document.documentElement.scrollWidth,
          document.querySelectorAll("h1").length,
          order.every(
            (x, i) =>
              !!x && (!i || !!(order[i - 1].compareDocumentPosition(x) & 4)),
          ),
          [...main.querySelectorAll(".jumpLinks a")].every(
            (a) => !!document.getElementById(a.hash.slice(1)),
          ),
        ];
      });
      assert.deepEqual(
        metrics,
        [width, 1, true, true],
        s + " at " + width + " " + metrics,
      );
    }
    if (mode === "offline") {
      await p.locator(".taste [role=alert]").waitFor();
      assert.equal(await p.locator(".choices button:enabled").count(), 0);
      return;
    }
    await p.locator(".switch button").last().click();
    assert.equal(
      await p.locator(".switch button").last().getAttribute("aria-pressed"),
      "true",
    );
    if (s === "8-values-political") {
      await p.locator(".engine [role=radio]").last().click();
      await p.getByText("第 2 题，共 70 题").first().waitFor();
    } else if (s === "gta-6-character-quiz") {
      await p.locator("#ent-partner").selectOption({ index: 1 });
      await p.locator(".challenge-start a").click();
      await p.getByText("退出组队").waitFor();
      for (let i = 0; i < 12; i++) {
        await p.locator("input[type=radio]").first().check({ force: true });
        await p.locator("main button").last().click();
      }
      await p.locator("[data-stage=result]").waitFor();
    } else if (await p.locator(".choices").count()) {
      const q = JSON.parse(
        readFileSync("lib/questionnaires/data/" + s + ".json", "utf8"),
      ).questions[0];
      if (s === "color-season")
        assert.equal(await p.locator("[data-palette-colour]").count(), 12);
      await p.locator(".choices button:enabled").last().click();
      await p.waitForURL((u) => u.pathname.endsWith("/take"), {
        timeout: 35000,
      });
      await p
        .getByText(/第 2 题/)
        .first()
        .waitFor();
      await p.getByRole("button", { name: "上一题" }).first().click();
      assert.equal(
        await p.locator("input[type=radio]:checked").first().inputValue(),
        q.options.at(-1).id,
      );
    } else {
      await p.locator(".heroLinks .go").click();
      assert.equal(new URL(p.url()).hash, "#ent-activity");
      assert.equal(await p.locator(".engine").count(), 1);
    }
    assert.deepEqual(errors, []);
  } finally {
    await p.close();
  }
}
let queue = routes
  .filter((s) => !process.argv[2] || process.argv.includes(s))
  .map((s) => [s]);
if (!process.argv[2]) queue.push([routes[0], "offline"], [routes[1], "denied"]);
try {
  await Promise.all(
    [0, 1].map(async () => {
      while (queue.length) {
        const args = queue.shift();
        try {
          await verify(...args);
          console.log("PASS", ...args);
        } catch (e) {
          console.error("FAIL", ...args, e.message.slice(0, 280));
          process.exitCode = 1;
        }
      }
    }),
  );
} finally {
  await b.close();
}
