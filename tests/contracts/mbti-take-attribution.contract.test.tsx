import type { ReactNode } from "react";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import QuizTakeClient from "@/app/(localized)/[locale]/tests/[slug]/take/QuizTakeClient";
import { ApiError } from "@/lib/api-client";

type ChildrenProps = {
  children?: ReactNode;
};

const hoisted = vi.hoisted(() => ({
  pathname: "/en/tests/mbti-personality-test-16-personality-types/take",
  search: "share_id=share-123&compare_invite_id=invite-456&invite_code=iul_test_001&share_click_id=click-123&entrypoint=share_compare_invite&entry_surface=mbti_personality_detail&source_page_type=personality_detail&target_action=start_mbti_test_primary&test_slug=mbti-personality-test-16-personality-types&referrer=https%3A%2F%2Fexample.com%2Fen%2Fshare%2Fshare-123&landing_path=%2Fen%2Fshare%2Fshare-123&utm_source=wechat&utm_medium=organic&utm_campaign=pr07b&utm_term=friends&utm_content=hero&compare_intent=true",
  routerPush: vi.fn(),
  routerReplace: vi.fn(),
  fetchScaleQuestions: vi.fn(),
  startAttempt: vi.fn(),
  submitAttempt: vi.fn(),
  recoverStaleAttemptSubmit: vi.fn(),
  trackEvent: vi.fn(),
  trackObservableFunnelEvent: vi.fn(),
  captureError: vi.fn(),
  classifyApiError: vi.fn(() => ({
    statusGroup: "5xx",
    statusCode: 500,
    errorCode: "TEST_ERROR",
  })),
  ensureFmTokenReady: vi.fn(async () => "existing" as const),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => hoisted.pathname,
  useSearchParams: () => new URLSearchParams(hoisted.search),
  useRouter: () => ({
    push: hoisted.routerPush,
    replace: hoisted.routerReplace,
  }),
}));

vi.mock("@/components/quiz/QuizShell", () => ({
  QuizShell: ({ children }: ChildrenProps) => <div>{children}</div>,
}));

vi.mock("@/components/quiz/QuizTakeHeaderV2", () => ({
  QuizTakeHeaderV2: () => <div data-testid="quiz-header">header</div>,
}));

vi.mock("@/components/quiz/iq/IqOptionBoard", () => ({
  IqOptionBoard: () => <div>iq-board</div>,
}));

vi.mock("@/components/quiz/iq/IqStemSvg", () => ({
  IqStemSvg: () => null,
}));

vi.mock("@/components/quiz/immersive/AdaptiveOptionGroup", () => ({
  AdaptiveOptionGroup: ({ onChange }: { onChange: (code: string) => void }) => (
    <button type="button" onClick={() => onChange("OPT_A")}>
      Choose option
    </button>
  ),
}));

vi.mock("@/components/quiz/immersive/ImmersiveTakeLayout", () => ({
  ImmersiveTakeLayout: ({ children, footerSlot, headerSlot }: { children?: ReactNode; footerSlot?: ReactNode; headerSlot?: ReactNode }) => (
    <div>
      {headerSlot}
      {children}
      {footerSlot}
    </div>
  ),
}));

vi.mock("@/components/quiz/immersive/SubmitPhaseOverlay", () => ({
  SubmitPhaseOverlay: () => null,
}));

vi.mock("@/components/quiz/immersive/V2LikertScale", () => ({
  V2LikertScale: ({ onChange }: { onChange: (code: string) => void }) => (
    <button type="button" onClick={() => onChange("OPT_A")}>
      Choose option
    </button>
  ),
}));

vi.mock("@/components/quiz/immersive/useAutoAdvanceFlow", () => ({
  useAutoAdvanceFlow: ({ onLast }: { onLast: (context?: { questionId: string; code: string }) => Promise<string | null> | void }) => ({
    transitionDirection: "forward",
    isTransitioning: false,
    selectAndAdvance: (
      applySelection: () => void,
      context?: { questionId: string; code: string }
    ) => {
      applySelection();
      void onLast(context);
    },
    goPrevious: () => undefined,
    goNext: () => undefined,
    cancelPending: () => undefined,
  }),
}));

