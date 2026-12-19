import fs from "node:fs";
import { chromium } from "@playwright/test";
const all = JSON.parse(
  fs.readFileSync(new URL("./representatives.json", import.meta.url)),
);
const out = process.argv[2],
  origin = "http://127.0.0.1:4532";
fs.mkdirSync(out, { recursive: true });
const queue = all
  .map((r, i) => ({ ...r, i }))
  .filter(
    (r) => !process.argv[3] || process.argv.slice(3).includes(String(r.i)),
  );
const b = await chromium.launch({ channel: "chrome" });
async function run() {
  while (queue.length) {
    const { i, path } = queue.shift();
    const p = await b.newPage({
      reducedMotion: "reduce",
      viewport: { width: 1440, height: 1000 },
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message.slice(0, 120)));
    try {
      await p.route("**/*", (r) =>
        r
          .request()
          .url()
          .startsWith(origin + "/") && !r.request().url().includes("/api/")
          ? r.continue()
          : r.abort(),
      );
      const response = await p.goto(origin + path, {
        waitUntil: "domcontentloaded",
        timeout: 40000,
      });
      if (response.status() !== 200) throw Error("HTTP " + response.status());
      await p
        .locator("[data-ent-foundation] .taste")
        .waitFor({ timeout: 7000 });
      await p
        .locator(
          "[data-ent-foundation] .taste :is(button,input,a,select,textarea):visible",
        )
        .first()
        .waitFor({ timeout: 15000 });
      for (const width of [1440, 390]) {
        const key = out + "/" + i + "-" + width;
        await p.setViewportSize({ width, height: width === 390 ? 844 : 1000 });
        await p.evaluate(async () => {
          scrollTo(0, 0);
          await document.fonts.ready;
          await Promise.all(
            [...document.images].map((img) => {
              img.loading = "eager";
              return img.decode().catch(() => {});
            }),
          );
        });
        await p.waitForTimeout(350);
        const m = await p.evaluate(() => {
          const root = document.querySelector("[data-ent-foundation]"),
            entry = root.querySelector(".taste");
          const rect = (s) => {
            const r = root.querySelector(s)?.getBoundingClientRect();
            return r
              ? [r.x, r.y + scrollY, r.width, r.height].map(Math.round)
              : null;
          };
          const parts = [
            ".sky",
            ".taste",
            ".jumpBar",
            ".benefits",
            ".meaning",
            ".demoScore",
            ".gapread",
            ".questions",
            ".closing",
          ];
          const boxes = parts.map(rect);
          const issues = [];
          if (
            boxes.some(
              (x, i) =>
                !x || (i && x[1] < boxes[i - 1][1] + boxes[i - 1][3] - 2),
            )
          )
            issues.push("order");
          if (Math.abs(boxes[1][2] - Math.min(innerWidth - 32, 880)) > 1)
            issues.push("card");
          if (document.documentElement.scrollWidth > innerWidth + 1)
            issues.push("overflow");
          if (
            [...root.querySelectorAll(".jumpLinks a")].some(
              (x) => !document.getElementById(x.hash.slice(1)),
            )
          )
            issues.push("anchor");
          if (
            root.querySelectorAll(".themes article").length !== 4 ||
            root.querySelectorAll(".trio article").length !== 3 ||
            root.querySelectorAll(".features article").length !== 3
          )
            issues.push("counts");
          if (root.querySelectorAll("h1").length !== 1) issues.push("h1");
          if ([...root.querySelectorAll("img")].some((x) => !x.naturalWidth))
            issues.push("image");
          if (
            ![...entry.querySelectorAll("button,input,a,select,textarea")].some(
              (x) => x.getBoundingClientRect().height > 0,
            )
          )
            issues.push("control");
          return {
            issues,
            boxes,
            body: entry.innerText.slice(0, 95),
            engine: document.querySelector("[data-engine]")?.dataset.engine,
            dir: getComputedStyle(root).direction,
          };
        });
        if (errors.length) m.issues.push("script");
        if (path.startsWith("/ar/") && m.dir !== "rtl") m.issues.push("RTL");
        await p.screenshot({
          path: key + ".jpg",
          quality: 83,
          fullPage: true,
          animations: "disabled",
        });
        fs.writeFileSync(key + ".json", JSON.stringify({ ...m, path, errors }));
        if (m.issues.length) {
          console.log("WARN", i, width, m.issues.join(","), errors[0] || "");
          process.exitCode = 1;
        }
      }
      console.log("DONE", i, path);
    } catch (e) {
      console.log("FAIL", i, path, e.message.slice(0, 120), errors[0] || "");
      process.exitCode = 1;
    } finally {
      await p.close();
    }
  }
}
try {
  await Promise.all([run(), run(), run()]);
} finally {
  await b.close();
}
