import type { ReactNode } from "react";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ResultClient, {
  resolveEnneagramContractErrorCopy,
} from "@/app/(localized)/[locale]/(app)/result/[id]/ResultClient";
import { ApiError } from "@/lib/api-client";
import type { ReportResponse, ResultResponse } from "@/lib/api/v0_3";
import type { MbtiAccessHubV1Raw } from "@/lib/mbti/accessHub";
import { buildMbtiEntryTrackingPayload } from "@/lib/mbti/entryTracking";
import type { MbtiSnapshotContentStatus } from "@/lib/result/mbtiSnapshotContent";
import reportReadyMbtiFreeFixture from "@/tests/fixtures/report_ready.mbti.free.json";
import reportReadyMbtiProjectionFixture from "@/tests/fixtures/report_ready.mbti.projection.json";
import resultReadyMbtiFreeFixture from "@/tests/fixtures/result_ready.mbti.free.json";
import { bindCanonicalEnneagramReport } from "@/tests/contracts/helpers/enneagramCanonicalAuthority";

type ChildrenProps = {
  children?: ReactNode;
};

type RichResultReportProps = {
  reportData?: {
    summary?: string;
    big5_result_page_v2?: unknown;
    riasec_public_projection_v2?: unknown;
    mbti_public_projection_v1?: {
      summary_card?: {
        summary?: string;
      };
    };
    report?: {
      profile?: {
        type_code?: string;
        short_summary?: string;
      };
    };
  };
  accessProjection?: {
    unlockStage?: string | null;
    unlockSource?: string | null;
  } | null;
  snapshotContentStatus?: MbtiSnapshotContentStatus | null;
};

type IqResultShellProps = {
  onDownloadPdf?: () => Promise<void>;
  reportData?: {
    summary?: {
      iq_estimate?: number | null;
    };
  } | null;
  resultData?: {
    iq_estimate?: number | null;
    result?: { breakdown_json?: { duration_ms?: number } };
  } | null;
};

function cloneFixture<T>(fixture: T): T {
  return structuredClone(fixture);
}

const hoisted = vi.hoisted(() => ({
  fetchAttemptReportAccess: vi.fn(),
  fetchAttemptReportPdfWithMeta: vi.fn(),
  downloadReportImageA4: vi.fn(),
  fetchAttemptInviteUnlockProgress: vi.fn(),
  fetchAttemptReport: vi.fn(),
  fetchAttemptResult: vi.fn(),
  fetchAttemptSubmission: vi.fn(),
  bindAttemptEmail: vi.fn(),
  getFmToken: vi.fn<() => string | null>(() => "fm_result_test_token"),
  setFmToken: vi.fn(),
  ensureFmTokenReady: vi.fn(),
  linkAnonAttemptsOnceOnLoginSuccess: vi.fn(),
  shouldLinkAnonAttemptsOnLoginSuccess: vi.fn(() => false),
  pendingAnonLinkAttempts: [] as string[],
  pdfContentPending: false,
  search: "",
  pathname: "/en/result/attempt-123",
  trackEvent: vi.fn(),
  captureError: vi.fn(),
  classifyApiError: vi.fn(() => ({
    statusGroup: "5xx",
    statusCode: 500,
    errorCode: "TEST_ERROR",
  })),
}));

vi.mock("@/components/commerce/MainstreamPaidResult", () => ({
  MainstreamPaidResult: ({ children, purchase }: ChildrenProps & { purchase: { unlocked: boolean } }) =>
    purchase.unlocked ? children : <div data-testid="mainstream-payment-boundary">Guest checkout</div>,
}));

vi.mock("next/navigation", () => ({
  usePathname: () => hoisted.pathname,
  useSearchParams: () => new URLSearchParams(hoisted.search),
}));

vi.mock("@/components/result/RichResultReport", () => ({
  canRenderRichResultReport: (
    report: {
      summary?: string;
      big5_public_projection_v1?: unknown;
      mbti_public_projection_v1?: unknown;
      report?: { sections?: unknown; profile?: unknown };
    } | null
  ) =>
    Boolean(
      report?.mbti_public_projection_v1
      || report?.big5_public_projection_v1
      || (report as { big5_result_page_v2?: unknown } | null)?.big5_result_page_v2
      || (report as { riasec_public_projection_v2?: unknown } | null)?.riasec_public_projection_v2
      || (report as { enneagram_report_v2?: unknown } | null)?.enneagram_report_v2
      || report?.summary
      || report?.report?.sections
      || report?.report?.profile
    ),
  isGeneratingReportResponse: (report: { generating?: boolean; big5_result_page_v2?: unknown } | null) =>
    report?.big5_result_page_v2 ? false : report?.generating === true,
  resolveReportScaleCode: (report: { scale_code?: string; report?: { scale_code?: string } } | null) =>
    (report?.scale_code ?? report?.report?.scale_code) === "MBTI"
      ? "MBTI"
      : (report?.scale_code ?? report?.report?.scale_code) === "BIG5_OCEAN"
        ? "BIG5_OCEAN"
        : (report?.scale_code ?? report?.report?.scale_code) === "RIASEC"
          ? "RIASEC"
          : (report?.scale_code ?? report?.report?.scale_code) === "ENNEAGRAM"
            ? "ENNEAGRAM"
          : null,
  RichResultReport: ({ reportData, accessProjection, snapshotContentStatus }: RichResultReportProps) => (
    <div
      data-testid="rich-result-report"
      data-unlock-stage={accessProjection?.unlockStage ?? ""}
      data-unlock-source={accessProjection?.unlockSource ?? ""}
      data-pdf-content-ready={hoisted.pdfContentPending ? "false" : snapshotContentStatus ? (snapshotContentStatus.ok ? "true" : "false") : undefined}
      data-pdf-content-source={snapshotContentStatus?.ok ? snapshotContentStatus.source : undefined}
      data-pdf-error={snapshotContentStatus && !snapshotContentStatus.ok ? snapshotContentStatus.code : undefined}
    >
      <div
        data-testid="mbti-result-shell"
        data-pdf-snapshot-root="true"
      >
        <div
          data-testid="mbti-desktop-clone-shell"
          data-pdf-content-ready={hoisted.pdfContentPending ? "false" : snapshotContentStatus ? (snapshotContentStatus.ok ? "true" : "false") : undefined}
          data-pdf-content-source={snapshotContentStatus?.ok ? snapshotContentStatus.source : undefined}
        >
          <section id="mbti-desktop-traits" data-pdf-section="personality-traits">
            <h2>Personality Traits</h2>
            <p>Trait axis detail body</p>
          </section>
          <section id="mbti-desktop-career" data-pdf-section="career-path">
            <h2>Your Career Path</h2>
            <p>Influential Traits</p>
            <p>Career advantages detail body</p>
            <p>Career weaknesses detail body</p>
            <p>Preferred roles detail body</p>
          </section>
          <section id="mbti-desktop-growth" data-pdf-section="personal-growth">
            <h2>Your Personal Growth</h2>
            <p>Growth strengths detail body</p>
            <p>Growth weaknesses detail body</p>
          </section>
          <section id="mbti-desktop-relationships" data-pdf-section="relationships">
            <h2>Your Relationships</h2>
            <p>Relationship strengths detail body</p>
            <p>Relationship weaknesses detail body</p>
          </section>
        </div>
      </div>
      {reportData?.mbti_public_projection_v1?.summary_card?.summary
        ?? (reportData as { big5_public_projection_v1?: { explainability_summary?: { headline?: string } } } | undefined)
        ?.big5_public_projection_v1?.explainability_summary?.headline
      ?? (reportData?.big5_result_page_v2 ? "big5-v2-rich-report" : undefined)
      ?? (reportData?.riasec_public_projection_v2 ? "riasec-snapshot-rich-report" : undefined)
      ?? reportData?.report?.profile?.short_summary
        ?? reportData?.summary
        ?? reportData?.report?.profile?.type_code
        ?? "rich-report"}
    </div>
  ),
}));

vi.mock("@/components/result/DimensionBars", () => ({
  DimensionBars: ({ dimensions }: { dimensions: unknown[] }) => (
    <div data-testid="dimension-bars">dimensions:{dimensions.length}</div>
  ),
}));

vi.mock("@/components/result/ResultSummary", () => ({
  ResultSummary: ({ typeCode, summary }: { typeCode?: string; summary?: string }) => (
    <div data-testid="result-summary">
      <span>{typeCode ?? ""}</span>
      <span>{summary ?? ""}</span>
    </div>
  ),
}));

vi.mock("@/components/result/iq/IqResultShell", () => ({
  IqResultShell: ({ reportData, resultData, onDownloadPdf }: IqResultShellProps) => (
    <div data-testid="iq-result-shell">
      {onDownloadPdf ? <button type="button" onClick={() => void onDownloadPdf()}>IQ PDF</button> : null}
      {String(reportData?.summary?.iq_estimate ?? resultData?.iq_estimate ?? "iq-shell")}
      <span data-testid="iq-saved-duration">{resultData?.result?.breakdown_json?.duration_ms ?? "missing"}</span>
    </div>
  ),
}));

vi.mock("@/components/ui/alert", () => ({
  Alert: ({ children }: ChildrenProps) => <div role="alert">{children}</div>,
}));

vi.mock("@/lib/anon", () => ({
  getOrCreateAnonId: () => "anon_result_test",
  readPendingAnonLinkAttempts: () => hoisted.pendingAnonLinkAttempts,
}));

vi.mock("@/lib/analytics", () => ({
  trackEvent: hoisted.trackEvent,
  trackObservableFunnelEvent: hoisted.trackEvent,
}));

vi.mock("@/lib/auth/authRetry", () => ({
  ensureFmTokenReady: hoisted.ensureFmTokenReady,
  runWithGuestTokenRetry: async ({ runner }: { runner: () => Promise<unknown> }) => runner(),
}));

vi.mock("@/lib/auth/fmToken", () => ({
  isGuestTokenRequestError: () => false,
  getFmToken: hoisted.getFmToken,
  setFmToken: hoisted.setFmToken,
}));

