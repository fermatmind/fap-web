import { clickRatingOption } from "./helpers/rating-option";
import { expectReadingLanguages } from "./helpers/result-alternates";
import { seedAnalyticsConsent } from "./helpers/consent";
import { expectStandaloneObservationPrivacy } from "./helpers/standalone-observation-flow";
import { test, expect, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import type { Questionnaire, QuestionnaireAnswers } from "../../lib/questionnaires/types";

test.beforeEach(async ({ page }) => { await seedAnalyticsConsent(page); });
const quiz = JSON.parse(readFileSync("lib/questionnaires/data/friendship-compatibility.json", "utf8")) as Questionnaire;
const reference = JSON.parse(readFileSync("tests/fixtures/questionnaires/friendship-compatibility-reference.json", "utf8")) as { worked_examples: { id: string; responses: number[]; raw_sum: number; display_mean: string }[] };
const reverseIds = new Set<string>();
const groups: Record<string, string[]> = {"agreements-and-priorities": ["FRIENDFIT_01", "FRIENDFIT_02", "FRIENDFIT_03", "FRIENDFIT_04"], "room-to-speak": ["FRIENDFIT_05", "FRIENDFIT_06", "FRIENDFIT_07", "FRIENDFIT_08"], "shared-effort": ["FRIENDFIT_09", "FRIENDFIT_10", "FRIENDFIT_11", "FRIENDFIT_12"], "space-and-privacy": ["FRIENDFIT_13", "FRIENDFIT_14", "FRIENDFIT_15", "FRIENDFIT_16"], "different-strengths": ["FRIENDFIT_17", "FRIENDFIT_18", "FRIENDFIT_19", "FRIENDFIT_20"]};
const answersFor = (value: "neutral" | "minimum" | "maximum" | "na"): QuestionnaireAnswers => Object.fromEntries(Object.values(groups).flat().map(id => [id, value === "na" ? "na" : value === "neutral" ? "3" : String(value === "minimum" ? (reverseIds.has(id) ? 5 : 1) : (reverseIds.has(id) ? 1 : 5))]));
test.beforeEach(async ({ page }) => { const cdp = await page.context().newCDPSession(page); await cdp.send("Network.enable"); await cdp.send("Network.setBlockedURLs", { urls: ["*/api/v0.5/seo/attribution/events*", "*/api/track*", "*googletagmanager.com/*", "*google-analytics.com/*", "*hm.baidu.com/*"] }); });
async function contextVisible(page: Page) {
  const heading = page.locator("#take-test h2");
  await expect(heading).toBeFocused();
  const progress = page.locator("#take-test progress");
  await progress.scrollIntoViewIfNeeded();
  await expect(progress).toBeInViewport();
}
async function start(page: Page) { await page.locator("[data-explore-start]:visible").first().click();
    await expect(page.locator("#take-test").getByRole("radio").first()).toBeVisible({ timeout: 30000 }); await contextVisible(page); }
async function full(page: Page, locale: "en" | "zh", answers: QuestionnaireAnswers) {
  const zh = locale === "zh";
  for (const [i, q] of quiz.questions.entries()) {
    if (i > 0) await contextVisible(page);
    const option = page.locator(`input[name="${q.id}"][value="${answers[q.id]}"]`);
    await expect(page.locator("[data-friendfit-overview]")).toHaveCount(0);
    if (i === 0) await option.press("Space");
    else await clickRatingOption(option);
    await expect(option).toHaveCount(0);
  }
  await expect(page.getByRole("heading", { level: 2, name: quiz.resultHeading![locale], exact: true })).toBeFocused();
  await expect(page.getByRole("region", { name: zh ? "五组分别读数" : "Five separate friendship interaction readings", exact: true })).toBeVisible();
  for (const [direction, ids] of Object.entries(groups)) {
    const values = ids.filter(id => answers[id] !== "na").map(id => reverseIds.has(id) ? 6 - Number(answers[id]) : Number(answers[id])); const sum = values.reduce((a, b) => a + b, 0), complete = values.length === 4;
    const card = page.locator(`[data-friendfit-summary='${direction}']`); await expect(card.locator("[data-friendfit-mean]")).toHaveText(complete ? `${(sum / 4).toFixed(1)} / 5` : (zh ? "资料不足" : "Insufficient information"));
    await expect(card.locator("[data-friendfit-sum]")).toHaveText(`${zh ? "频率评分和（4—20）" : "Frequency rating sum (4–20)"}: ${complete ? sum : (zh ? "资料不足" : "Insufficient information")}`); await expect(card.locator("[data-friendfit-rated]")).toContainText(`${values.length} / 4`);
  }
  for (const profile of quiz.profiles) { const guide = page.locator(`[data-friendfit-guide='${profile.id}']`); await expect(guide.locator("h3")).toHaveText(profile.title[locale]); for (const section of profile.sections) for (const text of section.paragraphs) await expect(guide.locator(`#friendfit-report-${profile.id}-${section.id}`)).toContainText(text[locale]); }
  const ids = await page.locator("#take-test [id]").evaluateAll(ns => ns.map(n => n.id)); expect(new Set(ids).size).toBe(ids.length); expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
}
for (const locale of ["en", "zh"] as const) {
  const zh = locale === "zh", entry = `/${locale}/tests/explore/friendship-compatibility`;
  test(`@release FriendshipFit ${locale}: hub, keyboard,20neutral/20minimum,5fullguides,retake/publicreturn`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 }); const privatePosts: string[] = []; page.on("request", r => { if (r.method() === "POST" && /FRIENDFIT_\d{2}/.test(r.postData() ?? "")) privatePosts.push(r.url()); });
    await page.goto(`/${locale}/tests`); await page.locator("#more-tests").getByRole("link", { name: quiz.title[locale], exact: true }).click(); await expect(page.getByRole("heading", { level: 1 })).toHaveText(quiz.title[locale]); await expect(page.locator("#take-test a[href*='mbti']")).toHaveCount(0); await start(page);
    await page.getByRole("button", { name: zh ? "下一题" : "Next", exact: true }).click(); await expect(page.locator("#take-test").getByRole("status")).toContainText(zh ? "请选择" : "Choose an option"); await full(page, locale, answersFor("neutral"));
    await page.getByRole("button", { name: zh ? "再测一次" : "Retake", exact: true }).click(); await full(page, locale, answersFor("minimum"));
    await page.locator("[data-friendfit-guide='agreements-and-priorities']").getByRole("link").click(); await expect(page.getByRole("heading", { level: 1 })).toHaveText(quiz.profiles[0].title[locale]); await expect(page.locator("[data-friendfit-overview]")).toHaveCount(0);
    await page.getByRole("link", { name: zh ? "免费开始完整测试" : "Start the full test for free", exact: true }).click(); await expect(page.locator("[data-explore-start]:visible").first()).toBeEnabled(); expect(privatePosts).toEqual([]); expect(new URL(page.url()).search).toBe("");
  });
  test(`@release FriendshipFit ${locale}: edit locally, then clear answers when refreshing, changing language or leaving`, async ({ page }) => {
    await expectStandaloneObservationPrivacy(page, entry, quiz);
    const other = zh ? "en" : "zh";
    await page.goto(`/${other}/tests/explore/${quiz.slug}/take`);
    await expect(page.locator("#take-test").getByRole("radio").first()).toBeVisible({ timeout: 30000 });
    await expect(page.locator("#take-test").getByRole("radio", { checked: true })).toHaveCount(0);
    expect(await page.evaluate(slug => sessionStorage.getItem(`fm_questionnaire_draft:${slug}`), quiz.slug)).toBeNull();
  });
  test(`@release FriendshipFit ${locale}: deniedstorage/clipboard,20maximum/allNA,all5fulltexts andprivate-safe sharing`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 }); await page.addInitScript(() => { const get = Storage.prototype.getItem, set = Storage.prototype.setItem; Storage.prototype.getItem = function(k) { if (k.startsWith("fm_questionnaire_draft:")) throw Error("synthetic storage denial"); return get.call(this, k); }; Storage.prototype.setItem = function(k, v) { if (k.startsWith("fm_questionnaire_draft:")) throw Error("synthetic storage denial"); return set.call(this, k, v); }; Object.defineProperty(navigator, "share", { configurable: true, value: undefined }); Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => { throw Error("synthetic clipboard denial"); } } }); });
    await page.goto(entry); await start(page); await expect(page.locator("#take-test").getByRole("checkbox")).toHaveCount(0); await full(page, locale, answersFor("maximum")); await page.getByRole("button", { name: zh ? "再测一次" : "Retake", exact: true }).click(); await full(page, locale, answersFor("na"));
    await expect(page.locator("[data-archetype-honor-card]")).toBeVisible();
    await page.getByRole("button", { name: zh ? "一键分享给朋友" : "Share Result", exact: true }).click(); const text = await page.locator("[data-archetype-honor-group] textarea").inputValue(); expect(text).not.toMatch(/FRIENDFIT_\d{2}|answers|submission|form_code|[?&]score|\d\s*\/\s*5/); const url = new URL(text.split("\n").at(-1)!); expect(url.pathname).toBe(entry); expect(url.search).toBe(""); expect(url.hash).toBe("");
  });
  test(`@release FriendshipFit ${locale}: all5writtenexamples coexist and oneNA withholds only itsownpart`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const answers = answersFor("neutral"); for (const row of reference.worked_examples) groups[row.id].forEach((id, i) => { answers[id] = String(row.responses[i]); });
    await page.goto(entry); await start(page); await full(page, locale, answers); for (const row of reference.worked_examples) await expect(page.locator(`[data-friendfit-summary='${row.id}'] [data-friendfit-mean]`)).toHaveText(`${row.display_mean} / 5`);
    await page.getByRole("button", { name: zh ? "再测一次" : "Retake", exact: true }).click(); const mixed = answersFor("neutral"); mixed.FRIENDFIT_01 = "na"; await full(page, locale, mixed); await expect(page.locator("[data-friendfit-insufficient]")).toHaveCount(1);
  });
}
test("@release FriendshipFit all12native fulltexts, specificENZHmetadata/OG andclosedIDs", async ({ page, request }) => {
  for (const locale of ["en", "zh"] as const) for (const profile of [null, ...quiz.profiles]) {
    const path = `/${locale}/tests/explore/friendship-compatibility${profile ? "/results/" + profile.id : ""}`; expect((await page.goto(path))?.status()).toBe(200); await expect(page.getByRole("heading", { level: 1 })).toHaveText((profile?.title ?? quiz.title)[locale]); await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://fermatmind.com" + path);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", (profile?.seo?.description ?? quiz.description)[locale]); expect(await page.title()).toContain((profile?.seo?.title ?? quiz.seoTitle)[locale]); if (profile) await expectReadingLanguages(page, path.slice(locale.length + 1)); else await expect(page.locator('link[rel="alternate"][hreflang="zh-CN"]')).toHaveAttribute("href", `https://fermatmind.com/zh${path.slice(3)}`);
    if (profile) for (const section of profile.sections) for (const text of section.paragraphs) await expect(page.locator(`#report-${section.id}`)).toContainText(text[locale]);
    const image = await request.get(`/og/fun/friendship-compatibility?locale=${locale}&v=${quiz.version}${profile ? "&portrait=" + profile.id : ""}`); expect(image.status()).toBe(200); expect(image.headers()["content-type"]).toContain("image/png"); const data = await image.body(); expect(data.readUInt32BE(16)).toBe(1200); expect(data.readUInt32BE(20)).toBe(630);
  }
  for (const path of ["/en/tests/explore/friendship-compatibility/results/fixed-type", "/zh/tests/explore/friendship-compatibility/results/compatibility-percent", "/og/fun/friendship-compatibility?portrait=FRIENDFIT_01"]) expect((await request.get(path)).status()).toBe(404);
});
