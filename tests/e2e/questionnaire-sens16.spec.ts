import { test, expect, type Page } from "@playwright/test";
import quiz from "../../lib/questionnaires/data/sensory-sensitivity.json";
type Locale = "en" | "zh";
const path = (l: Locale) => `/${l}/tests/explore/${quiz.slug}`;
const label = (l: Locale, en: string, zh: string) => l === "zh" ? zh : en;
async function click(page: Page, l: Locale, en: string, zh: string) { await page.getByRole("button", { name: label(l, en, zh), exact: true }).click(); }
async function consent(page: Page, l: Locale) { const b = page.getByRole("button", { name: label(l, "Decline", "拒绝"), exact: true }); if (await b.isVisible()) await b.click(); }
async function answerAll(page: Page, l: Locale, value: (i: number) => string) {
  for (const [i, q] of quiz.questions.entries()) {
    await page.locator(`input[name="${q.id}"][value="${value(i)}"]`).check();
    await click(page, l, i === 15 ? "See four readings and full guides" : "Next", i === 15 ? "查看四组读数与完整读法" : "下一题");
  }
}
for (const l of ["en", "zh"] as const) {
  test(`@release Sens16 ${l}: mobile, keyboard/back, four full readings, public sharing and retake`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    if (l === "en") await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
    else await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => { throw Error("Unavailable for test"); } } }));
    const leaks: string[] = [], errors: string[] = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("request", r => { if (r.method() === "POST" && /SEN_\d\d|"answers"|"sum"|"mean"/.test(r.postData() ?? "")) leaks.push(r.url()); });
    await page.goto(`/${l}/tests`); await consent(page, l);
    await page.locator("#more-tests").getByRole("link", { name: quiz.title[l], exact: true }).click();
    await expect(page.locator("h1")).toHaveText(quiz.title[l]); await expect(page).toHaveTitle(`${quiz.seoTitle[l]} | FermatMind`);
    // These archived editions now link each public interpretation from the outcome table.
    const guides = page.locator("#bands a");
    await expect(guides).toHaveCount(quiz.profiles.length);
    for (const profile of quiz.profiles) {
      const link = page.locator(`#bands a[href="${path(l)}/results/${profile.id}"]`);
      await expect(link).toBeVisible();
      await expect(link).toHaveAccessibleName(/\S/);
    }
    await click(page, l, "Start test", "开始测试"); await expect(page.locator("#sens16-question")).toBeFocused();
    await click(page, l, "Next", "下一题"); await expect(page.locator("#take-test").getByRole("status")).toContainText(label(l, "Choose a number", "请选择一个数字"));
    for (const [i, q] of quiz.questions.entries()) {
      const input = page.locator(`input[name="${q.id}"][value="${i === 9 ? "1" : "2"}"]`);
      if (!i) { await input.focus(); await input.press("Space"); } else await input.check();
      if (i === 1) {
        await click(page, l, "Back", "上一题"); await expect(page.locator('input[name="SEN_01"][value="2"]')).toBeChecked();
        await page.locator('input[name="SEN_01"][value="3"]').check(); await page.locator('input[name="SEN_01"][value="2"]').check();
        await click(page, l, "Next", "下一题"); await expect(input).toBeChecked();
      }
      await expect(page.locator("[data-sens16-result]")).toHaveCount(0);
      await click(page, l, i === 15 ? "See four readings and full guides" : "Next", i === 15 ? "查看四组读数与完整读法" : "下一题");
    }
    await expect(page.locator("#take-test h2")).toHaveText(quiz.resultHeading[l]); await expect(page.locator("#take-test h2")).toBeFocused();
    expect(await page.locator("#take-test h2").evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(64);
    await expect(page.locator("[data-sens16-part]")).toHaveCount(4);
    for (const [i, p] of quiz.profiles.entries()) {
      const part = page.locator(`[data-sens16-part="${p.id}"]`);
      await expect(part.locator("[data-sens16-sum]")).toContainText(p.id === "input-distraction" ? "7" : "8"); await expect(part.locator("[data-sens16-mean]")).toContainText(p.id === "input-distraction" ? "1.75" : "2.00");
      await part.locator("summary").click(); await expect(part.locator("h4")).toHaveCount(7);
      for (const s of p.sections) for (const text of s.paragraphs) await expect(part).toContainText(text[l]);
      if (i === 0) { await part.locator("h3").evaluate(el => el.scrollIntoView({ block: "start" })); await page.screenshot({ path: test.info().outputPath(`${l}-objects-reading.png`) }); }
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.locator("#take-test h2").evaluate(el => el.scrollIntoView({ block: "start" })); await page.screenshot({ path: test.info().outputPath(`${l}-readout.png`) });
    await click(page, l, "Copy public explanation links", "复制公开解释链接");
    await expect(page.getByRole("status")).toHaveText(l === "zh" ? /无法自动复制/ : /Copied public explanation links/);
    const expected = quiz.profiles.map(p => `${p.title[l]}\nhttps://fermatmind.com${path(l)}/results/${p.id}`).join("\n\n");
    if (l === "en") expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(expected); else await expect(page.locator("#take-test textarea")).toHaveValue(expected);
    await expect(page.locator(`#take-test a[href="/${l}/tests/explore/sensory-processing-test"]`)).toHaveCount(0);
    expect(new URL(page.url()).search).toBe(""); expect(leaks).toEqual([]); expect(errors).toEqual([]);
    await click(page, l, "Clear and retake", "清空并重新测试"); await click(page, l, "Start test", "开始测试");
    await expect(page.locator('input[type="radio"]:checked')).toHaveCount(0); await expect(page.locator("[data-sens16-result]")).toHaveCount(0);
    await page.getByRole("link", { name: label(l, "Back to assessment", "返回测评介绍"), exact: true }).first().click();
    await expect(page).toHaveURL(url => url.pathname === path(l));
  });
  test(`@release Sens16 ${l}: partial coverage, real zero, all-skip and no invented total`, async ({ page }) => {
    await page.goto(path(l)); await consent(page, l); await click(page, l, "Start test", "开始测试");
    await answerAll(page, l, i => i === 0 ? "na" : "0");
    await expect(page.locator('[data-sens16-part="late-noticing"] [data-sens16-unscored]')).toBeVisible();
    const faces = page.locator('[data-sens16-part="input-seeking"]');
    await expect(faces.locator('[data-sens16-count]')).toContainText("4/4");
    await expect(faces.locator('[data-sens16-sum]')).toContainText(l === "zh" ? "0—16" : "0–16");
    await expect(faces.locator('[data-sens16-mean]')).toContainText("0.00");
    await expect(page.locator('[data-sens16-part="input-distraction"] [data-sens16-sum]')).toContainText(l === "zh" ? "0—16" : "0–16");
    await expect(page.locator('[data-sens16-part="overall"]')).toHaveCount(0);
    await click(page, l, "Clear and retake", "清空并重新测试"); await click(page, l, "Start test", "开始测试"); await answerAll(page, l, () => "na");
    await expect(page.locator("[data-sens16-unscored]")).toHaveCount(4); await expect(page.locator("[data-sens16-sum]")).toHaveCount(0); await expect(page.locator("[data-sens16-mean]")).toHaveCount(0);
    await expect(page.locator("[data-sens16-part] summary")).toHaveCount(4);
  });
  test(`@release Sens16 ${l}: refresh, language, return and queried public guide never restore private answers`, async ({ page }) => {
    await page.goto(path(l)); await consent(page, l); await click(page, l, "Start test", "开始测试");
    const question = page.locator('#take-test input[name="SEN_01"]');
    await question.and(page.locator('input[value="4"]')).check();
    await page.reload();
    await expect(question.first()).toBeVisible();
    await expect(question.and(page.getByRole("radio", { checked: true }))).toHaveCount(0);
    expect(await page.evaluate(slug => sessionStorage.getItem(`fm_questionnaire_draft:${slug}`), quiz.slug)).toBeNull();

    await question.and(page.locator('input[value="4"]')).check();
    const other = l === "en" ? "zh" : "en";
    await page.goto(`${path(other)}/take`);
    await expect(question.first()).toBeVisible();
    await expect(question.and(page.getByRole("radio", { checked: true }))).toHaveCount(0);
    await page.goBack();
    await expect(question.first()).toBeVisible();
    await expect(question.and(page.getByRole("radio", { checked: true }))).toHaveCount(0);
    await page.goto(`${path(l)}/results/input-reducing?score=12&answers=private`);
    await expect(page.locator("h1")).toHaveText(quiz.profiles[3].title[l]); await expect(page.locator("[data-sens16-result]")).toHaveCount(0);
    await expect(page.locator("[data-public-content-loading]")).toHaveCount(0); const guide = page.getByRole("main"); await expect(guide).toHaveCount(1);
    for (const s of quiz.profiles[3].sections) for (const p of s.paragraphs) await expect(guide).toContainText(p[l]);
    await page.getByRole("link", { name: label(l, "Try the free 16 sensory response prompts", "免费尝试16条感官反应描述"), exact: true }).click();
    await expect(page.getByRole("button", { name: label(l, "Start test", "开始测试"), exact: true })).toBeVisible(); expect(new URL(page.url()).search).toBe("");
  });
}
