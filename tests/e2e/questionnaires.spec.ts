import { prepareDiscResultProfile } from "../../lib/questionnaires/result-content/disc";
import { expectReadingLanguages } from "./helpers/result-alternates";
import { seedAnalyticsConsent } from "./helpers/consent";
import { test, expect, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import items from "../../components/disc60/questions.json";
import reports from "../../components/disc60/fixtures.json";
import { key } from "../../components/disc60/draft";
import path from "node:path";
import type { Questionnaire, QuestionnaireAnswers } from "../../lib/questionnaires/types";

test.beforeEach(async ({ page }) => { await seedAnalyticsConsent(page); });

const quiz = JSON.parse(readFileSync(path.join(process.cwd(), "lib/questionnaires/data/disc.json"), "utf8")) as Questionnaire;
type Submission = { answers: QuestionnaireAnswers; locale: string; client_ref: string; active_ms: number; form_code: string; form_version: string };

// Browser coverage validates the transport and rendering. Item keys stay server-side.
function resultFixture(attemptId: string, tie: boolean) {
  const disc = reports[tie ? "tied-d-i-s-c" : "single-d"];
  return {
    ok: true, attempt_id: attemptId, scale_code: "DISC_BEHAVIOR",
    meta: { scale_code: "DISC_BEHAVIOR", form_code: disc.form_code, form_version: disc.form_version },
    result: { type_code: disc.profile_id, scores_pct: disc.scores_100, scale_code: "DISC_BEHAVIOR", disc },
    report_purchase: { attempt_id: attemptId, unlocked: false, offers: [] },
    locked: true, access_level: "free", variant: "free",
  };
}

async function mockDiscResults(page: Page, failFirstSave: boolean) {
  const submissions: Submission[] = [];
  const attempts = new Map<string, ReturnType<typeof resultFixture>>();
  await page.route("**/api/v0.3/auth/guest", route => route.fulfill({ json: { ok: true, fm_token: "fm_e2e_disc_guest_token" } }));
  await page.route("**/api/v0.3/me/attempts/link-anon", route => route.fulfill({ json: { ok: true, linked_attempt_ids: [], skipped_attempt_ids: [] } }));
  await page.route("**/api/v0.3/disc-assessment/results", async route => {
    const submission = route.request().postDataJSON() as Submission;
    submissions.push(submission);
    if (failFirstSave && submissions.length === 1) {
      await route.fulfill({ status: 503, json: { ok: false, message: "Synthetic save failure" } });
      return;
    }
    const attemptId = `00000000-0000-4000-8000-${String(attempts.size + 1).padStart(12, "0")}`;
    const fixture = resultFixture(attemptId, failFirstSave);
    attempts.set(attemptId, fixture);
    await route.fulfill({ json: fixture });
  });
  await page.route(/\/api\/v0\.3\/attempts\/[^/]+\/(?:report(?:-access)?|result)(?:\?.*)?$/, async route => {
    const segments = new URL(route.request().url()).pathname.split("/");
    const fixture = attempts.get(segments.at(-2)!);
    if (!fixture) {
      await route.fulfill({ status: 404, json: { ok: false } });
      return;
    }
    await route.fulfill({ json: segments.at(-1) === "report-access"
      ? { ...fixture, access_state: "locked", report_state: "ready", pdf_state: "missing", projection_version: 1, payload: { locked: true } }
      : fixture });
  });
  return { attempts, submissions };
}

async function answerDisc(page: Page, locale: "en" | "zh", fromLanding: boolean) {
  const answers: Record<string, string> = {};
  expect(items).toHaveLength(60);
  for (const [index, question] of items.entries()) {
    const scope = page.getByTestId(fromLanding && !index ? "disc60-first" : "disc60-take");
    await expect(scope.locator("#" + question.id)).toHaveText(question.text[locale]);
    const radios = scope.getByRole("radio");
    await expect(radios).toHaveCount(5);
    const choice = (index + Number(fromLanding)) % 5;
    await expect(radios.nth(choice)).toBeEnabled();
    if (!index) {
      await radios.nth(choice).focus();
      await page.keyboard.press(String(choice + 1));
    } else await radios.nth(choice).click();
    answers[question.id] = String(choice + 1);
  }
  await expect(page.getByTestId("disc60-submit")).toBeEnabled();
  return answers;
}

for (const locale of ["en", "zh"] as const) {
  const zh = locale === "zh", entry = `/${locale}/tests/explore/disc`;
  test(`@release DISC ${locale}: canonical landing, keyboard, all 60 answers, private result and public guide`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const { attempts, submissions } = await mockDiscResults(page, false);
    await page.goto(entry);
    await expect(page.getByRole("heading", { level: 1, name: /DISC/i })).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://fermatmind.com/${locale}/tests/disc-behavioral-style-test`);
    const answers = await answerDisc(page, locale, true);
    await expect(page).toHaveURL(new RegExp(entry + "/take$"));
    expect(submissions).toHaveLength(0);
    await page.getByTestId("disc60-submit").click();
    await page.waitForURL(url => /\/result\/[0-9a-f-]+$/.test(url.pathname));
    expect(submissions).toEqual([{ answers, locale: zh ? "zh-CN" : "en", client_ref: expect.stringMatching(/^[0-9a-f-]{36}$/), form_code: "disc_likert_60", form_version: "2.0.0", active_ms: expect.any(Number) }]);
    expect(submissions[0].active_ms).toBeGreaterThanOrEqual(0);
    expect(await page.evaluate(k => sessionStorage.getItem(k), key(locale))).toBeNull();
    const result = [...attempts.values()][0];
    expect(result.result.type_code).toBe("single-d");
    await expect(page.getByTestId("mainstream-paid-result")).toBeVisible({ timeout: 30000 });
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

    const guide = `${entry}/results/${result.result.type_code}`;
    await page.goto(guide);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(quiz.profiles.find(profile => profile.id === "single-d")!.title[locale]);
    await expectReadingLanguages(page, "/tests/explore/disc/results/single-d");
  });

  test(`@release DISC ${locale}: back/edit stays local; reload restores this locale only`, async ({ page }) => {
    const { submissions } = await mockDiscResults(page, false);
    await page.goto(`${entry}/take`);
    const radios = page.getByTestId("disc60-take").getByRole("radio");
    await radios.nth(1).click();
    await expect(page.locator("#" + items[1].id)).toBeVisible();
    await page.getByRole("button", { name: zh ? /^‹\s*上一题$/ : /^‹\s*Previous$/ }).click();
    await expect(radios.nth(1)).toBeChecked();
    await radios.first().click();
    await expect(page.locator("#" + items[1].id)).toBeVisible();
    await page.reload();
    await expect(page.locator("#" + items[1].id)).toBeVisible();
    await page.getByRole("button", { name: zh ? /^‹\s*上一题$/ : /^‹\s*Previous$/ }).click();
    await expect(radios.first()).toBeChecked();
    await page.goto(`/${zh ? "en" : "zh"}/tests/explore/disc/take`);
    await expect(page.locator("#" + items[0].id)).toBeVisible();
    await expect(page.getByRole("radio", { checked: true })).toHaveCount(0);
    expect(await page.evaluate(() => sessionStorage.getItem("fm_questionnaire_draft:disc"))).toBeNull();
    expect(submissions).toEqual([]);
  });

  test(`@release DISC ${locale}: retry a failed tie save without changing the answers or reference`, async ({ page }) => {
    const { submissions, attempts } = await mockDiscResults(page, true);
    await page.goto(`${entry}/take`);
    const answers = await answerDisc(page, locale, false);
    expect(submissions).toHaveLength(0);
    await page.getByTestId("disc60-submit").click();
    await expect(page.getByTestId("disc60-take").getByRole("alert")).toContainText(zh ? "未确认保存成功" : "couldn't confirm");
    expect(submissions).toHaveLength(1);
    await page.reload();
    await page.getByTestId("disc60-retry").click();
    await page.waitForURL(url => /\/result\/[0-9a-f-]+$/.test(url.pathname));
    expect(submissions).toHaveLength(2);
    expect(submissions[1]).toMatchObject({ ...submissions[0], active_ms: expect.any(Number) });
    expect(submissions[1].active_ms).toBeGreaterThanOrEqual(submissions[0].active_ms);
    expect(submissions[1].answers).toEqual(answers);
    expect([...attempts.values()][0].result.disc.interpretation_leaders).toEqual(["D", "I", "S", "C"]);
    await expect(page.getByTestId("mainstream-paid-result")).toBeVisible({ timeout: 30000 });
  });
}

