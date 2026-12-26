import { expect, test, type Page } from "@playwright/test";
import {
  immutableBig5Authority,
  startBig5PublicApiFixture,
  type Big5PublicApiFixtureState,
} from "./helpers/big5-public-api-fixture";
import { clickLastOptionAndWaitForSubmit } from "./helpers/quiz-flow";

let stopPublicApiFixture: (() => Promise<void>) | null = null;
const publicApiFixtureState: Big5PublicApiFixtureState = { attempts: {}, requests: [] };

test.beforeAll(async () => {
  stopPublicApiFixture = await startBig5PublicApiFixture(publicApiFixtureState);
});

test.afterAll(async () => {
  await stopPublicApiFixture?.();
  stopPublicApiFixture = null;
});

test.beforeEach(() => {
  publicApiFixtureState.attempts = {};
  publicApiFixtureState.lookup = undefined;
  publicApiFixtureState.requests.length = 0;
});

function buildQuestions(count: number) {
  return Array.from({ length: count }, (_, idx) => ({
    question_id: String(idx + 1),
    order: idx + 1,
    text: `Question ${idx + 1}`,
    options: [
      { code: "1", text: "Strongly disagree" },
      { code: "2", text: "Disagree" },
      { code: "3", text: "Neutral" },
      { code: "4", text: "Agree" },
      { code: "5", text: "Strongly agree" },
    ],
  }));
}

async function mockTrack(page: Page) {
  await page.route("**/api/track", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ ok: true }),
    });
  });

  await page.route("**/api/v0.3/auth/guest*", async (route) => {
    const requestUrl = new URL(route.request().url());
    expect(requestUrl.pathname).toBe("/api/v0.3/auth/guest");
    expect(route.request().headers()["x-fap-locale"]).toBe("en");
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        fm_token: "fm_e2e_big5_negative_guest_token",
      }),
    });
  });
}

async function mockLookup(
  page: Page,
  payload: {
    enabledInProd?: boolean;
    paywallMode?: "off" | "free_only" | "full";
  } = {}
) {
  const enabledInProd = payload.enabledInProd ?? true;
  const paywallMode = payload.paywallMode ?? "full";
  // SSR public data stays immutable across the suite's shared Next.js cache.
  // Isolated route contracts cover the backend-off SSR boundary; browser
  // overrides below still exercise client rollout and legacy access failures.
  const browserLookup = {
    ok: true,
    primary_slug: "big-five-personality-test-ocean-model",
    slug: "big-five-personality-test-ocean-model",
    requested_slug: "big-five-personality-test-ocean-model",
    resolved_from_alias: false,
    scale_code: "BIG5_OCEAN",
    locale: "en",
    is_public: true,
    is_indexable: true,
    forms: [{ form_code: "big5_120", question_count: 120 }],
    capabilities: { enabled_in_prod: enabledInProd, paywall_mode: paywallMode },
    commercial: paywallMode === "free_only"
      ? { price_tier: "FREE", report_unlock_sku: null, upgrade_sku: null, offers: [] }
      : undefined,
    content_i18n_json: {
      en: {
        title: "Big Five Personality Test",
        description: "Deterministic Big Five test fixture.",
        catalog: { questions_count: 120, time_minutes: 12 },
      },
    },
    landing_surface_v1: { version: "landing.surface.v1", entry_surface: "test_detail" },
  };

  await page.route("**/api/v0.3/scales/lookup?*", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(browserLookup),
    });
  });
}

async function mockQuestions(page: Page, count: number) {
  const payload = {
    ok: true,
    scale_code: "BIG5_OCEAN",
    pack_id: "BIG5_OCEAN",
    dir_version: "v1",
    content_package_version: "v1",
    questions: {
      schema: "fap.questions.v1",
      items: buildQuestions(count),
    },
    meta: {
      disclaimer_version: "BIG5_OCEAN_v1",
      disclaimer_hash: "hash_v1",
      disclaimer_text: "This test is for self-discovery only.",
      manifest_hash: "manifest_v1",
      norms_version: "2026Q1",
      quality_level: "A",
    },
  };
  for (const scaleCode of ["BIG5_OCEAN", "BIG_FIVE_OCEAN_MODEL"]) {
    await page.route(`**/api/v0.3/scales/${scaleCode}/questions*`, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(payload),
      });
    });
  }
}

