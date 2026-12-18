import { chromium } from "@playwright/test";
import { put } from "./compile.mjs";
import assert from "node:assert/strict";
const browser = await chromium.launch();
const host = "http://127.0.0.1:" + (process.env.PORT || 4387);
async function check(lang) {
  const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
  p.setDefaultTimeout(6500);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const base = host + "/" + lang + "/tests/explore/";
  for (const slug of ["flower", "difficult-person-test"]) {
    await p.goto(base + slug);
    await p.waitForTimeout(280);
    await p.locator("[data-choice]").first().click();
    await p.waitForSelector('[data-step="2"]');
    await p.reload();
    await p.locator("[data-step] button:not([data-choice])").first().click();
    await p.waitForSelector('[data-step="2"]');
    await p.click("[data-back]");
    await p.waitForSelector('[data-step="1"]');
  }
  await p.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (v) => {
          window.caption = v;
        },
      },
    }),
  );
  await p.goto(base + "mental-age");
  await p.waitForTimeout(320);
  await p.locator(".taste [role=radio]").nth(2).click();
  await p.waitForTimeout(480);
  await p.locator(".heroLinks .go").click();
  await p.waitForSelector('[data-question-id="MAC_02"]');
  assert.equal(p.url(), base + "mental-age/take");
  for (let i = 2; i <= 30; i++) {
    await p
      .locator(
        '[data-question-id="MAC_' +
          String(i).padStart(2, "0") +
          '"] [role=radio]',
      )
      .nth(2)
      .click();
  }
  await p.waitForSelector('[data-stage="result"]');
  const total = await p.locator(".scoreTotal").innerText();
  assert.match(total, /60/);
  await p.click("#copy");
  assert.equal(
    await p.evaluate(() => window.caption.split("\n").at(-1)),
    "https://fermatmind.com/" + lang + "/tests/explore/mental-age",
  );
  assert.equal(
    await p.locator('meta[name="robots"]').getAttribute("content"),
    "noindex, nofollow",
  );
  assert.equal(
    await p.locator("link[hreflang],link[rel=canonical]").count(),
    0,
  );
  assert.deepEqual(errors, []);
  await p.close();
  return { lang, total };
}
try {
  const results = await Promise.all(["zh", "zh-TW", "en"].map(check));
  put("continuation.json", results);
  console.log(results);
} finally {
  await browser.close();
}
