import { checkProgressDisclosure, restartAfterRefresh } from "./helpers/foundation-entry";
import { expectReadingLanguages } from "./helpers/result-alternates";
import { test, expect, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import type { Questionnaire } from "../../lib/questionnaires/types";
const quiz = JSON.parse(readFileSync("lib/questionnaires/data/character-strengths.json", "utf8")) as Questionnaire;
async function finish(page: Page, locale: "en" | "zh", mode: "patterns" | "na" | "missing-part") {
  const scores: Record<string, string> = Object.fromEntries(quiz.directions.map((d,i) => [d.id,String(5-i%5)]));
  for (const [index, question] of quiz.questions.entries()) {
    const pattern = question.options[0].directionId;
    const selected = mode === "na" || (mode === "missing-part" && pattern === "spirituality") ? "na" : mode === "missing-part" ? "4" : scores[pattern];
    const value = selected === "na" ? selected : question.reverse ? String(6 - Number(selected)) : selected;
    const radio = page.locator(`input[name="${question.id}"][value="${value}"]`);
    if (index < 95) await expect(page.locator("[data-character-facet]")).toHaveCount(0);
    await radio.press("Space");
    const next = quiz.questions[index + 1];
    if (next) await expect(page.locator('input[name="' + next.id + '"]').first()).toBeVisible();
  }
  await expect(page.getByRole("heading", { level: 2, name: quiz.resultHeading![locale], exact: true })).toBeFocused();
  await expect(page.locator("[data-character-facet]")).toHaveCount(24); await expect(page.locator("[data-character-profile]")).toHaveCount(24);
  await expect(page.locator("#take-test h4")).toHaveCount(264);
  await expect(page.locator("[data-character-sum]")).toHaveCount(mode === "na" ? 0 : mode === "missing-part" ? 23 : 24);
  const next = new URL(await page.locator("[data-character-career-next] a").getAttribute("href") ?? "", "https://fermatmind.com");
  expect(next.pathname).toBe(`/${locale}/tests/holland-career-interest-test-riasec`); expect(next.searchParams.get("target_action")).toBe("questionnaire_result_riasec");
  expect(next.search).not.toMatch(/IPIPVIA_|answers|score|belief/);
  for (const direction of quiz.directions) {
    const mean = page.locator(`[data-character-facet="${direction.id}"] [data-character-mean]`);
    const unscored = mode === "na" || (mode === "missing-part" && direction.id === "spirituality");
    await expect(mean).toHaveText(unscored ? (locale === "zh" ? "资料不足" : "Insufficient information") : mode === "missing-part" ? "4.0 / 5" : `${scores[direction.id]}.0 / 5`);
  }
  await expect(page.locator("[data-character-insufficient]")).toHaveCount(mode === "na" ? 1 : 0);
  await expect(page.locator("[data-facet-score], [data-procrastination-facet], [data-friction-facet], [data-pps-facet], [data-music-facet], [data-humor-facet], [data-communication-facet], [data-attachment-axis]")).toHaveCount(0);
  const ids = await page.locator("#take-test [id]").evaluateAll(nodes => nodes.map(n => n.id)); expect(new Set(ids).size).toBe(ids.length);
}
for (const locale of ["en", "zh"] as const) {
  const zh = locale === "zh", entry = `/${locale}/tests/explore/character-strengths`;
  test(`@release Character strengths ${locale}: hub, keyboard,96officialratings with48reverse,24means,264 full sections and retake`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 }); const leaks: string[] = [];
    page.on("request", r => { if (r.method() === "POST" && /IPIPVIA_/.test(r.postData() ?? "")) leaks.push(r.url()); });
    await page.goto(`/${locale}/tests`); await page.locator("#more-tests").getByRole("link", { name: quiz.title[locale], exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(quiz.title[locale]);
    // The foundation's FAQ preserves the source and public-domain permission; verify the actual disclosure, not the retired badge.
    const source = page.locator("#faq details").filter({ hasText: zh ? "英文题本、中文与许可来自哪里？" : "Where do the English items, Chinese translation and permission come from?" });
    await expect(source.locator("summary")).toBeVisible();
    if (!(await source.evaluate(node => (node as HTMLDetailsElement).open))) await source.locator("summary").click();
    await expect(source.getByText(zh ? /IPIP 许可允许公有领域条目、量表与题本商用/ : /IPIP permits commercial use of its public-domain items, scales and inventories/)).toBeVisible();
    await checkProgressDisclosure(page, zh);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://fermatmind.com${entry}`);
    await expect(page.getByRole("link", { name: zh ? "了解MBTI与题本选择" : "Explore MBTI and its versions" })).toHaveCount(0);
    await page.getByRole("button", { name: zh ? "开始测试" : "Start test", exact: true }).click();
    await page.getByRole("button", { name: zh ? "下一题" : "Next", exact: true }).click(); await expect(page.locator("#take-test").getByRole("status")).toContainText(zh ? "请选择" : "Choose an option");
    await finish(page, locale, "patterns");
    await expect(page.locator(`[data-character-profile] a[href^="${entry}/results/"]`)).toHaveCount(24);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole("button", { name: zh ? "再测一次" : "Retake", exact: true }).click();
    await expect(page.locator("[data-character-facet]")).toHaveCount(0); await expect(page.getByRole("radio").first()).not.toBeChecked(); expect(leaks).toEqual([]);
  });
  test(`@release Character strengths ${locale}: refresh and language change start with blank answers`, async ({ page }) => {
    await page.goto(entry);
    await checkProgressDisclosure(page, zh);
    await page.getByRole("button", { name: zh ? "开始测试" : "Start test", exact: true }).click();
    const first = await page.locator("legend").first().textContent();
    await page.locator('input[value="2"]').check();
    await page.getByRole("button", { name: zh ? "下一题" : "Next", exact: true }).click();
    await expect(page.locator("legend").first()).not.toHaveText(first!);
    await page.reload();
    await restartAfterRefresh(page);
    await expect(page.locator("legend").first()).toHaveText(first!);
    await expect(page.getByRole("radio").first()).not.toBeChecked();
    await expect(page.getByRole("checkbox")).toHaveCount(0);
    expect(await page.evaluate(() => sessionStorage.getItem("fm_questionnaire_draft:character-strengths"))).toBeNull();

    await page.goto(`/${zh ? "en" : "zh"}/tests/explore/character-strengths`);
    await page.getByRole("button", { name: zh ? "Start test" : "开始测试", exact: true }).click();
    await expect(page.getByRole("radio").first()).not.toBeChecked();
  });
  test(`@release Character strengths ${locale}: denied storage/clipboard, unscored and one missing pattern retain all full guides with safe share`, async ({ page }) => {
    await page.addInitScript(() => {
      const get = Storage.prototype.getItem, set = Storage.prototype.setItem;
      Storage.prototype.getItem = function(k) { if (k.startsWith("fm_questionnaire_draft:")) throw new Error("synthetic storage denial"); return get.call(this, k); };
      Storage.prototype.setItem = function(k, v) { if (k.startsWith("fm_questionnaire_draft:")) throw new Error("synthetic storage denial"); return set.call(this, k, v); };
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => { throw new Error("synthetic clipboard denial"); } } });
    });
    await page.goto(entry); await page.getByRole("button", { name: zh ? "开始测试" : "Start test", exact: true }).click();
    await expect(page.getByRole("checkbox")).toHaveCount(0); await finish(page, locale, "na");
    await expect(page.locator("[data-character-insufficient]")).toBeVisible();
    await page.getByRole("button", { name: zh ? "再测一次" : "Retake", exact: true }).click(); await finish(page, locale, "missing-part");
    await page.getByRole("button", { name: zh ? "一键分享给朋友" : "Share Result", exact: true }).click();
    const text = await page.locator("[data-archetype-honor-group] textarea").inputValue(); expect(text).toContain(quiz.title[locale]);
    expect(text).not.toMatch(/IPIPVIA_|answers|form_code|5\.0|4\.0|3\.0|2\.0|1\.0|[?&]score/);
    const url = new URL(text.split("\n").at(-1)!); expect(url.pathname).toBe(entry); expect(url.search).toBe(""); expect(url.hash).toBe("");
  });
}
for (const locale of ["en", "zh"] as const) test(`@release Character strengths ${locale} all24public full guides, images and closed identities`, async ({ page, request }) => {
  for (const profile of quiz.profiles) {
    const path = `/${locale}/tests/explore/character-strengths/results/${profile.id}`;
    expect((await page.goto(path))?.status()).toBe(200); await expect(page.getByRole("heading", { level: 1 })).toHaveText(profile.title[locale]);
    await expect(page.locator("[data-character-facet]")).toHaveCount(0);
    for (const section of profile.sections) await expect(page.locator(`#report-${section.id} h2`)).toHaveText(section.title[locale]);
    await expectReadingLanguages(page, `/tests/explore/character-strengths/results/${profile.id}`);
    await expect(page.getByRole("link", { name: locale === "zh" ? "免费开始完整测试" : "Start the full test for free", exact: true })).toHaveAttribute("href", `/${locale}/tests/explore/character-strengths#take-test`);
    const sourceLink = page.locator("[data-character-source] a").first(); await expect(sourceLink).toHaveAttribute("href", "https://ipip.ori.org/IPIP-VIA-R_Key.html");
    const image = await request.get(`/og/fun/character-strengths?locale=${locale}&portrait=${profile.id}&v=1.0.0`); expect(image.status()).toBe(200); const b = await image.body(); expect(b.readUInt32BE(16)).toBe(1200); expect(b.readUInt32BE(20)).toBe(630);
  }
  for (const path of ["/en/tests/explore/character-strengths/results/unknown", "/zh/tests/explore/character-strengths/results/IPIPVIA_ASSERTIVE_01", "/en/tests/play/character-strengths"]) expect((await request.get(path)).status()).toBe(404);
});
