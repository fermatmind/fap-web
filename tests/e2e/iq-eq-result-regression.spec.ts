import { expect, test, type Page } from "@playwright/test";
import { clickLastOptionAndWaitForSubmitAndUrl } from "./helpers/quiz-flow";
import { buildEqRendererContractFixture } from "../fixtures/eq/v5/eq60RendererContractFixture";
import reportReadyMbtiProjectionFixture from "../fixtures/report_ready.mbti.projection.json";
import { applyMbtiPhase2Fixture } from "../helpers/mbtiPhase2Fixture";
import type { ReportResponse } from "../../lib/api/v0_3";
import { startIqEqPublicApiFixture } from "./helpers/iq-eq-public-api-fixture";

let stopPublicApiFixture: (() => Promise<void>) | undefined;
test.beforeAll(async () => { stopPublicApiFixture = await startIqEqPublicApiFixture(); });
test.afterAll(async () => { await stopPublicApiFixture?.(); });

const standardEqFixture = buildEqRendererContractFixture("en", "standard");
const standardEqZhFixture = buildEqRendererContractFixture("zh-CN", "standard");
const lowConfidenceEqFixture = buildEqRendererContractFixture("en", "low_confidence");

type EqV5Fixture = {
  report_access: {
    payload?: Record<string, unknown>;
  };
  report: Record<string, unknown>;
};

async function mockTrack(page: Page) {
  await page.route("**/api/track", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ ok: true }),
    });
  });
}

async function mockGuestToken(page: Page, token = "fm_e2e_guest_token_123456") {
  await page.route("**/api/v0.3/auth/guest", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        fm_token: token,
      }),
    });
  });
}

async function mockAttemptLinkAnon(page: Page) {
  await page.route("**/api/v0.3/me/attempts/link-anon", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        linked_attempt_ids: [],
        skipped_attempt_ids: [],
      }),
    });
  });
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function reportRoutePattern(attemptId: string): RegExp {
  return new RegExp(`/api/v0\\.3/attempts/${escapeRegExp(attemptId)}/report(?:\\?.*)?$`);
}

function reportAccessRoutePattern(attemptId: string): RegExp {
  return new RegExp(`/api/v0\\.3/attempts/${escapeRegExp(attemptId)}/report-access(?:\\?.*)?$`);
}

function eqAgentContextRoutePattern(attemptId: string): RegExp {
  return new RegExp(`/api/v0\\.3/attempts/${escapeRegExp(attemptId)}/eq/agent-context(?:\\?.*)?$`);
}

function eqAgentRuntimeRoutePattern(attemptId: string): RegExp {
  return new RegExp(`/api/v0\\.3/attempts/${escapeRegExp(attemptId)}/eq/agent-runtime/messages(?:\\?.*)?$`);
}

async function mockReadyReportAccess(page: Page, attemptId: string) {
  await page.route(reportAccessRoutePattern(attemptId), async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        attempt_id: attemptId,
        access_state: "ready",
        report_state: "ready",
        pdf_state: "unavailable",
        locked: false,
        variant: "full",
        access_level: "full",
        upgrade_sku: null,
        offers: [],
        modules_allowed: ["eq_core", "eq_full", "eq_cross_insights", "eq_growth_plan"],
        modules_preview: [],
        actions: {
          page_href: `/en/result/${attemptId}`,
          pdf_href: null,
          wait_href: null,
          history_href: null,
          lookup_href: null,
        },
      }),
    });
  });
}

async function mockEqV5ReportAccess(page: Page, attemptId: string, fixture: EqV5Fixture) {
  const payload = fixture.report_access.payload ?? {};

  await page.route(reportAccessRoutePattern(attemptId), async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        attempt_id: attemptId,
        access_state: "ready",
        report_state: "ready",
        pdf_state: "unavailable",
        ...payload,
        actions: {
          page_href: `/en/result/${attemptId}`,
          pdf_href: null,
          wait_href: null,
          history_href: null,
          lookup_href: null,
        },
      }),
    });
  });
}

async function mockEqAgentContext(page: Page, attemptId: string) {
  await page.route(eqAgentContextRoutePattern(attemptId), async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        schema: "eq.agent_context.v1",
        ready: true,
        attempt_id: attemptId,
        scale_code_legacy: "EQ_60",
        locale: "en",
        guardrails: {
          read_only: true,
          can_mutate_report: false,
          can_mutate_scores: false,
          can_override_formulation: false,
          can_enable_sjt: false,
          can_create_paid_unlock_language: false,
          can_expose_raw_technical_tags: false,
          content_authority: "backend_content_pack_and_report_composer",
        },
        intent_context: {
          matched: true,
          matched_intent: "understand_my_result",
          safe_opening: "Start with one real situation from this report.",
        },
      }),
    });
  });
}

