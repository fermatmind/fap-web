import { test, expect, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import type { Questionnaire } from "../../lib/questionnaires/types";

const quiz = JSON.parse(readFileSync("lib/questionnaires/data/tsundere-dere-type.json", "utf8")) as Questionnaire;
async function finish(page: Page, locale: "en" | "zh", mode: "tsundere" | "tie") {
  for (const [index, question] of quiz.questions.entries()) {
    const option = mode === "tie" ? question.options[0] : question.options.find(o => o.directionId === "tsundere") ?? question.options[0];
    const radio = page.locator(`input[name="${question.id}"][value="${option.id}"]`);
    if (index < 15) await expect(page.locator("[data-archetype-count]")).toHaveCount(0);
    await radio.press("Space");
    const next = quiz.questions[index + 1];
    if (next) await expect(page.locator('input[name="' + next.id + '"]').first()).toBeVisible();
  }
  await expect(page.getByRole("heading", { level: 2, name: quiz.resultHeading![locale], exact: true })).toBeFocused();
  await expect(page.locator("[data-archetype-count]")).toHaveCount(4);
  const ids = await page.locator("#take-test [id]").evaluateAll(nodes => nodes.map(node => node.id));
  expect(new Set(ids).size).toBe(ids.length);
  if (mode === "tsundere") {
    await expect(page.locator('[data-archetype-count="tsundere"]')).toContainText("16 / 16");
    await expect(page.locator("[data-archetype-match]")).toHaveCount(1);
    await expect(page.locator('[data-archetype-match="tsundere"] h4')).toHaveCount(12);
  } else {
    for (const theme of quiz.directions) {
      await expect(page.locator(`[data-archetype-count="${theme.id}"]`)).toContainText("4 / 16");
      await expect(page.locator(`[data-archetype-match="${theme.id}"] h4`)).toHaveCount(12);
    }
    await expect(page.locator("[data-archetype-match]")).toHaveCount(4);
    await expect(page.locator("#take-test h4")).toHaveCount(48);
  }
}
for (const locale of ["en", "zh"] as const) {
  const zh = locale === "zh", entry = `/${locale}/tests/explore/tsundere-dere-type`;
  test(`@release Dere expression tropes ${locale}: hub, keyboard,16realchoices, full unique match and retake`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const posts: string[] = [];
    page.on("request", request => { if (request.method() === "POST" && /DERE_[0-9]{2}/.test(request.postData() ?? "")) posts.push(request.url()); });
    await page.goto(`/${locale}/tests`); await page.locator("#more-tests").getByRole("link", { name: quiz.title[locale], exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(quiz.title[locale]);
    await expect(page.getByText(zh ? "原创象征测验 · 完整结果免费" : "Original symbolic quiz · Full results free", { exact: true })).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://fermatmind.com${entry}`);
    await expect(page.getByRole("link", { name: zh ? "了解MBTI与题本选择" : "Explore MBTI and its versions" })).toHaveCount(0);
    await page.getByRole("button", { name: zh ? "开始测试" : "Start test", exact: true }).click();
    await page.getByRole("button", { name: zh ? "下一题" : "Next", exact: true }).click();
    await expect(page.getByRole("status")).toContainText(zh ? "请选择" : "Choose an option");
    await finish(page, locale, "tsundere");
    await expect(page.locator(`[data-archetype-core-assessment="MBTI"] a[href="/${locale}/tests/mbti-personality-test-16-personality-types"]`)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole("button", { name: zh ? "再测一次" : "Retake", exact: true }).click();
    await expect(page.locator("[data-archetype-count]")).toHaveCount(0); await expect(page.getByRole("radio").first()).not.toBeChecked();
    expect(posts).toEqual([]);
  });
  test(`@release Dere expression tropes ${locale}: refresh and language change start with blank answers`, async ({ page }) => {
    await page.goto(entry);
    await expect(page.getByText(zh ? "这份测试不保存答题进度" : "This quiz does not save your progress", { exact: false }).first()).toBeVisible();
    await page.getByRole("button", { name: zh ? "开始测试" : "Start test", exact: true }).click();
    const first = await page.locator("legend").first().textContent();
    await page.locator('input[value="B"]').press("Space");
    await expect(page.locator("legend").first()).not.toHaveText(first!);
    await page.reload();
    await expect(page.locator("legend").first()).toHaveText(first!);
    await expect(page.getByRole("radio").first()).not.toBeChecked();
    await expect(page.getByRole("checkbox")).toHaveCount(0);
    expect(await page.evaluate(() => sessionStorage.getItem("fm_questionnaire_draft:tsundere-dere-type"))).toBeNull();

    await page.goto(`/${zh ? "en" : "zh"}/tests/explore/tsundere-dere-type`);
    await page.getByRole("button", { name: zh ? "Start test" : "开始测试", exact: true }).click();
    await expect(page.getByRole("radio").first()).not.toBeChecked();
  });
  test(`@release Dere expression tropes ${locale}: denied storage, four-way tie shows48 sections and private-safe clipboard fallback`, async ({ page }) => {
    await page.addInitScript(() => {
      const get = Storage.prototype.getItem, set = Storage.prototype.setItem;
      Storage.prototype.getItem = function(key) { if (key.startsWith("fm_questionnaire_draft:")) throw new Error("synthetic storage denial"); return get.call(this, key); };
      Storage.prototype.setItem = function(key, value) { if (key.startsWith("fm_questionnaire_draft:")) throw new Error("synthetic storage denial"); return set.call(this, key, value); };
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => { throw new Error("synthetic clipboard denial"); } } });
    });
    await page.goto(entry); await page.getByRole("button", { name: zh ? "开始测试" : "Start test", exact: true }).click();
    await expect(page.getByRole("checkbox")).toHaveCount(0);
    await finish(page, locale, "tie");
    await page.getByRole("button", { name: zh ? "一键分享给朋友" : "Share Result", exact: true }).click();
    const text = await page.locator("[data-archetype-honor-group] textarea").inputValue();
    for (const profile of quiz.profiles) expect(text).toContain(profile.title[locale].split(/[：:]/u)[0]);
    expect(text).not.toMatch(/DERE_[0-9]{2}|answers|form_code|submission|4\s*\/\s*16|[?&]score/);
    const url = new URL(text.split("\n").at(-1)!); expect(url.pathname).toBe(entry); expect(url.search).toBe(""); expect(url.hash).toBe("");
  });
}