vi.mock("@/components/quiz/StaleDraftResetPrompt", () => ({
  StaleDraftResetPrompt: ({ message }: { message: string }) => <div>{message}</div>,
}));

vi.mock("@/lib/anon", () => ({
  getOrCreateAnonId: () => "anon_take_test",
  readPendingAnonLinkAttempts: () => [],
  queuePendingAnonLinkAttempt: () => undefined,
}));

vi.mock("@/lib/auth/authRetry", () => ({
  ensureFmTokenReady: hoisted.ensureFmTokenReady,
  runWithGuestTokenRetry: async ({ runner }: { runner: () => Promise<unknown> }) => runner(),
}));

vi.mock("@/lib/auth/fmToken", () => ({
  isGuestTokenEndpointMissingError: () => false,
  isGuestTokenRequestError: () => false,
  setFmToken: () => undefined,
}));

vi.mock("@/lib/api/v0_3", async () => {
  const actual = await vi.importActual<typeof import("@/lib/api/v0_3")>("@/lib/api/v0_3");

  return {
    ...actual,
    fetchScaleQuestions: hoisted.fetchScaleQuestions,
    startAttempt: hoisted.startAttempt,
    submitAttempt: hoisted.submitAttempt,
    linkAnonAttemptsOnceOnLoginSuccess: vi.fn(),
    shouldLinkAnonAttemptsOnLoginSuccess: vi.fn(() => false),
  };
});

vi.mock("@/lib/analytics", () => ({
  trackEvent: hoisted.trackEvent,
  trackObservableFunnelEvent: hoisted.trackObservableFunnelEvent,
}));

vi.mock("@/lib/i18n/getDict", () => ({
  getDictSync: () => ({
    header: {
      brand: "FAP",
      completedPrefix: "Completed",
      completedSuffix: "",
    },
    common: {
      minutes_unit: "min",
    },
    quiz: {
      estimatedTimeLabel: "Estimated time",
      answerTip: "Pick the option that fits best.",
      milestoneHints: [],
      immersive: {
        backToDetails: "Back to details",
        previous: "Previous",
        submitRetry: "Retry submit",
        noOptions: "No options",
        submitPhases: ["Saving", "Analyzing", "Generating"],
      },
      iq: {
        pickPrompt: "Pick one",
        submit: "Submit",
        next: "Next",
        selectHint: "Select one",
      },
    },
  }),
}));

vi.mock("@/lib/observability/httpError", () => ({
  classifyApiError: hoisted.classifyApiError,
}));

vi.mock("@/lib/observability/sentry", () => ({
  captureError: hoisted.captureError,
}));

vi.mock("@/lib/quiz/normalizeQuestions", () => ({
  normalizeQuizQuestions: ({ items }: { items: {question_id: string}[] }) => items.length > 1
    ? items.map((item, i) => ({
      id: item.question_id, title: "Question " + (i + 1),
      options: ["OPT_A", "B", "C", "D", "E"].map(id => ({ id, text: id })),
    }))
    : [
    {
      id: "q1",
      title: "Question 1",
      options: [
        { id: "OPT_A", text: "Option A" },
      ],
    },
  ],
}));

vi.mock("@/lib/quiz/uxFlags", () => ({
  isImmersiveSingleFlowEnabled: () => false,
}));

vi.mock("@/lib/attempt/resolveResultAttemptId", () => ({
  resolveResultAttemptId: (
    response: { attempt_id?: string },
    fallbackAttemptId: string
  ) => response.attempt_id ?? fallbackAttemptId,
}));

