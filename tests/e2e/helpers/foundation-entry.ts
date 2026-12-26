import { archiveSessionCopy } from "../../../components/entertainment/landing/foundation/archiveSessionCopy";
import { expect, type Page } from "@playwright/test";

export async function restartAfterRefresh(page: Page) {
  const start = page.locator("#ent-activity button[data-explore-start]");
  await expect(start).toBeVisible();
  await expect(page.locator("#take-test input:checked")).toHaveCount(0);
  await start.click();
  await expect(page.locator('#ent-activity [data-stage="answer"]')).toBeVisible();
}

export async function openTimedActivity(page: Page) {
  const start = page.locator(".heroLinks [data-ent-start]").first();
  await expect(start).toHaveAttribute("href", "#ent-activity");
  await start.click();
  const action = page.locator("#ent-activity #take-test button").first();
  await action.scrollIntoViewIfNeeded();
  await expect(action).toBeInViewport();
}

export async function checkProgressDisclosure(page: Page, zh: boolean) {
  const welcome = page.locator("#ent-activity #take-test");
  await expect(welcome.getByText(zh
    ? "完整题目和结果免费，无需注册。当前回答仅用于本次作答，刷新后重新开始。"
    : "All questions and full results are free, with no signup. Answers stay in this attempt; refreshing starts again.", { exact: true })).toBeVisible();
  await expect(welcome.locator("[data-questionnaire-resume]")).toHaveCount(0);
}

// The Foundation CTA now starts inline. Exercise it as well as the private
// standalone URL so both paths must present the same blank first question.
export async function checkInlineAndOpenTake(page: Page, entry: string) {
  const cta = page.locator(".heroLinks [data-ent-start]").first();
  await expect(cta).toHaveAttribute("href", "#ent-activity");
  await cta.click();
  await page.locator("#ent-activity button[data-explore-start]").click();
  const inline = page.locator('#ent-activity #take-test[data-stage="answer"]');
  await expect(inline.getByRole("radio").first()).toBeEnabled();
  await expect(inline.getByRole("radio", { checked: true })).toHaveCount(0);
  const question = await inline.locator("h2").innerText();
  expect(question.trim()).not.toBe("");
  await page.goto(entry + "/take?start=1");
  await expect(page.locator('#take-test[data-stage="answer"] h2')).toHaveText(question);
  await expect(page.getByRole("radio", { checked: true })).toHaveCount(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
}

// ArchiveLanding groups each section's paragraphs under one heading.
export async function expectArchiveGuide(
  page: Page,
  sections: readonly { paragraphs: readonly { en: string; zh: string }[] }[],
  locale: "en" | "zh",
) {
  const archive = page.locator("[data-ent-archive]");
  const notes = archive.locator("details.reading-notes");
  await notes.locator("summary").click();
  await expect(notes).toHaveAttribute("open", "");
  const text = archive.locator(".reading-notes p, [aria-labelledby=archive-method-guide] p, #scoring p");
  for (const section of sections) {
    const body = section.paragraphs.map(p => archiveSessionCopy(p[locale], locale)).join(" ");
    await expect(text.filter({ hasText: body }).first()).toBeVisible();
  }
}

// These editions use a dedicated Chinese take link and an inline English entry.
export async function startLocalizedActivity(page: Page, entry: string) {
  const cta = page.locator(".heroLinks [data-ent-start]").first();
  const standalone = entry.startsWith("/zh/");
  await expect(cta).toHaveAttribute("href", standalone ? entry + "/take" : "#ent-activity");
  await cta.click();
  if (standalone) {
    await expect(page).toHaveURL(url => url.pathname === entry + "/take");
  } else {
    await page.locator("#ent-activity button[data-explore-start]").click();
  }
  await expect(page.locator('#take-test[data-stage="answer"]')).toBeVisible();
}

export async function expectCollectionGuide(
  page: Page,
  guide: readonly { title: { en: string; zh: string }; paragraphs: readonly { en: string; zh: string }[] }[],
  locale: "en" | "zh",
) {
  const notes = page.locator("details.reading-notes");
  await notes.locator("summary").click();
  await expect(notes).toHaveAttribute("open", "");
  // The first Chinese section is the worked example above the reading notes.
  await expect(notes.locator("h3")).toHaveText(guide.slice(locale === "zh" ? 1 : 0).map(s => s.title[locale]));
  for (const [index, section] of guide.entries()) {
    const region = locale === "zh" && index === 0 ? page.locator("#scoring") : notes;
    await expect(region.getByText(section.title[locale], { exact: true })).toBeVisible();
    for (const paragraph of section.paragraphs) await expect(region).toContainText(paragraph[locale]);
  }
}
