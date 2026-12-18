import { chromium } from "@playwright/test";
import { json, out, put } from "./compile.mjs";
import assert from "node:assert/strict";
const browser = await chromium.launch(),
  results = [],
  errors = [];
const url = "http://127.0.0.1:" + (process.env.PORT || 4387);
async function start(path, restricted = true) {
  const p = await browser.newPage({ viewport: { width: 360, height: 820 } });
  p.setDefaultTimeout(6000);
  if (restricted)
    await p.addInitScript(() => {
      for (const prop of ["localStorage", "sessionStorage"])
        Object.defineProperty(window, prop, {
          get() {
            throw new DOMException("Storage disabled", "SecurityError");
          },
        });
      Object.defineProperty(document, "cookie", {
        get: () => "",
        set: () => {},
      });
    });
  p.on("pageerror", (e) => errors.push(e.message));
  await p.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (v) => {
          window.publicCopy = v;
        },
      },
    }),
  );
  await p.goto(url + path);
  await p.waitForTimeout(250);
  return p;
}
async function play(p, n) {
  for (let i = 0; i < n; i++) {
    const btn = p.locator("[data-choice]").first();
    await btn.click();
  }
}
async function assertShare(p, path) {
  const btn = p.locator("[data-share-test]").last();
  await btn.click();
  assert.equal(
    await p.evaluate(() => window.publicCopy),
    "https://fermatmind.com" + path,
  );
}
async function run(path, bundle) {
  const p = await start(path);
  try {
    const labels = await p.evaluate(() => {
      const m = document.querySelector("main");
      const out = [];
      for (const [lang, word] of [
        ["ar", "اختبار الشخصية كيف تتصرف في المواقف اليومية"],
        ["de", "Freundschaftsverträglichkeitsbewertungsergebnis"],
        ["ru", "достопримечательностьсамосовершенствование"],
      ]) {
        const headings = [
          ...m.querySelectorAll("h1,button,th,summary,.agePrompt"),
        ];
        const old = headings.map((e) => e.innerHTML);
        const dir = lang === "ar" ? "rtl" : "ltr";
        document.documentElement.dir = dir;
        m.lang = lang;
        headings.forEach((e) => {
          e.textContent = word;
        });
        const bad = headings
          .filter(
            (e) =>
              e.scrollWidth > e.clientWidth + 2 &&
              e.clientWidth &&
              !(
                e.closest("thead") &&
                getComputedStyle(e.closest("thead")).clipPath === "inset(50%)"
              ),
          )
          .map((e) => e.className);
        out.push([
          lang,
          document.documentElement.scrollWidth - innerWidth,
          bad,
        ]);
        headings.forEach((e, i) => {
          e.innerHTML = old[i];
        });
      }
      return out;
    });
    if (labels.some((x) => x[1] > 1 || x[2].length))
      errors.push([path, labels]);
    await p.reload();
    await p.waitForTimeout(220);
    if (bundle === "mental") {
      for (let i = 0; i < 3; i++) {
        await p.locator(".taste [role=radio]").first().click();
        await p.waitForTimeout(480);
      }
      await p.waitForSelector('[data-question-id="MAC_04"]');
      assert.equal(p.url(), url + path + "/take");
      await p
        .locator('[data-question-id="MAC_04"] [role=radio]')
        .last()
        .click();
      await p.waitForSelector('[data-question-id="MAC_05"]');
    } else if (bundle === "friend") {
      await p.click("[data-create]");
      await play(p, 30);
      const link = await p.locator("input[readonly]").inputValue();
      assert(link.startsWith(url + "/") && !link.includes("?"));
      const guest = await start(new URL(link).pathname);
      try {
        assert.equal(
          await guest.locator('meta[name="robots"]').getAttribute("content"),
          "noindex, nofollow",
        );
        assert.equal(
          await guest.locator("link[hreflang],link[rel=canonical]").count(),
          0,
        );
        await play(guest, 30);
        await assertShare(guest, path);
        await guest.waitForSelector("[data-finished]");
        assert.match(
          await guest.locator("[data-finished]").innerText(),
          /100%/,
        );
      } finally {
        await guest.close();
      }
    } else {
      if (bundle === "moon") {
        await p.fill("#date", "2024-04-08");
        await p.click("form button:first-of-type");
        await p.waitForSelector("output");
        await assertShare(p, path);
        await p.click("[data-original]");
      }
      await play(p, bundle === "flower" ? 18 : bundle === "moon" ? 24 : 28);
      await p.waitForSelector("article[data-finished]");
      await assertShare(p, path);
      assert.equal(p.url(), url + path);
    }
    results.push({ path, labels });
  } catch (e) {
    errors.push([path, String(e).slice(0, 200)]);
  } finally {
    await p.close();
  }
}
const work = Object.entries(json(out + "/routes.json"));
async function worker() {
  while (work.length) {
    const [path, { bundle }] = work.shift();
    await run(path, bundle);
  }
}
try {
  await Promise.all([worker(), worker(), worker()]);
} finally {
  await browser.close();
}
put("stress.json", { results, errors });
console.log(results.length, JSON.stringify(errors).slice(0, 1500));
assert.equal(errors.length, 0);