async function mockBig5ReportAccess(
  page: Page,
  attemptId: string,
  accessState: "ready" | "locked" = "ready"
) {
  publicApiFixtureState.attempts[attemptId] = {
    ...publicApiFixtureState.attempts[attemptId],
    reportAccess: {
      ok: true,
      attempt_id: attemptId,
      access_state: accessState,
      report_state: "ready",
      pdf_state: "ready",
      reason_code: accessState === "locked" ? "report_locked" : "report_ready",
      projection_version: 1,
      actions: {
        page_href: `/en/result/${attemptId}`,
        pdf_href: `/api/v0.3/attempts/${attemptId}/report.pdf`,
      },
      payload: { scale_code: "BIG5_OCEAN" },
      meta: {
        produced_at: "2026-08-16T00:00:00.000Z",
        refreshed_at: "2026-08-16T00:00:00.000Z",
      },
    },
  };
  await page.route(`**/api/v0.3/attempts/${attemptId}/report-access*`, async (route) => {
    const requestUrl = new URL(route.request().url());
    expect(requestUrl.pathname).toBe(`/api/v0.3/attempts/${attemptId}/report-access`);
    if (requestUrl.search) {
      expect(requestUrl.searchParams.get("locale")).toBe("en");
    }
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        attempt_id: attemptId,
        access_state: accessState,
        report_state: "ready",
        pdf_state: "ready",
        reason_code: accessState === "locked" ? "report_locked" : "report_ready",
        projection_version: 1,
        actions: {
          page_href: `/en/result/${attemptId}`,
          pdf_href: `/api/v0.3/attempts/${attemptId}/report.pdf`,
        },
        payload: { scale_code: "BIG5_OCEAN" },
        meta: {
          produced_at: "2026-08-16T00:00:00.000Z",
          refreshed_at: "2026-08-16T00:00:00.000Z",
        },
      }),
    });
  });
}

test("BIG5 /take returns to the public landing without starting a test when rollout is off", async ({ page }) => {
  await mockTrack(page);
  await mockLookup(page, { enabledInProd: false, paywallMode: "off" });
  await mockQuestions(page, 5);
  const assessmentRequests: string[] = [];
  await page.route("**/api/v0.3/attempts/**", async route => {
    const request = route.request();
    if (request.method() === "POST") assessmentRequests.push(new URL(request.url()).pathname);
    await route.abort();
  });

  await page.goto("/en/tests/big-five-personality-test-ocean-model/take");

  await page.waitForURL(/\/en\/tests\/big-five-personality-test-ocean-model\?maintenance=1/);
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1 })).toBeVisible();
  // The new public landing has an inline first-question start. A disabled
  // rollout must still prevent creation of an attempt, even on that path.
  const entry = main.locator("[data-big5-first]");
  const firstQuestion = entry.getByRole("radiogroup", { name: "I tend to worry a lot." });
  await expect(firstQuestion.getByRole("radio")).toHaveCount(5);
  const lookup = page.waitForResponse(response =>
    new URL(response.url()).pathname === "/api/v0.3/scales/lookup");
  await firstQuestion.getByRole("radio").first().click();
  const unavailable = await lookup;
  expect((await unavailable.json()).capabilities).toEqual({ enabled_in_prod: false, paywall_mode: "off" });
  await expect(page).toHaveURL(/\/en\/tests\/big-five-personality-test-ocean-model\?maintenance=1/);
  await expect(firstQuestion).toBeVisible();
  await expect(entry.locator("[aria-busy]")).toHaveAttribute("aria-busy", "false");
  expect(assessmentRequests).toEqual([]);
});