async function mockEqAgentRuntime(page: Page, attemptId: string) {
  await page.route(eqAgentRuntimeRoutePattern(attemptId), async (route) => {
    const request = route.request();
    expect(request.method()).toBe("POST");
    const payload = request.postDataJSON() as { message?: string; intent?: string; locale?: string };
    expect(payload.message).toBe("How should I use this result this week?");
    expect(payload.intent).toBe("understand_my_result");

    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        schema: "eq.agent_runtime_response.v1",
        ready: true,
        mode: "deterministic_read_only",
        attempt_id: attemptId,
        locale: "en",
        intent: {
          requested_intent: "understand_my_result",
          matched_intent: "understand_my_result",
          matched: true,
          allowed_response_mode: "explain_selected_report_assets",
        },
        assistant_response: {
          role: "assistant",
          text: "This answer stays inside the current report assets.",
          summary_points: ["Use the selected evidence point.", "Keep the report as the authority."],
          follow_up_question: "Which real situation should we apply this to?",
          source_asset_ids: ["eq.conversion.agent_entry"],
          boundary_claim_ids: [],
        },
        safety: {
          detected_forbidden_claim_ids: [],
          applied_forbidden_claim_ids: ["true_emotional_ability"],
          escalation_flags: [],
          no_paywall_language: true,
          no_sjt_entry: true,
          no_raw_technical_tags: true,
        },
        guardrails: {
          read_only: true,
          can_mutate_report: false,
          can_mutate_scores: false,
          can_override_formulation: false,
          can_enable_sjt: false,
          can_use_paid_unlock_language: false,
          can_expose_raw_technical_tags: false,
        },
        next_module: {
          available: false,
          module_code: "EQ_SJT_16",
          status: "planned",
        },
      }),
    });
  });
}

function eqV5ReportResponse(fixture: EqV5Fixture) {
  const payload = fixture.report_access.payload ?? {};

  return {
    ok: true,
    locked: false,
    variant: payload.variant ?? "full",
    access_level: payload.access_level ?? "full",
    upgrade_sku: null,
    upgrade_sku_effective: null,
    offers: [],
    modules_allowed: payload.modules_allowed ?? ["eq_core", "eq_full", "eq_cross_insights", "eq_growth_plan"],
    modules_preview: payload.modules_preview ?? [],
    view_policy: payload.view_policy,
    report: fixture.report,
    scale_code: "EQ_60",
  };
}

async function mockInviteUnlockProgress(page: Page, attemptId: string) {
  await page.route(new RegExp(`/api/v0\\.3/attempts/${escapeRegExp(attemptId)}/invite-unlocks(?:\\?.*)?$`), async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        unlock_stage: null,
        unlock_source: null,
        completed_invitees: 0,
        required_invitees: 2,
        progress_percent: null,
      }),
    });
  });
}

async function mockScaleLookup(page: Page) {
  await page.route("**/api/v0.3/scales/lookup?*", async (route) => {
    const url = new URL(route.request().url());
    const slug = url.searchParams.get("slug") ?? "unknown-scale";

    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        slug,
        is_indexable: true,
        capabilities: {
          enabled_in_prod: true,
          commerce_enabled: true,
          paywall_mode: "full",
        },
      }),
    });
  });
}