vi.mock("@/lib/api/v0_3", () => ({
  bindAttemptEmail: hoisted.bindAttemptEmail,
  fetchAttemptReportAccess: hoisted.fetchAttemptReportAccess,
  fetchAttemptReportPdfWithMeta: hoisted.fetchAttemptReportPdfWithMeta,
  fetchAttemptInviteUnlockProgress: hoisted.fetchAttemptInviteUnlockProgress,
  fetchAttemptReport: hoisted.fetchAttemptReport,
  fetchAttemptResult: hoisted.fetchAttemptResult,
  fetchAttemptSubmission: hoisted.fetchAttemptSubmission,
  linkAnonAttemptsOnceOnLoginSuccess: hoisted.linkAnonAttemptsOnceOnLoginSuccess,
  shouldLinkAnonAttemptsOnLoginSuccess: hoisted.shouldLinkAnonAttemptsOnLoginSuccess,
}));

vi.mock("@/lib/result-export/reportImageA4", () => ({
  downloadReportImageA4: hoisted.downloadReportImageA4,
}));

function createAccessProjection(overrides: Partial<Record<string, unknown>> = {}) {
  return {
    ok: true,
    attempt_id: "attempt-123",
    access_state: "ready",
    report_state: "ready",
    pdf_state: "ready",
    unlock_stage: "locked",
    unlock_source: "none",
    reason_code: "report_ready",
    projection_version: 1,
    actions: {
      page_href: "/result/attempt-123",
      pdf_href: "/api/v0.3/attempts/attempt-123/report.pdf",
      history_href: "/history/mbti",
      lookup_href: "/orders/lookup",
    },
    meta: {
      produced_at: "2026-03-22T10:00:00Z",
      refreshed_at: "2026-03-22T10:00:00Z",
    },
    ...overrides,
  };
}

function createEnneagramReport(overrides: Partial<ReportResponse> = {}): ReportResponse {
  const report = bindCanonicalEnneagramReport({
    ok: true,
    attempt_id: "attempt-123",
    scale_code: "ENNEAGRAM",
    generating: false,
    locale: "en",
    enneagram_report_v2: {
      locale: "en",
      schema_version: "enneagram.report.v2",
      scale_code: "ENNEAGRAM",
      form: {
        form_code: "enneagram_likert_105",
        form_kind: "likert",
        methodology_variant: "e105_standard",
      },
      registry: {
        registry_version: "enneagram_registry.v1",
      },
      classification: {
        interpretation_scope: "clear",
        confidence_level: "high_confidence",
        interpretation_reason: "fixture",
      },
      pages: [
        {
          page_key: "page_1_result_overview",
          modules: [
            {
              module_key: "instant_summary",
              content: { locale: "en", title: "Result overview", body: "A bounded working interpretation." },
            },
            {
              module_key: "top3_cards",
              content: {
                locale: "en",
                cards: [
                  { type: "1", type_name_en: "Type 1" },
                  { type: "6", type_name_en: "Type 6" },
                  { type: "9", type_name_en: "Type 9" },
                ],
              },
            },
            {
              module_key: "method_boundary",
              form_variant: "e105",
              content: { locale: "en", methodology_copy: "Canonical E105 method boundary." },
            },
          ],
        },
      ],
    },
  } as ReportResponse);

  return Object.assign(report, overrides);
}

function createRiasecSnapshotReport(): ReportResponse {
  return {
    ok: true,
    attempt_id: "attempt-123",
    meta: {
      scale_code: "RIASEC",
    },
    report: {
      scale_code: "RIASEC",
    },
    riasec_public_projection_v2: {
      schema_version: "riasec.public_projection.v2",
      measurement_evidence: {
        snapshot_bound: true,
      },
    },
  } as ReportResponse;
}

const readySnapshotContentStatus: MbtiSnapshotContentStatus = {
  ok: true,
  source: "server-prefetched-desktop-clone",
  missing: [],
};

vi.mock("@/lib/i18n/getDict", () => ({
  getDictSync: () => ({
    loading: {
      phases: ["phase-1", "phase-2"],
    },
    orders: {
      reportGenerating: "Report is still generating.",
    },
    result: {
      title: "Result title",
      reportUnavailable: "Report unavailable.",
    },
  }),
}));

vi.mock("@/lib/i18n/locales", () => ({
  getLocaleFromPathname: () => hoisted.pathname.startsWith("/zh/") ? "zh" : "en",
  localizedPath: (path: string) => `/en${path.startsWith("/") ? path : `/${path}`}`,
}));

vi.mock("@/lib/observability/httpError", () => ({
  classifyApiError: hoisted.classifyApiError,
}));

vi.mock("@/lib/observability/sentry", () => ({
  captureError: hoisted.captureError,
}));