test("BIG5 free_only hides unlock CTA in locked result", async ({ page }) => {
  const attemptId = "22222222-2222-2222-2222-222222222222";

  await mockTrack(page);
  await mockLookup(page, { paywallMode: "free_only" });
  await mockBig5ReportAccess(page, attemptId);

  const reportResponse = {
    ok: true,
    scale_code: "BIG5_OCEAN",
    big5_private_result_authority: immutableBig5Authority(),
    locked: true,
    variant: "free",
    norms: { status: "CALIBRATED", norms_version: "2026Q1" },
    quality: { level: "B" },
    offers: [],
    report: {
      sections: [
        {
          key: "summary",
          title: "Summary",
          access_level: "free",
          blocks: [{ kind: "paragraph", title: "Summary", body: "Preview summary" }],
        },
      ],
    },
    meta: { scale_code: "BIG5_OCEAN" },
  };
  publicApiFixtureState.attempts[attemptId].report = reportResponse;

  await page.route(new RegExp(`/api/v0\\.3/attempts/${attemptId}/report(?:\\?.*)?$`), async (route) => {
    expectAttemptRequest(route.request().url(), attemptId, "report");
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(reportResponse),
    });
  });

  await page.goto(`/en/result/${attemptId}`);

  await expect(page.getByTestId("big5-result-shell")).toBeVisible();
  await expect(page.getByRole("button", { name: "Unlock now" })).toHaveCount(0);
});

test("BIG5 auto-advance does not submit before last question", async ({ page }) => {
  const attemptId = "33333333-3333-3333-3333-333333333333";
  let submitCalls = 0;

  await mockTrack(page);
  await mockLookup(page, { paywallMode: "free_only" });
  await mockQuestions(page, 5);

  await page.route("**/api/v0.3/attempts/start", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        attempt_id: attemptId,
        resume_token: "resume_token",
      }),
    });
  });

  await page.route("**/api/v0.3/attempts/submit", async (route) => {
    submitCalls += 1;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        attempt_id: attemptId,
      }),
    });
  });

  await page.goto("/en/tests/big-five-personality-test-ocean-model/take");

  await expect(page.getByRole("heading", { name: "Question 1", exact: true })).toBeVisible();
  await page.getByRole("radio").first().click();
  await expect(page.getByRole("heading", { name: "Question 2", exact: true })).toBeVisible();
  expect(submitCalls).toBe(0);
});

test("@release BIG5 429 start error returns bounded retry guidance", async ({ page }) => {
  test.skip(process.env.PLAYWRIGHT_SERVER_MODE !== "production", "Release failure path runs against the production server build.");
  let startCalls = 0;
  let submitCalls = 0;

  await mockTrack(page);
  await mockLookup(page, { paywallMode: "free_only" });
  await mockQuestions(page, 5);

  await page.route("**/api/v0.3/attempts/start*", async (route) => {
    startCalls += 1;
    const requestUrl = new URL(route.request().url());
    expect(requestUrl.pathname).toBe("/api/v0.3/attempts/start");
    expect(route.request().postDataJSON()).toMatchObject({
      scale_code: expect.stringMatching(/^BIG(?:5_OCEAN|_FIVE_OCEAN_MODEL)$/),
      locale: "en",
    });
    await route.fulfill({
      status: 429,
      contentType: "application/json",
      body: JSON.stringify({
        error_code: "RATE_LIMITED",
        message: "Please wait before retrying.",
        details: {
          retry_after_seconds: 3,
        },
      }),
    });
  });

  await page.route("**/api/v0.3/attempts/submit*", async (route) => {
    submitCalls += 1;
    await route.fulfill({ status: 500, body: "unexpected submit" });
  });

  await page.goto("/en/tests/big-five-personality-test-ocean-model/take");
  await expect(page.getByRole("heading", { name: "Question 1", exact: true })).toBeVisible();
  const startResponsePromise = page.waitForResponse(
    (response) => response.url().includes("/api/v0.3/attempts/start")
  );
  await page.getByRole("radio").first().click();
  expect((await startResponsePromise).status()).toBe(429);

  if (process.env.PLAYWRIGHT_SERVER_MODE === "production") {
    await expect(page.getByText(
      "There are currently many requests to start assessments. Please try again in 1 minute."
    )).toBeVisible();
    expect(startCalls).toBe(2);
  } else {
    expect(startCalls).toBeGreaterThanOrEqual(1);
  }
  expect(submitCalls).toBe(0);
});