test("EQ uses option anchors when question options are empty", async ({ page }) => {
  const attemptId = "eq-anchor-flow-001";
  await mockTrack(page);
  await mockGuestToken(page, "fm_eq_anchor_token_123456");
  await mockAttemptLinkAnon(page);
  await mockScaleLookup(page);
  await mockEqV5ReportAccess(page, attemptId, standardEqFixture as EqV5Fixture);
  await mockEqAgentContext(page, attemptId);
  await mockEqAgentRuntime(page, attemptId);

  for (const scaleCode of ["EQ_60", "EQ_EMOTIONAL_INTELLIGENCE"]) {
    await page.route(`**/api/v0.3/scales/${scaleCode}/questions*`, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          ok: true,
          scale_code: "EQ_60",
          questions: {
            items: Array.from({ length: 3 }, (_, index) => ({
              question_id: String(index + 1),
              order: index + 1,
              text: `EQ anchor question ${index + 1}`,
              options: [],
            })),
          },
          meta: {
            option_anchors: [
              { code: "A", label: "Strongly Disagree" },
              { code: "B", label: "Disagree" },
              { code: "C", label: "Neutral" },
              { code: "D", label: "Agree" },
              { code: "E", label: "Strongly Agree" },
            ],
          },
        }),
      });
    });
  }

  await page.route("**/api/v0.3/attempts/start", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        attempt_id: attemptId,
        scale_code: "EQ_60",
      }),
    });
  });

  await page.route("**/api/v0.3/attempts/submit", async (route) => {
    expect(route.request().postDataJSON()).toMatchObject({
      attempt_id: attemptId,
      answers: [1, 2, 3].map((id) => ({ question_id: String(id), code: "E" })),
    });
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        attempt_id: attemptId,
      }),
    });
  });

  await page.route(reportRoutePattern(attemptId), async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(eqV5ReportResponse(standardEqFixture as EqV5Fixture)),
    });
  });

  await page.goto("/en/tests/eq-test-emotional-intelligence-assessment/take?force_new_attempt=1");
  await expect(page.getByRole("radio", { name: "Strongly Disagree" })).toBeVisible();
  for (let index = 1; index < 3; index += 1) {
    await expect(page.getByRole("heading", { name: `EQ anchor question ${index}` })).toBeVisible();
    await page.getByRole("radio", { name: "Strongly Agree" }).click();
    await expect(page.getByRole("heading", { name: `EQ anchor question ${index + 1}` })).toBeVisible();
  }

  await clickLastOptionAndWaitForSubmitAndUrl({
    page,
    option: page.getByRole("radio", { name: "Strongly Agree" }),
    targetUrl: new RegExp(`/en/result/${attemptId}`),
  });
  await expect(page.getByTestId("eq-result-v5")).toBeVisible();
  await expect(
    page
      .getByTestId("eq-result-hero")
      .getByRole("heading", { name: "BACKEND_COPY[en:route.route_headline]" }),
  ).toBeVisible({
    timeout: 10000,
  });
  await expect(page.getByRole("heading", { name: "Evidence Snapshot" })).toBeVisible();
  await expect(
    page
      .getByTestId("eq-evidence-snapshot")
      .getByText("BACKEND_COPY[en:route.evidence_snapshot_label]"),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Interpretation Confidence" })).toBeVisible();
  await expect(page.getByText("Emotional Matrix")).toBeVisible();
  await expect(page.getByText("BACKEND_COPY[en:action.title]")).toBeVisible();
  await expect(page.getByTestId("eq-sjt-bridge")).toHaveCount(0);
  await expect(page.getByText(/Future Scenario Module|Planned, not available yet/i)).toHaveCount(0);
  await expect(page.getByText("Scientific Boundary")).toBeVisible();
  await page.getByRole("button", { name: "BACKEND_COPY[en:agent_entry.cta_label]", exact: true }).click();
  await expect(page.getByTestId("eq-agent-runtime-drawer")).toBeVisible();
  await expect(page.getByTestId("eq-agent-entry-ready")).toBeVisible();
  await expect(page.getByText("Start with one real situation from this report.")).toBeVisible();
  await expect(page.getByText(/cannot change scores, sections, or module status/i)).toBeVisible();
  const agentDrawer = page.getByTestId("eq-agent-runtime-drawer");
  await agentDrawer.getByTestId("eq-agent-runtime-message").fill("How should I use this result this week?");
  await agentDrawer.getByRole("button", { name: "Send" }).click();
  await expect(page.getByTestId("eq-agent-runtime-response")).toBeVisible();
  await expect(page.getByText("This answer stays inside the current report assets.")).toBeVisible();
  await expect(page.getByText("Use the selected evidence point.")).toBeVisible();
  await expect(page.getByText("eq.conversion.agent_entry")).toHaveCount(0);
  await expect(page.getByText(/Unlock|Purchase|SKU_EQ_60_FULL_299|EQ_60_FULL|blur_others|paywall/i)).toHaveCount(0);
  await expect(page.getByTestId("eq-agent-runtime-response")).not.toContainText(
    /profile:|quality_level:|focus:|bucket:/i
  );
  await expect(page.getByText(/contract_pattern|contract_mechanism|contract_career|eq60\.signal_signature\.v1/i)).toHaveCount(0);
});

