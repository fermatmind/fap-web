import { restartAfterRefresh } from "./helpers/foundation-entry";
import { test, expect, type Page } from "@playwright/test";
import { archetypeResultName } from "../../lib/questionnaires/archetypeResultCard";
import { expectArchetypeGuideAlternates } from "./helpers/archetype-standalone-cases";
import { readFileSync } from "node:fs";
import type { Questionnaire } from "../../lib/questionnaires/types";

const quiz = JSON.parse(readFileSync("lib/questionnaires/data/dungeons-dragons-class.json", "utf8")) as Questionnaire;
async function finish(page: Page, locale: "en" | "zh", mode: "barbarian" | "tie") {
  for (const [index, question] of quiz.questions.entries()) {
    const option = mode === "tie" ? question.options[0] : question.options.find(o => o.directionId === "barbarian") ?? question.options[0];
    const radio = page.locator(`input[name="${question.id}"][value="${option.id}"]`);
    if (index < 23) await expect(page.locator("[data-archetype-count]")).toHaveCount(0);
    if (index === 0) await radio.press("Space");
    else await radio.click();
    const next = quiz.questions[index + 1];
    if (next) await expect(page.locator('input[name="' + next.id + '"]').first()).toBeVisible();
  }
  await expect(page.getByRole("heading", { level: 2, name: quiz.resultHeading![locale], exact: true })).toBeFocused();
  await expect(page.locator("[data-archetype-count]")).toHaveCount(12);
  const ids = await page.locator("#take-test [id]").evaluateAll(nodes => nodes.map(node => node.id));
  expect(new Set(ids).size).toBe(ids.length);
  if (mode === "barbarian") {
    await expect(page.locator('[data-archetype-count="barbarian"]')).toContainText("8 / 8");
    await expect(page.locator("[data-archetype-match]")).toHaveCount(1);
    await expect(page.locator(`[data-archetype-match="barbarian"] a[href="/${locale}/tests/explore/${quiz.slug}/results/barbarian"]`)).toBeVisible();
  } else {
    for (const theme of quiz.directions) {
      await expect(page.locator(`[data-archetype-count="${theme.id}"]`)).toContainText("2 / 8");
      await expect(page.locator(`[data-archetype-match="${theme.id}"] a[href="/${locale}/tests/explore/${quiz.slug}/results/${theme.id}"]`)).toBeVisible();
    }
    await expect(page.locator("[data-archetype-match]")).toHaveCount(12);
  }
}
for (const locale of ["en", "zh"] as const) {
  const zh = locale === "zh", entry = `/${locale}/tests/explore/dungeons-dragons-class`;
  test(`@release D&D class play preferences ${locale}: hub, keyboard,24realchoices, full unique match and retake`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const posts: string[] = [];
    page.on("request", request => { if (request.method() === "POST" && /DND_CLASS_[0-9]{2}/.test(request.postData() ?? "")) posts.push(request.url()); });
    await page.goto(`/${locale}/tests`); await page.locator("#more-tests").getByRole("link", { name: quiz.title[locale], exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(quiz.title[locale]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(page.locator("[data-explore-start]:visible").first()).toBeEnabled();
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://fermatmind.com${entry}`);
    await expect(page.getByRole("link", { name: zh ? "了解MBTI与题本选择" : "Explore MBTI and its versions" })).toHaveCount(0);
    await page.locator("[data-explore-start]:visible").first().click();
    await expect(page.locator("#take-test").getByRole("radio").first()).toBeVisible({ timeout: 30000 });
    await page.getByRole("button", { name: zh ? "下一题" : "Next", exact: true }).click();
    await expect(page.locator("#take-test").getByRole("status")).toContainText(zh ? "请选择" : "Choose an option");
    await finish(page, locale, "barbarian");
    const guide = page.locator(`[data-archetype-match="barbarian"] a[href="${entry}/results/barbarian"]`);
    await expect(guide).toHaveAttribute("target", "_blank");
    const [tab] = await Promise.all([page.waitForEvent("popup"), guide.click()]);
    await expect(tab).toHaveURL(new RegExp(`${entry}/results/barbarian$`));
    await tab.close();
    await expect(page.locator('[data-archetype-match="barbarian"]')).toBeVisible();
    await expect(page.locator('[data-archetype-core-assessment="RIASEC"] a')).toHaveAttribute("href", /holland-career-interest-test/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole("button", { name: zh ? "再测一次" : "Retake", exact: true }).click();
    await expect(page.locator("[data-archetype-count]")).toHaveCount(0); await expect(page.getByRole("radio").first()).not.toBeChecked();
    expect(posts).toEqual([]);
  });
  test(`@release D&D class play preferences ${locale}: refresh and language change start with blank answers`, async ({ page }) => {
    await page.goto(entry);
    await page.locator("[data-explore-start]:visible").first().click();
    await expect(page.locator("#take-test").getByRole("radio").first()).toBeVisible({ timeout: 30000 });
    const first = await page.locator("legend").first().textContent();
    await page.locator('input[value="B"]').click();
    await expect(page.locator(`#take-test input[name="${quiz.questions[1].id}"]`).first()).toBeVisible();
    await expect(page.locator("legend").first()).not.toHaveText(first!);
    await page.reload();
    await restartAfterRefresh(page);
    await expect(page.locator("legend").first()).toHaveText(first!);
    await expect(page.getByRole("radio").first()).not.toBeChecked();
    await expect(page.getByRole("checkbox")).toHaveCount(0);
    expect(await page.evaluate(() => sessionStorage.getItem("fm_questionnaire_draft:dungeons-dragons-class"))).toBeNull();

    await page.goto(`/${zh ? "en" : "zh"}/tests/explore/dungeons-dragons-class`);
    await page.locator("[data-explore-start]:visible").first().click();
    await expect(page.locator("#take-test").getByRole("radio").first()).toBeVisible({ timeout: 30000 });
    await expect(page.getByRole("radio").first()).not.toBeChecked();
  });
  test(`@release D&D class play preferences ${locale}: denied storage, twelve-way tie keeps all 12 matched previews and private-safe clipboard fallback`, async ({ page }) => {
    await page.addInitScript(() => {
      const get = Storage.prototype.getItem, set = Storage.prototype.setItem;
      Storage.prototype.getItem = function(key) { if (key.startsWith("fm_questionnaire_draft:")) throw new Error("synthetic storage denial"); return get.call(this, key); };
      Storage.prototype.setItem = function(key, value) { if (key.startsWith("fm_questionnaire_draft:")) throw new Error("synthetic storage denial"); return set.call(this, key, value); };
      Object.defineProperty(navigator, "share", { configurable: true, value: undefined });
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => { throw new Error("synthetic clipboard denial"); } } });
    });
    await page.goto(entry); await page.locator("[data-explore-start]:visible").first().click();
    await expect(page.locator("#take-test").getByRole("radio").first()).toBeVisible({ timeout: 30000 });
    await expect(page.getByRole("checkbox")).toHaveCount(0);
    await finish(page, locale, "tie");
    await page.getByRole("button", { name: zh ? "一键分享给朋友" : "Share Result", exact: true }).click();
    const text = await page.locator("[data-archetype-honor-group] textarea").inputValue();
    for (const profile of quiz.profiles) expect(text).toContain(archetypeResultName(profile, locale, value => value));
    expect(text).not.toMatch(/DND_CLASS_[0-9]{2}|answers|form_code|submission|2\s*\/\s*8|[?&]score/);
    const url = new URL(text.split("\n").at(-1)!); expect(url.pathname).toBe(entry); expect(url.search).toBe(""); expect(url.hash).toBe("");
  });
}

