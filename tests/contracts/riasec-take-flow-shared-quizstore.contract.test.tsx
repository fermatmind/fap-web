import type { ReactNode } from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import QuizTakeClient from "@/app/(localized)/[locale]/tests/[slug]/take/QuizTakeClient";
import { ApiError } from "@/lib/api-client";
import { createQuizStore } from "@/lib/quiz/store";
import { rememberTraditionalHollandEntry } from "@/lib/riasec/entryAttribution";
import { setAnalyticsConsent } from "@/lib/consent/store";
import { buildCareerDisplayCtaHref } from "@/lib/career/displaySurface";
import { appendAttributionParamsToHref, extractAttributionParamsFromSearchParams } from "@/lib/tracking/attribution";
import { appendSeoCtaContextParamsToHref, extractSeoCtaContextParamsFromSearchParams } from "@/lib/tracking/seoCtaAttribution";

const hoisted = vi.hoisted(() => ({
  pathname: "/zh/tests/holland-career-interest-test-riasec/take",
  search: "form=riasec_140&utm_source=seo&source_page_type=article_detail&target_action=seo_cta_start_test&target_test_slug=holland-career-interest-test-riasec&landing_path=%2Fzh%2Fresearch%2Friasec-careers%3Futm_source%3Dseo%26utm_campaign%3Driasec%26email%3Dperson%2540example.com%26phone%3D13800138000%26name%3DRainie%2520Li&email=person%40example.com",
  routerPush: vi.fn(),
  routerReplace: vi.fn(),
  fetchScaleQuestions: vi.fn(),
  startAttempt: vi.fn(),
  submitAttempt: vi.fn(),
  fetchAttemptSubmission: vi.fn(),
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
  QuizShell: ({ children }: { children?: ReactNode }) => <div>{children}</div>,
}));

vi.mock("@/components/quiz/QuizTakeHeaderV2", () => ({
  QuizTakeHeaderV2: ({ brand, answered, total, progressText }: { brand: string; answered: number; total: number; progressText: string }) => (
    <div data-testid="quiz-header" data-answered={answered} data-total={total} data-progress-text={progressText}>
      {brand}
    </div>
  ),
}));

vi.mock("@/components/quiz/iq/IqOptionBoard", () => ({
  IqOptionBoard: () => <div>iq-board</div>,
}));

vi.mock("@/components/quiz/iq/IqStemSvg", () => ({
  IqStemSvg: () => null,
}));