test("EQ low-confidence report renders only cautious modules", async ({ page }) => {
  const attemptId = "eq-low-confidence-001";
  await mockTrack(page);
  await mockGuestToken(page, "fm_eq_low_confidence_token_123456");
  await mockAttemptLinkAnon(page);
  await mockScaleLookup(page);
  await mockEqV5ReportAccess(page, attemptId, lowConfidenceEqFixture as EqV5Fixture);

  await page.route(reportRoutePattern(attemptId), async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(eqV5ReportResponse(lowConfidenceEqFixture as EqV5Fixture)),
    });
  });

  await page.goto(`/en/result/${attemptId}`);
  await expect(page.getByTestId("eq-result-v5")).toBeVisible();
  await expect(page.getByText("Response quality conclusion")).toBeVisible();
  await expect(page.getByText("Retest guidance")).toBeVisible();
  await expect(page.getByText("Use boundary")).toBeVisible();
  await expect(page.getByTestId("eq-quality-banner")).toBeVisible();
  await expect(page.getByTestId("eq-action-prescription")).toBeVisible();
  await expect(page.getByTestId("eq-scientific-boundary")).toBeVisible();
  await expect(page.getByTestId("eq-save-share-related")).toBeVisible();
  await expect(page.getByText("BACKEND_COPY[en:quality.body]")).toBeVisible();
  await expect(page.getByText("SPEEDING")).toBeVisible();

  for (const testId of [
    "eq-evidence-snapshot",
    "eq-result-depth-modules",
    "eq-emotional-matrix",
    "eq-mechanism-explanation",
    "eq-scene-cluster",
    "eq-career-environment",
    "eq-sjt-bridge",
    "eq-cross-assessment-insights",
  ]) {
    await expect(page.getByTestId(testId)).toHaveCount(0);
  }
  await expect(page.getByRole("button", { name: /share/i })).toHaveCount(0);
  await expect(page.getByRole("button", { name: /ask assistant/i })).toHaveCount(0);
  await expect(page.getByTestId("eq-save-share-related").getByText(/Big Five|RIASEC|MBTI/)).toHaveCount(0);
});

test("EQ standard report renders backend-declared dimensions without derived tie prose", async ({ page }) => {
  const attemptId = "eq-four-way-tie-001";
  await mockTrack(page);
  await mockGuestToken(page, "fm_eq_four_way_tie_token_123456");
  await mockAttemptLinkAnon(page);
  await mockScaleLookup(page);
  await mockEqV5ReportAccess(page, attemptId, standardEqFixture as EqV5Fixture);

  await page.route(reportRoutePattern(attemptId), async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(eqV5ReportResponse(standardEqFixture as EqV5Fixture)),
    });
  });

  await page.goto(`/en/result/${attemptId}`);
  const evidence = page.getByTestId("eq-evidence-snapshot");
  await expect(evidence).toBeVisible();
  await expect(evidence.getByText("BACKEND_COPY[en:route.evidence_snapshot_label]")).toBeVisible();
  await expect(evidence.getByText("BACKEND_COPY[en:route.route_headline]")).toBeVisible();
  await expect(evidence).not.toContainText(/Four-way tie|No single practice focus/);
});

test("EQ Chinese result localizes technical labels on mobile and desktop viewports", async ({ page }) => {
  const attemptId = "eq-zh-mobile-001";
  await page.setViewportSize({ width: 390, height: 844 });
  await mockTrack(page);
  await mockGuestToken(page, "fm_eq_zh_mobile_token_123456");
  await mockAttemptLinkAnon(page);
  await mockScaleLookup(page);
  await mockEqV5ReportAccess(page, attemptId, standardEqZhFixture as EqV5Fixture);

  await page.route(reportRoutePattern(attemptId), async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(eqV5ReportResponse(standardEqZhFixture as EqV5Fixture)),
    });
  });

  await page.goto(`/zh/result/${attemptId}`);
  const result = page.getByTestId("eq-result-v5");
  await expect(result).toBeVisible();
  await expect(result.getByText("最小行动", { exact: true }).first()).toBeVisible();
  await expect(result.getByText("BACKEND_COPY[zh-CN:route.next_best_action]", { exact: true })).toBeVisible();
  const boundary = result.getByTestId("eq-scientific-boundary");
  await expect(boundary.getByText("参照状态", { exact: true })).toBeVisible();
  await expect(boundary).toContainText("阶段性参照");
  await expect(result.getByText("计分版本", { exact: true })).toBeVisible();
  await expect(result.getByText("内容版本", { exact: true })).toBeVisible();
  await expect(result.getByRole("heading", { name: "BACKEND_COPY[zh-CN:route.route_headline]", exact: true })).toBeVisible();
  await expect(result).not.toContainText(
    /CORE INSIGHT HERO|EVIDENCE SNAPSHOT|REALITY TRANSLATION|Key Finding|Supporting Scores|Situation Review|Next Practice Focus|proficient|foundational|stable|integrated|preliminary|planned|SPEEDING|INCONSISTENT|LONGSTRING|EXTREME_RESPONSE_BIAS|NEUTRAL_RESPONSE_BIAS/
  );
  await expect(page.getByTestId("eq-sjt-bridge")).toHaveCount(0);
  await expect(page.getByText(/未来情境判断模块|计划中，暂未开放/)).toHaveCount(0);

  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(
    result.getByRole("heading", { name: "BACKEND_COPY[zh-CN:route.route_headline]" })
  ).toBeVisible();
  await expect(result.getByTestId("eq-evidence-snapshot")).toBeVisible();
  await expect(result.getByTestId("eq-scientific-boundary")).toBeVisible();
  await expect(page.getByTestId("eq-sjt-bridge")).toHaveCount(0);
});