vi.mock("@/lib/attempt/staleAttempt", () => ({
  createTakeFlowController: () => ({
    beginRun: () => 1,
    isActive: () => true,
    cancelCurrentRun: () => undefined,
    schedule: (callback: () => void) => {
      callback();
      return 0;
    },
    wait: async () => true,
    dispose: () => undefined,
  }),
  recoverStaleAttemptSubmit: hoisted.recoverStaleAttemptSubmit,
  resolveStaleDraftResetMessage: () => "Draft reset required.",
  shouldBlockInvalidDraftOnTakePage: () => false,
}));

function buildQuestionResponse() {
  return {
    ok: true,
    scale_code: "MBTI",
    questions: {
      items: [
        {
          question_id: "q1",
          order: 1,
          text: "Question 1",
          options: [{ code: "OPT_A", text: "Option A" }],
        },
      ],
    },
  };
}

function renderClient(formCode?: string) {
  return render(
    <QuizTakeClient
      slug="mbti-personality-test-16-personality-types"
      testTitle="MBTI"
      scaleCode="MBTI"
      formCode={formCode}
      estimatedMinutes={8}
      questionCount={1}
    />
  );
}

async function waitForQuestion() {
  await waitFor(() => {
    expect(screen.getByText("Question 1")).toBeInTheDocument();
  });
}

async function submitSingleQuestion() {
  await waitForQuestion();
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: "Choose option" }));
  });
}

