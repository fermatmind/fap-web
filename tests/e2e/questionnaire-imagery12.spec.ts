import { test, expect, type Page } from "@playwright/test";
import { expectStandaloneObservationPrivacy } from "./helpers/standalone-observation-flow";
import quiz from "../../lib/questionnaires/data/aphantasia-test.json";
type Locale = "en" | "zh";
const path = (l: Locale) => `/${l}/tests/explore/${quiz.slug}`;
const label = (l: Locale, en: string, zh: string) => l === "zh" ? zh : en;
async function click(page: Page, l: Locale, en: string, zh: string) {
  if (en === "Start test") {
    await page.locator("[data-explore-start]:visible").first().click();
    await expect(page.locator("#take-test").getByRole("radio").first()).toBeVisible({ timeout: 30000 });
    return;
  }
  await page.getByRole("button", { name: label(l, en, zh), exact: true }).click();
}
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("fm_consent_v1", JSON.stringify({ analytics: "denied", updatedAt: new Date().toISOString() })));
});
// The Chinese inline edition uses explicit confirmation. The English
// edition auto-advances after feedback, as does the standalone take route.
async function confirmSelection(page: Page, l: Locale) {
  if (l === "zh") {
    await expect(page.locator('#take-test input:checked')).toHaveCount(1);
    await page.locator("#take-test [data-questionnaire-next]").click();
  }
}
async function answerAll(page: Page, l: Locale, value: (i: number) => string) {
  for (const [i, q] of quiz.questions.entries()) {
    const radio = page.locator(`input[name="${q.id}"][value="${value(i)}"]`);
    await radio.click();
    await confirmSelection(page, l);
    await expect(radio).toHaveCount(0);
  }
}
for (const l of ["en", "zh"] as const) {
  test(`@release Imagery12 ${l}: mobile, keyboard/back, four full readings, public sharing and retake`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    if (l === "en") await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
    else await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => { throw Error("Unavailable for test"); } } }));
    const leaks: string[] = [], errors: string[] = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("request", r => { if (r.method() === "POST" && /IMG_\d\d|"answers"|"sum"|"mean"/.test(r.postData() ?? "")) leaks.push(r.url()); });
    await page.goto(`/${l}/tests`);
    await page.locator("#more-tests").getByRole("link", { name: quiz.title[l], exact: true }).click();
    await expect(page.locator("h1")).toHaveText(quiz.title[l]); await expect(page).toHaveTitle(`${quiz.seoTitle[l]} | FermatMind`);
    await click(page, l, "Start test", "开始测试"); await expect(page.locator("#imagery12-question")).toBeFocused();
    await click(page, l, "Next", "下一题"); await expect(page.locator("#take-test").getByRole("status")).toContainText(label(l, "Choose a number", "请选择一个数字"));
    for (const [i, q] of quiz.questions.entries()) {
      const input = page.locator(`input[name="${q.id}"][value="${i === 9 ? "1" : "2"}"]`);
      if (i === 1) {
        await expect(input).toBeVisible();
        await click(page, l, "Back", "上一题");
        await expect(page.locator('input[name="IMG_01"][value="2"]')).toBeChecked();
        await page.locator('input[name="IMG_01"][value="3"]').click();
        await confirmSelection(page, l);
        await expect(input).toBeVisible();
        await click(page, l, "Back", "上一题");
        await expect(page.locator('input[name="IMG_01"][value="3"]')).toBeChecked();
        await page.locator('input[name="IMG_01"][value="2"]').click();
        await confirmSelection(page, l);
        await expect(input).toBeVisible();
      }
      await expect(page.locator("[data-imagery12-result]")).toHaveCount(0);
      if (i === 0) await input.press("Space");
      else await input.click();
      await confirmSelection(page, l);
      await expect(input).toHaveCount(0);
    }
    await expect(page.locator("#take-test h2")).toHaveText(quiz.resultHeading[l]); await expect(page.locator("#take-test h2")).toBeFocused();
    expect(await page.locator("#take-test h2").evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(64);
    await expect(page.locator("[data-imagery12-part]")).toHaveCount(4);
    for (const [i, p] of quiz.profiles.entries()) {
      const part = page.locator(`[data-imagery12-part="${p.id}"]`);
      await expect(part.locator("[data-imagery12-sum]")).toContainText(p.id === "motion" ? "5" : "6"); await expect(part.locator("[data-imagery12-mean]")).toContainText(p.id === "motion" ? "1.67" : "2.00");
      await part.locator("summary").click(); await expect(part.locator("h4")).toHaveCount(7);
      for (const s of p.sections) for (const text of s.paragraphs) await expect(part).toContainText(text[l]);
      if (i === 0) { await part.locator("h3").evaluate(el => el.scrollIntoView({ block: "start" })); await page.screenshot({ path: test.info().outputPath(`${l}-objects-reading.png`) }); }
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.locator("#take-test h2").evaluate(el => el.scrollIntoView({ block: "start" })); await page.screenshot({ path: test.info().outputPath(`${l}-readout.png`) });
    await click(page, l, "Copy public explanation links", "复制公开解释链接");
    await expect(page.locator("#take-test").getByRole("status")).toHaveText(l === "zh" ? /无法自动复制/ : /Copied public explanation links/);
    const expected = quiz.profiles.map(p => `${p.title[l]}\nhttps://fermatmind.com${path(l)}/results/${p.id}`).join("\n\n");
    if (l === "en") expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(expected); else await expect(page.locator("#take-test textarea")).toHaveValue(expected);
    for (const profile of quiz.profiles) {
      const link = page.locator(`#take-test a[href="${path(l)}/results/${profile.id}"]`);
      await expect(link).toBeVisible();
    }
    expect(new URL(page.url()).search).toBe(""); expect(leaks).toEqual([]); expect(errors).toEqual([]);
    await click(page, l, "Clear and retake", "清空并重新测试"); await click(page, l, "Start test", "开始测试");
    await expect(page.locator('input[type="radio"]:checked')).toHaveCount(0); await expect(page.locator("[data-imagery12-result]")).toHaveCount(0);
    await expect(page).toHaveURL(url => url.pathname === path(l));
    await page.goto(path(l) + "/take?start=1");
    await expect(page.locator('#take-test input[name="IMG_01"]').first()).toBeVisible();
    await page.getByRole("link", { name: /^(Back to assessment|返回测评介绍)$/u }).first().click();
    await page.waitForURL(url => url.pathname === path(l));
    await expect(page.locator("[data-explore-start]:visible").first()).toBeVisible();
  });
  test(`@release Imagery12 ${l}: partial coverage, real zero, all-skip and no invented total`, async ({ page }) => {
    await page.goto(path(l)); await click(page, l, "Start test", "开始测试");
    await answerAll(page, l, i => i === 0 ? "na" : "0");
    await expect(page.locator('[data-imagery12-part="objects"] [data-imagery12-unscored]')).toBeVisible();
    const faces = page.locator('[data-imagery12-part="faces"]');
    await expect(faces.locator('[data-imagery12-count]')).toContainText("3/3");
    await expect(faces.locator('[data-imagery12-sum]')).toContainText(l === "zh" ? "0—12" : "0–12");
    await expect(faces.locator('[data-imagery12-mean]')).toContainText("0.00");
    await expect(page.locator('[data-imagery12-part="places"] [data-imagery12-sum]')).toContainText(l === "zh" ? "0—12" : "0–12");
    await expect(page.locator('[data-imagery12-part="overall"]')).toHaveCount(0);
    await click(page, l, "Clear and retake", "清空并重新测试"); await click(page, l, "Start test", "开始测试"); await answerAll(page, l, () => "na");
    await expect(page.locator("[data-imagery12-unscored]")).toHaveCount(4); await expect(page.locator("[data-imagery12-sum]")).toHaveCount(0); await expect(page.locator("[data-imagery12-mean]")).toHaveCount(0);
    await expect(page.locator("[data-imagery12-part] summary")).toHaveCount(4);
  });
  test(`@release Imagery12 ${l}: refresh, language, return and queried public guide never restore private answers`, async ({ page }) => {
    await expectStandaloneObservationPrivacy(page, path(l), quiz);
    expect(await page.evaluate(slug => sessionStorage.getItem(`fm_questionnaire_draft:${slug}`), quiz.slug)).toBeNull();
    const other = l === "en" ? "zh" : "en";
    await page.goto(`${path(other)}/take`);
    await expect(page.locator("#take-test").getByRole("radio").first()).toBeVisible({ timeout: 30000 });
    await expect(page.locator('#take-test input[type="radio"]:checked')).toHaveCount(0);
    await page.goto(`${path(l)}/results/motion?score=12&answers=private`);
    await expect(page.locator("h1")).toHaveText(quiz.profiles[3].title[l]); await expect(page.locator("[data-imagery12-result]")).toHaveCount(0);
    await expect(page.locator("[data-public-content-loading]")).toHaveCount(0); const guide = page.getByRole("main"); await expect(guide).toHaveCount(1);
    for (const s of quiz.profiles[3].sections) for (const p of s.paragraphs) await expect(guide).toContainText(p[l]);
    await page.getByRole("link", { name: label(l, "Try the free 12 imagery prompts", "免费尝试12个意象情境"), exact: true }).click();
    await expect(page.locator("[data-explore-start]:visible").first()).toBeVisible(); expect(new URL(page.url()).search).toBe("");
  });
}