for (const graphicKind of ["svg", "image"] as const) {
test(`IQ renders stem prompt/svg and submits with visual options (${graphicKind})`, async ({ page }) => {
  const attemptId = "iq-stem-flow-001";
  let submitCalls = 0;
  const iqQuestion = {
    question_id: "MATRIX_Q01",
    order: 1,
    text: null,
    stem: {
      prompt_en: "Which option fits?",
      prompt_zh: "哪个选项适合？",
      svg: {
        view_box: "0 0 120 80",
        paths: [{ d: "M 5 5 L 115 5 L 115 75 L 5 75 Z", fill: "#f8fafc" }],
      },
    },
    options: graphicKind === "image" ? Array.from({ length: 6 }, (_, index) => ({
      code: String.fromCharCode(65 + index),
      image: { src: `/iq-mobile-option-${index}.svg`, width: 300, height: 148, alt: `Synthetic option ${index + 1}` },
    })) : [
      {
        code: "A",
        svg: {
          view_box: "0 0 20 20",
          paths: [{ d: "M 2 2 L 18 2 L 18 18 L 2 18 Z", fill: "#0f172a" }],
        },
      },
      {
        code: "B",
        svg: {
          view_box: "0 0 20 20",
          paths: [{ d: "M 2 10 L 18 10", stroke: "#0f172a", stroke_width: 2 }],
        },
      },
    ],
  };
  if (graphicKind === "image") {
    await page.route("**/iq-mobile-option-*.svg", (route) => route.fulfill({
      status: 200,
      contentType: "image/svg+xml",
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="148" viewBox="0 0 300 148"><rect x="5" y="5" width="290" height="138" fill="#235a47"/></svg>',
    }));
  }
  await mockTrack(page);
  await mockGuestToken(page, "fm_iq_stem_token_123456");
  await mockAttemptLinkAnon(page);
  await mockScaleLookup(page);
  await mockReadyReportAccess(page, attemptId);

  for (const scaleCode of ["IQ_RAVEN", "IQ_INTELLIGENCE_QUOTIENT"]) {
    await page.route(`**/api/v0.3/scales/${scaleCode}/questions*`, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          ok: true,
          scale_code: "IQ_RAVEN",
          questions: {
            items: [iqQuestion],
          },
        }),
      });
    });
  }

  await page.route("**/api/v0.3/attempts/start", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        attempt_id: attemptId,
        scale_code: "IQ_INTELLIGENCE_QUOTIENT",
        question_count: 1,
      }),
    });
  });

  await page.route(new RegExp(`/api/v0\\.3/attempts/${escapeRegExp(attemptId)}/questions(?:\\?.*)?$`), async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        schema_version: "fm.iq.question_delivery.v1",
        attempt_id: attemptId,
        scale_code: "IQ_INTELLIGENCE_QUOTIENT",
        scale_code_legacy: "IQ_RAVEN",
        bank_id: "IQ_MIXED_52",
        form_code: "IQ_MIXED_52",
        question_count: 1,
        delivery: {
          mode: "current_question",
          index: 0,
          window_size: 1,
          has_previous: false,
          has_next: false,
        },
        questions: {
          schema: "fm.iq.owner_image_bank.items.public.v1",
          items: [iqQuestion],
        },
        meta: {
          source: "attempt_bound_owner_bank",
          public_payload: true,
        },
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

  await page.route(reportRoutePattern(attemptId), async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        locked: false,
        variant: "full",
        scale_code: "IQ_INTELLIGENCE_QUOTIENT",
        report: {
          schema_version: "iq.report.v1",
          scale_code: "IQ_INTELLIGENCE_QUOTIENT",
          summary: { raw_score: 1, question_count: 1 },
          scoring: { status: "scored" },
          duration_ms: 1000,
        },
      }),
    });
  });

  for (const locale of ["zh", "en"] as const) {
    await page.goto(`/${locale}/tests/iq-test-intelligence-quotient-assessment/take`);
    await expect(page.getByRole("heading", { name: /Which option fits\?|哪个选项适合？/ })).toBeVisible();
    for (const viewport of [{ width: 320, height: 568 }, { width: 390, height: 844 }]) {
      await page.setViewportSize(viewport);
      const board = page.getByTestId("iq-option-board-visual");
      await expect(board).toBeVisible();
      const options = board.getByRole("radio");
      if (graphicKind === "image") {
        await expect(board.locator("img")).toHaveCount(6);
        await expect.poll(() => board.locator("img").evaluateAll((images) => images.every((image) => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0))).toBe(true);
      }
      // The Chinese stable shell uses three equal columns with an 8px gap and square choices
      // capped at 15svh. Assert the entire grid and the clickable surface.
      await expect(options).toHaveCount(graphicKind === "image" ? 6 : 2);
      await expect.poll(() => board.evaluate(el => getComputedStyle(el).gridTemplateColumns.split(" ").length)).toBe(locale === "zh" ? 3 : 2);
      const grid = (await board.boundingBox())!;
      const cellWidth = (grid.width - 16) / 3;
      const cellHeight = Math.min(cellWidth, viewport.height * 0.15);
      const border = 1; // The radio fills the interior of its bordered choice.
      for (const [index, option] of (await options.all()).entries()) {
        const buttonBounds = await option.boundingBox();
        const graphic = option.locator("..").locator("svg, img");
        await expect(graphic).toHaveCount(1);
        const graphicBounds = await graphic.boundingBox();
        expect(buttonBounds).not.toBeNull();
        expect(graphicBounds).not.toBeNull();
        if (locale === "zh") {
          expect(Math.abs(buttonBounds!.x - grid.x - border - (index % 3) * (cellWidth + 8))).toBeLessThanOrEqual(1);
          expect(Math.abs(buttonBounds!.y - grid.y - border - Math.floor(index / 3) * (cellHeight + 8))).toBeLessThanOrEqual(1);
          expect(Math.abs(buttonBounds!.width + 2 * border - cellWidth)).toBeLessThanOrEqual(1);
          expect(Math.abs(buttonBounds!.height + 2 * border - cellHeight)).toBeLessThanOrEqual(1);
        } else {
          // English uses two columns and a 5.25rem minimum content height
          // at both mobile widths. The hit area must fill the tile.
          const columnWidth = (grid.width - 8) / 2;
          const rowCount = graphicKind === "image" ? 3 : 1;
          const rowHeight = (grid.height - (rowCount - 1) * 8) / rowCount;
          expect(buttonBounds!.height).toBeGreaterThanOrEqual(5.25 * 16);
          expect(Math.abs(buttonBounds!.width + 2 * border - columnWidth)).toBeLessThanOrEqual(1);
          expect(Math.abs(buttonBounds!.height + 2 * border - rowHeight)).toBeLessThanOrEqual(1);
          expect(Math.abs(buttonBounds!.x - grid.x - border - index % 2 * (columnWidth + 8))).toBeLessThanOrEqual(1);
          expect(Math.abs(buttonBounds!.y - grid.y - border - Math.floor(index / 2) * (rowHeight + 8))).toBeLessThanOrEqual(1);
        }
        expect(graphicBounds!.y).toBeGreaterThanOrEqual(buttonBounds!.y - 1);
        expect(graphicBounds!.y + graphicBounds!.height).toBeLessThanOrEqual(buttonBounds!.y + buttonBounds!.height + 1);
        expect(graphicBounds!.x).toBeGreaterThanOrEqual(buttonBounds!.x - 1);
        expect(graphicBounds!.x + graphicBounds!.width).toBeLessThanOrEqual(buttonBounds!.x + buttonBounds!.width + 1);
        await expect(option).toHaveAttribute("aria-checked", "false");
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width + 1);
      await options.first().focus();
      await page.keyboard.press("Tab");
      await expect(options.nth(1)).toBeFocused();
      await expect(options.nth(1)).toHaveAttribute("aria-checked", "false");
      expect(submitCalls).toBe(0);
    }
  }
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/en/tests/iq-test-intelligence-quotient-assessment/take");
  await expect(page.getByRole("heading", { name: /Which option fits\?|哪个选项适合？/ })).toBeVisible();
  await expect(page.getByTestId("iq-stem-svg").first()).toBeVisible();
  await expect(page.getByRole("button", { name: "Submit answers" })).toBeDisabled();

  expect(submitCalls).toBe(0);
  const [submitResponse] = await Promise.all([
    page.waitForResponse(response => response.url().includes("/api/v0.3/attempts/submit")),
    page.waitForURL(new RegExp(`/en/result/${attemptId}`)),
    page.getByTestId("iq-option-board-visual").getByRole("radio").first().click(),
  ]);
  expect(submitResponse.request().postDataJSON()).toMatchObject({
    attempt_id: attemptId,
    answers: [{ question_id: "MATRIX_Q01", code: "A" }],
  });
  expect(submitCalls).toBe(1);
  expect(submitResponse.status()).toBe(200);
  // Preserve the result reader's ten-second ready hold.
  await expect(page.getByTestId("iq-result-shell")).toBeVisible({ timeout: 20000 });
  await expect(page.getByTestId("iq-result-shell")).toContainText("This result does not include an IQ reference score.");
  await expect(page.getByTestId("iq-correct-count")).toContainText("1/1");
  await expect(page.getByTestId("iq-accuracy")).toContainText("100%");
});
}

