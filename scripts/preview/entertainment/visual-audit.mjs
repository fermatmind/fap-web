import { chromium } from "@playwright/test";
import fs from "node:fs";
import assert from "node:assert/strict";
const origin = "http://127.0.0.1:" + Number(process.env.PORT || 4532);
const dir = process.argv[2];
fs.mkdirSync(dir, { recursive: true });
const routes = ["zh", "zh-TW", "en", "ja"]
  .map(
    (l) =>
      "/" +
      l +
      "/tests/explore/" +
      (l === "ja" ? "seven-sins-virtues-test" : "mental-age"),
  )
  .concat(
    Object.keys(
      JSON.parse(
        fs.readFileSync(
          "components/entertainment/landing/foundation/copy/zh.json",
        ),
      ),
    ).map((s) => "/zh/tests/explore/" + s),
  );
fs.writeFileSync(dir + "/routes.json", JSON.stringify(routes));
const selectors = [
  "body > header",
  ".sky",
  ".intro",
  ".lead",
  ".lead h1",
  ".agePrompt",
  ".agePrompt em",
  ".lead p",
  ".lead strong",
  ".heroLinks",
  ".heroLinks .go",
  ".heroGallery",
  ".trust",
  ".trust span",
  ".deck",
  ".paper",
  ".face",
  ".glint",
  ".switch",
  ".switch button",
  ".try",
  ".taste",
  ".taste header",
  ".taste h2",
  ".choices",
  ".taste [role=radio]",
  ".taste > p",
  ".jumpBar",
  ".jumpBar button",
  ".jumpLinks",
  ".jumpLinks a",
  ".benefits",
  ".benefits h2",
  ".benefits > p",
  ".features",
  ".features article",
  ".features img",
  ".features h3",
  ".features p",
  ".benefits a",
  ".meaning",
  ".meaning h2",
  ".meaning p",
  ".themes",
  ".themes article",
  ".themes b",
  ".themes h3",
  ".themes p",
  ".demoScore",
  ".demoScore h2",
  ".demoScore p",
  ".weighted",
  ".method-steps",
  ".demoScore figure",
  ".demoScore figcaption",
  ".bands",
  ".bands h2",
  ".bands table",
  ".bands th",
  ".bands td",
  ".gapread",
  ".gapread h2",
  ".gapread > p",
  ".trio",
  ".trio article",
  ".trio b",
  ".trio h3",
  ".trio p",
  ".result-guides",
  ".reading-notes",
  ".supplement",
  ".engine select",
  ".engine input",
  ".engine button",
  ".engine [data-state]",
  ".demoGuess",
  ".alternatives",
  ".questions",
  ".questions h2",
  ".questions details",
  ".questions summary",
  ".questions details p",
  ".closing",
  ".closing h2",
  ".closing p",
  ".closing .go",
  ".dock",
  ".dock .go",
  "footer",
];
function inspect(selectors) {
  const nodes = {},
    issues = [];
  const box = (e) => {
    const r = e.getBoundingClientRect();
    return [r.x, r.y + scrollY, r.width, r.height].map(Math.round);
  };
  for (const s of selectors) {
    const list = [...document.querySelectorAll(s)],
      e = list[0];
    if (!e) continue;
    const c = getComputedStyle(e);
    nodes[s] = {
      rect: box(e),
      n: list.length,
      css: [
        c.fontSize,
        c.lineHeight,
        c.fontWeight,
        c.color,
        c.backgroundColor,
        c.padding,
        c.marginTop,
        c.marginBottom,
        c.borderRadius,
        c.borderTop,
        c.textAlign,
        c.gap,
        c.boxShadow,
        c.display,
        c.maxWidth,
        c.letterSpacing,
      ],
      text: e.innerText?.slice(0, 50),
    };
  }
  const root = document.querySelector("[data-ent-foundation]");
  for (const e of root.querySelectorAll("*")) {
    const r = e.getBoundingClientRect();
    if (r.width < 3 || r.height < 2 || e.closest("svg")) continue;
    if (
      r.left < -1 ||
      r.right > innerWidth + 1 ||
      (e.scrollWidth > e.clientWidth + 2 &&
        e.clientWidth > 2 &&
        getComputedStyle(e).display !== "inline" &&
        getComputedStyle(e).overflowX !== "auto")
    )
      issues.push([
        e.tagName,
        e.className?.toString().slice(-35),
        box(e),
        e.scrollWidth - e.clientWidth,
      ]);
  }
  const broken = [...root.querySelectorAll("img")]
    .filter((x) => !x.naturalWidth)
    .map((x) => x.getAttribute("src"));
  const links = [...root.querySelectorAll('a[href^="#"]')]
    .filter((a) => !document.getElementById(a.hash.slice(1)))
    .map((a) => a.hash);
  return {
    nodes,
    issues,
    broken,
    links,
    height: document.documentElement.scrollHeight,
    width: document.documentElement.scrollWidth,
    open: root.querySelectorAll(".questions details[open]").length,
  };
}
const browser = await chromium.launch({
  channel: process.env.CHANNEL || "chrome",
});
let queue = routes
  .map((path, i) => ({ path, i }))
  .filter(
    ({ i }) => !process.argv[3] || process.argv.slice(3).includes(String(i)),
  );