test("@release D&D class play preferences all24public full guides, bilingual images and closed identities", async ({ page, request }) => {
  for (const locale of ["en", "zh"] as const) for (const profile of quiz.profiles) {
    const path = `/${locale}/tests/explore/dungeons-dragons-class/results/${profile.id}`;
    expect((await page.goto(path))?.status()).toBe(200); await expect(page.getByRole("heading", { level: 1 })).toHaveText(profile.title[locale]);
    await expect(page.locator("[data-archetype-count]")).toHaveCount(0);
    for (const section of profile.sections) await expect(page.locator(`#report-${section.id} h2`)).toHaveText(section.title[locale]);
    await expectArchetypeGuideAlternates(page, quiz.slug, profile.id);
    await expect(page.getByRole("link", { name: locale === "zh" ? "免费开始完整测试" : "Start the full test for free", exact: true })).toHaveAttribute("href", `/${locale}/tests/explore/dungeons-dragons-class#take-test`);
    const image = await request.get(`/og/fun/dungeons-dragons-class?locale=${locale}&portrait=${profile.id}&v=1.0.0`); expect(image.status()).toBe(200);
    const bytes = await image.body(); expect(bytes.readUInt32BE(16)).toBe(1200); expect(bytes.readUInt32BE(20)).toBe(630);
  }
  for (const path of ["/en/tests/explore/dungeons-dragons-class/results/unknown", "/zh/tests/explore/dungeons-dragons-class/results/DND_CLASS_01", "/en/tests/play/dungeons-dragons-class"]) expect((await request.get(path)).status()).toBe(404);
});