vi.mock("@/components/quiz/immersive/AdaptiveOptionGroup", () => ({
  AdaptiveOptionGroup: ({ questionId, onChange }: { questionId: string; onChange: (code: string) => void }) => (
    <button type="button" onClick={() => onChange("5")}>
      Choose {questionId}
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
  V2LikertScale: ({ questionId, onChange }: { questionId: string; onChange: (code: string) => void }) => (
    <button type="button" onClick={() => onChange("5")}>
      Choose {questionId}
    </button>
  ),
}));

vi.mock("@/components/quiz/immersive/useAutoAdvanceFlow", () => ({
  useAutoAdvanceFlow: ({
    currentIndex,
    total,
    onMove,
    onLast,
  }: {
    currentIndex: number;
    total: number;
    onMove: (index: number) => void;
    onLast: (context?: { questionId: string; code: string }) => Promise<string | null> | void;
  }) => ({
    transitionDirection: "forward",
    isTransitioning: false,
    selectAndAdvance: (
      applySelection: () => void,
      context?: { questionId: string; code: string }
    ) => {
      applySelection();
      if (currentIndex >= total - 1) {
        void onLast(context);
      } else {
        onMove(currentIndex + 1);
      }
    },
    goPrevious: () => {
      onMove(Math.max(currentIndex - 1, 0));
    },
    goNext: () => {
      onMove(Math.min(currentIndex + 1, Math.max(total - 1, 0)));
    },
    cancelPending: () => undefined,
  }),
}));

vi.mock("@/components/quiz/StaleDraftResetPrompt", () => ({
  StaleDraftResetPrompt: ({ message }: { message: string }) => <div>{message}</div>,
}));

vi.mock("@/lib/anon", () => ({
  getOrCreateAnonId: () => "anon_riasec_take_test",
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
    fetchAttemptSubmission: hoisted.fetchAttemptSubmission,
    linkAnonAttemptsOnceOnLoginSuccess: vi.fn(),
    shouldLinkAnonAttemptsOnLoginSuccess: vi.fn(() => false),
  };
});

vi.mock("@/lib/analytics", () => ({
  trackEvent: hoisted.trackEvent,
  trackObservableFunnelEvent: hoisted.trackObservableFunnelEvent,
}));

vi.mock("@/lib/observability/httpError", () => ({
  classifyApiError: hoisted.classifyApiError,
}));

vi.mock("@/lib/observability/sentry", () => ({
  captureError: hoisted.captureError,
}));

vi.mock("@/lib/quiz/urlTokenGuard", () => ({
  useConstrainQuizUrlTokens: () => undefined,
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
  recoverStaleAttemptSubmit: vi.fn(async () => ({ kind: "not_recoverable" })),
  resolveStaleDraftResetMessage: () => "Draft reset required.",
  shouldBlockInvalidDraftOnTakePage: () => false,
}));

function buildRiasecQuestionResponse() {
  return {
    ok: true,
    scale_code: "RIASEC",
    questions: {
      items: [
        {
          question_id: "riasec-q1",
          order: 1,
          text_en: "RIASEC Q1",
          text_zh: "RIASEC 第 1 题",
          options: ["1", "2", "3", "4", "5"].map((code) => ({
            code,
            text_en: `Option ${code}`,
            text_zh: `选项 ${code}`,
          })),
        },
        {
          question_id: "riasec-q2",
          order: 2,
          text_en: "RIASEC Q2",
          text_zh: "RIASEC 第 2 题",
          options: ["1", "2", "3", "4", "5"].map((code) => ({
            code,
            text_en: `Option ${code}`,
            text_zh: `选项 ${code}`,
          })),
        },
      ],
    },
  };
}

function renderClient(formCode = "riasec_140") {
  return render(
    <QuizTakeClient
      slug="holland-career-interest-test-riasec"
      testTitle="霍兰德职业兴趣测试"
      scaleCode="RIASEC"
      formCode={formCode}
      estimatedMinutes={18}
      questionCount={formCode === "riasec_140" ? 140 : 60}
    />
  );
}

async function answerCurrent(questionId: string) {
  const button = await screen.findByRole("button", { name: `Choose ${questionId}` });
  await act(async () => {
    fireEvent.click(button);
  });
}

describe("RIASEC shared QuizStore take flow contract", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
    hoisted.pathname = "/zh/tests/holland-career-interest-test-riasec/take";
    hoisted.search = "form=riasec_140&utm_source=seo&source_page_type=article_detail&target_action=seo_cta_start_test&target_test_slug=holland-career-interest-test-riasec&landing_path=%2Fzh%2Fresearch%2Friasec-careers%3Futm_source%3Dseo%26utm_campaign%3Driasec%26email%3Dperson%2540example.com%26phone%3D13800138000%26name%3DRainie%2520Li&email=person%40example.com";
    hoisted.fetchScaleQuestions.mockResolvedValue(buildRiasecQuestionResponse());
    hoisted.startAttempt.mockResolvedValue({
      ok: true,
      attempt_id: "attempt-start-riasec-140",
      scale_code: "RIASEC",
      form_code: "riasec_140",
    });
    hoisted.submitAttempt.mockResolvedValue({
      ok: true,
      attempt_id: "attempt-result-riasec-140",
    });
    hoisted.fetchAttemptSubmission.mockResolvedValue({ ok: true, submission: { state: "succeeded" } });
    hoisted.ensureFmTokenReady.mockResolvedValue("existing");
  });

  afterEach(() => {
    cleanup();
  });

  it.each(["en", "zh"].flatMap((locale) => [
    [locale, "MBTI", "mbti_36", "mbti-personality-test-16-personality-types"],
    [locale, "MBTI", "mbti_144", "mbti-personality-test-16-personality-types"],
    [locale, "RIASEC", "riasec_60", "holland-career-interest-test-riasec"],
    [locale, "RIASEC", "riasec_140", "holland-career-interest-test-riasec"],
    [locale, "EQ_60", "eq_60", "eq-test-emotional-intelligence-assessment"],
  ]))("preserves %s %s %s through lost-response recovery", async (locale, scaleCode, formCode, slug) => {
    hoisted.pathname = `/${locale}/tests/${slug}/take`;
    hoisted.search = `form=${formCode}`;
    hoisted.startAttempt.mockResolvedValue({ ok: true, attempt_id: "matrix-original", scale_code: scaleCode, form_code: formCode });
    hoisted.submitAttempt.mockRejectedValueOnce(new TypeError("Response lost"));
    hoisted.fetchAttemptSubmission.mockResolvedValue({ ok: true, attempt_id: "matrix-original", submission: { state: "pending" } });
    const count = formCode === "mbti_36" ? 36 : 2;
    if (formCode === "mbti_36") {
      const item = buildRiasecQuestionResponse().questions.items[0];
      hoisted.fetchScaleQuestions.mockResolvedValueOnce({
        ok: true, scale_code: scaleCode, form_code: formCode,
        questions: { items: Array.from({length: count}, (_, i) => ({
          ...item, question_id: "mbti-q" + (i + 1), order: i + 1,
        })) },
      });
    }
    render(<QuizTakeClient slug={slug} testTitle="Synthetic assessment" scaleCode={scaleCode} formCode={formCode} estimatedMinutes={10} questionCount={count} />);
    for (let i = 1; i <= count; i++) {
      await answerCurrent((formCode === "mbti_36" ? "mbti-q" : "riasec-q") + i);
    }
    await waitFor(() => expect(hoisted.routerPush).toHaveBeenCalledWith(`/${locale}/result/matrix-original`));
    expect(hoisted.startAttempt).toHaveBeenCalledTimes(1);
    expect(hoisted.startAttempt).toHaveBeenCalledWith(expect.objectContaining({ scaleCode, formCode, locale: locale === "zh" ? "zh-CN" : "en" }));
    expect(hoisted.submitAttempt).toHaveBeenCalledTimes(1);
    expect(hoisted.fetchAttemptSubmission).toHaveBeenCalledWith(expect.objectContaining({ attemptId: "matrix-original" }));
  });

  it("renders Traditional Holland take controls and passes the clean-link attribution to start and submit", async () => {
    const landingPath = "/zh-TW/career/jobs/accountants-and-auditors";
    hoisted.pathname = "/zh-TW/tests/holland-career-interest-test-riasec/take";
    hoisted.search = "form=riasec_60";
    const bank = buildRiasecQuestionResponse();
    bank.questions.items.forEach((item, i) => {
      item.text_zh = `RIASEC 第 ${i + 1} 題`;
      item.options.forEach(option => { option.text_zh = `選項 ${option.code}`; });
    });
    hoisted.fetchScaleQuestions.mockResolvedValue({ ...bank, display_locale: "zh-TW" });
    setAnalyticsConsent("granted");
    rememberTraditionalHollandEntry(new URLSearchParams({
      landing_path: landingPath, utm_source: "newsletter", entry_surface: "career_job_detail",
      target_action: "start_riasec_test", source_page_type: "career_job_detail",
    }).toString());
    hoisted.startAttempt.mockResolvedValue({ ok: true, attempt_id: "traditional-attempt", scale_code: "RIASEC", form_code: "riasec_60" });
    try {
      renderClient("riasec_60");
      expect(screen.getByRole("status")).toHaveTextContent("正在載入題目");
      expect(await screen.findByText("RIASEC 第 1 題")).toBeInTheDocument();
      expect(hoisted.fetchScaleQuestions).toHaveBeenCalledWith(expect.objectContaining({
        locale: "zh-CN", displayLocale: "zh-TW", formCode: "riasec_60",
      }));
      expect(screen.getByTestId("quiz-header")).toHaveTextContent("霍蘭德職業興趣測驗（免費 60 題）");
      expect(screen.getByTestId("quiz-header")).toHaveAttribute("data-progress-text", "第 1 題 / 共 2 題");
      expect(screen.getByRole("button", { name: "上一題" })).toBeDisabled();
      expect(screen.getByText("沒有對錯答案，請選擇最符合你的選項。")).toBeInTheDocument();
      await answerCurrent("riasec-q1");
      await answerCurrent("riasec-q2");
      await waitFor(() => expect(hoisted.routerPush).toHaveBeenCalled());
      const context = { entry_surface: "career_job_detail", source_page_type: "career_job_detail", target_action: "start_riasec_test", landing_path: landingPath };
      expect(hoisted.startAttempt).toHaveBeenCalledWith(expect.objectContaining({
        formCode: "riasec_60", locale: "zh-CN", meta: expect.objectContaining(context),
      }));
      for (const eventName of ["start_attempt", "submit_attempt"]) {
        expect(hoisted.trackObservableFunnelEvent).toHaveBeenCalledWith(eventName, expect.objectContaining({
          ...context, utm_source: "newsletter", form_code: "riasec_60",
        }));
      }
    } finally {
      window.sessionStorage.clear();
    }
  });

  it("loads and submits RIASEC through shared QuizStore without losing riasec_140", async () => {
    renderClient("riasec_140");

    expect(await screen.findByText("RIASEC 第 1 题")).toBeInTheDocument();
    expect(screen.getByTestId("quiz-header")).toHaveTextContent("霍兰德职业兴趣测试（免费版）");

    await answerCurrent("riasec-q1");
    expect(await screen.findByText("RIASEC 第 2 题")).toBeInTheDocument();
    await answerCurrent("riasec-q2");

    await waitFor(() => {
      expect(hoisted.fetchScaleQuestions).toHaveBeenCalledWith({
        scaleCode: "RIASEC",
        formCode: "riasec_140",
        anonId: "anon_riasec_take_test",
        locale: "zh-CN",
      });
      expect(hoisted.startAttempt).toHaveBeenCalledWith(expect.objectContaining({
        scaleCode: "RIASEC",
        formCode: "riasec_140",
        anonId: "anon_riasec_take_test",
        locale: "zh-CN",
        clientPlatform: "web",
        channel: "web",
      }));
      expect(hoisted.submitAttempt).toHaveBeenCalledWith(expect.objectContaining({
        attemptId: "attempt-start-riasec-140",
        anonId: "anon_riasec_take_test",
        answers: [
          { question_id: "riasec-q1", code: "5", question_index: 0 },
          { question_id: "riasec-q2", code: "5", question_index: 1 },
        ],
      }));
    });

    await waitFor(() => {
      expect(hoisted.routerPush).toHaveBeenCalledWith("/zh/result/attempt-result-riasec-140");
    });
  });

  it("opens the same RIASEC result when submit times out after the backend accepts it", async () => {
    hoisted.search = "form=riasec_60";
    hoisted.startAttempt.mockResolvedValue({
      ok: true,
      attempt_id: "attempt-start-riasec-60",
      scale_code: "RIASEC",
      form_code: "riasec_60",
    });
    hoisted.submitAttempt.mockRejectedValue(new ApiError({
      status: 408,
      errorCode: "REQUEST_TIMEOUT",
      message: "Request timed out.",
    }));

    renderClient("riasec_60");
    await answerCurrent("riasec-q1");
    await answerCurrent("riasec-q2");

    await waitFor(() => {
      expect(hoisted.fetchAttemptSubmission).toHaveBeenCalledWith({
        attemptId: "attempt-start-riasec-60",
        anonId: "anon_riasec_take_test",
      });
      expect(hoisted.routerPush).toHaveBeenCalledWith("/zh/result/attempt-start-riasec-60");
    });
    expect(hoisted.submitAttempt).toHaveBeenCalledTimes(1);
  });

  it("does not claim a result when a timed-out RIASEC submission cannot be confirmed", async () => {
    hoisted.search = "form=riasec_60";
    hoisted.submitAttempt.mockRejectedValue(new ApiError({
      status: 408,
      errorCode: "REQUEST_TIMEOUT",
      message: "Request timed out.",
    }));
    hoisted.fetchAttemptSubmission.mockRejectedValue(new ApiError({
      status: 503,
      errorCode: "UNAVAILABLE",
      message: "Submission status unavailable.",
    }));

    renderClient("riasec_60");
    await answerCurrent("riasec-q1");
    await answerCurrent("riasec-q2");

    expect(await screen.findByText("暂未确认提交成功。答案仍保留在当前页面，请重新提交。")).toBeInTheDocument();
    expect(hoisted.fetchAttemptSubmission).toHaveBeenCalledTimes(1);
    expect(hoisted.routerPush).not.toHaveBeenCalled();
    expect(hoisted.submitAttempt).toHaveBeenCalledTimes(1);
  });

  it("opens the same RIASEC result when a durability error follows an accepted submission", async () => {
    hoisted.search = "form=riasec_60";
    hoisted.startAttempt.mockResolvedValue({
      ok: true,
      attempt_id: "attempt-start-riasec-60",
      scale_code: "RIASEC",
      form_code: "riasec_60",
    });
    hoisted.submitAttempt.mockRejectedValue(new ApiError({
      status: 503,
      errorCode: "SUBMISSION_DURABILITY_NOT_CONFIRMED",
      message: "submission durability gate failed.",
    }));

    renderClient("riasec_60");
    await answerCurrent("riasec-q1");
    await answerCurrent("riasec-q2");

    await waitFor(() => {
      expect(hoisted.fetchAttemptSubmission).toHaveBeenCalledWith({
        attemptId: "attempt-start-riasec-60",
        anonId: "anon_riasec_take_test",
      });
      expect(hoisted.routerPush).toHaveBeenCalledWith("/zh/result/attempt-start-riasec-60");
    });
    expect(hoisted.submitAttempt).toHaveBeenCalledTimes(1);
  });

  it("keeps a durability error visible when the same submission cannot be confirmed", async () => {
    hoisted.search = "form=riasec_60";
    hoisted.submitAttempt.mockRejectedValue(new ApiError({
      status: 503,
      errorCode: "SUBMISSION_DURABILITY_NOT_CONFIRMED",
      message: "submission durability gate failed.",
    }));
    hoisted.fetchAttemptSubmission.mockRejectedValue(new ApiError({
      status: 503,
      errorCode: "UNAVAILABLE",
      message: "Submission status unavailable.",
    }));

    renderClient("riasec_60");
    await answerCurrent("riasec-q1");
    await answerCurrent("riasec-q2");

    expect(await screen.findByText("暂未确认提交成功。答案仍保留在当前页面，请重新提交。")).toBeInTheDocument();
    expect(hoisted.fetchAttemptSubmission).toHaveBeenCalledTimes(1);
    expect(hoisted.routerPush).not.toHaveBeenCalled();
    expect(hoisted.submitAttempt).toHaveBeenCalledTimes(1);
  });

  it("recovers a RIASEC draft after reload using the form-specific QuizStore key", async () => {
    const draftStore = createQuizStore({
      slug: "holland-career-interest-test-riasec",
      anonId: "anon_riasec_take_test",
      formCode: "riasec_60",
    });
    draftStore.getState().setAnswer("riasec-q1", "5");
    draftStore.getState().jump(1, 2);
    draftStore.getState().setAttemptMeta("attempt-draft-riasec-60", "RIASEC", "riasec_60");

    renderClient("riasec_60");

    expect(await screen.findByText("RIASEC 第 2 题")).toBeInTheDocument();
    expect(screen.getByTestId("quiz-header")).toHaveAttribute("data-answered", "1");
    const storageKeys = Object.keys(window.localStorage);
    expect(storageKeys.some((key) => key.includes("holland-career-interest-test-riasec") && key.includes("riasec_60"))).toBe(true);
  });

  it.each(["conservation-scientists", "data-scientists", null])(
    "starts Taiwan RIASEC 60 with denied analytics consent and URL context for %s",
    async (jobSlug) => {
      setAnalyticsConsent("denied");
      const landingPath = jobSlug ? `/zh-TW/career/jobs/${jobSlug}` : undefined;
      const careerHref = landingPath ? buildCareerDisplayCtaHref({
        locale: "zh", subjectSlug: jobSlug!, landingPath, attributionParams: { utm_source: "synthetic" },
      }) : "";
      const landingQuery = new URL(careerHref, "https://fermatmind.com").searchParams;
      landingQuery.set("email", "synthetic@example.invalid");
      hoisted.pathname = "/zh-TW/tests/holland-career-interest-test-riasec/take";
      const takeHref = appendSeoCtaContextParamsToHref(
        appendAttributionParamsToHref(`${hoisted.pathname}?form=riasec_60`, extractAttributionParamsFromSearchParams(landingQuery)),
        extractSeoCtaContextParamsFromSearchParams(landingQuery),
      );
      hoisted.search = new URL(takeHref, "https://fermatmind.com").searchParams.toString();
      hoisted.startAttempt.mockResolvedValue({ ok: true, attempt_id: "synthetic-taiwan-start" });

      renderClient("riasec_60");
      await answerCurrent("riasec-q1");
      await waitFor(() => expect(hoisted.startAttempt).toHaveBeenCalledTimes(1));

      const [attempt] = hoisted.startAttempt.mock.calls[0];
      expect(attempt.formCode).toBe("riasec_60");
      expect(attempt.meta).toEqual(landingPath ? {
        entry_surface: "career_job_detail",
        source_page_type: "career_job_detail",
        target_action: "start_riasec_test",
        test_slug: "holland-career-interest-test-riasec",
        landing_path: landingPath,
      } : {});
      if (landingPath) expect(attempt.utm.source).toBe("synthetic");
      expect(hoisted.trackObservableFunnelEvent).toHaveBeenCalledWith(
        "start_attempt", expect.objectContaining({ form_code: "riasec_60", ...(landingPath ? { landing_path: landingPath } : {}) }),
      );
      expect(hoisted.search).not.toMatch(/email|subject_key|subject_kind/);
      expect(hoisted.submitAttempt).not.toHaveBeenCalled();
    },
  );

  it("emits safe observable RIASEC start and submit tracking with SEO attribution only", async () => {
    const safeLandingPath = "/zh/research/riasec-careers?utm_source=seo&utm_campaign=riasec";

    renderClient("riasec_140");

    await answerCurrent("riasec-q1");
    await answerCurrent("riasec-q2");

    await waitFor(() => {
      expect(hoisted.trackObservableFunnelEvent).toHaveBeenCalledWith(
        "start_attempt",
        expect.objectContaining({
          slug: "holland-career-interest-test-riasec",
          test_slug: "holland-career-interest-test-riasec",
          scale_code: "RIASEC",
          form_code: "riasec_140",
          attempt_id: "attempt-start-riasec-140",
          source_page_type: "article_detail",
          target_action: "seo_cta_start_test",
          target_test_slug: "holland-career-interest-test-riasec",
          landing_path: safeLandingPath,
          locale: "zh",
        })
      );
      expect(hoisted.trackObservableFunnelEvent).toHaveBeenCalledWith(
        "submit_attempt",
        expect.objectContaining({
          scale_code: "RIASEC",
          form_code: "riasec_140",
          attempt_id: "attempt-result-riasec-140",
          answered_count: 2,
          landing_path: safeLandingPath,
          locale: "zh",
        })
      );
    });

    expect(hoisted.startAttempt).toHaveBeenCalledWith(expect.objectContaining({
      landing_path: safeLandingPath,
      meta: expect.objectContaining({
        landing_path: safeLandingPath,
      }),
    }));
    expect(hoisted.submitAttempt).toHaveBeenCalledWith(expect.objectContaining({
      landing_path: safeLandingPath,
    }));

    const serializedPayloads = JSON.stringify([
      hoisted.startAttempt.mock.calls,
      hoisted.submitAttempt.mock.calls,
      hoisted.trackObservableFunnelEvent.mock.calls,
    ]);
    expect(serializedPayloads).not.toContain("person@example.com");
    expect(serializedPayloads).not.toContain("person%40example.com");
    expect(serializedPayloads).not.toContain("13800138000");
    expect(serializedPayloads).not.toContain("Rainie");
    expect(serializedPayloads).not.toContain("raw_score");
  });
});