async function worker() {
  while (queue.length) {
    const { path, i } = queue.shift();
    const p = await browser.newPage({
      reducedMotion: "reduce",
      viewport: { width: 1440, height: 1000 },
    });
    p.setDefaultTimeout(25000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message.slice(0, 120)));
    try {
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
      const r = await p.goto(origin + path, { timeout: 55000 });
      assert.equal(r.status(), 200);
      await p.locator(".taste").waitFor();
      for (const width of [1440, 390]) {
        const key = dir + "/" + i + "-" + width;
        await p.setViewportSize({ width, height: width === 390 ? 844 : 1000 });
        await p.evaluate(async () => {
          window.scrollTo({ top: 0, behavior: "instant" });
          await document.fonts.ready;
          await Promise.all(
            [...document.querySelectorAll("img")].map((img) => {
              img.loading = "eager";
              return img.decode().catch(() => {});
            }),
          );
        });
        await p.waitForTimeout(300);
        const data = await p.evaluate(inspect, selectors);
        await p.screenshot({
          path: key + ".jpg",
          fullPage: true,
          quality: 87,
          animations: "disabled",
        });
        await p.evaluate(() =>
          document
            .querySelector(".benefits")
            .scrollIntoView({ behavior: "instant" }),
        );
        await p.waitForTimeout(180);
        const sticky = await p.evaluate(inspect, [".dock", ".dock .go"]);
        Object.assign(data.nodes, sticky.nodes);
        if (sticky.nodes[".dock"]?.rect[3])
          await p.screenshot({ path: key + "-dock.jpg", quality: 86 });
        fs.writeFileSync(
          key + ".json",
          JSON.stringify({ ...data, path, errors }),
        );
        const n = data.nodes;
        assert.equal(data.width, width);
        const imageRect = n[".features img"].rect;
        assert.equal(imageRect[2], imageRect[3], path + " feature art");

        assert.deepEqual(errors, []);
        assert.deepEqual(data.broken, []);
        assert.deepEqual(
          data.links.filter(
            (h) =>
              !(path.endsWith("/mental-age") && /^#(age|cards)\d+$/.test(h)),
          ),
          [],
        );
        // Rotated paper, sparkle and clipped waves have intentional visual overflow.
        assert.deepEqual(
          data.issues.filter(
            (x) => !["paper", "glint", "closing"].includes(x[1]),
          ),
          [],
        );
        for (const [key, count] of Object.entries({
          ".features article": 3,
          ".themes article": 4,
          ".trio article": 3,
          ".benefits a": 1,
          ".try": 1,
          ".dock": 1,
        }))
          assert.equal(n[key]?.n, count, path + " " + key);
        assert.ok(n[".dock"].rect[3] > 0);
        assert.equal(data.open, Math.min(3, n[".questions details"].n));
        assert.equal(await p.locator(".taste :is(#questions,#duo)").count(), 0);
        if (n[".engine select"])
          assert.notEqual(
            n[".engine select"].css[3],
            n[".engine select"].css[4],
          );
        console.log(
          i,
          width,
          data.width,
          data.height,
          data.issues.length,
          data.broken.length,
          data.links.length,
          errors.length,
        );
      }
      const extra = p.locator(".supplement");
      if (await extra.count()) {
        await p
          .locator(
            '.jumpLinks a[href="#' + (await extra.getAttribute("id")) + '"]',
          )
          .click();
        await extra.locator("#questions,#duo").waitFor({ timeout: 4000 });
        await p.screenshot({ path: dir + "/" + i + "-extra.jpg", quality: 86 });
      }
    } catch (e) {
      console.log("FAIL", i, e.message.slice(0, 185));
      process.exitCode = 1;
    } finally {
      await p.close();
    }
  }
}
try {
  await Promise.all([worker(), worker(), worker()]);
} finally {
  await browser.close();
}

// Compare visible geometry and shared panel styles to the captured master, not fixed screenshots.
if (!process.argv[3] && !process.exitCode) {
  for (const w of [390, 1440]) {
    const read = (i) =>
      JSON.parse(fs.readFileSync(dir + "/" + i + "-" + w + ".json")).nodes;
    const base = read(0);
    for (let i = 0; i < routes.length; i++) {
      const n = read(i);
      for (const k of [
        ".sky",
        ".taste",
        ".jumpBar",
        ".benefits",
        ".features",
        ".themes",
        ".demoScore",
        ".trio",
        ".questions",
        ".closing",
        ".dock",
      ]) {
        const a = n[k],
          b = base[k];
        for (const j of [0, 2])
          assert.ok(
            Math.abs(a.rect[j] - b.rect[j]) <= 1,
            routes[i] + w + k + " width or offset",
          );
        for (const j of [3, 4, 5, 8, 12])
          assert.equal(a.css[j], b.css[j], routes[i] + w + k + " css " + j);
      }
    }
  }
  console.log("PASS 21 x 2 shared layout");
}