describe("ResultClient view-state contract", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // A pending one-shot response must not carry over to the next attempt scenario.
    hoisted.fetchAttemptReport.mockReset();
    hoisted.fetchAttemptReportAccess.mockReset();
    hoisted.search = "";
    hoisted.pathname = "/en/result/attempt-123";
    hoisted.pendingAnonLinkAttempts = [];
    hoisted.pdfContentPending = false;
    window.sessionStorage.clear();
    hoisted.getFmToken.mockReturnValue("fm_result_test_token");
    hoisted.ensureFmTokenReady.mockResolvedValue("issued");
    hoisted.linkAnonAttemptsOnceOnLoginSuccess.mockResolvedValue(undefined);
    hoisted.shouldLinkAnonAttemptsOnLoginSuccess.mockReturnValue(false);
    hoisted.fetchAttemptReportAccess.mockResolvedValue(createAccessProjection());
    hoisted.fetchAttemptInviteUnlockProgress.mockResolvedValue({
      ok: true,
      invite_code: "invite_result_test_001",
      required_invitees: 2,
      completed_invitees: 0,
    });
    hoisted.fetchAttemptResult.mockResolvedValue(cloneFixture(resultReadyMbtiFreeFixture) as ResultResponse);
    hoisted.fetchAttemptSubmission.mockResolvedValue({
      ok: true,
      attempt_id: "attempt-123",
      submission: {
        id: "sub_123",
        state: "succeeded",
      },
      generating: false,
    });
    hoisted.bindAttemptEmail.mockResolvedValue({
      ok: true,
      attempt_id: "attempt-123",
      status: "active",
      result_url: "/en/result/attempt-123",
    });
  });

  afterEach(() => {
    window.localStorage.removeItem("fm_account_session_v1");
    vi.useRealTimers();
    document
      .querySelectorAll('[data-pdf-placeholder="true"], [data-cookie-banner="true"], [data-pdf-content-ready]')
      .forEach((node) => node.remove());
    document.documentElement.removeAttribute("data-pdf-ready");
    (window as typeof window & { __FERMAT_PDF_READY__?: boolean; __FERMAT_PDF_ERROR__?: string }).__FERMAT_PDF_READY__ = false;
    (window as typeof window & { __FERMAT_PDF_READY__?: boolean; __FERMAT_PDF_ERROR__?: string }).__FERMAT_PDF_ERROR__ = undefined;
    window.sessionStorage.clear();
  });

  it.each(["MBTI", "BIG5_OCEAN", "ENNEAGRAM", "EQ_60", "IQ_RAVEN", "JUNG_ARCHETYPES", "DISC_BEHAVIOR"])("uses the correct payment policy for an unpaid %s report without a native full-report payload", async scale => {
    const purchase = { attempt_id: "attempt-123", unlocked: false, order_no: null, payment_state: null, offers: [] };
    hoisted.fetchAttemptReportAccess.mockResolvedValue({
      ok: true, attempt_id: "attempt-123", scale_code: scale, access_state: "locked", report_state: "ready", pdf_state: "missing",
      actions: { page_href: "/result/attempt-123" }, report_purchase: purchase,
    });
    hoisted.fetchAttemptReport.mockResolvedValue({
      ok: true, attempt_id: "attempt-123", scale_code: scale, meta: { scale_code: scale },
      result: { type_code: "fixture", scores_pct: {} }, locked: true, report_purchase: purchase,
    });
    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);
    if (scale === "MBTI") {
      await waitFor(() => expect(hoisted.fetchAttemptReport).toHaveBeenCalled());
      expect(screen.queryByTestId("mainstream-payment-boundary")).not.toBeInTheDocument();
    } else {
      await waitFor(() => expect(screen.getByTestId("mainstream-payment-boundary")).toBeVisible());
    }
    expect(hoisted.fetchAttemptReport).toHaveBeenCalled();
    if (scale !== "MBTI") expect(hoisted.fetchAttemptResult).not.toHaveBeenCalled();
    expect(hoisted.fetchAttemptInviteUnlockProgress).not.toHaveBeenCalled();
  });

  it.each([true, false])("only opens shared MBTI checkout when free-full is explicitly off (%s)", async freeFull => {
    const purchase = {
      attempt_id: "attempt-123", unlocked: false, order_no: null, payment_state: null,
      offers: [{ provider: "alipay", sku: "MBTI_WEB_REPORT_CNY_299", currency: "CNY", amount_cents: 299 }],
    };
    hoisted.fetchAttemptReportAccess.mockResolvedValue({
      ok: true, attempt_id: "attempt-123", scale_code: "MBTI", access_state: "locked", report_state: "ready", pdf_state: "missing",
      actions: { page_href: "/result/attempt-123" }, report_purchase: purchase,
    });
    hoisted.fetchAttemptReport.mockResolvedValue({
      ok: true, attempt_id: "attempt-123", scale_code: "MBTI", meta: { scale_code: "MBTI" },
      result: { type_code: "INTJ", scores_pct: {} }, locked: true, report_purchase: purchase,
      free_full_report_mode: freeFull, paywall_suppressed: freeFull,
    });
    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);
    if (freeFull) {
      await waitFor(() => expect(hoisted.fetchAttemptResult).toHaveBeenCalled());
      expect(screen.queryByTestId("mainstream-payment-boundary")).not.toBeInTheDocument();
    } else {
      expect(await screen.findByTestId("mainstream-payment-boundary")).toBeVisible();
      expect(hoisted.fetchAttemptResult).not.toHaveBeenCalled();
    }
  });

  it.each(["BIG5_OCEAN", "ENNEAGRAM"])("opens the paid %s report on return to the original tab", async scale => {
    const purchase = { attempt_id: "attempt-123", unlocked: false, order_no: null, payment_state: null, offers: [] };
    const locked = createAccessProjection({ access_state: "locked", report_purchase: purchase });
    const unlocked = { ...purchase, unlocked: true, payment_state: "paid" };
    hoisted.fetchAttemptReportAccess.mockResolvedValueOnce(locked)
      .mockResolvedValueOnce(locked)
      .mockRejectedValueOnce(new Error("Network unavailable"))
      .mockResolvedValue(createAccessProjection({ report_purchase: unlocked }));
    hoisted.fetchAttemptReport.mockResolvedValueOnce({
      ok: true, attempt_id: "attempt-123", scale_code: scale, locked: true, report_purchase: purchase,
    }).mockResolvedValueOnce({
      ...(scale === "ENNEAGRAM" ? createEnneagramReport() : {
        ok: true, scale_code: scale, summary: "Big Five full report",
      }),
      attempt_id: "attempt-123", locked: false, report_purchase: unlocked,
    });
    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);
    expect(await screen.findByTestId("mainstream-payment-boundary")).toBeVisible();

    const returnToTab = async () => {
      await act(async () => {
        fireEvent.blur(window);
        fireEvent.focus(window);
        fireEvent(document, new Event("visibilitychange"));
      });
    };

    await returnToTab();
    expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledTimes(2);
    expect(hoisted.fetchAttemptReport).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId("mainstream-payment-boundary")).toBeVisible();

    await returnToTab();
    expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledTimes(3);
    expect(hoisted.fetchAttemptReport).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId("mainstream-payment-boundary")).toBeVisible();

    await returnToTab();
    expect(await screen.findByTestId("rich-result-report")).toBeVisible();
    expect(screen.queryByTestId("mainstream-payment-boundary")).not.toBeInTheDocument();
    expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledTimes(4);
    expect(hoisted.fetchAttemptReport).toHaveBeenCalledTimes(2);

    await returnToTab();
    expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledTimes(4);
  });

  it("discards a foreground purchase response after switching attempts", async () => {
    const lockedReport = (attemptId: string): ReportResponse => ({
      ok: true, attempt_id: attemptId, scale_code: "BIG5_OCEAN", locked: true,
      report_purchase: { attempt_id: attemptId, unlocked: false, order_no: null, payment_state: null, offers: [] },
    });
    let finishOldReport!: (report: ReportResponse) => void;
    const oldReport = new Promise<ReportResponse>(resolve => { finishOldReport = resolve; });
    const secondAttempt = "attempt-456";
    hoisted.fetchAttemptReportAccess.mockResolvedValueOnce(createAccessProjection({
      access_state: "locked", report_purchase: lockedReport("attempt-123").report_purchase,
    })).mockResolvedValueOnce(createAccessProjection()).mockResolvedValue(createAccessProjection({
      attempt_id: secondAttempt, access_state: "locked",
      actions: { page_href: "/result/" + secondAttempt },
      report_purchase: lockedReport(secondAttempt).report_purchase,
    }));
    hoisted.fetchAttemptReport.mockResolvedValueOnce(lockedReport("attempt-123"))
      .mockReturnValueOnce(oldReport).mockResolvedValue(lockedReport(secondAttempt));

    // The boundary can paint before the passive effect subscribes to tab returns.
    const subscribe = vi.spyOn(window, "addEventListener");
    const { rerender } = render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);
    try {
      expect(await screen.findByTestId("mainstream-payment-boundary")).toBeVisible();
      await waitFor(() => {
        expect(subscribe).toHaveBeenCalledWith("blur", expect.any(Function));
        expect(subscribe).toHaveBeenCalledWith("focus", expect.any(Function));
      });
    } finally {
      subscribe.mockRestore();
    }
    await act(async () => {
      fireEvent.blur(window);
      fireEvent.focus(window);
    });
    await waitFor(() => expect(hoisted.fetchAttemptReport).toHaveBeenCalledTimes(2));

    rerender(<ResultClient attemptId={secondAttempt} rolloutEnv={{} as never} />);
    await waitFor(() => expect(hoisted.fetchAttemptReport).toHaveBeenCalledTimes(3));
    expect(await screen.findByTestId("mainstream-payment-boundary")).toBeVisible();

    await act(async () => {
      finishOldReport({
        ...lockedReport("attempt-123"), locked: false, summary: "Previous full report",
        report_purchase: { ...lockedReport("attempt-123").report_purchase!, unlocked: true },
      });
    });
    expect(screen.getByTestId("mainstream-payment-boundary")).toBeVisible();
    expect(screen.queryByText("Previous full report")).not.toBeInTheDocument();
  });

  it("keeps a valid finished Enneagram V2 report on the rich report path", async () => {
    hoisted.fetchAttemptReport.mockResolvedValue(createEnneagramReport());

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
    });

    expect(screen.queryByTestId("enneagram-report-contract-error")).not.toBeInTheDocument();
    expect(screen.queryByTestId("result-summary")).not.toBeInTheDocument();
    expect(screen.queryByTestId("dimension-bars")).not.toBeInTheDocument();
  });

  it("keeps a genuinely generating Enneagram response in processing", async () => {
    hoisted.fetchAttemptReport.mockResolvedValue(createEnneagramReport({ generating: true }));

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("result-processing-wait")).toBeInTheDocument();
    });

    expect(screen.queryByTestId("enneagram-report-contract-error")).not.toBeInTheDocument();
  });

  it.each([
    ["missing top-level locale", { locale: undefined }],
    ["wrong top-level locale", { locale: "zh" }],
    [
      "wrong module locale",
      {
        enneagram_report_v2: {
          locale: "en",
          modules: [{ module_key: "instant_summary", content: { locale: "zh", body: "内部内容 T1" } }],
        },
      },
    ],
    ["malformed V2", { enneagram_report_v2: { locale: "en", pages: [] } }],
    ["missing V2", { enneagram_report_v2: undefined }],
    ["malformed V2 without a generating flag", { generating: undefined, enneagram_report_v2: { locale: "en", pages: [] } }],
  ])("fails closed for a completed Enneagram report with %s", async (_caseName, overrides) => {
    hoisted.fetchAttemptReport.mockResolvedValue(createEnneagramReport(overrides as Partial<ReportResponse>));
    hoisted.fetchAttemptResult.mockResolvedValue({
      ok: true,
      result: {
        type_code: "T1",
        dimensions: [{ code: "T1", percent: 99 }],
      },
      meta: { scale_code: "ENNEAGRAM" },
    } as ResultResponse);

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    const errorState = await screen.findByTestId("enneagram-report-contract-error");
    expect(errorState).toHaveTextContent(
      "The report data is invalid and cannot be displayed safely right now. Please try again later."
    );
    expect(screen.getByRole("button", { name: "Try again" })).toBeInTheDocument();
    expect(screen.queryByTestId("result-processing-wait")).not.toBeInTheDocument();
    expect(screen.queryByTestId("result-summary")).not.toBeInTheDocument();
    expect(screen.queryByTestId("dimension-bars")).not.toBeInTheDocument();
    expect(document.body).not.toHaveTextContent(/T[1-9]/);
    expect(hoisted.fetchAttemptResult).not.toHaveBeenCalled();
  });

  it("renders the localized safe contract error and reloads on demand", async () => {
    expect(resolveEnneagramContractErrorCopy("zh")).toEqual({
      message: "结果报告数据异常，暂时无法安全展示。请稍后重试。",
      action: "重新加载",
    });
    hoisted.fetchAttemptReport
      .mockResolvedValueOnce(createEnneagramReport({ locale: undefined }))
      .mockResolvedValueOnce(createEnneagramReport());

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    expect(await screen.findByTestId("enneagram-report-contract-error")).toHaveTextContent(
      "The report data is invalid and cannot be displayed safely right now. Please try again later."
    );
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));

    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
    });
    expect(hoisted.fetchAttemptReport).toHaveBeenCalledTimes(2);
  });

  it("does not persist or link from a raw result URL bearer token", async () => {
    hoisted.search = "token=fm_url_bearer_result_123456";
    hoisted.pendingAnonLinkAttempts = ["attempt_pending_from_queue"];
    hoisted.getFmToken.mockReturnValue(null);
    hoisted.fetchAttemptReport.mockResolvedValue(cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse);

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
    });

    expect(hoisted.setFmToken).not.toHaveBeenCalled();
    expect(hoisted.shouldLinkAnonAttemptsOnLoginSuccess).not.toHaveBeenCalled();
    expect(hoisted.linkAnonAttemptsOnceOnLoginSuccess).not.toHaveBeenCalled();
  });

  it("passes result access_token through result read APIs", async () => {
    hoisted.search = "access_token=result_lookup_token_123";
    hoisted.fetchAttemptReport.mockResolvedValue(cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse);

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
    });

    const [reportAccessParams] = hoisted.fetchAttemptReportAccess.mock.calls[0] ?? [];
    expect(reportAccessParams).toEqual(expect.objectContaining({ attemptId: "attempt-123" }));
    expect(reportAccessParams).toEqual(expect.objectContaining({ accessToken: "result_lookup_token_123" }));

    const [reportParams] = hoisted.fetchAttemptReport.mock.calls[0] ?? [];
    expect(reportParams).toEqual(expect.objectContaining({ attemptId: "attempt-123" }));
    expect(reportParams).toEqual(expect.objectContaining({ accessToken: "result_lookup_token_123" }));
  });

  it("passes session handoff result tokens through result read APIs without URL query tokens", async () => {
    window.sessionStorage.setItem("fm.result_access_token.attempt-123", "result_lookup_token_handoff");
    hoisted.fetchAttemptReport.mockResolvedValue(cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse);

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
    });

    const [reportAccessParams] = hoisted.fetchAttemptReportAccess.mock.calls[0] ?? [];
    expect(reportAccessParams).toEqual(expect.objectContaining({ attemptId: "attempt-123" }));
    expect(reportAccessParams).toEqual(expect.objectContaining({ accessToken: "result_lookup_token_handoff" }));

    const [reportParams] = hoisted.fetchAttemptReport.mock.calls[0] ?? [];
    expect(reportParams).toEqual(expect.objectContaining({ attemptId: "attempt-123" }));
    expect(reportParams).toEqual(expect.objectContaining({ accessToken: "result_lookup_token_handoff" }));
    expect(hoisted.search).not.toContain("access_token");
  });

  it.each([null, "fm_previous_account"])("skips account linking for guest sessions with account marker %s", async marker => {
    if (marker) window.localStorage.setItem("fm_account_session_v1", marker);
    hoisted.getFmToken.mockReturnValue("fm_guest_session");
    hoisted.pendingAnonLinkAttempts = ["attempt_pending_from_queue"];
    hoisted.shouldLinkAnonAttemptsOnLoginSuccess.mockReturnValue(true);
    hoisted.fetchAttemptReport.mockResolvedValue(cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse);
    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);
    await waitFor(() => expect(hoisted.fetchAttemptReport).toHaveBeenCalled());
    expect(hoisted.shouldLinkAnonAttemptsOnLoginSuccess).not.toHaveBeenCalled();
    expect(hoisted.linkAnonAttemptsOnceOnLoginSuccess).not.toHaveBeenCalled();
  });

  it("links pending result attempts with a matching signed-in account session", async () => {
    window.localStorage.setItem("fm_account_session_v1", "fm_stored_result_link_123456");
    hoisted.pendingAnonLinkAttempts = ["attempt_pending_from_queue"];
    hoisted.getFmToken.mockReturnValue("fm_stored_result_link_123456");
    hoisted.shouldLinkAnonAttemptsOnLoginSuccess.mockReturnValue(true);
    hoisted.fetchAttemptReport.mockResolvedValue(cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse);

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(hoisted.linkAnonAttemptsOnceOnLoginSuccess).toHaveBeenCalledWith({
        authToken: "fm_stored_result_link_123456",
        anonId: "anon_result_test",
        attemptIds: ["attempt-123", "attempt_pending_from_queue"],
      });
    });

    expect(hoisted.setFmToken).not.toHaveBeenCalled();
    expect(hoisted.shouldLinkAnonAttemptsOnLoginSuccess).toHaveBeenCalledWith({
      authToken: "fm_stored_result_link_123456",
      anonId: "anon_result_test",
      attemptIds: ["attempt-123", "attempt_pending_from_queue"],
    });
  });

  it("keeps the MBTI page on the rich report path when projection is ready even if legacy hero fields are thin", async () => {
    const reportFixture = cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse;
    reportFixture.mbti_access_hub_v1 = createMbtiAccessHubRaw("attempt-123");
    expect(reportFixture.mbti_public_projection_v1?.canonical_type_code).toBe("ENFP");
    expect(reportFixture.mbti_access_hub_v1?.report_access?.attempt_id).toBe("attempt-123");
    expect(reportFixture.cta).toMatchObject({
      visible: true,
      kind: "upsell",
      target_sku: "MBTI_REPORT_FULL",
      target_sku_effective: "MBTI_REPORT_FULL_199",
    });
    expect(reportFixture.modules_offered).toEqual(["career", "relationships", "core_full"]);
    expect(reportFixture.modules_preview).toEqual(["career", "relationships", "core_full"]);
    expect(Array.isArray(reportFixture.report?.recommended_reads)).toBe(true);
    expect(reportFixture.report?.layers?.identity).toMatchObject({
      title: "Legacy authored overview title",
      subtitle: "Legacy authored overview subtitle",
    });
    reportFixture.summary = undefined;
    if (reportFixture.report) {
      reportFixture.report.identity_card = {
        type_code: "ENFP-T",
      };
      reportFixture.report.profile = {
        type_code: "ENFP-T",
      };
    }
    hoisted.fetchAttemptReport.mockResolvedValue(reportFixture);

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report")).toHaveTextContent(
        "Projection-first summary that should replace the legacy hero copy on result pages."
      );
    });

    expect(hoisted.fetchAttemptReport).toHaveBeenCalledWith({
      attemptId: "attempt-123",
      anonId: "anon_result_test",
      locale: "en",
    });
    expect(hoisted.ensureFmTokenReady).toHaveBeenCalledWith({
      anonId: "anon_result_test",
      forceRefresh: true,
      locale: "en",
    });
    expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledWith({
      attemptId: "attempt-123",
      anonId: "anon_result_test",
      locale: "en",
    });
    expect(hoisted.fetchAttemptInviteUnlockProgress).not.toHaveBeenCalled();
    expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledTimes(1);
    expect(hoisted.fetchAttemptReport).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
    expect(screen.getByTestId("rich-result-report")).toHaveAttribute("data-unlock-stage", "locked");
    expect(screen.getByTestId("rich-result-report")).toHaveAttribute("data-unlock-source", "none");
    expect(hoisted.fetchAttemptResult).not.toHaveBeenCalled();
    expect(screen.queryByTestId("result-summary")).not.toBeInTheDocument();
    expect(screen.queryByTestId("dimension-bars")).not.toBeInTheDocument();
  });

  it("does not start invite-unlocks polling while rendering the MBTI print route", async () => {
    const setIntervalSpy = vi.spyOn(window, "setInterval");
    const reportFixture = cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse;
    reportFixture.mbti_access_hub_v1 = createMbtiAccessHubRaw("attempt-123");
    hoisted.fetchAttemptReportAccess.mockResolvedValue(createAccessProjection());
    hoisted.fetchAttemptReport.mockResolvedValue(reportFixture);

    render(
      <ResultClient
        attemptId="attempt-123"
        rolloutEnv={{} as never}
        printMode
        printSnapshotRoute
        printSnapshotSurface="mbti.result_page_snapshot.v4"
        printAccessToken="print_result_access_token_123"
        snapshotContentStatus={readySnapshotContentStatus}
      />
    );

    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
    });
    expect(screen.getByTestId("mbti-result-shell")).toBeInTheDocument();
    expect(screen.getByTestId("mbti-desktop-clone-shell")).toBeInTheDocument();
    expect(screen.queryByTestId("mbti-result-pdf-shell")).not.toBeInTheDocument();
    expect(screen.getByText("Influential Traits")).toBeInTheDocument();

    expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledWith({
      attemptId: "attempt-123",
      locale: "en",
      accessToken: "print_result_access_token_123",
      skipAuth: true,
      includeAnonId: false,
    });
    expect(hoisted.fetchAttemptReport).toHaveBeenCalledWith({
      attemptId: "attempt-123",
      locale: "en",
      accessToken: "print_result_access_token_123",
      skipAuth: true,
      includeAnonId: false,
    });
    expect(hoisted.ensureFmTokenReady).not.toHaveBeenCalled();
    expect(hoisted.fetchAttemptInviteUnlockProgress).not.toHaveBeenCalled();
    expect(setIntervalSpy.mock.calls.some(([, delay]) => delay === 15000)).toBe(false);

    setIntervalSpy.mockRestore();
  });

  it("uses server-prefetched print data without client report fetches or invite-unlocks polling", async () => {
    const setIntervalSpy = vi.spyOn(window, "setInterval");
    const reportFixture = cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse;
    reportFixture.report_purchase = {attempt_id: "attempt-123", unlocked: true, order_no: "paid-order", payment_state: "paid", offers: []};
    reportFixture.mbti_access_hub_v1 = createMbtiAccessHubRaw("attempt-123");
    const initialReportAccess = createAccessProjection();

    render(
      <ResultClient
        attemptId="attempt-123"
        rolloutEnv={{} as never}
        printMode
        printSnapshotRoute
        printSnapshotSurface="mbti.result_page_snapshot.v4"
        printAccessToken="print_result_access_token_123"
        initialReportAccess={initialReportAccess}
        initialReportData={reportFixture}
        snapshotContentStatus={readySnapshotContentStatus}
      />
    );

    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
    });
    expect(screen.queryByTestId("mainstream-payment-boundary")).not.toBeInTheDocument();
    expect(screen.getByTestId("mbti-result-shell")).toBeInTheDocument();
    expect(screen.getByTestId("mbti-desktop-clone-shell")).toBeInTheDocument();
    expect(screen.queryByTestId("mbti-result-pdf-shell")).not.toBeInTheDocument();
    expect(screen.queryByText("FERMATMIND MBTI RESULT")).not.toBeInTheDocument();
    expect(screen.queryByText("PDF 保留当前结果页的核心阅读内容。职业推荐、历史结果与订单入口请回到结果页继续使用。")).not.toBeInTheDocument();

    expect(hoisted.fetchAttemptReportAccess).not.toHaveBeenCalled();
    expect(hoisted.fetchAttemptReport).not.toHaveBeenCalled();
    expect(hoisted.fetchAttemptResult).not.toHaveBeenCalled();
    expect(hoisted.ensureFmTokenReady).not.toHaveBeenCalled();
    expect(hoisted.fetchAttemptInviteUnlockProgress).not.toHaveBeenCalled();
    expect(setIntervalSpy.mock.calls.some(([, delay]) => delay === 15000)).toBe(false);
    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report").parentElement).toContainElement(
        document.getElementById("fermat-pdf-ready")
      );
    });
    expect(document.getElementById("fermat-pdf-ready")).toHaveAttribute("data-pdf-ready", "true");
    expect((window as typeof window & { __FERMAT_PDF_READY__?: boolean }).__FERMAT_PDF_READY__).toBe(true);

    setIntervalSpy.mockRestore();
  });

  it("waits for delayed published content attributes after MBTI sections mount", async () => {
    hoisted.pdfContentPending = true;
    const reportFixture = cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse;
    reportFixture.mbti_access_hub_v1 = createMbtiAccessHubRaw("attempt-123");
    render(
      <ResultClient
        attemptId="attempt-123"
        rolloutEnv={{} as never}
        printMode
        printSnapshotRoute
        printSnapshotSurface="mbti.result_page_snapshot.v4"
        printAccessToken="print_result_access_token_123"
        initialReportAccess={createAccessProjection()}
        initialReportData={reportFixture}
        snapshotContentStatus={readySnapshotContentStatus}
      />
    );
    await waitFor(() => expect(screen.getByTestId("mbti-desktop-clone-shell")).toBeInTheDocument());
    await act(async () => { await new Promise((resolve) => setTimeout(resolve, 20)); });
    expect(window.__FERMAT_PDF_READY__).not.toBe(true);
    expect(window.__FERMAT_PDF_ERROR__).toBeUndefined();

    // The child completes its catalog/intro request without changing parent props.
    act(() => {
      document.querySelectorAll('[data-pdf-content-ready="false"]').forEach((node) => {
        node.setAttribute("data-pdf-content-ready", "true");
      });
    });
    await waitFor(() => expect(window.__FERMAT_PDF_READY__).toBe(true));
    expect(window.__FERMAT_PDF_ERROR__).toBeUndefined();
  });

  it("fails closed when the MBTI print route has no server-prefetched desktop clone content", async () => {
    const reportFixture = cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse;
    reportFixture.mbti_access_hub_v1 = createMbtiAccessHubRaw("attempt-123");
    const initialReportAccess = createAccessProjection();
    const missingContentStatus: MbtiSnapshotContentStatus = {
      ok: false,
      code: "DESKTOP_CLONE_CONTENT_MISSING",
      missing: ["desktop_clone_content"],
    };

    render(
      <ResultClient
        attemptId="attempt-123"
        rolloutEnv={{} as never}
        printMode
        printSnapshotRoute
        printSnapshotSurface="mbti.result_page_snapshot.v4"
        printAccessToken="print_result_access_token_123"
        initialReportAccess={initialReportAccess}
        initialReportData={reportFixture}
        snapshotContentStatus={missingContentStatus}
      />
    );

    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
    });
    await waitFor(() => {
      expect((window as typeof window & { __FERMAT_PDF_ERROR__?: string }).__FERMAT_PDF_ERROR__).toBe("DESKTOP_CLONE_CONTENT_MISSING");
    });

    expect(document.getElementById("fermat-pdf-ready")).toBeNull();
    expect((window as typeof window & { __FERMAT_PDF_READY__?: boolean }).__FERMAT_PDF_READY__).not.toBe(true);
    expect(screen.queryByText("Placeholder trait slot")).not.toBeInTheDocument();
  });

  it("does not mark the MBTI print route ready when placeholder content is present", async () => {
    document.body.insertAdjacentHTML("beforeend", '<div data-pdf-placeholder="true">Placeholder trait slot</div>');
    const reportFixture = cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse;
    reportFixture.mbti_access_hub_v1 = createMbtiAccessHubRaw("attempt-123");
    const initialReportAccess = createAccessProjection();

    render(
      <ResultClient
        attemptId="attempt-123"
        rolloutEnv={{} as never}
        printMode
        printSnapshotRoute
        printSnapshotSurface="mbti.result_page_snapshot.v4"
        printAccessToken="print_result_access_token_123"
        initialReportAccess={initialReportAccess}
        initialReportData={reportFixture}
        snapshotContentStatus={readySnapshotContentStatus}
      />
    );

    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
    });
    await waitFor(() => {
      expect((window as typeof window & { __FERMAT_PDF_ERROR__?: string }).__FERMAT_PDF_ERROR__).toBe("PDF_PLACEHOLDER_CONTENT");
    });

    expect(document.getElementById("fermat-pdf-ready")).toBeNull();
    expect((window as typeof window & { __FERMAT_PDF_READY__?: boolean }).__FERMAT_PDF_READY__).not.toBe(true);
    document.querySelector('[data-pdf-placeholder="true"]')?.remove();
  });

  it("does not mark the MBTI print route ready when the cookie banner is present", async () => {
    document.body.insertAdjacentHTML("beforeend", '<div data-cookie-banner="true">Cookie</div>');
    const reportFixture = cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse;
    reportFixture.mbti_access_hub_v1 = createMbtiAccessHubRaw("attempt-123");
    const initialReportAccess = createAccessProjection();

    render(
      <ResultClient
        attemptId="attempt-123"
        rolloutEnv={{} as never}
        printMode
        printSnapshotRoute
        printSnapshotSurface="mbti.result_page_snapshot.v4"
        printAccessToken="print_result_access_token_123"
        initialReportAccess={initialReportAccess}
        initialReportData={reportFixture}
        snapshotContentStatus={readySnapshotContentStatus}
      />
    );

    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
    });
    await waitFor(() => {
      expect((window as typeof window & { __FERMAT_PDF_ERROR__?: string }).__FERMAT_PDF_ERROR__).toBe("PDF_RENDER_BLOCKER_PRESENT");
    });

    expect(document.getElementById("fermat-pdf-ready")).toBeNull();
    expect((window as typeof window & { __FERMAT_PDF_READY__?: boolean }).__FERMAT_PDF_READY__).not.toBe(true);
    document.querySelector('[data-cookie-banner="true"]')?.remove();
  });

  it("fails closed when print mode lacks the v4 snapshot route contract", async () => {
    const reportFixture = cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse;
    reportFixture.mbti_access_hub_v1 = createMbtiAccessHubRaw("attempt-123");
    const initialReportAccess = createAccessProjection();

    render(
      <ResultClient
        attemptId="attempt-123"
        rolloutEnv={{} as never}
        printMode
        printAccessToken="print_result_access_token_123"
        initialReportAccess={initialReportAccess}
        initialReportData={reportFixture}
      />
    );

    await waitFor(() => {
      expect((window as typeof window & { __FERMAT_PDF_ERROR__?: string }).__FERMAT_PDF_ERROR__).toBe("PDF_SURFACE_MISMATCH");
    });

    expect(document.getElementById("fermat-pdf-ready")).toBeNull();
    expect((window as typeof window & { __FERMAT_PDF_READY__?: boolean }).__FERMAT_PDF_READY__).not.toBe(true);
  });

  it.each(["storage", "fm-account-changed", "focus"])("reopens the same RIASEC report after account verification (%s)", async (eventName) => {
    const guestToken = "fm_result_test_token";
    const ownerToken = "fm_verified_report_owner";
    const denied = new ApiError({ status: 404, errorCode: "RESOURCE_NOT_FOUND", message: "attempt not found." });

    hoisted.fetchAttemptReportAccess.mockImplementation(async () => {
      if (hoisted.getFmToken() !== ownerToken) throw denied;
      return createAccessProjection();
    });
    hoisted.fetchAttemptResult.mockRejectedValue(denied);
    hoisted.fetchAttemptSubmission.mockRejectedValue(denied);
    hoisted.fetchAttemptReport.mockResolvedValue(createRiasecSnapshotReport());

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);
    await screen.findByTestId("result-generation-recheck");

    await act(async () => {
      window.dispatchEvent(new StorageEvent("storage"));
    });
    expect(hoisted.getFmToken()).toBe(guestToken);
    expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledTimes(2);
    expect(hoisted.fetchAttemptReport).not.toHaveBeenCalled();

    try {
      await act(async () => {
        hoisted.getFmToken.mockReturnValue(ownerToken);
        window.localStorage.setItem("fm_account_session_v1", ownerToken);
        window.dispatchEvent(new Event(eventName));
        window.dispatchEvent(new Event(eventName));
      });

      expect(await screen.findByTestId("rich-result-report")).toHaveTextContent("riasec-snapshot-rich-report");
      expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledTimes(3);
      expect(hoisted.fetchAttemptReport).toHaveBeenCalledTimes(1);
      expect(hoisted.fetchAttemptReport).toHaveBeenCalledWith({
        attemptId: "attempt-123",
        anonId: "anon_result_test",
        locale: "en",
      });
    } finally {
      window.localStorage.removeItem("fm_account_session_v1");
    }
  });

  it("renders RIASEC from the snapshot-bound report projection without falling back to result projection", async () => {
    hoisted.fetchAttemptReport.mockResolvedValue(createRiasecSnapshotReport());

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report")).toHaveTextContent("riasec-snapshot-rich-report");
    });

    expect(hoisted.fetchAttemptReport).toHaveBeenCalledWith({
      attemptId: "attempt-123",
      anonId: "anon_result_test",
      locale: "en",
    });
    expect(hoisted.fetchAttemptResult).not.toHaveBeenCalled();
    expect(screen.queryByTestId("result-summary")).not.toBeInTheDocument();
    expect(screen.queryByTestId("dimension-bars")).not.toBeInTheDocument();
  });

  it.each(["en", "zh"])("shows the %s email gate and resumes after a failed binding retry", async (locale) => {
    hoisted.pathname = `/${locale}/result/attempt-123`;
    hoisted.fetchAttemptReportAccess.mockRejectedValueOnce(
      new ApiError({
        status: 428,
        errorCode: "EMAIL_BIND_REQUIRED",
        message: "email binding required to view this result.",
        details: {
          attempt_id: "attempt-123",
          bind_endpoint: "/api/v0.3/attempts/attempt-123/email-bind",
        },
      })
    );
    hoisted.fetchAttemptReport.mockResolvedValue(cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse);

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("result-email-gate")).toHaveTextContent(
        locale === "zh"
          ? "输入邮箱即可查看并找回该邮箱下保存的结果，请使用你自己的邮箱。"
          : "Enter your own email to view and recover results saved under that address."
      );
    });

    expect(hoisted.fetchAttemptResult).not.toHaveBeenCalled();

    hoisted.bindAttemptEmail.mockRejectedValueOnce(new ApiError({ status: 503, errorCode: "RETRY", message: "Please retry." }));
    fireEvent.change(screen.getByTestId("result-email-gate-input"), {
      target: { value: "Owner@Example.Test" },
    });
    fireEvent.submit(screen.getByTestId("result-email-gate-submit").closest("form") as HTMLFormElement);

    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Please retry."));
    expect(screen.getByTestId("result-email-gate")).toBeInTheDocument();
    expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledTimes(1);
    fireEvent.submit(screen.getByTestId("result-email-gate-submit").closest("form") as HTMLFormElement);

    await waitFor(() => {
      expect(hoisted.bindAttemptEmail).toHaveBeenCalledWith({
        attemptId: "attempt-123",
        email: "owner@example.test",
        anonId: "anon_result_test",
        locale,
        surface: "result_gate",
      });
    });

    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
    });

    expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledTimes(2);
  });

  it.each([
    ["en", true], ["en", false], ["en", undefined],
    ["zh", true], ["zh", false], ["zh", undefined],
  ] as const)("keeps the %s result visible (email queued: %s) and reports the email queue status accurately", async (locale, queued) => {
    hoisted.pathname = `/${locale}/result/attempt-123`;
    hoisted.bindAttemptEmail.mockResolvedValue({ ok: true, ...(queued === undefined ? {} : { result_access_link_email_queued: queued }) });
    hoisted.fetchAttemptReport.mockResolvedValue(cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse);

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
    });

    expect(screen.getByTestId("result-email-recovery-card")).toHaveTextContent(
      locale === "zh" ? "保存邮箱，随时找回这份结果" : "Save an email to recover this result"
    );
    expect(screen.getByTestId("result-email-recovery-card")).not.toHaveTextContent("Result recovery");
    expect(screen.getByTestId("result-email-recovery-card")).not.toHaveTextContent("This does not block the free result preview");
    expect(screen.queryByTestId("result-email-gate")).not.toBeInTheDocument();

    fireEvent.change(screen.getByTestId("result-email-recovery-input"), {
      target: { value: "Owner@Example.Test" },
    });
    fireEvent.submit(screen.getByTestId("result-email-recovery-submit").closest("form") as HTMLFormElement);

    await waitFor(() => {
      expect(hoisted.bindAttemptEmail).toHaveBeenCalledWith({
        attemptId: "attempt-123",
        email: "owner@example.test",
        anonId: "anon_result_test",
        locale,
        surface: "result_recovery",
      });
    });

    expect(screen.getByTestId("result-email-recovery-feedback")).toHaveTextContent(
      queued === true
        ? locale === "zh" ? "访问链接已加入发送队列" : "An access link is queued for sending"
        : queued === false
          ? locale === "zh" ? "访问链接暂时无法发送" : "an access link could not be queued"
          : locale === "zh" ? "邮箱已保存。你可以继续查看当前结果。" : "Email saved. This result remains available here."
    );
    expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
  });

  it.each(["en", "zh"])("keeps the %s result visible when saving the recovery email fails", async (locale) => {
    hoisted.pathname = `/${locale}/result/attempt-123`;
    hoisted.fetchAttemptReport.mockResolvedValue(cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse);
    hoisted.bindAttemptEmail.mockRejectedValueOnce(new ApiError({ status: 503, errorCode: "RETRY", message: "Please retry." }));
    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);
    await screen.findByTestId("result-email-recovery-card");
    fireEvent.change(screen.getByTestId("result-email-recovery-input"), { target: { value: "owner@example.test" } });
    fireEvent.submit(screen.getByTestId("result-email-recovery-submit").closest("form") as HTMLFormElement);
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Please retry."));
    expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
    expect(screen.queryByTestId("result-email-recovery-feedback")).not.toBeInTheDocument();
  });

  it("keeps MBTI continue-test attribution params for recommendation scene links", () => {
    const recommendationAttribution = buildMbtiEntryTrackingPayload({
      locale: "en",
      formCode: "mbti_144",
      entrySurface: "mbti_career_recommendation_detail",
      sourcePageType: "recommendation_detail",
      targetAction: "start_mbti_test_recommendation_intp_team",
      sourcePath: "/en/career/recommendations/mbti/intp-a",
    });

    expect(recommendationAttribution).toMatchObject({
      form_code: "mbti_144",
      entry_surface: "mbti_career_recommendation_detail",
      source_page_type: "recommendation_detail",
      target_action: "start_mbti_test_recommendation_intp_team",
      test_slug: "mbti-personality-test-16-personality-types",
      locale: "en",
      landing_path: "/en/career/recommendations/mbti/intp-a",
    });
  });

  it("keeps the page on the rich report path when report access is locked but the report page is ready", async () => {
    const reportFixture = cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse;
    reportFixture.mbti_access_hub_v1 = createMbtiAccessHubRaw("attempt-123");
    hoisted.fetchAttemptReportAccess.mockResolvedValue(
      createAccessProjection({
        access_state: "locked",
        report_state: "ready",
        pdf_state: "missing",
        actions: {
          page_href: "/result/attempt-123",
          pdf_href: null,
          history_href: "/history/mbti",
          lookup_href: "/orders/lookup",
        },
      })
    );
    hoisted.fetchAttemptReport.mockResolvedValue(reportFixture);

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
    });

    expect(hoisted.fetchAttemptReport).toHaveBeenCalledWith({
      attemptId: "attempt-123",
      anonId: "anon_result_test",
      locale: "en",
    });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.queryByTestId("result-summary")).not.toBeInTheDocument();
  });

  it("keeps BIG5 on the rich report path when report access and report payload are both ready", async () => {
    const reportFixture = {
      locked: false,
      variant: "full",
      quality: { level: "A" },
      big5_public_projection_v1: {
        schema_version: "big5.public_projection.v1",
        explainability_summary: {
          headline: "This profile is primarily driven by Openness.",
        },
      },
      report: {
        scale_code: "BIG5_OCEAN",
        profile: {
          type_name: "Openness-led profile",
        },
        sections: [
          {
            key: "traits.overview",
            title: "Traits Overview",
            access_level: "free",
            blocks: [{ kind: "paragraph", body: "Big Five overview block." }],
          },
        ],
      },
      meta: {
        scale_code: "BIG5_OCEAN",
      },
    } as ReportResponse;

    hoisted.fetchAttemptReportAccess.mockResolvedValue(
      createAccessProjection({
        attempt_id: "attempt-big5-123",
        actions: {
          page_href: "/result/attempt-big5-123",
          pdf_href: "/api/v0.3/attempts/attempt-big5-123/report.pdf",
          history_href: "/history/big5",
          lookup_href: "/orders/lookup",
        },
      })
    );
    hoisted.fetchAttemptReport.mockResolvedValue(reportFixture);

    render(<ResultClient attemptId="attempt-big5-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report")).toHaveTextContent(
        "This profile is primarily driven by Openness."
      );
    });

    expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledWith({
      attemptId: "attempt-big5-123",
      anonId: "anon_result_test",
      locale: "en",
    });
    expect(hoisted.fetchAttemptReport).toHaveBeenCalledWith({
      attemptId: "attempt-big5-123",
      anonId: "anon_result_test",
      locale: "en",
    });
    expect(hoisted.fetchAttemptInviteUnlockProgress).not.toHaveBeenCalled();
    expect(hoisted.fetchAttemptResult).not.toHaveBeenCalled();
    expect(screen.queryByTestId("result-summary")).not.toBeInTheDocument();
  });

  it("keeps the page in processing state when the report endpoint is still generating", async () => {
    const reportFixture = cloneFixture(reportReadyMbtiFreeFixture) as ReportResponse;
    reportFixture.generating = true;
    hoisted.fetchAttemptReportAccess.mockResolvedValue(
      createAccessProjection({
        report_state: "pending",
        pdf_state: "unavailable",
        reason_code: "projection_pending",
      })
    );
    hoisted.fetchAttemptReport.mockResolvedValue(reportFixture);

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("result-processing-wait")).toBeInTheDocument();
    });

    expect(screen.getByRole("progressbar")).not.toHaveAttribute("aria-valuenow");
    expect(screen.queryByText("phase-1")).not.toBeInTheDocument();
    expect(screen.getByText("Your result page will appear once the backend has assembled the full page. Minimum wait: 10 seconds.")).toBeInTheDocument();
    expect(hoisted.fetchAttemptResult).not.toHaveBeenCalled();
    expect(screen.queryByTestId("rich-result-report")).not.toBeInTheDocument();
  });

  it("stops automatic polling at 90 seconds and recovers the same attempt manually", async () => {
    vi.useFakeTimers();
    hoisted.fetchAttemptReportAccess.mockResolvedValue(
      createAccessProjection({ report_state: "pending", pdf_state: "unavailable", reason_code: "projection_pending" })
    );

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);
    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });
    expect(screen.getByTestId("result-processing-wait")).toBeInTheDocument();

    await act(async () => {
      await vi.advanceTimersByTimeAsync(90_000);
    });
    expect(screen.getByTestId("result-generation-timeout")).toHaveTextContent(
      "Your result is still being generated. Your answers have been saved."
    );
    expect(hoisted.trackEvent).toHaveBeenCalledWith("result_generation_timeout", expect.not.objectContaining({ attempt_id: expect.anything() }));

    hoisted.fetchAttemptReportAccess.mockResolvedValue(createAccessProjection());
    hoisted.fetchAttemptReport.mockResolvedValue(createRiasecSnapshotReport());
    const accessChecksBeforeManualRecovery = hoisted.fetchAttemptReportAccess.mock.calls.length;
    const recheck = screen.getByTestId("result-generation-recheck");
    fireEvent.click(recheck);
    fireEvent.click(recheck);
    expect(recheck).toBeDisabled();
    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });
    expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledTimes(accessChecksBeforeManualRecovery + 1);
    expect(screen.getByTestId("rich-result-report")).toHaveTextContent("riasec-snapshot-rich-report");
    expect(hoisted.trackEvent).toHaveBeenCalledWith("result_generation_recovery_succeeded", expect.not.objectContaining({ attempt_id: expect.anything() }));
  });

  it("honors Retry-After while polling a delayed result", async () => {
    vi.useFakeTimers();
    hoisted.fetchAttemptReportAccess
      .mockResolvedValueOnce(createAccessProjection({
        report_state: "pending",
        pdf_state: "unavailable",
        reason_code: "projection_pending",
        retry_after_seconds: 7,
      }))
      .mockResolvedValue(createAccessProjection());
    hoisted.fetchAttemptReport.mockResolvedValue(createRiasecSnapshotReport());

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);
    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });
    expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledTimes(1);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(6_999);
    });
    expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledTimes(1);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1);
      await Promise.resolve();
    });
    expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledTimes(2);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(3_000);
      await Promise.resolve();
    });
    expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
  });

  it("does not let an in-flight poll replace the 90-second recovery state", async () => {
    vi.useFakeTimers();
    let resolveInFlight: ((value: ReturnType<typeof createAccessProjection>) => void) | null = null;
    hoisted.fetchAttemptReportAccess
      .mockResolvedValueOnce(createAccessProjection({ report_state: "pending", pdf_state: "unavailable" }))
      .mockImplementationOnce(() => new Promise((resolve) => {
        resolveInFlight = resolve;
      }));

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);
    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
      await vi.advanceTimersByTimeAsync(3_000);
    });
    expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledTimes(2);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(87_000);
    });
    expect(screen.getByTestId("result-generation-timeout")).toBeInTheDocument();
    await act(async () => {
      resolveInFlight?.(createAccessProjection({ report_state: "pending", pdf_state: "unavailable" }));
      await Promise.resolve();
    });
    expect(screen.getByTestId("result-generation-timeout")).toBeInTheDocument();
    expect(screen.queryByTestId("result-processing-wait")).not.toBeInTheDocument();
  });

  it("keeps the timeout recovery state when an in-flight poll rejects", async () => {
    vi.useFakeTimers();
    let rejectInFlight: ((reason: Error) => void) | null = null;
    hoisted.fetchAttemptReportAccess
      .mockResolvedValueOnce(createAccessProjection({ report_state: "pending", pdf_state: "unavailable" }))
      .mockImplementationOnce(() => new Promise((_resolve, reject) => {
        rejectInFlight = reject;
      }));

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);
    await act(async () => {
      await Promise.resolve();
      await vi.advanceTimersByTimeAsync(3_000);
      await vi.advanceTimersByTimeAsync(87_000);
    });
    expect(screen.getByTestId("result-generation-timeout")).toBeInTheDocument();
    await act(async () => {
      rejectInFlight?.(new ApiError({ status: 503, errorCode: "SERVICE_UNAVAILABLE", message: "internal detail" }));
      await Promise.resolve();
    });
    expect(screen.getByTestId("result-generation-timeout")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("localizes final submission failure and offers same-attempt recovery without raw backend text", async () => {
    hoisted.fetchAttemptReportAccess.mockResolvedValue(
      createAccessProjection({ access_state: "unavailable", report_state: "unavailable", reason_code: "report_unavailable" })
    );
    hoisted.fetchAttemptResult.mockRejectedValue(new ApiError({ status: 404, errorCode: "RESULT_NOT_FOUND", message: "result not found." }));
    hoisted.fetchAttemptSubmission.mockResolvedValue({
      ok: true,
      attempt_id: "attempt-123",
      generating: false,
      submission: { id: "sub_failed", state: "failed", error_message: "submission failed." },
    });

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Your answers are saved"));
    expect(screen.getByRole("alert")).not.toHaveTextContent("submission failed.");
    expect(screen.getByTestId("result-generation-recheck")).toBeEnabled();
    expect(hoisted.trackEvent).toHaveBeenCalledTimes(1);
    expect(hoisted.trackEvent).toHaveBeenCalledWith("result_generation_final_failure", {
      scale_code: "UNKNOWN",
      route: "/result/[id]",
      locale: "en",
    });
  });

  it("recovers the same saved attempt after a page refresh", async () => {
    hoisted.fetchAttemptReportAccess.mockResolvedValue(
      createAccessProjection({ report_state: "pending", pdf_state: "unavailable", reason_code: "projection_pending" })
    );
    const first = render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);
    await waitFor(() => expect(screen.getByTestId("result-processing-wait")).toBeInTheDocument());
    first.unmount();

    hoisted.fetchAttemptReportAccess.mockResolvedValue(createAccessProjection());
    hoisted.fetchAttemptReport.mockResolvedValue(createRiasecSnapshotReport());
    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);
    await waitFor(() => expect(screen.getByTestId("rich-result-report")).toHaveTextContent("riasec-snapshot-rich-report"));
    expect(hoisted.fetchAttemptSubmission).not.toHaveBeenCalled();
  });

  it("renders Big Five V2 payload when legacy generation is still flagged", async () => {
    hoisted.fetchAttemptReportAccess.mockResolvedValue(
      createAccessProjection({
        report_state: "ready",
        pdf_state: "ready",
      })
    );
    hoisted.fetchAttemptReport.mockResolvedValue({
      ok: true,
      generating: true,
      meta: {
        generating: true,
        scale_code: "BIG5_OCEAN",
      },
      scale_code: "BIG5_OCEAN",
      report: [],
      big5_result_page_v2: {
        schema_version: "fap.big5.result_page.v2",
        payload_key: "big5_result_page_v2",
      },
    } as unknown as ReportResponse);

    render(<ResultClient attemptId="attempt-big5-v2" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report")).toHaveTextContent("big5-v2-rich-report");
    });

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.queryByTestId("result-processing-wait")).not.toBeInTheDocument();
    expect(hoisted.fetchAttemptResult).not.toHaveBeenCalled();
  });

  it("shows the controlled processing gate early after MBTI access projection is identified", async () => {
    hoisted.fetchAttemptReportAccess.mockResolvedValue(
      createAccessProjection({
        report_state: "pending",
        pdf_state: "unavailable",
        reason_code: "projection_pending",
        mbti_form_v1: {
          form_code: "mbti_93",
          scale_code: "MBTI",
        },
      })
    );
    hoisted.fetchAttemptReport.mockReset();

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("result-processing-wait")).toBeInTheDocument();
    });

    expect(hoisted.trackEvent).toHaveBeenCalledWith(
      "ui_report_loading_phase",
      expect.objectContaining({
        scale_code: "MBTI",
        phase: "result_bootstrap_start",
        stage_detail: "access_projection_loaded",
      })
    );
    expect(hoisted.fetchAttemptReport).not.toHaveBeenCalled();
    expect(screen.getByRole("progressbar")).not.toHaveAttribute("aria-valuenow");
    expect(screen.queryByText("phase-1")).not.toBeInTheDocument();
  });

  it("shows a ready MBTI report immediately after a real pending response resolves", async () => {
    vi.useFakeTimers();
    try {
      hoisted.fetchAttemptReport.mockResolvedValue(cloneFixture(reportReadyMbtiProjectionFixture));
      hoisted.fetchAttemptReportAccess.mockResolvedValueOnce(createAccessProjection({
        report_state: "pending", retry_after_seconds: 1,
        mbti_form_v1: { form_code: "mbti_93", scale_code: "MBTI" },
      })).mockResolvedValue(createAccessProjection({ report_state: "ready" }));
      render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);
      await act(async () => { await vi.advanceTimersByTimeAsync(0); });
      expect(screen.getByTestId("result-processing-wait")).toBeInTheDocument();
      await act(async () => { await vi.advanceTimersByTimeAsync(1000); });
      expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
      expect(screen.queryByTestId("result-processing-wait")).not.toBeInTheDocument();
    } finally { vi.useRealTimers(); }
  });

  it("shows an actionable failure state instead of MBTI loading shell when submission ended with different answers conflict", async () => {
    hoisted.fetchAttemptReportAccess.mockResolvedValue(
      createAccessProjection({
        access_state: "unavailable",
        report_state: "unavailable",
        pdf_state: "unavailable",
        reason_code: "report_unavailable",
        mbti_form_v1: {
          form_code: "mbti_93",
          scale_code: "MBTI",
        },
      })
    );
    hoisted.fetchAttemptResult.mockRejectedValue(
      new ApiError({
        status: 404,
        errorCode: "RESULT_NOT_FOUND",
        message: "result not found.",
      })
    );
    hoisted.fetchAttemptSubmission.mockResolvedValue({
      ok: true,
      attempt_id: "attempt-123",
      generating: false,
      submission: {
        id: "sub_conflict_123",
        state: "failed",
        error_message: "attempt already submitted with different answers.",
      },
    });

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("already submitted with different answers");
    });

    const restartLink = screen.getByTestId("mbti-result-force-retake-link");
    expect(restartLink).toHaveAttribute(
      "href",
      expect.stringContaining("force_new_attempt=1&reason=submission_conflict")
    );
    expect(screen.queryByTestId("result-processing-wait")).not.toBeInTheDocument();
  });

  it("keeps the page in processing state when report access is 404 but submission is still pending", async () => {
    hoisted.fetchAttemptReportAccess.mockRejectedValue(
      new ApiError({
        status: 404,
        errorCode: "ATTEMPT_NOT_FOUND",
        message: "attempt not found.",
      })
    );
    hoisted.fetchAttemptResult.mockRejectedValue(
      new ApiError({
        status: 404,
        errorCode: "RESULT_NOT_FOUND",
        message: "result not found.",
      })
    );
    hoisted.fetchAttemptSubmission.mockResolvedValue({
      ok: true,
      attempt_id: "attempt-123",
      generating: true,
      submission: {
        id: "sub_pending_123",
        state: "pending",
      },
    });

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("result-processing-wait")).toBeInTheDocument();
    });

    expect(screen.getByRole("progressbar")).not.toHaveAttribute("aria-valuenow");
    expect(screen.queryByText("phase-1")).not.toBeInTheDocument();
    expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledTimes(2);
    expect(hoisted.fetchAttemptSubmission).toHaveBeenCalledWith({
      attemptId: "attempt-123",
      anonId: "anon_result_test",
    });
  });

  it("retries report-access without auth but preserves anon ownership when ATTEMPT_NOT_FOUND is returned", async () => {
    const reportFixture = cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse;
    reportFixture.mbti_access_hub_v1 = createMbtiAccessHubRaw("attempt-123");
    hoisted.fetchAttemptReportAccess
      .mockRejectedValueOnce(
        new ApiError({
          status: 404,
          errorCode: "ATTEMPT_NOT_FOUND",
          message: "attempt not found.",
        })
      )
      .mockResolvedValueOnce(createAccessProjection());
    hoisted.fetchAttemptReport.mockResolvedValue(reportFixture);

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
    });

    expect(hoisted.fetchAttemptReportAccess).toHaveBeenNthCalledWith(1, {
      attemptId: "attempt-123",
      anonId: "anon_result_test",
      locale: "en",
    });
    expect(hoisted.fetchAttemptReportAccess).toHaveBeenNthCalledWith(2, {
      attemptId: "attempt-123",
      anonId: "anon_result_test",
      locale: "en",
      skipAuth: true,
    });
  });

  it.each(["en", "zh"])("shows the %s IQ result before optional email recovery", async (locale) => {
    hoisted.pathname = `/${locale}/result/attempt-123`;
    hoisted.fetchAttemptReport.mockResolvedValue({
      ok: true,
      locked: false,
      variant: "full",
      report: {
        scale_code: "IQ_INTELLIGENCE_QUOTIENT",
        sections: [],
      },
      meta: {
        scale_code: "IQ_INTELLIGENCE_QUOTIENT",
      },
      summary: {
        iq_estimate: 118,
      },
      dimensions: {
        visual_spatial_insight: { raw_score: 8 },
        visual_spatial_pattern_reasoning: { raw_score: 9 },
        numerical_pattern_reasoning: { raw_score: 7 },
      },
    } as unknown as ReportResponse);

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("iq-result-shell")).toHaveTextContent("118");
    });

    expect(screen.queryByTestId("rich-result-report")).not.toBeInTheDocument();
    expect(screen.queryByTestId("result-summary")).not.toBeInTheDocument();
    const shell = screen.getByTestId("iq-result-shell");
    const recovery = screen.getByTestId("result-email-recovery-card");
    expect(shell.compareDocumentPosition(recovery) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(recovery).toHaveTextContent(locale === "zh" ? "可选：保存邮箱以找回结果" : "Optional: save an email to recover this result");
    expect(hoisted.bindAttemptEmail).not.toHaveBeenCalled();
  });

  it("retains a canonical iq.report.v1 response even when the legacy rich renderer cannot render it", async () => {
    hoisted.fetchAttemptReport.mockResolvedValue({
      ok: true, locked: false, variant: "full",
      report: {
        schema_version: "iq.report.v1", scale_code: "IQ_INTELLIGENCE_QUOTIENT",
        summary: { raw_score: 17 }, scoring: { status: "scored" },
        dimensions: { numerical_pattern_reasoning: { correct_count: 2, item_count: 3 } },
      },
      meta: { scale_code: "IQ_INTELLIGENCE_QUOTIENT" },
    } as unknown as ReportResponse);
    hoisted.fetchAttemptResult.mockResolvedValue({
      ok: true, meta: { scale_code: "IQ_RAVEN" },
      result: { breakdown_json: { duration_ms: 23522 } },
    } as unknown as ResultResponse);

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => expect(screen.getByTestId("iq-result-shell")).toBeInTheDocument());
    await waitFor(() => expect(screen.getByTestId("iq-saved-duration")).toHaveTextContent("23522"));
    expect(hoisted.fetchAttemptResult).toHaveBeenCalledTimes(1);
    expect(screen.queryByTestId("rich-result-report")).not.toBeInTheDocument();
  });

  it.each([
    { route: "zh-TW", supported: true, traditional: true },
    { route: "zh-TW", supported: false, traditional: false },
    { route: "zh", supported: true, traditional: false },
    { route: "en", supported: true, traditional: false },
  ])("downloads the IQ page image in $route with a fresh access check (legacy Traditional artifact supported=$supported)", async ({ route, supported }) => {
    hoisted.pathname = `/${route}/result/attempt-123`;
    hoisted.fetchAttemptReportAccess.mockResolvedValue(createAccessProjection(supported ? { pdf_display_locales: ["zh-TW"] } : {}));
    hoisted.fetchAttemptReport.mockResolvedValue({
      ok: true, locked: false, variant: "full",
      report: { schema_version: "iq.report.v1", scale_code: "IQ_INTELLIGENCE_QUOTIENT", summary: { raw_score: 6 } },
      meta: { scale_code: "IQ_INTELLIGENCE_QUOTIENT" },
    } as unknown as ReportResponse);
    const authorized = vi.fn();
    hoisted.downloadReportImageA4.mockImplementation(async (_root: HTMLElement, _name: string, authorize: () => Promise<boolean>) => {
      authorized(await authorize());
    });

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);
    fireEvent.click(await screen.findByRole("button", { name: "IQ PDF" }));
    await waitFor(() => expect(authorized).toHaveBeenCalledWith(true));
    expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledTimes(2);
    expect(hoisted.fetchAttemptReportPdfWithMeta).not.toHaveBeenCalled();
    expect(hoisted.downloadReportImageA4).toHaveBeenCalledWith(
      screen.getByTestId("iq-result-shell").parentElement,
      `FermatMind-IQ_INTELLIGENCE_QUOTIENT-${route}-A4.pdf`,
      expect.any(Function),
    );
  });

  it("keeps a ready IQ report when the supplementary result read fails", async () => {
    hoisted.fetchAttemptReport.mockResolvedValue({
      ok: true, locked: false, variant: "full",
      report: { schema_version: "iq.report.v1", scale_code: "IQ_INTELLIGENCE_QUOTIENT", summary: { raw_score: 6 } },
      meta: { scale_code: "IQ_INTELLIGENCE_QUOTIENT" },
    } as unknown as ReportResponse);
    hoisted.fetchAttemptResult.mockRejectedValue(new ApiError({ status: 404, errorCode: "RESULT_NOT_FOUND", message: "result not found" }));
    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);
    await waitFor(() => expect(screen.getByTestId("iq-result-shell")).toBeInTheDocument());
    expect(screen.getByTestId("iq-saved-duration")).toHaveTextContent("missing");
    expect(screen.queryByTestId("rich-result-report")).not.toBeInTheDocument();
    expect(screen.queryByText(/失败|unable to load/i)).not.toBeInTheDocument();
  });

  it("retries report without auth but preserves anon ownership when ATTEMPT_NOT_FOUND is returned", async () => {
    const reportFixture = cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse;
    reportFixture.mbti_access_hub_v1 = createMbtiAccessHubRaw("attempt-123");
    hoisted.fetchAttemptReportAccess.mockResolvedValue(createAccessProjection());
    hoisted.fetchAttemptReport
      .mockRejectedValueOnce(
        new ApiError({
          status: 404,
          errorCode: "ATTEMPT_NOT_FOUND",
          message: "attempt not found.",
        })
      )
      .mockResolvedValueOnce(reportFixture);

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("rich-result-report")).toBeInTheDocument();
    });

    expect(hoisted.fetchAttemptReport).toHaveBeenNthCalledWith(1, {
      attemptId: "attempt-123",
      anonId: "anon_result_test",
      locale: "en",
    });
    expect(hoisted.fetchAttemptReport).toHaveBeenNthCalledWith(2, {
      attemptId: "attempt-123",
      anonId: "anon_result_test",
      locale: "en",
      skipAuth: true,
    });
    expect(hoisted.fetchAttemptResult).not.toHaveBeenCalled();
  });

  it.each(["locked", "partial", "full"])("does not fetch or poll retired invite unlocks for a %s MBTI report", async (stage) => {
    const reportFixture = cloneFixture(reportReadyMbtiProjectionFixture) as ReportResponse;
    hoisted.fetchAttemptReportAccess.mockResolvedValue(createAccessProjection({ unlock_stage: stage, payload: { scale_code: "MBTI", unlock_stage: stage } }));
    hoisted.fetchAttemptReport.mockResolvedValue(reportFixture);
    const timer = vi.spyOn(window, "setInterval");
    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);
    await waitFor(() => expect(screen.getByTestId("rich-result-report")).toBeInTheDocument());
    expect(hoisted.fetchAttemptInviteUnlockProgress).not.toHaveBeenCalled();
    expect(timer.mock.calls.some((call) => call[1] === 15000)).toBe(false);
    timer.mockRestore();
  });

  it("does not trigger auth-mismatch retry for non-ATTEMPT_NOT_FOUND 404", async () => {
    hoisted.fetchAttemptReportAccess.mockRejectedValue(
      new ApiError({
        status: 404,
        errorCode: "RESULT_NOT_FOUND",
        message: "result not found.",
      })
    );
    hoisted.fetchAttemptResult.mockResolvedValue(cloneFixture(resultReadyMbtiFreeFixture) as ResultResponse);

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("result-summary")).toHaveTextContent("ENFP-T");
    });

    expect(hoisted.fetchAttemptReportAccess).toHaveBeenCalledTimes(1);
    expect(hoisted.fetchAttemptReport).not.toHaveBeenCalled();
  });

  it("falls back to the legacy result view only when the report payload is not renderable", async () => {
    const reportFixture = cloneFixture(reportReadyMbtiFreeFixture) as ReportResponse;
    expect(reportFixture.cta?.kind).toBe("upsell");
    expect(Array.isArray(reportFixture.report?.recommended_reads)).toBe(true);
    expect(reportFixture.report?.layers?.identity).toBeTruthy();
    expect(reportFixture.modules_offered).toEqual(["career", "relationships", "core_full"]);
    expect(reportFixture.modules_preview).toEqual(["career", "relationships", "core_full"]);

    reportFixture.summary = undefined;
    reportFixture.report = {
      recommended_reads: reportFixture.report?.recommended_reads ?? [],
      layers: reportFixture.report?.layers,
      axis_states: reportFixture.report?.axis_states,
      tags: reportFixture.report?.tags,
      highlights: reportFixture.report?.highlights,
    };

    hoisted.fetchAttemptReportAccess.mockResolvedValue(createAccessProjection());
    hoisted.fetchAttemptReport.mockResolvedValue(reportFixture);
    hoisted.fetchAttemptResult.mockResolvedValue(cloneFixture(resultReadyMbtiFreeFixture) as ResultResponse);

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("result-summary")).toHaveTextContent("ENFP-T");
    });

    expect(hoisted.fetchAttemptReport).toHaveBeenCalledWith({
      attemptId: "attempt-123",
      anonId: "anon_result_test",
      locale: "en",
    });
    expect(hoisted.fetchAttemptResult).toHaveBeenCalledWith({
      attemptId: "attempt-123",
      anonId: "anon_result_test",
      locale: "en",
    });
    expect(screen.getByTestId("dimension-bars")).toHaveTextContent("dimensions:5");
    expect(screen.queryByTestId("rich-result-report")).not.toBeInTheDocument();
  });

  it("falls back to the legacy result view when the report endpoint is unavailable", async () => {
    hoisted.fetchAttemptReportAccess.mockResolvedValue(createAccessProjection());
    hoisted.fetchAttemptReport.mockRejectedValue(new Error("Report missing."));
    hoisted.fetchAttemptResult.mockResolvedValue(cloneFixture(resultReadyMbtiFreeFixture) as ResultResponse);

    render(<ResultClient attemptId="attempt-123" rolloutEnv={{} as never} />);

    await waitFor(() => {
      expect(screen.getByTestId("result-summary")).toHaveTextContent("ENFP-T");
    });

    expect(hoisted.fetchAttemptReport).toHaveBeenCalledTimes(1);
    expect(hoisted.fetchAttemptResult).toHaveBeenCalledWith({
      attemptId: "attempt-123",
      anonId: "anon_result_test",
      locale: "en",
    });
    expect(screen.getByTestId("dimension-bars")).toHaveTextContent("dimensions:5");
    expect(screen.queryByTestId("rich-result-report")).not.toBeInTheDocument();
  });
});

function createMbtiAccessHubRaw(attemptId: string): MbtiAccessHubV1Raw {
  return {
    access_state: "locked",
    report_access: {
      can_view_report: true,
      attempt_id: attemptId,
      order_no: "ord_result_view_state_001",
      report_url: `/api/v0.3/attempts/${attemptId}/report`,
      source: "report_gate",
    },
    pdf_access: {
      can_download_pdf: false,
      report_pdf_url: null,
      source: "none",
    },
    recovery: {
      can_lookup_order: true,
      can_request_claim_email: false,
      can_resend: false,
      attempt_id: attemptId,
      share_id: null,
      compare_invite_id: null,
    },
    workspace_lite: {
      has_entry: true,
      entry_kind: "mbti_history",
      attempt_id: attemptId,
    },
  };
}
