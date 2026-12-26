import { startLocalizedActivity } from "./helpers/foundation-entry";
import { expectReadingLanguages } from "./helpers/result-alternates";
import { expectStandaloneObservationPrivacy } from "./helpers/standalone-observation-flow";
import { test, expect, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const stimuli = JSON.parse(readFileSync("tests/fixtures/questionnaires/inkblot-personality-quiz-reference.json", "utf8")).stimuli as { src: string; sha256: string }[];
import type { Questionnaire } from "../../lib/questionnaires/types";

const quiz = JSON.parse(readFileSync("lib/questionnaires/data/inkblot-personality-quiz.json", "utf8")) as Questionnaire;
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("fm_consent_v1", JSON.stringify({ analytics: "denied", updatedAt: new Date().toISOString() })));
});
async function finish(page: Page, locale: "en" | "zh", mode: "whole-form" | "tie") {
  for (const [index, question] of quiz.questions.entries()) {
    const option = mode === "tie" ? question.options[0] : question.options.find(o => o.directionId === "whole-form") ?? question.options[0];
    const image = page.locator(`[data-inkblot-stimulus="${question.id}"] img`);
    await expect(image).toBeVisible();
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    const source = await image.getAttribute("src");
    if (!source) throw new Error("Visible original image has no source");
    const imageUrl = new URL(source, page.url());
    expect(imageUrl.origin).toBe(new URL(page.url()).origin);
    expect(imageUrl.pathname).toBe(`/images/questionnaires/inkblot-original/fm-inkblot-${String(index + 1).padStart(2, "0")}.svg`);
    await expect(page.locator(`[data-inkblot-stimulus="${question.id}"] figcaption p`)).not.toBeEmpty();
    const radio = page.locator(`input[name="${question.id}"][value="${option.id}"]`);
    if (index < 9) await expect(page.locator("[data-archetype-count]")).toHaveCount(0);
    await radio.press("Space");
    const next = quiz.questions[index + 1];
    if (next) await expect(page.locator('input[name="' + next.id + '"]').first()).toBeVisible();
  }
  await expect(page.getByRole("heading", { level: 2, name: quiz.resultHeading![locale], exact: true })).toBeFocused();
  await expect(page.locator("[data-archetype-count]")).toHaveCount(5);
  const ids = await page.locator("#take-test [id]").evaluateAll(nodes => nodes.map(node => node.id));
  expect(new Set(ids).size).toBe(ids.length);
  if (mode === "whole-form") {
    await expect(page.locator('[data-archetype-count="whole-form"]')).toContainText("8 / 8");
    await expect(page.locator("[data-archetype-match]")).toHaveCount(1);
    await expect(page.locator('[data-archetype-match="whole-form"] h4:visible')).toHaveCount(3);
  } else {
    for (const theme of quiz.directions) {
      await expect(page.locator(`[data-archetype-count="${theme.id}"]`)).toContainText("2 / 8");
      await expect(page.locator(`[data-archetype-match="${theme.id}"] h4:visible`)).toHaveCount(3);
    }
    await expect(page.locator("[data-archetype-match]")).toHaveCount(5);
    await expect(page.locator("#take-test h4:visible")).toHaveCount(15);
  }
}
for (const locale of ["en", "zh"] as const) {
  const zh = locale === "zh", entry = `/${locale}/tests/explore/inkblot-personality-quiz`;
  test(`@release Original inkblot reading ${locale}: hub, keyboard,10realvisualchoices, full unique match and retake`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const posts: string[] = [];
    page.on("request", request => { if (request.method() === "POST" && /INK_[0-9]{2}/.test(request.postData() ?? "")) posts.push(request.url()); });
    await page.goto(`/${locale}/tests`); await page.locator("#more-tests").getByRole("link", { name: quiz.title[locale], exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(quiz.title[locale]);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://fermatmind.com${entry}`);
    await expect(page.getByRole("link", { name: zh ? "了解MBTI与题本选择" : "Explore MBTI and its versions" })).toHaveCount(0);
    await startLocalizedActivity(page, entry);
    await expect.poll(() => page.locator("#take-test img").evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    await page.getByRole("button", { name: zh ? "下一题" : "Next", exact: true }).click();
    await expect(page.locator("#take-test").getByRole("status")).toContainText(zh ? "请选择" : "Choose an option");
    await finish(page, locale, "whole-form");
    const guide = page.locator(`[data-archetype-match="whole-form"] a[href="${entry}/results/whole-form"]`);
    await expect(guide).toHaveAttribute("target", "_blank");
    const [tab] = await Promise.all([page.waitForEvent("popup"), guide.click()]);
    await expect(tab).toHaveURL(new RegExp(`${entry}/results/whole-form$`));
    await tab.close();
    await expect(page.locator('[data-archetype-match="whole-form"]')).toBeVisible();
    await expect(page.locator(`[data-archetype-core-assessment="BIG5_OCEAN"] a[href="/${locale}/tests/big-five-personality-test-ocean-model"]`)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole("button", { name: zh ? "再测一次" : "Retake", exact: true }).click();
    await expect(page.locator("[data-archetype-count]")).toHaveCount(0); await expect(page.getByRole("radio").first()).not.toBeChecked();
    expect(posts).toEqual([]);
  });
  test(`@release Original inkblot reading ${locale}: edit locally, then reset after refresh, language change or exit`, async ({ page }) => {
    await expectStandaloneObservationPrivacy(page, entry, quiz);
    const other = zh ? "en" : "zh";
    await page.goto(`/${other}/tests/explore/${quiz.slug}/take`);
    await expect(page.locator("#take-test").getByRole("radio").first()).toBeVisible({ timeout: 30_000 });
    await expect(page.locator("#take-test").getByRole("radio", { checked: true })).toHaveCount(0);
    expect(await page.evaluate(() => sessionStorage.getItem("fm_questionnaire_draft:inkblot-personality-quiz"))).toBeNull();
  });
  test(`@release Original inkblot reading ${locale}: denied storage, five-way tie keeps all five matched previews and private-safe clipboard fallback`, async ({ page }) => {
    await page.addInitScript(() => {
      const get = Storage.prototype.getItem, set = Storage.prototype.setItem;
      Storage.prototype.getItem = function(key) { if (key.startsWith("fm_questionnaire_draft:")) throw new Error("synthetic storage denial"); return get.call(this, key); };
      Storage.prototype.setItem = function(key, value) { if (key.startsWith("fm_questionnaire_draft:")) throw new Error("synthetic storage denial"); return set.call(this, key, value); };
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => { throw new Error("synthetic clipboard denial"); } } });
    });
    await page.goto(entry); await startLocalizedActivity(page, entry);
    await expect(page.getByRole("checkbox")).toHaveCount(0);
    await finish(page, locale, "tie");
    await page.getByRole("button", { name: zh ? "一键分享给朋友" : "Share Result", exact: true }).click();
    const text = await page.locator("[data-archetype-honor-group] textarea").inputValue();
    for (const profile of quiz.profiles) expect(text).toContain(profile.title[locale].split(/[：:]/u)[0]);
    expect(text).not.toMatch(/INK_[0-9]{2}|answers|form_code|submission|6\s*\/\s*24|[?&]score/);
    const url = new URL(text.split("\n").at(-1)!); expect(url.pathname).toBe(entry); expect(url.search).toBe(""); expect(url.hash).toBe("");
  });
}

