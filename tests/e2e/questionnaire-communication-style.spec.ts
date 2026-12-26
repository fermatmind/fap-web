import { checkProgressDisclosure } from "./helpers/foundation-entry";
import { expectReadingLanguages } from "./helpers/result-alternates";
import { test, expect, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import type { Questionnaire } from "../../lib/questionnaires/types";
import { seedAnalyticsConsent } from "./helpers/consent";
import { expectQuestionContext } from "./helpers/question-context";
import { expectQuestionnaireSessionPrivacy } from "./helpers/questionnaire-session-privacy";

test.beforeEach(async ({ page }) => { await seedAnalyticsConsent(page); });
const quiz = JSON.parse(readFileSync("lib/questionnaires/data/communication-style.json", "utf8")) as Questionnaire;
async function finish(page: Page, locale: "en" | "zh", mode: "patterns" | "na" | "missing-part") {
  const scores: Record<string, string> = { assertive: "4", passive: "3", aggressive: "2", "passive-aggressive": "1" };
  for (const [index, question] of quiz.questions.entries()) {
    const pattern = question.options[0].directionId;
    const value = mode === "na" || (mode === "missing-part" && pattern === "passive-aggressive") ? "na" : mode === "missing-part" ? "4" : scores[pattern];
    const radio = page.locator(`input[name="${question.id}"][value="${value}"]`);
    if (index < 23) await expect(page.locator("[data-communication-facet]")).toHaveCount(0);
    await radio.press("Space");
    const next = quiz.questions[index + 1];
    if (next) await expect(page.locator(`input[name="${next.id}"]`).first()).toBeVisible();
  }
  await expect(page.getByRole("heading", { level: 2, name: quiz.resultHeading![locale], exact: true })).toBeFocused();
  await expect(page.locator("[data-communication-facet]")).toHaveCount(4); await expect(page.locator("[data-communication-profile]")).toHaveCount(4);
  await expect(page.locator("#take-test [data-reading-mode=result] > section h4")).toHaveCount(12);
  for (const direction of quiz.directions) {
    const mean = page.locator(`[data-communication-facet="${direction.id}"] [data-communication-mean]`);
    const unscored = mode === "na" || (mode === "missing-part" && direction.id === "passive-aggressive");
    await expect(mean).toHaveText(unscored ? (locale === "zh" ? "资料不足" : "Insufficient information") : mode === "missing-part" ? "4.0 / 5" : `${scores[direction.id]}.0 / 5`);
  }
  await expect(page.locator("[data-communication-insufficient]")).toHaveCount(mode === "na" ? 1 : 0);
  await expect(page.locator("[data-facet-score], [data-attachment-axis]")).toHaveCount(0);
  const ids = await page.locator("#take-test [id]").evaluateAll(nodes => nodes.map(n => n.id)); expect(new Set(ids).size).toBe(ids.length);
}
for (const locale of ["en", "zh"] as const) {
  const zh = locale === "zh", entry = `/${locale}/tests/explore/communication-style`;
  test(`@release Communication styles ${locale}: hub, keyboard,24actualratings, four frequency means,four readable previews and retake`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 }); const leaks: string[] = [];
    page.on("request", r => { if (r.method() === "POST" && /COMM_/.test(r.postData() ?? "")) leaks.push(r.url()); });
    await page.goto(`/${locale}/tests`); await page.locator("#more-tests").getByRole("link", { name: quiz.title[locale], exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(quiz.title[locale]);
    await expect(page.locator("[data-ent-foundation] [data-hero-facts]")).toContainText(zh ? "免注册" : "No sign-up");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://fermatmind.com${entry}`);
    await expect(page.getByRole("link", { name: zh ? "了解MBTI与题本选择" : "Explore MBTI and its versions" })).toHaveCount(0);
    await page.locator("#take-test [data-explore-start]").click();
    await expectQuestionContext(page);
    await finish(page, locale, "patterns");
    const guide = page.locator(`#take-test a[href^="${entry}/results/"][target="_blank"]`).first();
    await expect(guide).toHaveAttribute("rel", "noopener");
    const opened = page.waitForEvent("popup");
    await guide.click();
    const tab = await opened;
    await expect(tab.getByRole("heading", { level: 1 })).toBeVisible();
    await tab.close();
    await expect(page.locator("[data-communication-profile]").first()).toBeVisible();
    await expect(page.locator('[data-communication-facet="assertive"] [data-communication-mean]')).toHaveText("4.0 / 5");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole("button", { name: zh ? "再测一次" : "Retake", exact: true }).click();
    await expect(page.locator("[data-communication-facet]")).toHaveCount(0); await expect(page.getByRole("radio").first()).not.toBeChecked(); expect(leaks).toEqual([]);
  });
  test(`@release Communication styles ${locale}: refresh and language change start with blank answers`, async ({ page }) => {
    await page.goto(entry);
    if (zh) {
      const disclosure = page.locator("details[data-ent-boundary]");
      await disclosure.locator("summary").click();
      await expect(disclosure.getByText(zh ? "这份测试不保存答题进度" : "This quiz does not save your progress")).toBeVisible();
    } else {
      await checkProgressDisclosure(page, false);
    }
    await expectQuestionnaireSessionPrivacy(page, locale, quiz);
  });
  test(`@release Communication styles ${locale}: denied storage/clipboard, unscored and one missing pattern retain all full guides with safe share`, async ({ page }) => {
    await page.addInitScript(() => {
      const get = Storage.prototype.getItem, set = Storage.prototype.setItem;
      Storage.prototype.getItem = function(k) { if (k.startsWith("fm_questionnaire_draft:")) throw new Error("synthetic storage denial"); return get.call(this, k); };
      Storage.prototype.setItem = function(k, v) { if (k.startsWith("fm_questionnaire_draft:")) throw new Error("synthetic storage denial"); return set.call(this, k, v); };
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => { throw new Error("synthetic clipboard denial"); } } });
    });
    await page.goto(entry); await page.locator("#take-test [data-explore-start]").click();
    await expect(page.getByRole("checkbox")).toHaveCount(0); await finish(page, locale, "na");
    await expect(page.locator("[data-archetype-honor-group]").getByRole("heading", { level: 3, name: zh ? "资料不足" : "Insufficient information", exact: true })).toBeVisible();
    await page.getByRole("button", { name: zh ? "再测一次" : "Retake", exact: true }).click(); await finish(page, locale, "missing-part");
    await page.getByRole("button", { name: zh ? "一键分享给朋友" : "Share Result", exact: true }).click();
    const text = await page.locator("[data-archetype-honor-group] textarea").inputValue(); expect(text).toContain(quiz.title[locale]);
    expect(text).not.toMatch(/COMM_|answers|form_code|4\.0|3\.0|2\.0|1\.0|[?&]score/);
    const url = new URL(text.split("\n").at(-1)!); expect(url.pathname).toBe(entry); expect(url.search).toBe(""); expect(url.hash).toBe("");
  });
}
test("@release Communication styles all8public full guides, bilingual images and closed identities", async ({ page, request }) => {
  for (const locale of ["en", "zh"] as const) for (const profile of quiz.profiles) {
    const path = `/${locale}/tests/explore/communication-style/results/${profile.id}`;
    expect((await page.goto(path))?.status()).toBe(200); await expect(page.getByRole("heading", { level: 1 })).toHaveText(profile.title[locale]);
    await expect(page.locator("[data-communication-facet]")).toHaveCount(0);
    for (const section of profile.sections) await expect(page.locator(`#report-${section.id} h2`)).toHaveText(section.title[locale]);
    await expectReadingLanguages(page, `/tests/explore/communication-style/results/${profile.id}`);
    await expect(page.getByRole("link", { name: locale === "zh" ? "免费开始完整测试" : "Start the full test for free", exact: true })).toHaveAttribute("href", `/${locale}/tests/explore/communication-style#take-test`);
    const image = await request.get(`/og/fun/communication-style?locale=${locale}&portrait=${profile.id}&v=1.0.0`); expect(image.status()).toBe(200); const b = await image.body(); expect(b.readUInt32BE(16)).toBe(1200); expect(b.readUInt32BE(20)).toBe(630);
  }
  for (const path of ["/en/tests/explore/communication-style/results/unknown", "/zh/tests/explore/communication-style/results/COMM_ASSERTIVE_01", "/en/tests/play/communication-style"]) expect((await request.get(path)).status()).toBe(404);
});