test("@release DISC public images and closed identities", async ({ request }, testInfo) => {
  for (const path of ["/en/tests/explore/unknown", "/zh/tests/explore/disc/results/SINGLE_D", "/en/tests/explore/disc/results/unknown"]) expect((await request.get(path)).status()).toBe(404);
  for (const locale of ["en", "zh"]) for (const profile of ["", "single-d", "tied-d-i-s-c"]) {
    const response = await request.get(`/og/fun/disc?locale=${locale}&v=1.0.0${profile ? `&portrait=${profile}` : ""}`);
    expect(response.status()).toBe(200); expect(response.headers()["content-type"]).toContain("image/png");
    const bytes = await response.body(); expect(bytes.readUInt32BE(16)).toBe(1200); expect(bytes.readUInt32BE(20)).toBe(630);
    if (locale === "zh" && profile === "single-d") await testInfo.attach("DISC-Chinese-result-image", { body: bytes, contentType: "image/png" });
  }
});

for (const locale of ["en", "zh"] as const) test(`@release T066 ${locale}: named animal versions and all fifteen canonical DISC guides`, async ({ page }) => {
  await page.goto(`/${locale}/tests/explore/disc`);
  await expect(page).toHaveURL(new RegExp(`/${locale}/tests/disc-behavioral-style-test$`));
  await expect(page).toHaveTitle(/DISC/);
  await expect(page.getByTestId("disc60-first")).toContainText("60");
  const references = locale === "zh" ? [
    "https://www.everythingdisc.com/what-is-disc/",
    "https://doi.org/10.1111/1467-9450.00253",
    "https://doi.org/10.1037/1082-989X.7.1.19",
  ] : quiz.references!.map(ref => ref.url).filter(url => !["jobcannon.io", "idrlabs.com"].includes(new URL(url).hostname.replace(/^www\./, "")));
  for (const url of references) await expect(page.locator(`main a[href="${url}"]`)).toHaveCount(1);
  for (const profile of quiz.profiles) {
    const path = `/${locale}/tests/explore/disc/results/${profile.id}`; await page.goto(path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://fermatmind.com${path}`);
    for (const text of prepareDiscResultProfile(profile).sections.find(s => s.id === "thai-four-animals-labels")!.paragraphs) await expect(page.locator("#report-thai-four-animals-labels")).toContainText(text[locale]);
    if (profile.id === "tied-d-i-s-c") { await page.setViewportSize({ width: 390, height: 844 }); await page.locator("#report-thai-four-animals-labels").scrollIntoViewIfNeeded(); expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true); await page.screenshot({ path: test.info().outputPath(`${locale}-animals.png`) }); }
  }
});
