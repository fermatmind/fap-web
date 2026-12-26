import { archiveSessionCopy } from "../../components/entertainment/landing/foundation/archiveSessionCopy";
import { expectStandaloneObservationPrivacy } from "./helpers/standalone-observation-flow";
import { isArchivedEntertainmentPath } from "../../lib/seo/discoverabilityExposurePolicy";
import { test, expect, type Page } from "@playwright/test";
import quiz from "../../lib/questionnaires/data/food-disgust.json";
type Locale = "en" | "zh";
const path = (l: Locale) => `/${l}/tests/explore/food-disgust`;
const label = (l: Locale, en: string, zh: string) => l === "zh" ? zh : en;
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("fm_consent_v1", JSON.stringify({ analytics: "denied", updatedAt: new Date().toISOString() })));
});
async function button(page: Page, l: Locale, en: string, zh: string) {
  if (en === "Start test") {
    await page.locator("[data-explore-start]:visible").first().click();
    await expect(page.locator("#take-test").getByRole("radio").first()).toBeVisible({ timeout: 30000 });
    return;
  }
  await page.getByRole("button", { name: label(l, en, zh), exact: true }).click();
}
async function finish(page: Page, l: Locale, values: string[]) {
  for (let i = 0; i < 32; i++) {
    const q = quiz.questions[i], radio = page.locator(`input[name="${q.id}"][value="${values[i]}"]`);
    await expect(page.locator("[data-fds-report]")).toHaveCount(0);
    if (i === 1) {
      await expect(radio).toBeVisible();
      await button(page, l, "Back", "上一题");
      await expect(page.locator(`input[name="FDS_MEAT1"][value="${values[0]}"]`)).toBeChecked();
      await button(page, l, "Next", "下一题");
    }
    if (i === 0) await radio.press("Space");
    else await radio.click();
    await expect(radio).toHaveCount(0);
  }
  await expect(page.locator("#take-test h2")).toBeFocused(); const report = page.locator("[data-fds-report]"); await expect(report).toHaveCount(1); await expect(report.locator("h4")).toHaveCount(64); await expect(report.locator("[data-fds-full]")).toHaveCount(8);
  let offset = 0;
  await report.locator("details[data-result-reading-method] > summary").click();
  for (const d of quiz.directions) {
    const total = d.itemCount, numeric = values.slice(offset, offset + total).filter(v => v !== "na").map(Number), sum = numeric.reduce((a, b) => a + b, 0), n = numeric.length;
    await expect(report.locator(`[data-fds-count="${d.id}"]`)).toHaveText(`${n} / ${total}`); await expect(report.locator(`[data-fds-sum="${d.id}"]`)).toHaveText(n ? String(sum) : "—"); await expect(report.locator(`[data-fds-mean="${d.id}"]`)).toHaveText(n < total ? label(l, "Not calculated", "不计算") : `${(Math.round(sum / total * 10) / 10).toFixed(1)} / 6`); offset += total;
  }
  await expect(report.locator('[data-fds-attribution] a[href="https://creativecommons.org/licenses/by/4.0/"]')).toHaveCount(1);
  for (const p of quiz.profiles) for (const s of p.sections) for (const text of s.paragraphs) await expect(report).toContainText(text[l]);
  await report.locator("summary").filter({ hasText: /Revisit all 32 responses|回看32题回答/u }).click(); await expect(report.locator("[data-fds-answer]").first()).toBeVisible(); for (const [i, q] of quiz.questions.entries()) await expect(report.locator(`[data-fds-answer="${q.id}"]`)).toContainText(q.options.find(o => o.id === values[i])!.label[l]); await report.locator("summary").filter({ hasText: /Revisit all 32 responses|回看32题回答/u }).click();
  for (const profile of quiz.profiles) {
    await expect(report.locator(`a[href="${path(l)}/results/${profile.id}"]`)).toBeVisible();
  }
  expect(new URL(page.url()).search).toBe(""); expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true); const ids = await page.locator("#take-test [id]").evaluateAll(ns => ns.map(n => n.id)); expect(ids.length).toBe(new Set(ids).size);
}
for (const l of ["en", "zh"] as const) {
  test(`@release food-disgust ${l}: native hub, keyboard, eight separate means, partial data and allNA full guides`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 }); const leaked: string[] = []; page.on("request", r => { if (r.method() === "POST" && /FDS_|"facets"|"answers"|"mean"/.test(r.postData() ?? "")) leaked.push(r.url()); });
    await page.goto(`/${l}/tests`); await page.locator("#more-tests").getByRole("link", { name: quiz.title[l], exact: true }).click(); await expect(page.locator("h1")).toHaveText(quiz.title[l]); await expect(page).toHaveTitle(`${quiz.seoTitle[l]} | FermatMind`); await button(page, l, "Start test", "开始测试");
    await button(page, l, "Next", "下一题"); await expect(page.locator("#take-test").getByRole("status")).toContainText(label(l, "Choose an option", "请选择"));
    const patterns = [Array(32).fill("6"), quiz.questions.map((_, i) => i === 4 || i === 30 ? "na" : String(i % 6 + 1)), Array(32).fill("na")];
    for (const [i, values] of patterns.entries()) { if (i) await button(page, l, "Retake test", "重新测试"); await finish(page, l, values); }
    expect(leaked).toEqual([]); expect(await page.evaluate(() => sessionStorage.getItem("fm_questionnaire_draft:food-disgust"))).toBeNull(); await page.screenshot({ path: test.info().outputPath(`${l}-result.png`) }); await button(page, l, "Retake test", "重新测试"); await expect(page.locator("[data-fds-report]")).toHaveCount(0); await expect(page.locator('input[type="radio"]:checked')).toHaveCount(0);
  });
  test(`@release food-disgust ${l}: edit locally, then clear answers on reload, language switch and exit`, async ({ page }) => {
    await expectStandaloneObservationPrivacy(page, path(l), quiz);
    const other = l === "en" ? "zh" : "en";
    await page.goto(`${path(other)}/take`);
    await expect(page.locator("#take-test").getByRole("radio").first()).toBeVisible({ timeout: 30000 });
    await expect(page.locator("#take-test").getByRole("radio", { checked: true })).toHaveCount(0);
    expect(await page.evaluate(slug => sessionStorage.getItem(`fm_questionnaire_draft:${slug}`), quiz.slug)).toBeNull();
  });
  test(`@release food-disgust ${l}: public sharing contains no means or answers and all eight full guides remain available`, async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]); await page.goto(path(l)); await button(page, l, "Start test", "开始测试"); await finish(page, l, Array(32).fill("4")); await button(page, l, "Copy public entry", "复制公开入口"); expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(`${quiz.title[l]}\nhttps://fermatmind.com${path(l)}`);
    for (const profile of quiz.profiles) { await page.goto(`${path(l)}/results/${profile.id}`); await expect(page.locator("h1")).toHaveText(profile.title[l]); await expect(page.locator("[data-fds-mean]")).toHaveCount(0); for (const s of profile.sections) for (const t of s.paragraphs) await expect(page.locator("main").last()).toContainText(t[l]); }
  });
}
test("@release food-disgust all18 public pages, canonical/hreflang/schema and18local-font OGs", async ({ page, request }) => {
  for (const l of ["en", "zh"] as const) for (const p of [null, ...quiz.profiles]) {
    const url = p ? `${path(l)}/results/${p.id}` : path(l); await page.goto(url); await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://fermatmind.com${url}`);
    if (isArchivedEntertainmentPath(url)) {
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /^noindex, follow(?:,|$)/u);
      await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0);
    } else {
      for (const [lang, other] of [["en", "en"], ["zh-CN", "zh"], ["x-default", "en"]] as const) await expect(page.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveAttribute("href", `https://fermatmind.com${p ? `${path(other)}/results/${p.id}` : path(other)}`);
    }
    for (const s of p ? p.sections : quiz.guide) for (const t of s.paragraphs) await expect(page.locator("main").last()).toContainText(p ? t[l] : archiveSessionCopy(t[l], l)); const schema = await page.locator('script[type="application/ld+json"]').allTextContents(); expect(schema.length).toBeGreaterThan(0); expect(schema.join(" ")).not.toMatch(/FDS_MEAT1|"answers"|"mean"|AggregateRating/);
    const image = `/og/fun/food-disgust?locale=${l}${p ? `&portrait=${p.id}` : ""}`, r = await request.get(image); expect(r.status()).toBe(200); const bytes = await r.body(); expect(bytes.readUInt32BE(16)).toBe(1200); expect(bytes.readUInt32BE(20)).toBe(630); const sentinel = await request.get(image + "&mean=4.3&answers=SYNTHETIC_PRIVATE"); expect(sentinel.status()).toBe(200); expect(await sentinel.body()).toEqual(bytes);
  }
  expect((await request.get("/en/tests/explore/food-disgust/results/night-owl")).status()).toBe(404); expect((await request.get("/og/fun/food-disgust?portrait=night-owl")).status()).toBe(404); expect((await request.get("/og/fun/food-disgust?locale=fr")).status()).toBe(404);
});