test("result page falls back to attempts/{id}/result when report is unavailable", async ({ page }) => {
  const attemptId = "result-fallback-001";
  await mockTrack(page);
  await mockScaleLookup(page);
  await mockAttemptLinkAnon(page);
  await page.route("**/api/v0.3/auth/guest", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        fm_token: "fm_result_fallback_token_123456",
      }),
    });
  });

  let reportCalls = 0;
  await mockReadyReportAccess(page, attemptId);

  await page.route(reportRoutePattern(attemptId), async (route) => {
    reportCalls += 1;
    await route.fulfill({
      status: 404,
      contentType: "application/json",
      body: JSON.stringify({
        ok: false,
        error_code: "RESOURCE_NOT_FOUND",
        message: "Report snapshot missing",
      }),
    });
  });

  let resultCalls = 0;
  await page.route(`**/api/v0.3/attempts/${attemptId}/result*`, async (route) => {
    resultCalls += 1;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        result: {
          type_code: "EQ_HIGH",
          summary: "Fallback summary available.",
          dimensions: [{ code: "self_awareness", score: 0.82 }],
        },
        meta: {
          scale_code: "EQ_60",
        },
      }),
    });
  });

  await page.goto(`/en/result/${attemptId}`);
  await expect.poll(() => reportCalls).toBeGreaterThan(0);
  await expect.poll(() => resultCalls).toBeGreaterThan(0);
  await expect(page.getByText("Fallback summary available.")).toBeVisible();
});

