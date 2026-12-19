import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const rows = JSON.parse(
  fs.readFileSync(new URL("representatives.json", import.meta.url)),
);
const host = "http://127.0.0.1:4532";
const b = await chromium.launch({ channel: "chrome" });
try {
  for (const i of [5, 6, 7, 21, 22, 23, 24, 25, 26, 27, 35, 46, 47]) {
    const p = await b.newPage({
      viewport: { width: i % 2 ? 390 : 1440, height: 900 },
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(6500);
    try {
      await p.route("**/*", (r) =>
        r
          .request()
          .url()
          .startsWith(host + "/") && !r.request().url().includes("/api/")
          ? r.continue()
          : r.abort(),
      );
      await p.goto(host + rows[i].path, {
        waitUntil: "domcontentloaded",
        timeout: 25000,
      });
      const entry = p.locator(".taste");
      if (i === 5 || i === 6) {
        const deck = p.locator(".sky [data-ent-sample-choice]").nth(1);
        await expect(async () => {
          await deck.click();
          await expect(deck).toHaveAttribute("aria-pressed", "true", {
            timeout: 800,
          });
        }).toPass({ timeout: 7000 });
        if (i === 5)
          await expect(p.locator(".demoScore .ent-bars")).toBeVisible();
      }
      if (i === 35) {
        const moon = entry.locator("details").first();
        await moon.locator("summary").click();
        await moon.locator("input").fill("2026-01-01");
        await moon.locator("button").click();
        await expect(moon.locator("output")).toContainText("°");
      }
      if (i === 24) {
        await expect(
          entry.getByRole("button", { name: "我已成年，自愿继续" }),
        ).toBeVisible();
        await expect(entry.locator("input")).toHaveCount(0);
        console.log("GATE", i);
        continue;
      }
      const start = entry.locator("button[data-explore-start]").first();
      await expect(start).toBeEnabled();
      const before = await entry.innerText();
      await p.waitForLoadState("load");
      await p.waitForTimeout(600);
      await start.click();
      await expect.poll(async () => await entry.innerText()).not.toBe(before);
      await expect(
        entry.locator("button:visible,input:visible,select:visible").first(),
      ).toBeVisible();
      console.log(
        "OK",
        i,
        (await entry.innerText()).slice(0, 42).replaceAll("\n", " "),
      );
    } catch (e) {
      console.log("FAIL", i, e.message.slice(0, 230));
      process.exitCode = 1;
    } finally {
      await p.close();
    }
  }
} finally {
  await b.close();
}
