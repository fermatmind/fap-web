import { expectReadableSvgLabels } from "./helpers/flagship";
import { expect, test } from "@playwright/test";
import { startIqEqPublicApiFixture } from "./helpers/iq-eq-public-api-fixture";

let stop: (() => Promise<void>) | undefined;
test.beforeAll(async () => {
  stop = await startIqEqPublicApiFixture();
});
test.afterAll(async () => {
  await stop?.();
});
const url = "/zh/tests/eq-test-emotional-intelligence-assessment";

test("EQ60 public readings and historical anchors", async ({ page }) => {
  await page.goto(url);
  await expect(page.locator("main h1")).toHaveCount(1);
  // Current master keeps all fourteen reading chapters plus the FAQ.
  const chapters = ["how-it-works", "eq-basics", "trio-exploration", "reading-choice",
    "eq-scoring", "eq-stories", "eq-retest", "eq-practice", "eq-start",
    "eq-standardization", "reading-fermat", "trio-method", "eq-application", "trio-insight", "faq"];
  await expect(page.locator("main h2")).toHaveCount(chapters.length);
  for (const id of chapters) await expect(page.locator(`#${id} h2`)).toBeVisible();
  await expect(page.locator("#faq details[open]")).toHaveCount(2);
  await expect(page.locator("#faq details:not([open])")).toHaveCount(6);
  await expect(page.locator("#trio-insight svg")).toHaveCount(3);
  await expect(page.locator("#eq-application table")).toHaveCount(4);
  const tabs = page.locator("#scored-report-example [role=tab]");
  await tabs.first().focus();
  await page.keyboard.press("ArrowLeft");
  await expect(tabs.last()).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Home");
  await expect(tabs.first()).toBeFocused();
  // The historical quality link now pinpoints the relevant subsection.
  await expect(page.locator("#eq-standardization #eq-quality")).toBeAttached();
  for (const [alias, chapter] of [
    ["why-choose", "how-it-works"],
    ["eq-domains", "trio-exploration"],
  ]) {
    const delta = await page.evaluate(
      ([a, c]) =>
        document.getElementById(a)!.getBoundingClientRect().top -
        document.getElementById(c)!.getBoundingClientRect().top,
      [alias, chapter],
    );
    expect(Math.abs(delta)).toBeLessThan(160);
  }
});
for (const locale of ["zh", "zh-TW", "en"] as const) {
  test(`EQ60 ${locale} hands off a confirmed first response once and preserves the draft`, async ({ page }) => {
    const en = locale === "en";
    const labels = en
      ? ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"]
      : ["非常不同意", "不同意", "中立", "同意", "非常同意"];
    const question = en ? "I am very good at identifying the emotions I am feeling." : "我能精准捕捉并识别自己当下的情绪状态。";
    let starts = 0;
    await page.route("**/api/v0.3/auth/guest*", (r) =>
      r.fulfill({ json: { ok: true, token: "local-guest", expires_in: 3600 } }),
    );
    await page.route("**/api/v0.3/scales/EQ_60/questions*", (r) => {
      const query = new URL(r.request().url()).searchParams;
      const traditional = query.get("display_locale") === "zh-TW";
      if (traditional) {
        expect(locale).toBe("zh-TW");
        expect(query.get("locale")).toBe("zh-CN");
      }
      const displayLabels = traditional ? ["非常不同意", "不同意", "中立", "同意", "非常同意"] : labels;
      return r.fulfill({
        json: {
          ok: true,
          scale_code: "EQ_60",
          ...(traditional ? { display_locale: "zh-TW" } : {}),
          questions: {
            items: Array.from({ length: 60 }, (_, i) => ({
              question_id: String(i + 1),
              order: i + 1,
              text: i ? (en ? "Practice item " : traditional ? "練習題 " : "练习题 ") + (i + 1) : traditional ? "我能精準捕捉並識別自己當下的情緒狀態。" : question,
              options: [],
            })),
          },
          meta: {
            option_anchors: displayLabels.map((label, i) => ({
              code: "ABCDE"[i],
              label,
            })),
            landing: {
              consent: {
                required: true,
                version: "local-v1",
                text: en ? "I understand this assessment is for self-reflection and personal growth only, and is not a medical diagnosis." : "我已知晓本测评仅用于心理素质自评与成长参考，不构成医疗诊断或治疗建议。",
              },
            },
          },
        },
      });
    });
    await page.route("**/api/v0.3/attempts/start", async (r) => {
      starts++;
      expect(r.request().postDataJSON()).toMatchObject({ utm: { source: "review" }, share_id: "example" });
      expect(r.request().postDataJSON().consent).toMatchObject({
        accepted: true,
        version: "local-v1",
      });
      await r.fulfill({
        json: { ok: true, attempt_id: "aebd277d-f8e3-4c24-958b-531c58882325" },
      });
    });
    await page.goto(url.replace("/zh/", `/${locale}/`) + "?utm_source=review&share_id=example");
    await page.getByRole("radio").nth(3).click();
    expect(starts).toBe(0);
    await page.getByRole("button", { name: en ? /Agree and continue/ : locale === "zh" ? /同意并继续/ : /同意並繼續/ }).click();
    if (locale === "zh-TW") {
      await expect(page.getByText("第 2 題 / 共 60 題", { exact: true })).toBeVisible({ timeout: 20000 });
      await expect(page.getByText("練習題 2", { exact: true })).toBeVisible();
      await expect(page.getByText("免費情商測驗（EQ）｜60 題四向度自評", { exact: true })).toBeVisible();
    } else await expect(page.getByText(en ? "Practice item 2" : "练习题 2", { exact: true })).toBeVisible({
      timeout: 20000,
    });
    await page.goBack();
    await expect(page.getByText(en ? "Resume your test" : locale === "zh" ? "继续上次的答题" : "繼續上次的測驗")).toBeVisible();
    await page.getByTestId("eq-resume").click();
    await expect(page.getByText(/^(Question 2|第 2 [題题]) \//)).toBeVisible();
    await page.getByRole("button", { name: /(Previous|上一題|上一题)$/ }).click();
    await expect(page.getByRole("radio").nth(3)).toHaveAttribute("aria-checked", "true");
    await page.getByRole("radio").nth(1).click();
    await expect(page.getByText(/^(Question 2|第 2 [題题]) \//)).toBeVisible({ timeout: 5000 });
    await page.goBack();
    await page.getByTestId("eq-resume").click();
    await expect(page.getByText(/^(Question 2|第 2 [題题]) \//)).toBeVisible();
    await page.getByRole("button", { name: /(Previous|上一題|上一题)$/ }).click();
    await expect(page.getByRole("radio").nth(1)).toHaveAttribute("aria-checked", "true");
    await expect(page.getByRole("radio").nth(3)).toHaveAttribute("aria-checked", "false");
    expect(starts).toBe(1);
  });
}

test("English EQ dimension labels remain readable on narrow screens", async ({ page }) => {
  await page.goto(url.replace("/zh/", "/en/"));
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.evaluate(() => document.fonts.ready);
    // The sample report selects one of three score pairs. Open the pair
    // containing the relationship-management label before measuring it.
    await page.locator("#trio-insight").getByRole("button", { name: /Empathy & response/ }).click();
    for (const id of ["how-it-works", "trio-insight", "eq-standardization"]) {
      const labels = page.locator(`#${id} svg text:visible`).filter({ hasText: "Relationship management" });
      await expectReadableSvgLabels(labels, 12);
    }
  }
});