test("result page keeps generating state isolated even when offers are already available", async ({ page }) => {
  const attemptId = "result-generating-offer-001";
  await mockTrack(page);
  await mockScaleLookup(page);
  await mockAttemptLinkAnon(page);
  await page.route("**/api/v0.3/auth/guest", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        fm_token: "fm_generating_offer_token_123456",
      }),
    });
  });

  await page.route(reportAccessRoutePattern(attemptId), async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        attempt_id: attemptId,
        access_state: "ready",
        report_state: "pending",
        pdf_state: "unavailable",
        locked: true,
        generating: true,
        retry_after: 30,
        variant: "free",
        quality: { level: "B" },
        offers: [
          {
            sku: "IQ_FULL",
            title: "IQ Full",
            amount_cents: 1299,
            currency: "USD",
            formatted_price: "$12.99",
            order_no: "ord_iq_001",
          },
        ],
        report: {
          scale_code: "IQ_RAVEN",
          sections: [
            {
              key: "summary",
              title: "Summary",
              access_level: "free",
              blocks: [{ kind: "paragraph", body: "Generating..." }],
            },
          ],
        },
      }),
    });
  });

  await page.goto(`/en/result/${attemptId}`);
  await expect(page.getByText(/Generating your assessment result|Your result is still generating/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Unlock now" })).toHaveCount(0);
});

