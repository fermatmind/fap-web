import { clickRatingOption } from "./helpers/rating-option";
import { expectReadingLanguages } from "./helpers/result-alternates";
import { expectStandaloneObservationPrivacy } from "./helpers/standalone-observation-flow";
import { isArchivedEntertainmentPath } from "../../lib/seo/discoverabilityExposurePolicy";
import { expect, test, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import type { Questionnaire } from "../../lib/questionnaires/types";

const quiz = JSON.parse(readFileSync("lib/questionnaires/data/intimacy-values.json", "utf8")) as Questionnaire;
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("fm_consent_v1", JSON.stringify({ analytics: "granted", updatedAt: new Date().toISOString() })));
});
async function finish(page: Page, zh: boolean, missing: boolean) {
  for (const [i, q] of quiz.questions.entries()) {
    const round = Math.floor(i / 5), value = missing || round >= 4 ? "na" : String([1, 2, 4, 5][round]);
    const radio = page.locator(`input[name="${q.id}"][value="${value}"]`);
    await expect(page.locator("[data-intimacy-values-part]")).toHaveCount(0);
    if (i === 0) await radio.press("Space");
    else await clickRatingOption(radio);
    await expect(radio).toHaveCount(0);
  }
  await expect(page.locator("[data-intimacy-values-part]")).toHaveCount(5);
  const locale = zh ? "zh" : "en";
  for (const p of quiz.profiles) {
    const part = page.locator(`[data-intimacy-values-part="${p.id}"]`);
    await expect(part.locator("[data-intimacy-values-mean]")).toContainText(missing ? (zh ? "资料不足" : "Insufficient information") : "3.0 / 5");
    await expect(part.locator(`a[href="/${locale}/tests/explore/${quiz.slug}/results/${p.id}"]`)).toBeVisible();
  }
  expect(new URL(page.url()).search).toBe("");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(await page.evaluate(() => sessionStorage.getItem("fm_questionnaire_draft:intimacy-values"))).toBeNull();
}

for (const locale of ["en", "zh"] as const) {
  const zh = locale === "zh", entry = `/${locale}/tests/explore/${quiz.slug}`;
  test(`@release intimacy-values ${locale}: mobile actual ratings, five full readings, retake, unscored and public-only share`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const leaks: string[] = [];
    page.on("request", r => { if (/IV_\d|intimacy-values|answers/.test((r.postData() ?? "") + new URL(r.url()).search)) leaks.push(r.url()); });
    await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => { throw Error("synthetic clipboard denial"); } } }));
    await page.goto(`/${locale}/tests`);
    await page.locator("#more-tests").getByRole("link", { name: quiz.title[locale], exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(quiz.title[locale]);
    await page.locator("[data-explore-start]:visible").first().click();
    await page.getByRole("button", { name: zh ? "下一题" : "Next", exact: true }).click();
    await expect(page.locator("#take-test").getByRole("status")).toContainText(zh ? "请选择" : "Choose an option");
    await finish(page, zh, false);
    await page.getByRole("button", { name: zh ? "一键分享给朋友" : "Share Result", exact: true }).click();
    const share = await page.locator("[data-archetype-honor-group] textarea").inputValue();
    expect(share).toContain(quiz.title[locale]);
    expect(share.split("\n").at(-1)).toBe(`https://fermatmind.com${entry}`);
    expect(share).not.toMatch(/IV_|3\.0|answers|[?&]score|facets/);
    await page.getByRole("button", { name: zh ? "再测一次" : "Retake", exact: true }).click();
    await finish(page, zh, true);
    expect(leaks).toEqual([]);
  });
  test(`@release intimacy-values ${locale}: edit locally, then clear answers on refresh, language change or exit`, async ({ page }) => {
    await expectStandaloneObservationPrivacy(page, entry, quiz);
    const other = zh ? "en" : "zh";
    await page.goto(`/${other}/tests/explore/${quiz.slug}/take`);
    await expect(page.locator("#take-test").getByRole("radio").first()).toBeVisible({ timeout: 30_000 });
    await expect(page.locator("#take-test").getByRole("radio", { checked: true })).toHaveCount(0);
    await expect(page.locator("[data-intimacy-values-part]")).toHaveCount(0);
    expect(await page.evaluate(slug => sessionStorage.getItem(`fm_questionnaire_draft:${slug}`), quiz.slug)).toBeNull();
  });
}

test("@release intimacy-values: all12 native pages, full bodies, canonical pairs, private-free OG and invalid identities", async ({ page, request }) => {
  for (const locale of ["en", "zh"] as const) for (const profile of [null, ...quiz.profiles]) {
    const path = `/${locale}/tests/explore/${quiz.slug}${profile ? `/results/${profile.id}` : ""}`;
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText((profile?.title ?? quiz.title)[locale]);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://fermatmind.com${path}`);
    if (isArchivedEntertainmentPath(path)) {
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0);
    } else {
      if (profile) await expectReadingLanguages(page, `/tests/explore/${quiz.slug}/results/${profile.id}`); else for (const [lang, l] of [["en", "en"], ["zh-CN", "zh"], ["x-default", "en"]]) await expect(page.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveAttribute("href", `https://fermatmind.com/${l}/tests/explore/${quiz.slug}`);
    }
    if (profile) for (const s of profile.sections) for (const paragraph of s.paragraphs) await expect(page.locator(`#report-${s.id}`)).toContainText(paragraph[locale]);
    await expect(page.locator("[data-intimacy-values-mean]")).toHaveCount(0);
    const og = `/og/fun/${quiz.slug}?locale=${locale}${profile ? `&portrait=${profile.id}` : ""}`;
    const response = await request.get(og); expect(response.status()).toBe(200);
    const bytes = await response.body(); expect(response.headers()["content-type"]).toContain("image/png"); expect(bytes.readUInt32BE(16)).toBe(1200); expect(bytes.readUInt32BE(20)).toBe(630);
    expect(await (await request.get(og + "&answers=SYNTHETIC_PRIVATE&score=5")).body()).toEqual(bytes);
  }
  for (const path of [`/en/tests/explore/${quiz.slug}/results/compatibility`, `/zh/tests/explore/${quiz.slug}/results/overall`, `/og/fun/${quiz.slug}?locale=fr`, `/og/fun/${quiz.slug}?portrait=compatibility`]) expect((await request.get(path)).status()).toBe(404);
});