describe("MBTI take attribution contract", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
    hoisted.pathname = "/en/tests/mbti-personality-test-16-personality-types/take";
    hoisted.search = "share_id=share-123&compare_invite_id=invite-456&invite_code=iul_test_001&share_click_id=click-123&entrypoint=share_compare_invite&entry_surface=mbti_personality_detail&source_page_type=personality_detail&target_action=start_mbti_test_primary&test_slug=mbti-personality-test-16-personality-types&referrer=https%3A%2F%2Fexample.com%2Fen%2Fshare%2Fshare-123&landing_path=%2Fen%2Fshare%2Fshare-123&utm_source=wechat&utm_medium=organic&utm_campaign=pr07b&utm_term=friends&utm_content=hero&compare_intent=true";
    hoisted.fetchScaleQuestions.mockResolvedValue(buildQuestionResponse());
    hoisted.startAttempt.mockResolvedValue({
      ok: true,
      attempt_id: "attempt-start-123",
      scale_code: "MBTI",
    });
    hoisted.submitAttempt.mockResolvedValue({
      ok: true,
      attempt_id: "attempt-result-123",
    });
    hoisted.recoverStaleAttemptSubmit.mockResolvedValue({
      kind: "not_recoverable",
    });
    hoisted.ensureFmTokenReady.mockResolvedValue("existing");
  });

  it("reads attribution from query and attaches it to startAttempt", async () => {
    renderClient();

    await waitFor(() => {
      expect(hoisted.fetchScaleQuestions).toHaveBeenCalledWith({
        scaleCode: "MBTI",
        formCode: "mbti_144",
        anonId: "anon_take_test",
        locale: "en",
      });
    });

    await submitSingleQuestion();

    await waitFor(() => {
      expect(hoisted.startAttempt).toHaveBeenCalledWith({
        scaleCode: "MBTI",
        formCode: "mbti_144",
        anonId: "anon_take_test",
        locale: "en",
        meta: {
          entry_surface: "mbti_personality_detail",
          source_page_type: "personality_detail",
          target_action: "start_mbti_test_primary",
          test_slug: "mbti-personality-test-16-personality-types",
          landing_path: "/en/share/share-123",
        },
        share_id: "share-123",
        compare_invite_id: "invite-456",
        invite_unlock_code: "iul_test_001",
        share_click_id: "click-123",
        entrypoint: "share_compare_invite",
        referrer: "private_route:share",
        landing_path: "private_route:share",
        utm: {
          source: "wechat",
          medium: "organic",
          campaign: "pr07b",
          term: "friends",
          content: "hero",
        },
      });
    });
  });

  it("loads questions after guest auth bootstrap without starting an attempt", async () => {
    renderClient();

    await waitFor(() => {
      expect(hoisted.fetchScaleQuestions).toHaveBeenCalledWith({
        scaleCode: "MBTI",
        formCode: "mbti_144",
        anonId: "anon_take_test",
        locale: "en",
      });
    });

    expect(hoisted.ensureFmTokenReady).toHaveBeenCalledWith({
      anonId: "anon_take_test",
      locale: "en",
    });
    expect(hoisted.startAttempt).not.toHaveBeenCalled();
  });

  it("clears URL auth parameters while preserving safe quiz attribution", async () => {
    hoisted.search = "share_id=share-123&token=fm_query_token&fm_token=fm_query_other&auth=Bearer%20query&utm_source=wechat&compare_intent=true";

    renderClient();

    await waitFor(() => {
      expect(hoisted.routerReplace).toHaveBeenCalledWith(
        "/en/tests/mbti-personality-test-16-personality-types/take?share_id=share-123&utm_source=wechat&compare_intent=true",
        { scroll: false }
      );
    });

    await submitSingleQuestion();

    await waitFor(() => {
      expect(hoisted.startAttempt).toHaveBeenCalled();
    });

    const payload = hoisted.startAttempt.mock.calls[0]?.[0] as Record<string, unknown>;
    expect(payload).toMatchObject({
      scaleCode: "MBTI",
      formCode: "mbti_144",
      anonId: "anon_take_test",
      share_id: "share-123",
      utm: {
        source: "wechat",
        medium: null,
        campaign: null,
        term: null,
        content: null,
      },
    });
    expect(payload).not.toHaveProperty("token");
    expect(payload).not.toHaveProperty("fm_token");
    expect(payload).not.toHaveProperty("auth");
  });

  it("offers 36 without opening a new attempt from a retired link", async () => {
    renderClient("mbti_93");
    expect(await screen.findByRole("link", {name: /36-question/})).toHaveAttribute("href", expect.stringContaining("?form=mbti_36"));
    expect(hoisted.fetchScaleQuestions).not.toHaveBeenCalled();
    expect(hoisted.startAttempt).not.toHaveBeenCalled();
  });

  it.each([36, 93])("recovers a %i-item draft saved before start returned", async (count) => {
    const formCode = "mbti_" + count;
    const slug = "mbti-personality-test-16-personality-types";
    const anonId = "anon_take_test";
    const state = { slug, anonId, formCode, answers: { q1: "OPT_A" }, currentIndex: 1, lastSavedAt: Date.now() };
    window.localStorage.setItem("fm_quiz_v4_" + slug + "_" + anonId + "_" + formCode,
      JSON.stringify({version: 4, state: {version: 4, state}}));
    hoisted.fetchScaleQuestions.mockResolvedValueOnce({
      ...buildQuestionResponse(), form_code: formCode,
      questions: { items: Array.from({length: count}, (_, i) => ({question_id: "q" + (i+1), order: i+1})) },
    });
    renderClient(formCode);
    await waitFor(() => expect(hoisted.startAttempt).toHaveBeenCalledTimes(1));
    expect(hoisted.startAttempt).toHaveBeenCalledWith(expect.objectContaining({ formCode, anonId }));
    const meta = hoisted.startAttempt.mock.calls[0][0].meta;
    if (count === 93) expect(meta.mbti_legacy_answered_count).toBe(1);
    else expect(meta).not.toHaveProperty("mbti_legacy_answered_count");
    for (let i = 2; i <= count; i++) {
      await screen.findByText("Question " + i);
      await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Choose option" })); });
    }
    await waitFor(() => expect(hoisted.submitAttempt).toHaveBeenCalledTimes(1));
    expect(hoisted.submitAttempt.mock.calls[0][0].answers).toHaveLength(count);
    expect(hoisted.startAttempt).toHaveBeenCalledTimes(1);
  }, 20000);

  it("uses the explicit mbti_36 form when loading questions and starting the attempt", async () => {
    hoisted.fetchScaleQuestions.mockResolvedValueOnce({
      ...buildQuestionResponse(), form_code: "mbti_36",
      questions: {items: Array.from({length:36}, (_, i) => ({question_id:"q"+(i+1), order:i+1}))},
    });
    renderClient("mbti_36");

    await waitFor(() => {
      expect(hoisted.fetchScaleQuestions).toHaveBeenCalledWith({
        scaleCode: "MBTI",
        formCode: "mbti_36",
        anonId: "anon_take_test",
        locale: "en",
      });
    });

    await submitSingleQuestion();

    await waitFor(() => {
      expect(hoisted.startAttempt).toHaveBeenCalledWith(expect.objectContaining({
        scaleCode: "MBTI",
        formCode: "mbti_36",
        anonId: "anon_take_test",
        locale: "en",
      }));
    });
  });

  it("emits start_attempt tracking with entry attribution from query params", async () => {
    renderClient();
    await submitSingleQuestion();

    await waitFor(() => {
      expect(hoisted.trackObservableFunnelEvent).toHaveBeenCalledWith(
        "start_attempt",
        expect.objectContaining({
          slug: "mbti-personality-test-16-personality-types",
          scale_code: "MBTI",
          test_slug: "mbti-personality-test-16-personality-types",
          attempt_id: "attempt-start-123",
          form_code: "mbti_144",
          entry_surface: "mbti_personality_detail",
          source_page_type: "personality_detail",
          target_action: "start_mbti_test_primary",
          landing_path: "/en/share/share-123",
          locale: "en",
        })
      );
    });
  });

  it("attaches attribution to submitAttempt and redirects MBTI compare submissions to the compare page", async () => {
    renderClient();

    await submitSingleQuestion();

    await waitFor(() => {
      expect(hoisted.submitAttempt).toHaveBeenCalledWith({
        attemptId: "attempt-start-123",
        answers: [
          {
            question_id: "q1",
            code: "OPT_A",
          },
        ],
        durationMs: expect.any(Number),
        anonId: "anon_take_test",
        share_id: "share-123",
        compare_invite_id: "invite-456",
        invite_unlock_code: "iul_test_001",
        share_click_id: "click-123",
        entrypoint: "share_compare_invite",
        referrer: "private_route:share",
        landing_path: "private_route:share",
        utm: {
          source: "wechat",
          medium: "organic",
          campaign: "pr07b",
          term: "friends",
          content: "hero",
        },
      });
    });

    await waitFor(() => {
      expect(hoisted.routerPush).toHaveBeenCalledWith("/en/compare/mbti/invite-456");
    });

    expect(hoisted.trackObservableFunnelEvent).toHaveBeenCalledWith(
      "submit_attempt",
      expect.objectContaining({
        slug: "mbti-personality-test-16-personality-types",
        scale_code: "MBTI",
        test_slug: "mbti-personality-test-16-personality-types",
        attempt_id: "attempt-result-123",
        form_code: "mbti_144",
        entry_surface: "mbti_personality_detail",
        source_page_type: "personality_detail",
        target_action: "start_mbti_test_primary",
        landing_path: "/en/share/share-123",
        locale: "en",
      })
    );
  });

  it("restarts stale recovery attempts with the same attribution and resubmits with the recovered attempt id", async () => {
    hoisted.startAttempt
      .mockResolvedValueOnce({
        ok: true,
        attempt_id: "attempt-start-123",
        scale_code: "MBTI",
      })
      .mockResolvedValueOnce({
        ok: true,
        attempt_id: "attempt-start-recovered",
        scale_code: "MBTI",
      });
    hoisted.submitAttempt
      .mockRejectedValueOnce(new Error("stale attempt"))
      .mockResolvedValueOnce({
        ok: true,
        attempt_id: "attempt-result-recovered",
      });
    hoisted.recoverStaleAttemptSubmit.mockImplementationOnce(async ({
      startFreshAttempt,
      submitFreshAttempt,
    }: {
      startFreshAttempt: () => Promise<string | null>;
      submitFreshAttempt: (attemptId: string) => Promise<string>;
    }) => {
      const nextAttemptId = await startFreshAttempt();
      const recoveredValue = await submitFreshAttempt(nextAttemptId ?? "");
      return {
        kind: "recovered",
        value: recoveredValue,
      };
    });

    renderClient();
    await submitSingleQuestion();

    await waitFor(() => {
      expect(hoisted.startAttempt.mock.calls.length).toBeGreaterThanOrEqual(2);
    });
    expect(hoisted.startAttempt.mock.calls[1]?.[0]).toMatchObject({
      scaleCode: "MBTI",
      formCode: "mbti_144",
      anonId: "anon_take_test",
      locale: "en",
      meta: {
        entry_surface: "mbti_personality_detail",
        source_page_type: "personality_detail",
        target_action: "start_mbti_test_primary",
        test_slug: "mbti-personality-test-16-personality-types",
        landing_path: "/en/share/share-123",
      },
      share_id: "share-123",
      compare_invite_id: "invite-456",
      invite_unlock_code: "iul_test_001",
      share_click_id: "click-123",
      entrypoint: "share_compare_invite",
      referrer: "private_route:share",
      landing_path: "private_route:share",
    });

    await waitFor(() => {
      expect(hoisted.submitAttempt).toHaveBeenCalledTimes(2);
    });
    expect(hoisted.submitAttempt.mock.calls[1]?.[0]).toMatchObject({
      share_id: "share-123",
      compare_invite_id: "invite-456",
      invite_unlock_code: "iul_test_001",
      share_click_id: "click-123",
      entrypoint: "share_compare_invite",
      referrer: "private_route:share",
      landing_path: "private_route:share",
    });
  });

  it("keeps the legacy result redirect when compare_invite_id is absent", async () => {
    hoisted.search = "share_id=share-123&share_click_id=click-123&entrypoint=share_page&landing_path=%2Fen%2Fshare%2Fshare-123&utm_source=wechat&utm_medium=organic&utm_campaign=pr07b";

    renderClient();
    await submitSingleQuestion();

    await waitFor(() => {
      expect(hoisted.routerPush).toHaveBeenCalledWith("/en/result/attempt-result-123");
    });

    const startPayload = hoisted.startAttempt.mock.calls[0]?.[0] as Record<string, unknown>;
    const submitPayload = hoisted.submitAttempt.mock.calls[0]?.[0] as Record<string, unknown>;
    expect(startPayload).not.toHaveProperty("invite_unlock_code");
    expect(submitPayload).not.toHaveProperty("invite_unlock_code");
  });

  it("forces a fresh attempt when force_new_attempt=1 is present even if a saved attempt exists", async () => {
    const firstRender = renderClient();
    await submitSingleQuestion();
    firstRender.unmount();

    hoisted.startAttempt.mockClear();
    hoisted.search = `${hoisted.search}&force_new_attempt=1`;

    renderClient();
    await submitSingleQuestion();

    await waitFor(() => {
      expect(hoisted.startAttempt).toHaveBeenCalledTimes(1);
    });
    expect(hoisted.startAttempt).toHaveBeenCalledWith(expect.objectContaining({
      scaleCode: "MBTI",
      formCode: "mbti_144",
      anonId: "anon_take_test",
      locale: "en",
    }));
  });

  it("renders a localized 429 retry countdown instead of echoing backend english copy", async () => {
    hoisted.pathname = "/zh/tests/mbti-personality-test-16-personality-types/take";
    hoisted.search = "form=mbti_144";
    hoisted.fetchScaleQuestions.mockRejectedValue(new ApiError({
      status: 429,
      errorCode: "RATE_LIMIT_PUBLIC",
      message: "Too many requests. Please retry later.",
      details: {
        retry_after_seconds: 12,
      },
    }));

    renderClient();

    await waitFor(() => {
      expect(screen.getByText("请求过于频繁，请等待 12 秒后重试。")).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "请等待 12 秒" })).toBeDisabled();
    });
  });
});
