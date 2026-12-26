import { checkProgressDisclosure, restartAfterRefresh } from "./helpers/foundation-entry";
import { expectReadingLanguages } from "./helpers/result-alternates";
import { test, expect, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import type { Questionnaire } from "../../lib/questionnaires/types";

const quiz = JSON.parse(readFileSync("lib/questionnaires/data/bojack-horseman-character-quiz.json", "utf8")) as Questionnaire;
async function finish(page: Page, locale: "en" | "zh", mode: "bojack-horseman" | "tie") {
  for (const [index, question] of quiz.questions.entries()) {
    const option = mode === "tie" ? question.options[0] : question.options.find(o => o.directionId === "bojack-horseman") ?? question.options[0];
    const radio = page.locator(`input[name="${question.id}"][value="${option.id}"]`);
    if (index < 19) await expect(page.locator("[data-archetype-count]")).toHaveCount(0);
    await radio.press("Space");
    const next = quiz.questions[index + 1];
    if (next) await expect(page.locator('input[name="' + next.id + '"]').first()).toBeVisible();
  }
  await expect(page.getByRole("heading", { level: 2, name: quiz.resultHeading![locale], exact: true })).toBeFocused();
  await expect(page.locator("[data-archetype-count]")).toHaveCount(5);
  const ids = await page.locator("#take-test [id]").evaluateAll(nodes => nodes.map(node => node.id));
  expect(new Set(ids).size).toBe(ids.length);
  if (mode === "bojack-horseman") {
    await expect(page.locator('[data-archetype-count="bojack-horseman"]')).toContainText("16 / 16");
    await expect(page.locator("[data-archetype-match]")).toHaveCount(1);
    await expect(page.locator('[data-archetype-match="bojack-horseman"] h4:visible')).toHaveCount(3);
  } else {
    for (const theme of quiz.directions) {
      await expect(page.locator(`[data-archetype-count="${theme.id}"]`)).toContainText("4 / 16");
      await expect(page.locator(`[data-archetype-match="${theme.id}"] h4:visible`)).toHaveCount(3);
    }
    await expect(page.locator("[data-archetype-match]")).toHaveCount(5);
    await expect(page.locator("#take-test h4:visible")).toHaveCount(15);
  }
}
for (const locale of ["en", "zh"] as const) {
  const zh = locale === "zh", entry = `/${locale}/tests/explore/bojack-horseman-character-quiz`;
  test(`@release BoJack fan choices ${locale}: hub, keyboard,20realchoices, full unique match and retake`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const posts: string[] = [];
    page.on("request", request => { if (request.method() === "POST" && /BOJACK_[0-9]{2}/.test(request.postData() ?? "")) posts.push(request.url()); });
    await page.goto(`/${locale}/tests`); await page.locator("#more-tests").getByRole("link", { name: quiz.title[locale], exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(quiz.title[locale]);
    // The foundation hero describes the original fan quiz; the welcome states the full-result price and privacy boundary.
    await expect(page.locator("main").getByText(zh ? /20 道原创表达、兴趣活动与共同安排情境/ : /20 original everyday scenarios/).first()).toBeVisible();
    await checkProgressDisclosure(page, zh);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://fermatmind.com${entry}`);
    await expect(page.getByRole("link", { name: zh ? "了解MBTI与题本选择" : "Explore MBTI and its versions" })).toHaveCount(0);
    await page.getByRole("button", { name: zh ? "开始测试" : "Start test", exact: true }).click();
    await page.getByRole("button", { name: zh ? "下一题" : "Next", exact: true }).click();
    await expect(page.locator("#take-test").getByRole("status")).toContainText(zh ? "请选择" : "Choose an option");
    await finish(page, locale, "bojack-horseman");
    const guide = page.locator(`[data-archetype-match="bojack-horseman"] a[href="${entry}/results/bojack-horseman"]`);
    await expect(guide).toHaveAttribute("target", "_blank");
    const [tab] = await Promise.all([page.waitForEvent("popup"), guide.click()]);
    await expect(tab).toHaveURL(new RegExp(`${entry}/results/bojack-horseman$`));
    await tab.close();
    await expect(page.locator('[data-archetype-match="bojack-horseman"]')).toBeVisible();
    await expect(page.getByRole("link", { name: zh ? "了解MBTI与题本选择" : "Explore MBTI and its versions" })).toHaveAttribute("href", /target_action=questionnaire_result_mbti/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole("button", { name: zh ? "重新测试" : "Retake test", exact: true }).click();
    await expect(page.locator("[data-archetype-count]")).toHaveCount(0); await expect(page.getByRole("radio").first()).not.toBeChecked();
    expect(posts).toEqual([]);
  });
  test(`@release BoJack fan choices ${locale}: refresh and language change start with blank answers`, async ({ page }) => {
    await page.goto(entry);
    await checkProgressDisclosure(page, zh);
    await page.getByRole("button", { name: zh ? "开始测试" : "Start test", exact: true }).click();
    const first = await page.locator("legend").first().textContent();
    await page.locator('input[value="B"]').click();
    await expect(page.locator("legend").first()).not.toHaveText(first!);
    await page.reload();
    await restartAfterRefresh(page);
    await expect(page.locator("legend").first()).toHaveText(first!);
    await expect(page.getByRole("radio").first()).not.toBeChecked();
    await expect(page.getByRole("checkbox")).toHaveCount(0);
    expect(await page.evaluate(() => sessionStorage.getItem("fm_questionnaire_draft:bojack-horseman-character-quiz"))).toBeNull();

    await page.goto(`/${zh ? "en" : "zh"}/tests/explore/bojack-horseman-character-quiz`);
    await page.getByRole("button", { name: zh ? "Start test" : "开始测试", exact: true }).click();
    await expect(page.getByRole("radio").first()).not.toBeChecked();
  });
  test(`@release BoJack fan choices ${locale}: denied storage, five-way tie keeps all five matched previews and private-safe clipboard fallback`, async ({ page }) => {
    await page.addInitScript(() => {
      const get = Storage.prototype.getItem, set = Storage.prototype.setItem;
      Storage.prototype.getItem = function(key) { if (key.startsWith("fm_questionnaire_draft:")) throw new Error("synthetic storage denial"); return get.call(this, key); };
      Storage.prototype.setItem = function(key, value) { if (key.startsWith("fm_questionnaire_draft:")) throw new Error("synthetic storage denial"); return set.call(this, key, value); };
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => { throw new Error("synthetic clipboard denial"); } } });
    });
    await page.goto(entry); await page.getByRole("button", { name: zh ? "开始测试" : "Start test", exact: true }).click();
    await expect(page.getByRole("checkbox")).toHaveCount(0);
    await finish(page, locale, "tie");
    await page.getByRole("button", { name: zh ? "复制结果与链接" : "Copy result and link", exact: true }).click();
    const text = await page.getByRole("textbox", { name: zh ? "手动复制结果" : "Result text for manual copying" }).inputValue();
    for (const profile of quiz.profiles) expect(text).toContain(profile.title[locale]);
    expect(text).not.toMatch(/BOJACK_[0-9]{2}|answers|form_code|submission|4\s*\/\s*16|[?&]score/);
    const url = new URL(text.split("\n").at(-1)!); expect(url.pathname).toBe(entry); expect(url.search).toBe(""); expect(url.hash).toBe("");
  });
}