test("@release Original inkblot reading all10public full guides, bilingual images and closed identities", async ({ page, request }) => {
  for (const locale of ["en", "zh"] as const) for (const profile of quiz.profiles) {
    const path = `/${locale}/tests/explore/inkblot-personality-quiz/results/${profile.id}`;
    expect((await page.goto(path))?.status()).toBe(200); await expect(page.getByRole("heading", { level: 1 })).toHaveText(profile.title[locale]);
    await expect(page.locator("[data-archetype-count]")).toHaveCount(0);
    for (const section of profile.sections) await expect(page.locator(`#report-${section.id} h2`)).toHaveText(section.title[locale]);
    await expectReadingLanguages(page, `/tests/explore/inkblot-personality-quiz/results/${profile.id}`);
    await expect(page.getByRole("link", { name: locale === "zh" ? "免费开始完整测试" : "Start the full test for free", exact: true })).toHaveAttribute("href", `/${locale}/tests/explore/inkblot-personality-quiz#take-test`);
    const image = await request.get(`/og/fun/inkblot-personality-quiz?locale=${locale}&portrait=${profile.id}&v=1.0.0`); expect(image.status()).toBe(200);
    const bytes = await image.body(); expect(bytes.readUInt32BE(16)).toBe(1200); expect(bytes.readUInt32BE(20)).toBe(630);
  }
  for (const stimulus of stimuli) {
    const response = await request.get(stimulus.src); expect(response.status()).toBe(200);
    expect(createHash("sha256").update(await response.body()).digest("hex")).toBe(stimulus.sha256);
  }
  for (const locale of ["en", "zh"] as const) {
    const blocked = "**/images/questionnaires/inkblot-original/fm-inkblot-01.svg";
    await page.route(blocked, route => route.abort("failed"));
    await page.goto(`/${locale}/tests/explore/inkblot-personality-quiz`);
    await startLocalizedActivity(page, `/${locale}/tests/explore/inkblot-personality-quiz`);
    await expect(page.locator("#take-test").getByRole("alert")).toContainText(locale === "zh" ? "图像暂不可用" : "image is unavailable");
    await page.getByRole("radio").first().check();
    await expect(page.getByRole("button", { name: locale === "zh" ? "下一题" : "Next", exact: true })).toBeDisabled();
    await expect(page.locator("[data-archetype-count]")).toHaveCount(0);
    await page.unroute(blocked);
    await page.reload();
    if (locale === "en") await startLocalizedActivity(page, "/en/tests/explore/inkblot-personality-quiz");
    await expect(page.getByRole("radio").first()).not.toBeChecked();
    await expect(page.getByRole("button", { name: locale === "zh" ? "下一题" : "Next", exact: true })).toBeEnabled();
    await expect.poll(() => page.locator("#take-test img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(720);
  }
  for (const path of ["/en/tests/explore/inkblot-personality-quiz/results/unknown", "/zh/tests/explore/inkblot-personality-quiz/results/INK_01", "/en/tests/play/inkblot-personality-quiz"]) expect((await request.get(path)).status()).toBe(404);
});