test("@release Dere expression tropes all8public full guides, bilingual images and closed identities", async ({ page, request }) => {
  for (const locale of ["en", "zh"] as const) for (const profile of quiz.profiles) {
    const path = `/${locale}/tests/explore/tsundere-dere-type/results/${profile.id}`;
    expect((await page.goto(path))?.status()).toBe(200); await expect(page.getByRole("heading", { level: 1 })).toHaveText(profile.title[locale]);
    await expect(page.locator("[data-archetype-count]")).toHaveCount(0);
    for (const section of profile.sections) await expect(page.locator(`#report-${section.id} h2`)).toHaveText(section.title[locale]);
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", `https://fermatmind.com/en/tests/explore/tsundere-dere-type/results/${profile.id}`);
    await expect(page.getByRole("link", { name: locale === "zh" ? "免费开始完整测试" : "Start the full test for free", exact: true })).toHaveAttribute("href", `/${locale}/tests/explore/tsundere-dere-type#take-test`);
    const image = await request.get(`/og/fun/tsundere-dere-type?locale=${locale}&portrait=${profile.id}&v=1.0.0`); expect(image.status()).toBe(200);
    const bytes = await image.body(); expect(bytes.readUInt32BE(16)).toBe(1200); expect(bytes.readUInt32BE(20)).toBe(630);
  }
  for (const path of ["/en/tests/explore/tsundere-dere-type/results/unknown", "/zh/tests/explore/tsundere-dere-type/results/DERE_01", "/en/tests/play/tsundere-dere-type"]) expect((await request.get(path)).status()).toBe(404);
});

test("English Dere cards export the displayed PNG with counts by opt-in only", async ({ page }) => {
  await page.goto("/en/tests/explore/tsundere-dere-type");
  const sample = page.locator("#dere-result-preview");
  await expect(sample.locator("dd:not([aria-hidden])")).toHaveText(["6 / 16", "6 / 16", "3 / 16", "1 / 16"]);
  await page.getByRole("button", { name: "Start test", exact: true }).click();
  await finish(page, "en", "tie");
  const card = page.locator("[data-archetype-honor-group]");
  const simple = card.getByRole("button", { name: "Simple Card" });
  await expect(simple).toHaveAttribute("aria-pressed", "true");
  const images: Buffer[] = [];
  for (const mode of ["Simple Card", "Full Breakdown", "Story"]) {
    const detailed = mode === "Full Breakdown";
    await card.getByRole("button", { name: mode, exact: true }).click();
    const preview = card.locator("img");
    await expect(preview).toHaveAttribute("alt", detailed ? /with all four counts/ : /without counts/);
    const save = card.getByRole("link", { name: "Save PNG Card" });
    await expect(save).toHaveAttribute("href", (await preview.getAttribute("src"))!);
    const [download] = await Promise.all([page.waitForEvent("download"), save.click()]);
    const bytes = readFileSync(await download.path());
    expect(bytes.subarray(1, 4).toString()).toBe("PNG");
    expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([1080, mode === "Story" ? 1920 : 1440]);
    images.push(bytes);
  }
  expect(images[0].equals(images[1])).toBe(false);
  expect(images[0].equals(images[2])).toBe(false);
  await card.getByRole("button", { name: "Retake" }).click();
  await finish(page, "en", "tsundere");
  await expect(simple).toHaveAttribute("aria-pressed", "true");
});