test("quiz submit retries once after 401 with bootstrap token precheck", async ({ page }) => {
  const attemptId = "quiz-auth-retry-001";
  await mockTrack(page);
  await mockScaleLookup(page);
  await mockAttemptLinkAnon(page);
  await mockReadyReportAccess(page, attemptId);
  await mockInviteUnlockProgress(page, attemptId);

  await page.route("**/api/v0.3/scales/MBTI/questions*", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        scale_code: "MBTI",
        questions: {
          items: Array.from({ length: 11 }, (_, index) => ({
            question_id: String(index + 1),
            order: index + 1,
            text: `MBTI retry question ${index + 1}`,
            options: [
              { code: "A", text: "Strongly disagree" },
              { code: "B", text: "Disagree" },
              { code: "C", text: "Neutral" },
              { code: "D", text: "Agree" },
              { code: "E", text: "Strongly agree" },
            ],
          })),
        },
      }),
    });
  });

  let startCalls = 0;
  await page.route("**/api/v0.3/attempts/start", async (route) => {
    startCalls += 1;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        attempt_id: attemptId,
        scale_code: "MBTI",
      }),
    });
  });

  let submitCalls = 0;
  await page.route("**/api/v0.3/attempts/submit", async (route) => {
    submitCalls += 1;
    if (submitCalls === 1) {
      await route.fulfill({
        status: 401,
        contentType: "application/json",
        body: JSON.stringify({
          ok: false,
          error_code: "UNAUTHENTICATED",
          message: "Missing or invalid fm_token.",
        }),
      });
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        attempt_id: attemptId,
      }),
    });
  });

  let guestTokenCalls = 0;
  await page.route("**/api/v0.3/auth/guest", async (route) => {
    guestTokenCalls += 1;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        fm_token: "fm_guest_retry_token_123456",
      }),
    });
  });

  await page.route(reportRoutePattern(attemptId), async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(applyMbtiPhase2Fixture(structuredClone(reportReadyMbtiProjectionFixture) as ReportResponse)),
    });
  });

  await page.goto("/en/tests/mbti-personality-test-16-personality-types/take?force_new_attempt=1");
  await expect(page.getByRole("radio", { name: "Strongly agree" })).toBeVisible();
  await page.waitForTimeout(250);

  for (let index = 1; index <= 10; index += 1) {
    await expect(page.getByRole("heading", { name: `MBTI retry question ${index}` })).toBeVisible();
    await page.getByRole("radio", { name: "Strongly agree" }).click();
    if (index === 1) {
      await expect.poll(() => startCalls).toBeGreaterThan(0);
    }
    await page.waitForTimeout(320);
  }

  await expect(page.getByRole("heading", { name: "MBTI retry question 11" })).toBeVisible();
  await clickLastOptionAndWaitForSubmitAndUrl({
    page,
    option: page.getByRole("radio", { name: "Strongly agree" }),
    targetUrl: new RegExp(`/en/result/${attemptId}`),
    timeoutMs: 30000,
  });
  await expect(page).toHaveURL(new RegExp(`/en/result/${attemptId}`), { timeout: 30000 });
  await expect(page.getByTestId("mbti-result-shell")).toHaveAttribute("data-result-content-version", "editorial-v1", { timeout: 25000 });
  expect(submitCalls).toBe(2);
  expect(guestTokenCalls).toBeGreaterThanOrEqual(2);
});

test("clinical questions request retries once after 401 with bootstrap token precheck", async ({ page }) => {
  await mockTrack(page);
  await mockScaleLookup(page);

  const initialToken = "fm_clinical_retry_test_initial";
  const refreshedToken = "fm_clinical_retry_test_refreshed";
  await page.addInitScript(token => localStorage.setItem("fm_auth_token", token), initialToken);

  let questionCalls = 0;
  const questionTokens: string[] = [];
  let rejectedFirstRequest = false;
  await page.route("**/api/v0.3/scales/SDS_20/questions*", async (route) => {
    const requestNumber = ++questionCalls;
    questionTokens[requestNumber - 1] = await route.request().headerValue("authorization") ?? "";
    if (requestNumber === 1) {
      rejectedFirstRequest = true;
      await route.fulfill({
        status: 401,
        contentType: "application/json",
        body: JSON.stringify({
          ok: false,
          error_code: "UNAUTHENTICATED",
          message: "Missing or invalid fm_token.",
        }),
      });
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        scale_code: "SDS_20",
        questions: {
          items: [
            {
              question_id: "1",
              order: 1,
              text: "I feel down-hearted and blue.",
              direction: 1,
            },
          ],
        },
        options: {
          format: ["Rarely", "Sometimes", "Often", "Always"],
        },
        meta: {
          consent: {
            required: true,
            version: "SDS20_CONSENT_v1",
            text: "Please review and accept informed consent.",
          },
        },
      }),
    });
  });

  let guestTokenCalls = 0;
  await page.route("**/api/v0.3/auth/guest", async (route) => {
    guestTokenCalls += 1;
    const token = rejectedFirstRequest ? refreshedToken : initialToken;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        fm_token: token,
      }),
    });
  });

  await page.goto("/en/tests/depression-screening-test-standard-edition/take");
  await expect(page.getByText("Please review and accept informed consent.")).toBeVisible();
  // A replayed development effect can show consent before the 401 retry completes.
  expect(questionTokens[0] === `Bearer ${initialToken}`).toBe(true);
  await expect.poll(() => questionTokens.slice(1).includes(`Bearer ${refreshedToken}`), {
    message: "The questions retry uses a guest token issued after the 401",
  }).toBe(true);
  expect(questionCalls).toBeGreaterThanOrEqual(2);
  expect(questionCalls).toBeLessThanOrEqual(3);
  expect(guestTokenCalls).toBeGreaterThanOrEqual(2);
  expect(guestTokenCalls).toBeLessThanOrEqual(3);
});