test("@release BIG5 submit 5xx keeps draft after refresh", async ({ page }) => {
  test.skip(process.env.PLAYWRIGHT_SERVER_MODE !== "production", "Release failure path runs against the production server build.");
  const attemptId = "44444444-4444-4444-4444-444444444444";

  await mockTrack(page);
  await mockLookup(page, { paywallMode: "free_only" });
  await mockQuestions(page, 3);

  await page.route("**/api/v0.3/attempts/start*", async (route) => {
    const requestUrl = new URL(route.request().url());
    expect(requestUrl.pathname).toBe("/api/v0.3/attempts/start");
    expect(route.request().postDataJSON()).toMatchObject({
      scale_code: expect.stringMatching(/^BIG(?:5_OCEAN|_FIVE_OCEAN_MODEL)$/),
      locale: "en",
    });
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        attempt_id: attemptId,
        resume_token: "resume_token",
      }),
    });
  });

  await page.route(`**/api/v0.3/attempts/${attemptId}/submission*`, async (route) => {
    expect(route.request().method()).toBe("GET");
    await route.fulfill({
      status: 404,
      json: { ok: false, error_code: "NOT_FOUND" },
    });
  });

  await page.route("**/api/v0.3/attempts/submit*", async (route) => {
    const requestUrl = new URL(route.request().url());
    expect(requestUrl.pathname).toBe("/api/v0.3/attempts/submit");
    expect(route.request().postDataJSON()).toMatchObject({ attempt_id: attemptId });
    await route.fulfill({
      status: 500,
      contentType: "application/json",
      body: JSON.stringify({
        error_code: "INTERNAL_ERROR",
        message: "server down",
      }),
    });
  });

  await page.goto("/en/tests/big-five-personality-test-ocean-model/take");

  await expect(page.getByRole("heading", { name: "Question 1", exact: true })).toBeVisible();

  for (let i = 0; i < 2; i += 1) {
    await page.getByRole("radio").first().click();
    await expect(page.getByRole("heading", { name: `Question ${i + 2}`, exact: true })).toBeVisible();
  }

  const readback = page.waitForResponse(`**/api/v0.3/attempts/${attemptId}/submission*`);
  const submitResponse = await clickLastOptionAndWaitForSubmit({
    page,
    option: page.getByRole("radio").nth(1),
    timeoutMs: 30000,
  });
  expect(submitResponse.status()).toBe(500);
  expect((await readback).status()).toBe(404);

  await expect(page.getByText("Submission could not be confirmed. Your answers are still on this page. Retry submission.")).toBeVisible();

  await page.reload();

  await expect(page.getByRole("heading", { name: "Question 3", exact: true })).toBeVisible();
  await expect(page.locator('[role="radio"][aria-checked="true"]:visible')).toHaveCount(1);
});

test("BIG5 report handles norms missing and unknown block safely", async ({ page }) => {
  const attemptId = "55555555-5555-5555-5555-555555555555";

  await mockTrack(page);
  await mockLookup(page, { paywallMode: "full" });
  await mockBig5ReportAccess(page, attemptId);

  const reportResponse = {
    ok: true,
    scale_code: "BIG5_OCEAN",
    big5_private_result_authority: immutableBig5Authority(),
    locked: false,
    variant: "full",
    norms: { status: "MISSING", norms_version: "2026Q1" },
    quality: { level: "C" },
    report: {
      sections: [
        {
          key: "domains_overview",
          title: "Domains",
          access_level: "free",
          blocks: [{ kind: "chart", metric_code: "O", title: "Openness", body: "Openness percentile 62" }],
        },
        {
          key: "future_block",
          title: "Future",
          access_level: "free",
          blocks: [{ kind: "future_widget", title: "Future block", body: "new payload" }],
        },
      ],
    },
    meta: { scale_code: "BIG5_OCEAN" },
  };
  publicApiFixtureState.attempts[attemptId].report = reportResponse;

  await page.route(new RegExp(`/api/v0\\.3/attempts/${attemptId}/report(?:\\?.*)?$`), async (route) => {
    expectAttemptRequest(route.request().url(), attemptId, "report");
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(reportResponse),
    });
  });

  await page.goto(`/en/result/${attemptId}`);

  await expect(page.getByTestId("big5-result-shell")).toBeVisible();
  await expect(page.getByText("Norms · MISSING")).toBeVisible();
  await expect(page.getByText("new payload")).toHaveCount(0);
  await expect(page.locator("text=NaN")).toHaveCount(0);
});

