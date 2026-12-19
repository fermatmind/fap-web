import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
const origin = "http://127.0.0.1:" + Number(process.env.PORT || 4532);
const tests = {
  "data-entry": async (p, e) => {
    await e.getByText("开始60秒录入").click();
    await e.locator("#data-entry-field-0").fill("DEMO");
    await e.getByText("重新选择并练习").waitFor({ timeout: 71000 });
  },
  "reaction-time-test": async (p, e) => {
    const pad = e.locator("button[data-state]");
    await pad.click();
    await pad.click();
    assert.equal(await pad.getAttribute("data-state"), "jump");
    for (let i = 0; i < 6; i++) {
      await pad.click();
      await e.locator("[data-state=go]").waitFor();
      await p.waitForTimeout(180);
      await pad.click();
      if (await e.locator("[data-state=done]").count()) break;
    }
    await e.locator("[data-state=done]").waitFor();
  },
  "cps-test": async (p, e) => {
    await e.locator("button").first().click();
    const pad = e.locator("[data-state]");
    for (let i = 0; i < 3; i++) await pad.click();
    await e.locator("[data-state=done]").waitFor();
  },
  "would-you-rather": async (p, e) => {
    await e.getByText("双人 · 10").click();
    for (let i = 0; i < 21; i++) {
      const a = e.locator("[data-playing=pick] button:has(small)");
      await (
        (await a.count())
          ? a.first()
          : e.locator("[data-playing=pick] button").first()
      ).click();
    }
    await e.locator("[data-playing=pick]").waitFor({ state: "detached" });
  },
  "autobattler-playstyle-quiz": async (p, e) => {
    for (let i = 0; i < 18; i++) {
      await e
        .locator("button[aria-pressed]")
        .nth(i % 3)
        .click();
    }
    await e.getByText("重新测试", { exact: false }).first().waitFor();
  },
  "life-path-number": async (p, e) => {
    await e.locator("#birth-number-year").fill("2001");
    await e.locator("#birth-number-month").fill("02");
    await e.locator("#birth-number-day").fill("29");
    await e.locator("button[type=submit]").click();
    await e.getByText(/这个公历日期不存在/).waitFor();
    for (const [f, v] of Object.entries({
      year: "2000",
      month: "02",
      day: "29",
    }))
      await e.locator("#birth-number-" + f).fill(v);
    await e.locator("button[type=submit]").click();
    await e.getByText("比较另一种规则").click();
    await e.getByText("比较另一种规则").waitFor({ state: "detached" });
  },
  "natal-chart": async (p, e) => {
    await e.getByText("计算本次星盘").click();
    await e
      .locator("[role=status]")
      .filter({ hasText: /请/ })
      .first()
      .waitFor();
    await e.locator("#natal-date").fill("2000-01-01");
    await e.locator("#natal-time").fill("12:00");
    await e.locator("#natal-reference").selectOption({ index: 1 });
    await e.locator("#natal-confirm").check();
    await e.getByText("计算本次星盘").click();
    await e.locator("table").first().waitFor({ timeout: 20000 });
  },
  "aphantasia-test": async (p, e) => {
    await e.locator("[data-explore-start]").click();
    for (let i = 0; i < 12; i++) {
      await e
        .locator("input[type=radio]")
        .nth(i % 6)
        .check();
      await e.locator("[data-questionnaire-next]").click();
    }
    await e.locator("[data-stage=result]").waitFor();
  },
};
(async () => {
  let b = await chromium.launch({ channel: process.env.CHANNEL });
  let q = Object.keys(tests).filter(
    (k) => !process.argv[2] || process.argv.includes(k),
  );
  await Promise.all(
    [1, 2, 3].map(async () => {
      while (q.length) {
        let k = q.shift();
        const p = await b.newPage({ viewport: { width: 390, height: 844 } });
        p.setDefaultTimeout(8000);
        await p.route("**/*", (r) =>
          r
            .request()
            .url()
            .startsWith(origin + "/")
            ? r.continue()
            : r.abort(),
        );
        p.on("pageerror", (e) => {
          process.exitCode = 1;
          console.error("PAGEERROR", k, e.message.slice(0, 100));
        });
        let e = p.locator(".engine");
        try {
          await p.goto(origin + "/zh/tests/explore/" + k, { timeout: 40000 });
          await p.waitForTimeout(650);
          await p.locator(".heroLinks a").first().click();
          await p.waitForTimeout(450);
          await tests[k](p, e);
          assert.equal(
            await p.evaluate(() => document.documentElement.scrollWidth),
            390,
          );
          console.log(
            "PASS",
            k,
            await p.evaluate(() => document.documentElement.scrollWidth),
            (await e.innerText()).slice(0, 75).replaceAll("\n", " "),
          );
        } catch (err) {
          process.exitCode = 1;
          console.error(
            "FAIL",
            k,
            err.message.slice(0, 185),
            ((await e.count()) ? await e.innerText() : "")
              .slice(0, 210)
              .replaceAll("\n", " "),
          );
        } finally {
          await p.close();
        }
      }
    }),
  );
  await b.close();
})();