test("@release BoJack fan choices all10public full guides, bilingual images and closed identities", async ({ page, request }) => {
  for (const locale of ["en", "zh"] as const) for (const profile of quiz.profiles) {
    const path = `/${locale}/tests/explore/bojack-horseman-character-quiz/results/${profile.id}`;
    expect((await page.goto(path))?.status()).toBe(200); await expect(page.getByRole("heading", { level: 1 })).toHaveText(profile.title[locale]);
    await expect(page.locator("[data-archetype-count]")).toHaveCount(0);
    for (const section of profile.sections) await expect(page.locator(`#report-${section.id} h2`)).toHaveText(section.title[locale]);
    await expectReadingLanguages(page, `/tests/explore/bojack-horseman-character-quiz/results/${profile.id}`);
    await expect(page.getByRole("link", { name: locale === "zh" ? "免费开始完整测试" : "Start the full test for free", exact: true })).toHaveAttribute("href", `/${locale}/tests/explore/bojack-horseman-character-quiz#take-test`);
    const image = await request.get(`/og/fun/bojack-horseman-character-quiz?locale=${locale}&portrait=${profile.id}&v=1.0.0`); expect(image.status()).toBe(200);
    const bytes = await image.body(); expect(bytes.readUInt32BE(16)).toBe(1200); expect(bytes.readUInt32BE(20)).toBe(630);
  }
  for (const path of ["/en/tests/explore/bojack-horseman-character-quiz/results/unknown", "/zh/tests/explore/bojack-horseman-character-quiz/results/BOJACK_01", "/en/tests/play/bojack-horseman-character-quiz"]) expect((await request.get(path)).status()).toBe(404);
});