test("BIG5 compare withholds percentile differences when records lack comparable evidence", async ({ page }) => {
  const currentAttemptId = "compare_current";
  const previousAttemptId = "compare_previous";

  await mockTrack(page);
  await mockBig5ReportAccess(page, currentAttemptId);
  await mockBig5ReportAccess(page, previousAttemptId);

  const currentReport = {
    ok: true,
    scale_code: "BIG5_OCEAN",
    quality: { level: "A" },
    big5_private_result_authority: immutableBig5Authority(),
    big5_public_projection_v1: {
      trait_vector: [{ key: "O", label: "Openness", percentile: 62, band: "mid" }],
      facet_vector: [{ key: "O1", label: "O1", domain: "O", percentile: 60, bucket: "mid" }],
    },
    report: {
      sections: [
        {
          key: "domains_overview",
          blocks: [{ kind: "chart", metric_code: "O", title: "Openness", body: "Openness percentile 62" }],
        },
        {
          key: "facet_table",
          blocks: [{ kind: "table_row", metric_code: "O1", title: "O1", body: "O1 percentile 60" }],
        },
      ],
    },
  };
  const previousReport = {
    ok: true,
    scale_code: "BIG5_OCEAN",
    quality: { level: "A" },
    big5_private_result_authority: immutableBig5Authority(),
    big5_public_projection_v1: {
      trait_vector: [{ key: "C", label: "Conscientiousness", percentile: 55, band: "mid" }],
      facet_vector: [{ key: "C1", label: "C1", domain: "C", percentile: 52, bucket: "mid" }],
    },
    report: {
      sections: [
        {
          key: "domains_overview",
          blocks: [{ kind: "chart", metric_code: "C", title: "Conscientiousness", body: "Conscientiousness percentile 55" }],
        },
        {
          key: "facet_table",
          blocks: [{ kind: "table_row", metric_code: "C1", title: "C1", body: "C1 percentile 52" }],
        },
      ],
    },
  };
  publicApiFixtureState.attempts[currentAttemptId].report = currentReport;
  publicApiFixtureState.attempts[previousAttemptId].report = previousReport;

  await page.route(new RegExp(`/api/v0\\.3/attempts/${currentAttemptId}/report(?:\\?.*)?$`), async (route) => {
    expectAttemptRequest(route.request().url(), currentAttemptId, "report");
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(currentReport),
    });
  });

  await page.route(new RegExp(`/api/v0\\.3/attempts/${previousAttemptId}/report(?:\\?.*)?$`), async (route) => {
    expectAttemptRequest(route.request().url(), previousAttemptId, "report");
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(previousReport),
    });
  });

  await page.goto(`/en/history/big5/compare?current=${currentAttemptId}&previous=${previousAttemptId}`);

  await expect(page.getByRole("main").getByRole("alert")).toContainText("These records do not provide comparable precise percentiles for the same form and reference.");
  await expect(page.getByRole("link", { name: "Open formal result", exact: true })).toHaveAttribute("href", `/en/result/${currentAttemptId}`);
  await expect(page.getByRole("heading", { name: "Domain percentile differences" })).toHaveCount(0);
  await expect(page.getByText("Prev 0")).toHaveCount(0);
});

function expectAttemptRequest(rawUrl: string, attemptId: string, resource: string) {
  const requestUrl = new URL(rawUrl);
  expect(requestUrl.pathname).toBe(`/api/v0.3/attempts/${attemptId}/${resource}`);
  const locale = requestUrl.searchParams.get("locale");
  if (locale !== null) expect(locale).toBe("en");
}
