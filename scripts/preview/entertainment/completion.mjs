import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";
const origin = "http://127.0.0.1:" + Number(process.env.PORT || 4532);
(async () => {
  const b = await chromium.launch({ channel: process.env.CHANNEL });
  let q = [
    "8-values-political",
    "inkblot-personality-quiz",
    "color-season",
    "apology-language",
    "grammar-test",
    "love-personality",
    "aesthetic-core-test",
    "conservatism",
  ].filter((x) => !process.argv[2] || process.argv.includes(x));
  await Promise.all(
    [1, 2].map(async () => {
      while (q.length) {
        const s = q.shift();
        const p = await b.newPage({
          viewport: { width: 1280, height: 900 },
          reducedMotion: "reduce",
        });
        p.setDefaultTimeout(15000);
        let j = 0;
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
          console.error("PAGEERROR", s, e.message.slice(0, 90));
        });
        try {
          const bank = JSON.parse(
              readFileSync("lib/questionnaires/data/" + s + ".json", "utf8"),
            ),
            weighted = s.startsWith("8-");
          await p.goto(origin + "/zh/tests/explore/" + s, { timeout: 40000 });
          await p
            .locator(
              weighted ? ".engine [role=radio]" : ".choices button:enabled",
            )
            .first()
            .click();
          await p.waitForURL((u) => u.pathname.endsWith("/take"), {
            timeout: 30000,
          });
          await p
            .getByText(/第 2 题/)
            .first()
            .waitFor();
          for (j = 1; j < bank.questions.length; j++) {
            const x = bank.questions[j];
            if (weighted) {
              await p
                .locator(".vStep [role=radio]")
                .nth(j % 5)
                .click();
              if (j < 69)
                await p
                  .getByText("第 " + (j + 2) + " 题，共 70 题", { exact: true })
                  .first()
                  .waitFor();
            } else {
              await p
                .locator('input[type=radio][name="' + x.id + '"]')
                .first()
                .evaluate((e) => e.click());
              await p.locator("[data-questionnaire-next]:enabled").click();
            }
          }
          await p.locator("[data-stage=result]").first().waitFor();
          await p.waitForFunction(
            () =>
              !document
                .querySelector("[data-stage=result]")
                ?.innerText.includes("正在准备内容"),
          );
          console.log(
            "PASS",
            s,
            j,
            (await p.locator("[data-stage=result]").first().innerText())
              .slice(0, 36)
              .replaceAll("\n", " "),
          );
        } catch (e) {
          process.exitCode = 1;
          console.error(
            "FAIL",
            s,
            j,
            e.message.slice(0, 165),
            (await p.locator("body").innerText())
              .slice(0, 116)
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
