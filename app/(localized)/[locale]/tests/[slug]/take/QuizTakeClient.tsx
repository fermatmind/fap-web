"use client";

import { seoEntryParams, finishSeoEntry, seoStartMeta, protectedTest } from "@/lib/tracking/seoEntry";
import { retryLabel, takeMessage } from "@/lib/tests/takeMessages";
import { useCallback, useEffect, useMemo, useRef, useState, type Dispatch, type SetStateAction } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import takeStyles from "@/components/quiz/AssessmentTake.module.css";
import { QuizTakeHeaderV2, QuizTakeProgress } from "@/components/quiz/QuizTakeHeaderV2";
import { IqFocusedTake, IqInlineQuestionLoading } from "@/components/quiz/iq/IqFocusedTake";
import { IqMemoryOptions } from "@/components/quiz/iq/IqMemoryOptions";
import { IqOptionBoard } from "@/components/quiz/iq/IqOptionBoard";
import { IqStemSvg } from "@/components/quiz/iq/IqStemSvg";
import { IqImageCacheProvider, useIqImageCache } from "@/components/quiz/iq/IqImageCache";
import { isAttemptBoundIqAsset } from "@/lib/iq/imageAsset";
import { AdaptiveOptionGroup } from "@/components/quiz/immersive/AdaptiveOptionGroup";
import { ImmersiveTakeLayout } from "@/components/quiz/immersive/ImmersiveTakeLayout";
import { SubmitPhaseOverlay } from "@/components/quiz/immersive/SubmitPhaseOverlay";
import { traditionalHollandEntryParams } from "@/lib/riasec/entryAttribution";
import { V2LikertScale } from "@/components/quiz/immersive/V2LikertScale";
import {
  useAutoAdvanceFlow,
  type LastSelectionContext,
} from "@/components/quiz/immersive/useAutoAdvanceFlow";
import { QuizShell } from "@/components/quiz/QuizShell";
import { StaleDraftResetPrompt } from "@/components/quiz/StaleDraftResetPrompt";
import { Button } from "@/components/ui/button";
import { getOrCreateAnonId } from "@/lib/anon";
import { hasAnalyticsConsent } from "@/lib/consent/store";
import { ensureFmTokenReady, runWithGuestTokenRetry } from "@/lib/auth/authRetry";
import {
  isGuestTokenEndpointMissingError,
  isGuestTokenRequestError,
} from "@/lib/auth/fmToken";
import {
  fetchScaleQuestions,
  startAttempt,
  submitAttempt,
  type AttemptAttributionPayload,
} from "@/lib/api/v0_3";
import { ApiError } from "@/lib/api-client";
import { trackEvent, trackObservableFunnelEvent } from "@/lib/analytics";
import { getDictSync } from "@/lib/i18n/getDict";
import { getLocaleFromPathname, localizedPath } from "@/lib/i18n/locales";
import { assessmentChineseCopy, assessmentDisplayLocale, assessmentDisplayPath, projectTraditionalQuestionDisplay } from "@/lib/tests/traditionalAssessmentDisplay";
import { getAssessmentTakeUi } from "@/lib/quiz/assessmentTakeUi";
import { isMbtiScaleCode } from "@/lib/mbti/forms";
import { classifyApiError } from "@/lib/observability/httpError";
import { captureError } from "@/lib/observability/sentry";
import {
  getIqAttemptQuestion,
  getIqQuestions,
  startIqAttempt,
  submitIqAttempt,
} from "@/lib/iq/api";
import { IQ_CANONICAL_SCALE_CODE, IQ_MERGED_40_BANK_ID, IQ_MIXED_52_BANK_ID, isIqCurrentQuestionForm, isIqScaleCode } from "@/lib/iq/constants";
import { buildIqSubmitAnswers, type IqTakeQuestion, normalizeIqQuestionsForTake } from "@/lib/iq/take";
import { normalizeQuizQuestions } from "@/lib/quiz/normalizeQuestions";
import { consumeCognitiveAnswer, cognitiveForm, anchors, cognitiveHash } from "@/lib/quiz/cognitiveFirst";
import taiwan from "@/lib/quiz/cognitiveTaiwan.json";
import { consumeJungAnswer, jungForm } from "@/lib/quiz/jungFirst";
import { QuizStoreProvider, useQuizStore } from "@/lib/quiz/store";
import { useConstrainQuizUrlTokens } from "@/lib/quiz/urlTokenGuard";
import { isImmersiveSingleFlowEnabled } from "@/lib/quiz/uxFlags";
import { DEFAULT_RIASEC_FORM_CODE, isRiasecScaleCode, normalizeRiasecFormCode } from "@/lib/riasec/forms";
import {
  buildRiasecStartAttemptTrackingPayload,
  buildRiasecSubmitAttemptTrackingPayload,
} from "@/lib/riasec/tracking";
import { resolveResultAttemptId } from "@/lib/attempt/resolveResultAttemptId";
import { isAmbiguousSubmissionError, recoverAcceptedSubmission, unconfirmedSubmissionMessage } from "@/lib/attempt/submissionRecovery";
import {
  buildTrackingAttributionPayload,
  extractAttributionParamsFromSearchParams,
  readStoredTrackingAttributionPayload,
  toAttemptAttributionPayload,
  type TrackingAttributionPayload,
} from "@/lib/tracking/attribution";
import {
  buildTestKpiMetadata,
  buildTestKpiTrackingPayload,
  isCanonicalIqScaleCode,
  resolveTestKpiFormCode,
} from "@/lib/tracking/testKpiMetadata";
import { sanitizeSeoLandingPath } from "@/lib/tracking/seoCtaAttribution";
import {
  createTakeFlowController,
  recoverStaleAttemptSubmit,
  resolveStaleDraftResetMessage,
  shouldBlockInvalidDraftOnTakePage,
} from "@/lib/attempt/staleAttempt";

function isUnauthorizedError(error: unknown): error is ApiError {
  return error instanceof ApiError && error.status === 401;
}

function resolveAuthErrorMessage(locale: "en" | "zh"): string {
  if (locale === "zh") {
    return "登录状态已失效，请刷新页面后重试。";
  }
  return "Authentication expired. Please refresh and try again.";
}

function resolveGuestTokenFailureMessage(locale: "en" | "zh"): string {
  if (locale === "zh") {
    return "认证服务暂时不可用，请稍后重试。";
  }
  return "Authentication service is temporarily unavailable. Please retry later.";
}

function isEqScaleCode(scaleCode: string | null | undefined): boolean {
  const normalized = String(scaleCode ?? "").trim().toUpperCase();
  return normalized === "EQ_60" || normalized === "EQ_SJT_16";
}

function resolveNoTokenServiceMessage(locale: "en" | "zh"): string {
  if (locale === "zh") {
    return "提交通道暂时不可用（认证服务未配置），请稍后再试。";
  }
  return "Submission is temporarily unavailable because authentication service is not configured.";
}

function normalizeRetryAfterSeconds(value: unknown): number | null {
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric <= 0) {
    return null;
  }

  return Math.max(1, Math.ceil(numeric));
}

function readRetryAfterSeconds(error: unknown): number | null {
  if (!(error instanceof ApiError)) {
    return null;
  }

  const details = error.details && typeof error.details === "object"
    ? (error.details as Record<string, unknown>)
    : null;

  const nestedDetails = details?.details && typeof details.details === "object"
    ? (details.details as Record<string, unknown>)
    : null;

  return normalizeRetryAfterSeconds(
    details?.retry_after_seconds
    ?? details?.retry_after
    ?? nestedDetails?.retry_after_seconds
    ?? nestedDetails?.retry_after
  );
}

function resolveRateLimitMessage(locale: "en" | "zh", retryAfterSeconds: number | null): string {
  if (retryAfterSeconds) {
    if (locale === "zh") {
      return `请求过于频繁，请等待 ${retryAfterSeconds} 秒后重试。`;
    }
    return `Too many requests. Please wait ${retryAfterSeconds} seconds before retrying.`;
  }

  if (locale === "zh") {
    return "请求过于频繁，请稍后重试。";
  }
  return "Too many requests. Please retry later.";
}

function resolveTakeLoadingCopy(locale: "en" | "zh", isIqScale: boolean): string {
  if (locale === "zh") {
    return isIqScale ? "正在加载智商测试题目..." : "正在加载题目...";
  }

  return isIqScale ? "Loading IQ questions..." : "Loading questions...";
}

function resolveTakeEmptyCopy(locale: "en" | "zh", isIqScale: boolean): string {
  if (locale === "zh") {
    return isIqScale ? "当前暂无可用的智商测试题目。" : "当前暂无可用题目。";
  }

  return isIqScale ? "No questions are available for this IQ test yet." : "No questions found for this test.";
}

function resolveUnsupportedQuestionCopy(locale: "en" | "zh"): string {
  if (locale === "zh") {
    return "当前题目格式暂不受此版本支持，请稍后再试。";
  }

  return "This question format is not supported in the current frontend yet.";
}

function resolveSubmitLabel(locale: "en" | "zh", submitting: boolean, fallback: string): string {
  if (!submitting) {
    return fallback;
  }

  return locale === "zh" ? "提交中..." : "Submitting...";
}

function resolveStatusTitle(locale: "en" | "zh", kind: "error" | "empty"): string {
  if (locale === "zh") {
    return kind === "error" ? "暂时无法继续" : "暂无内容";
  }

  return kind === "error" ? "Something went wrong" : "Nothing to show yet";
}

function resolveGuestTokenTelemetry(error: unknown): {
  statusCode?: number;
  errorCode: string;
  requestId?: string;
} {
  if (isGuestTokenRequestError(error)) {
    return {
      statusCode: error.status,
      errorCode: error.errorCode ?? error.reason.toUpperCase(),
      requestId: error.requestId,
    };
  }

  return {
    errorCode: "UNKNOWN",
  };
}

function toUiError(
  error: unknown,
  fallback: string,
  locale: "en" | "zh"
): {
  message: string;
  retryAfterSeconds: number | null;
} {
  if (isGuestTokenEndpointMissingError(error)) {
    return {
      message: resolveNoTokenServiceMessage(locale),
      retryAfterSeconds: null,
    };
  }
  if (isGuestTokenRequestError(error)) {
    return {
      message: resolveGuestTokenFailureMessage(locale),
      retryAfterSeconds: null,
    };
  }
  if (isUnauthorizedError(error)) {
    return {
      message: resolveAuthErrorMessage(locale),
      retryAfterSeconds: null,
    };
  }
  if (error instanceof ApiError && error.status === 429) {
    const retryAfterSeconds = readRetryAfterSeconds(error);
    return {
      message: resolveRateLimitMessage(locale, retryAfterSeconds),
      retryAfterSeconds,
    };
  }

  return {
    message: error instanceof Error && error.message ? error.message : fallback,
    retryAfterSeconds: null,
  };
}

function normalizeQueryValue(value: string | null): string | undefined {
  const normalized = value?.trim();
  return normalized ? normalized : undefined;
}

function estimatePayloadBytes(payload: unknown): number | null {
  try {
    return new TextEncoder().encode(JSON.stringify(payload)).length;
  } catch {
    return null;
  }
}

function readTakeFlowAttribution(
  pathname: string,
  searchParams: URLSearchParams,
  scaleCode: string
): {
  attribution: AttemptAttributionPayload;
  compareIntent: boolean;
  entryContext: {
    sourceMeta: Record<string, string>;
    entrySurface?: string;
    sourcePageType?: string;
    targetAction?: string;
    testSlug?: string;
    landingPath?: string;
  };
  trackingAttribution: TrackingAttributionPayload;
} {
  const isMbti = isMbtiScaleCode(scaleCode);
  const share_id = normalizeQueryValue(searchParams.get("share_id"));
  const compare_invite_id = normalizeQueryValue(searchParams.get("compare_invite_id"));
  const invite_unlock_code = isMbti
    ? normalizeQueryValue(searchParams.get("invite_code"))
      ?? normalizeQueryValue(searchParams.get("invite_unlock_code"))
    : undefined;
  const share_click_id = normalizeQueryValue(searchParams.get("share_click_id"));
  const entrypoint = normalizeQueryValue(searchParams.get("entrypoint"));
  const referrer = normalizeQueryValue(searchParams.get("referrer"));
  const landing_path = sanitizeSeoLandingPath(searchParams.get("landing_path"));
  const source = normalizeQueryValue(searchParams.get("utm_source"));
  const medium = normalizeQueryValue(searchParams.get("utm_medium"));
  const campaign = normalizeQueryValue(searchParams.get("utm_campaign"));
  const term = normalizeQueryValue(searchParams.get("utm_term"));
  const content = normalizeQueryValue(searchParams.get("utm_content"));
  const entrySurface = normalizeQueryValue(searchParams.get("entry_surface"));
  const sourcePageType = normalizeQueryValue(searchParams.get("source_page_type"));
  const targetAction = normalizeQueryValue(searchParams.get("target_action"));
  const testSlug =
    normalizeQueryValue(searchParams.get("test_slug"))
    ?? normalizeQueryValue(searchParams.get("target_test_slug"));
  const compareIntent = searchParams.get("compare_intent") === "true";
  const attributionParams = extractAttributionParamsFromSearchParams(
    new URLSearchParams(searchParams.toString())
  );
  const storedAttribution = readStoredTrackingAttributionPayload();
  const storedLandingPath = sanitizeSeoLandingPath(storedAttribution.landing_path);
  const trackingAttribution = {
    ...storedAttribution,
    ...buildTrackingAttributionPayload(attributionParams, {
      referrer: referrer ?? storedAttribution.referrer,
      landingPath: landing_path ?? storedLandingPath,
    }),
  };
  const attemptAttribution = toAttemptAttributionPayload(trackingAttribution);

  return {
    attribution: {
      ...(share_id ? { share_id } : {}),
      ...(compare_invite_id ? { compare_invite_id } : {}),
      ...(invite_unlock_code ? { invite_unlock_code } : {}),
      ...(share_click_id ? { share_click_id } : {}),
      ...(entrypoint ? { entrypoint } : {}),
      ...attemptAttribution,
      ...(source || medium || campaign || term || content
        ? {
            utm: {
              source: source ?? null,
              medium: medium ?? null,
              campaign: campaign ?? null,
              term: term ?? null,
              content: content ?? null,
            },
          }
        : {}),
    },
    compareIntent,
    entryContext: {
      sourceMeta: seoStartMeta(pathname, searchParams),
      ...(entrySurface ? { entrySurface } : {}),
      ...(sourcePageType ? { sourcePageType } : {}),
      ...(targetAction ? { targetAction } : {}),
      ...(testSlug ? { testSlug } : {}),
      ...(landing_path ? { landingPath: landing_path } : {}),
    },
    trackingAttribution,
  };
}

type TakeQuestion = IqTakeQuestion;

export default function QuizTakeClient({
  slug,
  testTitle,
  scaleCode,
  formCode,
  estimatedMinutes,
  questionCount,
  retiredIqForm = false,
  inlineContinueHref,
  inlineEditorial = false,
}: {
  slug: string;
  testTitle: string;
  scaleCode: string;
  formCode?: string;
  estimatedMinutes?: number;
  questionCount?: number;
  retiredIqForm?: boolean;
  inlineContinueHref?: string;
  inlineEditorial?: boolean;
}) {
  const [questions, setQuestions] = useState<TakeQuestion[]>([]);
  const anonId = useMemo(() => getOrCreateAnonId(), []);
  const resolvedFormCode = useMemo(
    () => resolveTestKpiFormCode({ scaleCode, formCode }),
    [formCode, scaleCode]
  );
  // Incremental IQ delivery is not a complete question inventory. Filtering a
  // persisted draft against that subset would erase earlier answers and progress.
  const questionIds = useMemo(() => isIqCurrentQuestionForm(resolvedFormCode)
    ? []
    : questions.flatMap((question) => question ? [question.id] : []), [questions, resolvedFormCode]);
  return (
    <QuizStoreProvider
      slug={slug}
      anonId={anonId || null}
      formCode={resolvedFormCode ?? null}
      initialQuestionIds={questionIds}
    >
      <IqImageCacheProvider>
        <QuizTakeInner
          slug={slug}
          testTitle={testTitle}
          scaleCode={scaleCode}
          formCode={resolvedFormCode}
          estimatedMinutes={estimatedMinutes}
          questionCount={questionCount}
          retiredIqForm={retiredIqForm}
          inlineContinueHref={inlineContinueHref}
          inlineEditorial={inlineEditorial}
          anonId={anonId}
          questions={questions}
          setQuestions={setQuestions}
        />
      </IqImageCacheProvider>
    </QuizStoreProvider>
  );
}

// Suppress the duplicate start observation when the same client takes over an inline attempt.
let hollandInlineObservedAttempt: string | null = null;

function QuizTakeInner({
  slug,
  testTitle,
  scaleCode,
  formCode,
  estimatedMinutes,
  questionCount,
  retiredIqForm,
  inlineContinueHref,
  inlineEditorial,
  anonId,
  questions,
  setQuestions,
}: {
  slug: string;
  testTitle: string;
  scaleCode: string;
  formCode?: string;
  estimatedMinutes?: number;
  questionCount?: number;
  retiredIqForm: boolean;
  inlineContinueHref?: string;
  inlineEditorial: boolean;
  anonId: string;
  questions: TakeQuestion[];
  setQuestions: Dispatch<SetStateAction<TakeQuestion[]>>;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname() ?? "/";
  useConstrainQuizUrlTokens({ pathname, router, searchParams });
  const locale = getLocaleFromPathname(pathname);
  const displayLocale = assessmentDisplayLocale(pathname);
  const withLocale = (path: string) => assessmentDisplayPath(path, displayLocale, locale);
  const dict = getDictSync(displayLocale);
  const hollandInline = Boolean(inlineContinueHref && isRiasecScaleCode(scaleCode) && formCode === DEFAULT_RIASEC_FORM_CODE);
  const { attribution, compareIntent, entryContext, trackingAttribution } = useMemo(
    () => {
      const params = hollandInline ? new URLSearchParams(inlineContinueHref?.split("?")[1]) : searchParams;
      const resolved = seoEntryParams(pathname, new URLSearchParams(params));
      return readTakeFlowAttribution(pathname, traditionalHollandEntryParams(pathname, resolved), scaleCode);
    },
    [hollandInline, inlineContinueHref, pathname, scaleCode, searchParams]
  );
  const forceNewAttemptRequested = !hollandInline && searchParams.get("force_new_attempt") === "1";
  const editorialTake = inlineEditorial || (
    isIqScaleCode(scaleCode) && searchParams.get("skin") === "iq-an"
  );
  const browserQuery = searchParams.toString();

  const currentIndex = useQuizStore((store) => store.state.currentIndex);
  const answers = useQuizStore((store) => store.state.answers);
  const iqElapsedMs = useQuizStore((store) => store.state.iqElapsedMs);
  const startedAt = useQuizStore((store) => store.state.startedAt);
  const attemptId = useQuizStore((store) => store.state.attemptId);
  const savedScaleCode = useQuizStore((store) => store.state.scaleCode);
  const savedFormCode = useQuizStore((store) => store.state.formCode);

  const setAnswer = useQuizStore((store) => store.setAnswer);
  const jump = useQuizStore((store) => store.jump);
  const setAttemptMeta = useQuizStore((store) => store.setAttemptMeta);
  const clearAttemptMeta = useQuizStore((store) => store.clearAttemptMeta);
  const resetAttempt = useQuizStore((store) => store.resetAttempt);

  const [questionsLoading, setQuestionsLoading] = useState(true);
  const [draftReady, setDraftReady] = useState(false);
  const [authBlockError, setAuthBlockError] = useState<string | null>(null);
  const [questionsError, setQuestionsError] = useState<string | null>(null);
  const [attemptError, setAttemptError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [staleDraftError, setStaleDraftError] = useState<string | null>(null);
  const [retryAfterSeconds, setRetryAfterSeconds] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitOverlayVisible, setSubmitOverlayVisible] = useState(false);
  const mountedRef = useRef(true);
  const takeFlowRef = useRef(createTakeFlowController());
  const latestAnswersRef = useRef<Record<string, string>>(answers);
  const hollandInlineAnswered = useRef(false);
  const hollandHandoffStarted = useRef(false);
  const iqQuestionClock = useRef<{ id: string; start: number } | null>(null);
  const ensureAttemptPromiseRef = useRef<Promise<string | null> | null>(null);
  const submitInFlightRef = useRef(false);
  const ownerDeliveryAttemptIdRef = useRef<string | null>(null);
  const ownerStartPromiseRef = useRef<ReturnType<typeof startIqAttempt> | null>(null);
  const ownerQuestionRequestsRef = useRef(new Map<string, ReturnType<typeof getIqAttemptQuestion>>());
  const ownerNavigationLockRef = useRef(false);
  const [ownerNavigationPending, setOwnerNavigationPending] = useState(false);
  const iqImageCache = useIqImageCache();
  const autoRecoveryAttemptedRef = useRef(false);
  const recoveringAttemptRef = useRef(false);
  const cancelAutoAdvanceRef = useRef<() => void>(() => {});
  const inviteLinkOpenedTrackedRef = useRef(false);
  const forceNewAttemptAppliedRef = useRef(false);
  const immersiveEnabled = isImmersiveSingleFlowEnabled();
  const isJungScale = scaleCode === "JUNG_ARCHETYPES" || scaleCode === "JUNG_COGNITIVE_FUNCTIONS";
  const showsTitleQuizChrome =
    !isCanonicalIqScaleCode(scaleCode) &&
    (isMbtiScaleCode(scaleCode) || isRiasecScaleCode(scaleCode) || isEqScaleCode(scaleCode) || isJungScale);
  const quizHeaderBrand = showsTitleQuizChrome ? testTitle : dict.header.brand;
  const showCompletedCount = !isJungScale;
  const trackedStartRef = useRef(false);
  const firstQuestionReadyTrackedRef = useRef(false);
  const takeMountedAtRef = useRef(Date.now());
  const lastQuestionsLoadMetricsRef = useRef<{
    questionsMs: number | null;
    payloadBytes: number | null;
  }>({
    questionsMs: null,
    payloadBytes: null,
  });
  const resolvedFormCode = useMemo(
    () => resolveTestKpiFormCode({ scaleCode, formCode }),
    [formCode, scaleCode]
  );
  const testKpiMetadata = useMemo(
    () => buildTestKpiMetadata({ scaleCode, formCode: resolvedFormCode, locale }),
    [locale, resolvedFormCode, scaleCode]
  );
  const normalizedScaleCode = testKpiMetadata.scale_code;
  const isIqScale = useMemo(() => isCanonicalIqScaleCode(normalizedScaleCode), [normalizedScaleCode]);
  const isMixed52Iq = isIqScale && testKpiMetadata.formCode === IQ_MIXED_52_BANK_ID;
  const isMergedIq = isIqScale && (testKpiMetadata.formCode === IQ_MERGED_40_BANK_ID || isMixed52Iq);
  const memoryExposures = useRef(new Set<string>());
  const isOwnerOriginalIq = isIqScale && isIqCurrentQuestionForm(testKpiMetadata.formCode);
  const isRiasecScale = useMemo(() => isRiasecScaleCode(normalizedScaleCode), [normalizedScaleCode]);
  const [ownerDeliveryQuestionCount, setOwnerDeliveryQuestionCount] = useState<number | null>(
    isOwnerOriginalIq && typeof questionCount === "number" && questionCount > 0 ? questionCount : null
  );
  const matchesSavedAttempt = useMemo(() => {
    const sameScale = savedScaleCode === testKpiMetadata.scaleCode
      || (isIqScale && isCanonicalIqScaleCode(savedScaleCode));
    if (!attemptId || !sameScale) {
      return false;
    }
    if (!testKpiMetadata.formCode) {
      return true;
    }
    return savedFormCode === testKpiMetadata.formCode;
  }, [attemptId, isIqScale, savedFormCode, savedScaleCode, testKpiMetadata.formCode, testKpiMetadata.scaleCode]);
  const legacyMbti = isMbtiScaleCode(scaleCode) && formCode === "mbti_93";
  const offerQuickMbti = legacyMbti && (forceNewAttemptRequested ||
    (!matchesSavedAttempt && (Boolean(attemptId) || !Object.keys(answers).length)));
  const ownerCurrentQuestionLoaded = isOwnerOriginalIq && Boolean(questions[currentIndex]);

  useEffect(() => {
    if (!attribution.invite_unlock_code || inviteLinkOpenedTrackedRef.current) {
      return;
    }

    inviteLinkOpenedTrackedRef.current = true;
    trackEvent("invite_link_opened", {
      scale_code: normalizedScaleCode,
      unlock_stage: "locked",
      unlock_source: "invite",
      completed_invitees: 0,
      required_invitees: 2,
      target_attempt_id: null,
      attempt_id: attemptId ?? null,
      form_code: resolvedFormCode ?? undefined,
      entry_surface: "quiz_take",
      locale,
    });
  }, [attemptId, attribution.invite_unlock_code, locale, normalizedScaleCode, resolvedFormCode]);

  const trackGuestTokenFailure = useCallback(
    (stage: "bootstrap" | "questions" | "start_attempt" | "submit_attempt", error: unknown) => {
      const telemetry = resolveGuestTokenTelemetry(error);
      trackEvent("auth_guest_token_failure", buildTestKpiTrackingPayload(testKpiMetadata, {
        stage,
        status_code: telemetry.statusCode,
        error_code: telemetry.errorCode,
        request_id: telemetry.requestId,
        route: "/tests/[slug]/take",
      }));
    },
    [testKpiMetadata]
  );

  useEffect(() => {
    let active = true;

    const run = async () => {
      setAuthBlockError(null);

      try {
        await ensureFmTokenReady({
          anonId: anonId || undefined,
          locale,
        });
      } catch (error) {
        if (!active) return;

        trackGuestTokenFailure("bootstrap", error);

        if (isGuestTokenEndpointMissingError(error)) {
          const telemetry = resolveGuestTokenTelemetry(error);
          trackEvent("submit_blocked_no_token_service", buildTestKpiTrackingPayload(testKpiMetadata, {
            status_code: telemetry.statusCode,
            error_code: telemetry.errorCode,
            request_id: telemetry.requestId,
            route: "/tests/[slug]/take",
          }));
        }
      }
    };

    void run();

    return () => {
      active = false;
    };
  }, [anonId, locale, testKpiMetadata, trackGuestTokenFailure]);

  useEffect(() => {
    if (!retryAfterSeconds || retryAfterSeconds <= 0) {
      return;
    }

    const timer = window.setTimeout(() => {
      setRetryAfterSeconds((current) => {
        if (!current || current <= 1) {
          return null;
        }
        return current - 1;
      });
    }, 1000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [retryAfterSeconds]);

  const runWithAuthRetry = useCallback(
    async <T,>(
      stage: "questions" | "start_attempt" | "submit_attempt",
      runner: () => Promise<T>
    ): Promise<T> =>
      runWithGuestTokenRetry({
        runner,
        anonId,
        locale,
        onGuestTokenFailure: (guestTokenError) => {
          trackGuestTokenFailure(stage, guestTokenError);

          if (isGuestTokenEndpointMissingError(guestTokenError)) {
            setAuthBlockError(resolveNoTokenServiceMessage(locale));
            const telemetry = resolveGuestTokenTelemetry(guestTokenError);
            trackEvent("submit_blocked_no_token_service", buildTestKpiTrackingPayload(testKpiMetadata, {
              status_code: telemetry.statusCode,
              error_code: telemetry.errorCode,
              request_id: telemetry.requestId,
              route: "/tests/[slug]/take",
            }));
          }
        },
      }),
    [anonId, locale, testKpiMetadata, trackGuestTokenFailure]
  );

  const isFlowActive = useCallback((runId?: number) => (
    mountedRef.current && takeFlowRef.current.isActive(runId)
  ), []);

  const cancelPendingSubmitSideEffects = useCallback(() => {
    takeFlowRef.current.cancelCurrentRun();
    cancelAutoAdvanceRef.current();
    submitInFlightRef.current = false;
    recoveringAttemptRef.current = false;
  }, []);

  const openMixed52 = useCallback(() => {
    const target = new URLSearchParams(browserQuery);
    for (const key of ["form_code", "bank", "bank_id"]) target.delete(key);
    target.set("form", IQ_MIXED_52_BANK_ID);
    router.replace(`${pathname}?${target}`);
  }, [browserQuery, pathname, router]);

  const requestOwnerQuestion = useCallback((activeAttemptId: string, index: number) => {
    const key = `${activeAttemptId}:${index}`;
    const existing = ownerQuestionRequestsRef.current.get(key);
    if (existing) return existing;
    const request = getIqAttemptQuestion({ attemptId: activeAttemptId, index, anonId, locale: isMixed52Iq ? displayLocale : locale })
      .then((payload) => isMixed52Iq ? payload : projectTraditionalQuestionDisplay(payload, displayLocale))
      .catch((error: unknown) => {
        ownerQuestionRequestsRef.current.delete(key);
        throw error;
      });
    ownerQuestionRequestsRef.current.set(key, request);
    return request;
  }, [anonId, displayLocale, isMixed52Iq, locale]);

  const prepareOwnerQuestion = useCallback(async (activeAttemptId: string, index: number) => {
    const response = await requestOwnerQuestion(activeAttemptId, index);
    const deliveredQuestion = normalizeIqQuestionsForTake({ items: response.questions.items, locale })[0];
    const item = response.questions.items[0];
    if (!deliveredQuestion || (isMixed52Iq && (
      (item?.stem?.type === "image" && !deliveredQuestion.stem?.image) ||
      item?.options?.some((option, i) => option.type === "image" && !deliveredQuestion.options[i]?.image)
    ))) throw new Error(resolveUnsupportedQuestionCopy(locale));
    const sources = [deliveredQuestion.stem?.image?.src, ...deliveredQuestion.options.map((option) => option.image?.src)]
      .filter((source): source is string => Boolean(source && isAttemptBoundIqAsset(source)));
    await Promise.all(sources.map((source) => iqImageCache?.load(source)));
    if (!mountedRef.current || ownerDeliveryAttemptIdRef.current !== activeAttemptId) return;
    setQuestions((currentQuestions) => {
      if (currentQuestions[index]) return currentQuestions;
      const nextQuestions = currentQuestions.slice();
      nextQuestions[index] = deliveredQuestion;
      return nextQuestions;
    });
  }, [iqImageCache, isMixed52Iq, locale, requestOwnerQuestion, setQuestions]);

  useEffect(() => {
    const activeAttemptId = ownerDeliveryAttemptIdRef.current;
    const count = ownerDeliveryQuestionCount ?? questionCount ?? 0;
    if (!isOwnerOriginalIq || !ownerCurrentQuestionLoaded || !activeAttemptId || currentIndex + 1 >= count
      || (inlineContinueHref && currentIndex >= 3)) return;
    // Only the next question is requested ahead; failed preloads are retried when navigating.
    void prepareOwnerQuestion(activeAttemptId, currentIndex + 1).catch(() => undefined);
  }, [currentIndex, inlineContinueHref, isOwnerOriginalIq, ownerCurrentQuestionLoaded, ownerDeliveryQuestionCount, prepareOwnerQuestion, questionCount]);

  useEffect(() => {
    let active = true;

    const run = async () => {
      // Hydration first exposes the server snapshot. Wait for the client draft
      // before deciding whether this IQ session needs a new server attempt.
      if (!draftReady) return;
      if (offerQuickMbti) return;
      if (retiredIqForm && (!matchesSavedAttempt || forceNewAttemptRequested)) {
        openMixed52();
        return;
      }
      if (authBlockError) {
        setQuestionsLoading(false);
        return;
      }

      if ((!isOwnerOriginalIq && questions.length > 0) || ownerCurrentQuestionLoaded) {
        setQuestionsLoading(false);
        return;
      }

      setQuestionsLoading(true);
      setQuestionsError(null);
      const questionsStartedAt = Date.now();
      let payloadBytes: number | null = null;

      try {
        if (isOwnerOriginalIq) {
          if (ownerCurrentQuestionLoaded) {
            setQuestionsLoading(false);
            return;
          }

          if (forceNewAttemptRequested && !forceNewAttemptAppliedRef.current) {
            forceNewAttemptAppliedRef.current = true;
            ownerDeliveryAttemptIdRef.current = null;
            ownerStartPromiseRef.current = null;
            clearAttemptMeta();
          }

          let activeAttemptId = matchesSavedAttempt ? attemptId : ownerDeliveryAttemptIdRef.current;

          if (!activeAttemptId) {
            const attemptStartedAt = Date.now();
            const startResponse = await (ownerStartPromiseRef.current ??= startIqAttempt({
              scale_code: IQ_CANONICAL_SCALE_CODE,
              anon_id: anonId,
              locale,
              form_code: testKpiMetadata.formCode ?? undefined,
              bank_id: testKpiMetadata.formCode ?? undefined,
              source: "take_page",
              meta: {
                ...entryContext.sourceMeta,
                ...(entryContext.entrySurface ? { entry_surface: entryContext.entrySurface } : {}),
                ...(entryContext.sourcePageType ? { source_page_type: entryContext.sourcePageType } : {}),
                ...(entryContext.targetAction ? { target_action: entryContext.targetAction } : {}),
                ...(entryContext.testSlug ? { test_slug: entryContext.testSlug } : {}),
                ...(entryContext.landingPath ? { landing_path: entryContext.landingPath } : {}),
              },
              referrer: attribution.referrer,
              share_id: attribution.share_id,
              compare_invite_id: attribution.compare_invite_id,
              invite_unlock_code: attribution.invite_unlock_code,
              share_click_id: attribution.share_click_id,
              entrypoint: attribution.entrypoint,
              landing_path: attribution.landing_path,
              utm: attribution.utm,
            }).catch((error: unknown) => {
              ownerStartPromiseRef.current = null;
              throw error;
            }));

            if (!active) return;

            activeAttemptId = startResponse.attempt_id;
            if (activeAttemptId) finishSeoEntry(pathname);
            ownerDeliveryAttemptIdRef.current = activeAttemptId;
            setAttemptMeta(activeAttemptId, testKpiMetadata.scaleCode, testKpiMetadata.formCode ?? null);
            if (typeof startResponse.question_count === "number" && startResponse.question_count > 0) {
              setOwnerDeliveryQuestionCount(startResponse.question_count);
            }
            setRetryAfterSeconds(null);
            trackEvent("attempt_start_performance", buildTestKpiTrackingPayload(testKpiMetadata, {
              stage: "start_attempt",
              attempt_start_ms: Date.now() - attemptStartedAt,
              route: "/tests/[slug]/take",
            }));
          }

          ownerDeliveryAttemptIdRef.current = activeAttemptId;

          const response = await requestOwnerQuestion(activeAttemptId, currentIndex);
          payloadBytes = estimatePayloadBytes(response);

          if (!active) return;

          if (typeof response.question_count === "number" && response.question_count > 0) {
            setOwnerDeliveryQuestionCount(response.question_count);
          }

          const normalizedQuestions = normalizeIqQuestionsForTake({
            items: response.questions.items,
            locale,
          });

          if (response.questions.items.length > 0 && normalizedQuestions.length === 0) {
            setQuestionsError(resolveUnsupportedQuestionCopy(locale));
            setRetryAfterSeconds(null);
            return;
          }

          if (normalizedQuestions[0]) {
            // Initial load and refresh need the same decoded images as navigation.
            await prepareOwnerQuestion(activeAttemptId, currentIndex);
          }
        } else if (isIqScale) {
          const rawResponse = await getIqQuestions({
            locale,
            anonId,
            formCode: testKpiMetadata.formCode,
            bankId: testKpiMetadata.formCode,
          });
          const response = await projectTraditionalQuestionDisplay(rawResponse, displayLocale);
          payloadBytes = estimatePayloadBytes(rawResponse);

          if (!active) return;

          const orderedQuestions = [...response.questions.items].sort(
            (a, b) => (a.order ?? 0) - (b.order ?? 0)
          );
          const normalizedQuestions = normalizeIqQuestionsForTake({
            items: orderedQuestions,
            locale,
          });

          if (orderedQuestions.length > 0 && normalizedQuestions.length === 0) {
            setQuestions([]);
            setQuestionsError(resolveUnsupportedQuestionCopy(locale));
            setRetryAfterSeconds(null);
            return;
          }

          setQuestions(normalizedQuestions);
        } else {
          const cognitiveTaiwan = scaleCode === "JUNG_COGNITIVE_FUNCTIONS" && displayLocale === "zh-TW";
          const response = await runWithAuthRetry("questions", () =>
            fetchScaleQuestions({
              ...(displayLocale === "zh-TW" && !cognitiveTaiwan ? { displayLocale } : {}),
              scaleCode: testKpiMetadata.scaleCode,
              formCode: testKpiMetadata.formCode,
              anonId,
              locale: testKpiMetadata.apiLocale,
            })
          );
          if (cognitiveTaiwan && (response.meta?.content_manifest_hash !== cognitiveHash || response.form_code !== cognitiveForm)) {
            throw new Error("題本版本不符");
          }
          payloadBytes = estimatePayloadBytes(response);

          if (!active) return;

          const orderedQuestions = [...response.questions.items].sort(
            (a, b) => (a.order ?? 0) - (b.order ?? 0)
          );

          const displayed = normalizeQuizQuestions({
              items: orderedQuestions,
              locale,
              meta: response.meta,
              optionsFormat: response.options?.format,
            });
          if (isMbtiScaleCode(scaleCode) && (formCode === "mbti_36" || formCode === "mbti_93")) {
            const count = formCode === "mbti_36" ? 36 : 93;
            if (response.form_code !== formCode || orderedQuestions.length !== count || displayed.length !== count ||
                new Set(displayed.map(item => item.id)).size !== count || displayed.some(item => !item.id || item.options.length !== 5)) {
              throw new Error("MBTI form mismatch");
            }
          }
          setQuestions(cognitiveTaiwan ? displayed.map(item => {
            const title = taiwan[item.id as keyof typeof taiwan];
            if (!title || item.options.length !== 5 || displayed.length !== 64 || item.options.some((o,i)=>o.id!==String(i+1))) throw new Error("題本版本不符");
            return {...item,title,options:item.options.map(o=>({...o,text:anchors[Number(o.id)-1]}))};
          }) : displayed);
        }
        lastQuestionsLoadMetricsRef.current = {
          questionsMs: Date.now() - questionsStartedAt,
          payloadBytes,
        };
        setRetryAfterSeconds(null);
      } catch (error) {
        if (!active) return;
        if (isOwnerOriginalIq && !isMixed52Iq && error instanceof ApiError && error.errorCode === "FORM_RETIRED") {
          openMixed52();
          return;
        }
        const uiError = toUiError(error, "Failed to load questions.", locale);
        setQuestionsError(uiError.message);
        setRetryAfterSeconds(uiError.retryAfterSeconds);
        const classified = classifyApiError(error);
        trackEvent("questions_load_failure", buildTestKpiTrackingPayload(testKpiMetadata, {
          stage: "questions",
          status_group: classified.statusGroup,
          status_code: classified.statusCode,
          error_code: classified.errorCode,
          request_id: classified.requestId,
          route: "/tests/[slug]/take",
        }));
        captureError(error, {
          route: "/tests/[slug]/take",
          slug,
          scaleCode: testKpiMetadata.scaleCode,
          stage: "load_questions",
        });
        setQuestions([]);
      } finally {
        if (active) setQuestionsLoading(false);
      }
    };

    void run();

    return () => {
      active = false;
    };
  }, [
    entryContext.sourceMeta,
    pathname,
    scaleCode,
    anonId,
    attemptId,
    attribution,
    authBlockError,
    clearAttemptMeta,
    currentIndex,
    displayLocale,
    entryContext.entrySurface,
    entryContext.landingPath,
    entryContext.sourcePageType,
    entryContext.targetAction,
    entryContext.testSlug,
    forceNewAttemptRequested,
    isIqScale,
    isMixed52Iq,
    isOwnerOriginalIq,
    isRiasecScale,
    locale,
    matchesSavedAttempt,
    openMixed52,
    ownerCurrentQuestionLoaded,
    formCode,
    offerQuickMbti,
    retiredIqForm,
    questions.length,
    prepareOwnerQuestion,
    requestOwnerQuestion,
    draftReady,
    runWithAuthRetry,
    setAttemptMeta,
    setQuestions,
    slug,
    testKpiMetadata,
  ]);

  useEffect(() => {
    latestAnswersRef.current = answers;
  }, [answers]);

  const startFreshAttempt = useCallback(async (runId?: number): Promise<string | null> => {
    if (authBlockError || staleDraftError) {
      return null;
    }

    if (ensureAttemptPromiseRef.current) {
      return ensureAttemptPromiseRef.current;
    }

    setAttemptError(null);
    const attemptStartedAt = Date.now();

    const pending = (async () => {
      try {
        const response = isIqScale
          ? await startIqAttempt({
              scale_code: IQ_CANONICAL_SCALE_CODE,
              anon_id: anonId,
              locale,
              form_code: testKpiMetadata.formCode ?? undefined,
              bank_id: testKpiMetadata.formCode ?? undefined,
              source: "take_page",
              meta: {
                ...entryContext.sourceMeta,
                ...(entryContext.entrySurface ? { entry_surface: entryContext.entrySurface } : {}),
                ...(entryContext.sourcePageType ? { source_page_type: entryContext.sourcePageType } : {}),
                ...(entryContext.targetAction ? { target_action: entryContext.targetAction } : {}),
                ...(entryContext.testSlug ? { test_slug: entryContext.testSlug } : {}),
                ...(entryContext.landingPath ? { landing_path: entryContext.landingPath } : {}),
              },
              referrer: attribution.referrer,
              share_id: attribution.share_id,
              compare_invite_id: attribution.compare_invite_id,
              invite_unlock_code: attribution.invite_unlock_code,
              share_click_id: attribution.share_click_id,
              entrypoint: attribution.entrypoint,
              landing_path: attribution.landing_path,
              utm: attribution.utm,
            })
          : await runWithAuthRetry("start_attempt", () =>
              startAttempt({
                scaleCode: testKpiMetadata.scaleCode,
                formCode: testKpiMetadata.formCode,
                anonId,
                locale: testKpiMetadata.apiLocale,
                meta: {
                  ...entryContext.sourceMeta,
                  ...(testKpiMetadata.formCode === "mbti_93" && savedFormCode === "mbti_93"
                    ? { mbti_legacy_answered_count: Object.keys(latestAnswersRef.current).length }
                    : {}),
                  ...(entryContext.entrySurface ? { entry_surface: entryContext.entrySurface } : {}),
                  ...(entryContext.sourcePageType ? { source_page_type: entryContext.sourcePageType } : {}),
                  ...(entryContext.targetAction ? { target_action: entryContext.targetAction } : {}),
                  ...(entryContext.testSlug ? { test_slug: entryContext.testSlug } : {}),
                  ...(entryContext.landingPath ? { landing_path: entryContext.landingPath } : {}),
                  ...(entryContext.entrySurface === "mbti_test_landing" && hasAnalyticsConsent()
                    ? { mbti_landing_analytics_consent: true } : {}),
                },
                ...attribution,
                ...(isRiasecScale ? { clientPlatform: "web", channel: "web" } : {}),
              })
            );

        if (!isFlowActive(runId)) {
          return null;
        }
        if (response.attempt_id && !protectedTest(pathname)) finishSeoEntry(pathname);
        setAttemptMeta(response.attempt_id, testKpiMetadata.scaleCode, testKpiMetadata.formCode ?? null);
        setRetryAfterSeconds(null);
        trackEvent("attempt_start_performance", buildTestKpiTrackingPayload(testKpiMetadata, {
          stage: "start_attempt",
          attempt_start_ms: Date.now() - attemptStartedAt,
          route: "/tests/[slug]/take",
        }));
        return response.attempt_id;
      } catch (error) {
        if (!isFlowActive(runId)) {
          return null;
        }
        const uiError = toUiError(error, "Failed to start attempt.", locale);
        setAttemptError(uiError.message);
        setRetryAfterSeconds(uiError.retryAfterSeconds);
        const classified = classifyApiError(error);
        trackEvent("submit_failure", buildTestKpiTrackingPayload(testKpiMetadata, {
          stage: "start_attempt",
          status_group: classified.statusGroup,
          status_code: classified.statusCode,
          error_code: classified.errorCode,
          route: "/tests/[slug]/take",
        }));
        captureError(error, {
          route: "/tests/[slug]/take",
          slug,
          scaleCode: testKpiMetadata.scaleCode,
          stage: "start_attempt",
        });
        return null;
      } finally {
        ensureAttemptPromiseRef.current = null;
      }
    })();

    ensureAttemptPromiseRef.current = pending;
    return pending;
  }, [
    entryContext.sourceMeta,
    savedFormCode,
    pathname,
    anonId,
    attribution,
    authBlockError,
    entryContext.entrySurface,
    entryContext.landingPath,
    entryContext.sourcePageType,
    entryContext.targetAction,
    entryContext.testSlug,
    isFlowActive,
    isIqScale,
    isRiasecScale,
    locale,
    runWithAuthRetry,
    setAttemptMeta,
    slug,
    staleDraftError,
    testKpiMetadata,
  ]);

  const ensureAttempt = useCallback(async (runId?: number): Promise<string | null> => {
    if (offerQuickMbti || authBlockError || staleDraftError || recoveringAttemptRef.current) {
      return null;
    }

    if (forceNewAttemptRequested && !forceNewAttemptAppliedRef.current) {
      forceNewAttemptAppliedRef.current = true;
      ownerDeliveryAttemptIdRef.current = null;
      ownerStartPromiseRef.current = null;
      clearAttemptMeta();
      return startFreshAttempt(runId);
    }

    if (isOwnerOriginalIq && ownerDeliveryAttemptIdRef.current) {
      return ownerDeliveryAttemptIdRef.current;
    }

    if (matchesSavedAttempt) {
      return attemptId;
    }

    return startFreshAttempt(runId);
  }, [
    attemptId,
    authBlockError,
    clearAttemptMeta,
    forceNewAttemptRequested,
    isOwnerOriginalIq,
    matchesSavedAttempt,
    offerQuickMbti,
    staleDraftError,
    startFreshAttempt,
  ]);

  const loadedQuestionCount = useMemo(
    () => questions.reduce((count, item) => count + (item ? 1 : 0), 0),
    [questions]
  );
  const total = isOwnerOriginalIq
    ? ownerDeliveryQuestionCount ?? questionCount ?? Math.max(loadedQuestionCount, 1)
    : questions.length;
  const question = questions[currentIndex];
  const selectedOptionId = question ? answers[question.id] : undefined;
  const loadError = authBlockError ?? questionsError;
  const timedQuestionId = isMixed52Iq && !questionsLoading && !loadError && !selectedOptionId ? question?.id : undefined;
  useEffect(() => {
    if (!timedQuestionId || document.hidden) return;
    iqQuestionClock.current = { id: timedQuestionId, start: performance.now() };
    const invalidate = () => { if (document.hidden) iqQuestionClock.current = null; };
    document.addEventListener("visibilitychange", invalidate);
    return () => {
      iqQuestionClock.current = null;
      document.removeEventListener("visibilitychange", invalidate);
    };
  }, [startedAt, timedQuestionId]);
  const answeredCount = useMemo(
    // Owner delivery loads one item at a time; the draft retains earlier answers.
    // Submission restores and validates the full question inventory before sending.
    () => isOwnerOriginalIq && loadedQuestionCount < total
      ? Math.min(total, Object.values(answers).filter(Boolean).length)
      : questions.reduce((count, item) => count + (answers[item.id] ? 1 : 0), 0),
    [answers, isOwnerOriginalIq, loadedQuestionCount, questions, total]
  );

  useEffect(() => {
    if (!attemptId || trackedStartRef.current) return;
    trackedStartRef.current = true;

    const eventPayload = buildTestKpiTrackingPayload(testKpiMetadata, {
      ...trackingAttribution,
      slug,
      test_slug: entryContext.testSlug ?? slug,
      target_test_slug: entryContext.testSlug ?? slug,
      ...entryContext.sourceMeta,
      ...(entryContext.entrySurface ? { entry_surface: entryContext.entrySurface } : {}),
      ...(entryContext.sourcePageType ? { source_page_type: entryContext.sourcePageType } : {}),
      ...(entryContext.targetAction ? { target_action: entryContext.targetAction } : {}),
      ...(entryContext.landingPath ? { landing_path: entryContext.landingPath } : {}),
      attempt_id: attemptId,
      attemptIdMasked: `${attemptId.slice(0, 6)}...${attemptId.slice(-4)}`,
    }, { includeCamelScaleCode: true });

    if (isMbtiScaleCode(normalizedScaleCode)) {
      trackObservableFunnelEvent("start_attempt", eventPayload);
      return;
    }

    if (isRiasecScale) {
      if (attemptId === hollandInlineObservedAttempt) return;
      if (hollandInline) {
        if (!hollandInlineAnswered.current) return;
        hollandInlineObservedAttempt = attemptId;
      }
      trackObservableFunnelEvent(
        "start_attempt",
        buildRiasecStartAttemptTrackingPayload({
          slug,
          formCode: testKpiMetadata.formCode ?? normalizeRiasecFormCode(null),
          locale,
          attemptId,
          attribution: eventPayload,
        })
      );
      return;
    }

    trackEvent("start_attempt", eventPayload);
  }, [entryContext.sourceMeta, attemptId, entryContext.entrySurface, entryContext.landingPath, entryContext.sourcePageType, entryContext.targetAction, entryContext.testSlug, hollandInline, isRiasecScale, locale, normalizedScaleCode, slug, testKpiMetadata, trackingAttribution]);

  useEffect(() => {
    const takeFlow = takeFlowRef.current;
    mountedRef.current = true;
    setDraftReady(true);
    return () => {
      mountedRef.current = false;
      // Cancel this mount's callbacks without permanently disposing the shared
      // ref: React can replay setup after cleanup on the same component instance.
      takeFlow.cancelCurrentRun();
      submitInFlightRef.current = false;
      recoveringAttemptRef.current = false;
    };
  }, []);
  // A refresh can persist the first answer before the start response arrives.
  // Only resume answers which belong to the loaded version of this questionnaire.
  const resumeQuickDraft = draftReady && !questionsLoading && !attemptId && !forceNewAttemptRequested &&
    isMbtiScaleCode(scaleCode) && (formCode === "mbti_36" || legacyMbti) &&
    savedFormCode === formCode && answeredCount > 0 && answeredCount === Object.keys(answers).length &&
    questions.every(item => !answers[item.id] || item.options.some(option => option.id === answers[item.id]));
  useEffect(() => {
    if (resumeQuickDraft && !attemptError && !authBlockError && !staleDraftError) {
      void ensureAttempt();
    }
  }, [attemptError, authBlockError, ensureAttempt, resumeQuickDraft, staleDraftError]);
  const shouldBlockStaleDraft = !resumeQuickDraft && shouldBlockInvalidDraftOnTakePage({
    answeredCount,
    totalQuestions: total,
    attemptId,
    attemptStarting: Boolean(ensureAttemptPromiseRef.current),
  });

  const compareRedirectInviteId =
    normalizedScaleCode === "MBTI" && (compareIntent || Boolean(attribution.compare_invite_id))
      ? attribution.compare_invite_id
      : undefined;
  const isLastQuestion = total > 0 && currentIndex === total - 1;
  const iqNeedsSelection = isIqScale && !selectedOptionId && !question?.memoryStimulus;
  const iqCanContinue = isIqScale && Boolean(selectedOptionId) && !submitting && !submitOverlayVisible;
  const iqCanSubmit = isIqScale
    && isLastQuestion
    && answeredCount === total
    && Boolean(selectedOptionId)
    && !submitting
    && !submitOverlayVisible;
  const fallbackQuestionCount = typeof questionCount === "number" && questionCount > 0 ? questionCount : total;
  const resolvedEstimatedMinutes = useMemo(() => {
    if (formCode === "mbti_36") return null;
    if (typeof estimatedMinutes === "number" && estimatedMinutes > 0) {
      return Math.round(estimatedMinutes);
    }
    if (fallbackQuestionCount > 0) {
      return Math.max(1, Math.ceil(fallbackQuestionCount / 10));
    }
    return null;
  }, [estimatedMinutes, fallbackQuestionCount, formCode]);
  const traditionalHolland60 = displayLocale === "zh-TW" && isRiasecScale && formCode === DEFAULT_RIASEC_FORM_CODE;
  const traditionalEq = displayLocale === "zh-TW" && scaleCode?.trim().toUpperCase() === "EQ_60";
  const cognitiveGroup = 1 + Math.floor(currentIndex / 8);
  const progressText = scaleCode === "JUNG_COGNITIVE_FUNCTIONS"
    ? (locale === "en" ? `Set ${cognitiveGroup}/8 · Question ${currentIndex + 1}/64`
      : `第 ${cognitiveGroup} ${displayLocale === "zh-TW" ? "組" : "组"} · ${currentIndex + 1}/64`)
    : displayLocale === "zh-TW"
    ? `第 ${currentIndex + 1} 題 / 共 ${Math.max(total, 1)} 題`
    : locale === "zh"
      ? `第 ${currentIndex + 1} 题 / 共 ${Math.max(total, 1)} 题`
      : `Question ${currentIndex + 1} / ${Math.max(total, 1)}`;
  const questionOptions = useMemo(
    () =>
      question
        ? question.options.map((option) => ({
            code: option.id,
            text: option.text,
            svg: option.svg,
            image: option.image,
          }))
        : [],
    [question]
  );
  const useV2LikertScale =
    !isIqScale &&
    questionOptions.length === 5 &&
    questionOptions.every((option) => option.svg == null);

  useEffect(() => {
    if (questionsLoading || !question || firstQuestionReadyTrackedRef.current) {
      return;
    }

    firstQuestionReadyTrackedRef.current = true;
    trackEvent("first_question_ready", buildTestKpiTrackingPayload(testKpiMetadata, {
      stage: "questions",
      route: "/tests/[slug]/take",
      slug,
      form_code: testKpiMetadata.formCode ?? null,
      question_count: total,
      questions_ms: lastQuestionsLoadMetricsRef.current.questionsMs,
      first_question_ms: Date.now() - takeMountedAtRef.current,
      payload_bytes: lastQuestionsLoadMetricsRef.current.payloadBytes,
    }));
  }, [question, questionsLoading, slug, testKpiMetadata, total]);

  useEffect(() => {
    if (questionsLoading) {
      return;
    }

    if (shouldBlockStaleDraft) {
      clearAttemptMeta();
      cancelPendingSubmitSideEffects();
      setSubmitOverlayVisible(false);
      setSubmitting(false);
      setSubmitError(null);
      setAttemptError(null);
      setStaleDraftError(resolveStaleDraftResetMessage(locale));
      return;
    }

    setStaleDraftError(null);
  }, [cancelPendingSubmitSideEffects, clearAttemptMeta, locale, questionsLoading, shouldBlockStaleDraft]);

  const buildAnswersSnapshot = useCallback((pendingSelection?: LastSelectionContext) => {
    const snapshot = {
      ...latestAnswersRef.current,
    };

    if (pendingSelection?.questionId && pendingSelection.code) {
      snapshot[pendingSelection.questionId] = pendingSelection.code;
    }

    return snapshot;
  }, []);

  const handleAnswerSelection = useCallback((questionId: string, code: string) => {
    const shouldPrimeAttempt = !attemptId && !matchesSavedAttempt && Object.keys(latestAnswersRef.current).length === 0;
    const clock = iqQuestionClock.current;
    const elapsedMs = clock?.id === questionId && !document.hidden
      ? Math.min(86400000, Math.round(performance.now() - clock.start))
      : undefined;
    setAnswer(questionId, code, elapsedMs);

    if (shouldPrimeAttempt) {
      void ensureAttempt();
    }
  }, [attemptId, ensureAttempt, matchesSavedAttempt, setAnswer]);

  // Use the normal first-selection path only after checking the delivered bank and draft.
  useEffect(() => {
    if (isMbtiScaleCode(scaleCode) &&
        slug === "mbti-personality-test-16-personality-types" && (formCode === "mbti_144" || formCode === "mbti_36")) {
      if (!draftReady || questionsLoading || loadError || !questions.length) return;
      let active = true;
      void import("@/lib/quiz/mbtiFirst").then(({ consumeMbtiAnswer }) => {
        if (!active) return;
        const busy = Boolean(attemptId || currentIndex || answeredCount || forceNewAttemptRequested);
        const code = consumeMbtiAnswer(anonId, questions, busy, formCode, displayLocale);
        if (!code) return;
        handleAnswerSelection(questions[0].id, code);
        jump(1, questions.length);
      }, () => { /* The normal question remains available if the handoff chunk fails. */ });
      return () => { active = false; };
    }
    const cognitive = scaleCode === "JUNG_COGNITIVE_FUNCTIONS" && slug === "jung-cognitive-functions-test" && formCode === cognitiveForm;
    if ((!cognitive && (scaleCode !== "JUNG_ARCHETYPES" || slug !== "jung-archetypes" || formCode !== jungForm)) || !draftReady || questionsLoading || loadError || !questions.length) return;
    const code = (cognitive ? consumeCognitiveAnswer : consumeJungAnswer)(anonId, questions, Boolean(attemptId || currentIndex || answeredCount || forceNewAttemptRequested), displayLocale);
    if (!code) return;
    handleAnswerSelection(questions[0].id, code);
    jump(1, questions.length);
  }, [anonId, answeredCount, attemptId, currentIndex, displayLocale, draftReady, forceNewAttemptRequested,
    formCode, handleAnswerSelection, jump, loadError, questions, questionsLoading, scaleCode, slug]);

  const submitAttemptWithId = useCallback(async (
    activeAttemptId: string,
    answersSnapshot: Record<string, string>,
    runId?: number,
    questionSnapshot: TakeQuestion[] = questions,
  ): Promise<string> => {
    const durationMs = Math.max(1000, Date.now() - startedAt);

    const response = isIqScale
      ? await submitIqAttempt({
          attempt_id: activeAttemptId,
          anon_id: anonId,
          answers: buildIqSubmitAnswers({
            questions: questionSnapshot,
            answersByQuestionId: answersSnapshot,
            elapsedMsByQuestionId: isMixed52Iq ? iqElapsedMs : undefined,
          }),
          duration_ms: durationMs,
          referrer: attribution.referrer,
          share_id: attribution.share_id,
          compare_invite_id: attribution.compare_invite_id,
          invite_unlock_code: attribution.invite_unlock_code,
          share_click_id: attribution.share_click_id,
          entrypoint: attribution.entrypoint,
          landing_path: attribution.landing_path,
          utm: attribution.utm,
        })
      : await runWithAuthRetry("submit_attempt", () =>
          submitAttempt({
            attemptId: activeAttemptId,
            answers: questionSnapshot.map((item, index) => ({
              question_id: item.id,
              code: answersSnapshot[item.id] ?? "",
              ...(isRiasecScale ? { question_index: index } : {}),
            })),
            durationMs,
            anonId,
            ...attribution,
          })
        );
    if (!isFlowActive(runId)) {
      return "";
    }

    if (!response.ok) {
      throw new Error("Submit failed. Please try again.");
    }

    const resultAttemptId = resolveResultAttemptId(response, activeAttemptId);
    const eventPayload = buildTestKpiTrackingPayload(testKpiMetadata, {
      ...trackingAttribution,
      slug,
      test_slug: entryContext.testSlug ?? slug,
      target_test_slug: entryContext.testSlug ?? slug,
      ...entryContext.sourceMeta,
      ...(entryContext.entrySurface ? { entry_surface: entryContext.entrySurface } : {}),
      ...(entryContext.sourcePageType ? { source_page_type: entryContext.sourcePageType } : {}),
      ...(entryContext.targetAction ? { target_action: entryContext.targetAction } : {}),
      ...(entryContext.landingPath ? { landing_path: entryContext.landingPath } : {}),
      attempt_id: resultAttemptId,
      attemptIdMasked: `${resultAttemptId.slice(0, 6)}...${resultAttemptId.slice(-4)}`,
      durationMs,
    }, { includeCamelScaleCode: true });
    if (isMbtiScaleCode(normalizedScaleCode)) {
      trackObservableFunnelEvent("submit_attempt", eventPayload);
    } else if (isRiasecScale) {
      const answeredCountSnapshot = questions.reduce(
        (count, item) => count + (answersSnapshot[item.id] ? 1 : 0),
        0
      );
      trackObservableFunnelEvent(
        "submit_attempt",
        buildRiasecSubmitAttemptTrackingPayload({
          slug,
          formCode: testKpiMetadata.formCode ?? normalizeRiasecFormCode(null),
          locale,
          attemptId: resultAttemptId,
          answeredCount: answeredCountSnapshot,
          durationMs,
          attribution: eventPayload,
        })
      );
    } else {
      trackEvent("submit_attempt", eventPayload);
    }
    return resultAttemptId;
  }, [entryContext.sourceMeta, anonId, attribution, entryContext.entrySurface, entryContext.landingPath, entryContext.sourcePageType, entryContext.targetAction, entryContext.testSlug, isFlowActive, iqElapsedMs, isIqScale, isMixed52Iq, isRiasecScale, locale, normalizedScaleCode, questions, runWithAuthRetry, slug, startedAt, testKpiMetadata, trackingAttribution]);

  const handleSubmit = async (pendingSelection?: LastSelectionContext, runId?: number): Promise<string | null> => {
    if (submitInFlightRef.current || staleDraftError) {
      return null;
    }

    submitInFlightRef.current = true;
    const activeRunId = typeof runId === "number" ? runId : takeFlowRef.current.beginRun();
    const activeAttemptId = await ensureAttempt(activeRunId);
    if (!isFlowActive(activeRunId)) {
      submitInFlightRef.current = false;
      return null;
    }
    if (!activeAttemptId) {
      submitInFlightRef.current = false;
      return null;
    }

    const answersSnapshot = buildAnswersSnapshot(pendingSelection);
    const questionSnapshot = questions.slice();
    if (isOwnerOriginalIq) {
      try {
        for (let index = 0; index < total; index += 1) {
          if (questionSnapshot[index]) continue;
          const response = await requestOwnerQuestion(activeAttemptId, index);
          if (!isFlowActive(activeRunId)) {
            submitInFlightRef.current = false;
            return null;
          }
          const delivered = normalizeIqQuestionsForTake({ items: response.questions.items, locale })[0];
          if (!delivered) throw new Error(resolveUnsupportedQuestionCopy(locale));
          questionSnapshot[index] = delivered;
        }
        const missingIndex = questionSnapshot.findIndex((item) => !answersSnapshot[item.id]);
        if (missingIndex >= 0) {
          // A repaired draft can return to an earlier item; decode it before navigation.
          await prepareOwnerQuestion(activeAttemptId, missingIndex);
          if (!isFlowActive(activeRunId)) {
            submitInFlightRef.current = false;
            return null;
          }
        }
        setQuestions(questionSnapshot);
      } catch (error) {
        if (isFlowActive(activeRunId)) {
          setSubmitError(toUiError(error, locale === "zh"
            ? "题目恢复失败，请重试提交。"
            : "Could not restore question details. Retry submission.", locale).message);
        }
        submitInFlightRef.current = false;
        return null;
      }
    }

    const payloadAnswers = questionSnapshot.map((item) => ({
      question_id: item.id,
      code: answersSnapshot[item.id] ?? "",
    }));

    const firstMissingIndex = payloadAnswers.findIndex((item) => !item.code);
    if (firstMissingIndex >= 0) {
      if (isFlowActive(activeRunId)) {
        setSubmitError(locale === "zh" ? "请先完成所有题目再提交。" : "Please answer every question before submitting.");
        jump(firstMissingIndex, total);
      }
      submitInFlightRef.current = false;
      return null;
    }

    if (!isFlowActive(activeRunId)) {
      submitInFlightRef.current = false;
      return null;
    }

    setSubmitting(true);
    setSubmitError(null);
    setStaleDraftError(null);

    try {
      const resultAttemptId = await submitAttemptWithId(activeAttemptId, answersSnapshot, activeRunId, questionSnapshot);
      if (!isFlowActive(activeRunId) || !resultAttemptId) {
        return null;
      }
      setAttemptError(null);
      setRetryAfterSeconds(null);
      return resultAttemptId;
    } catch (error) {
      const accepted = await recoverAcceptedSubmission({ error, attemptId: activeAttemptId, anonId });
      if (!isFlowActive(activeRunId)) return null;
      if (accepted) {
        setAttemptError(null);
        setRetryAfterSeconds(null);
        return activeAttemptId;
      }
      recoveringAttemptRef.current = true;
      const recovery = await recoverStaleAttemptSubmit({
        error,
        alreadyRecovered: legacyMbti || autoRecoveryAttemptedRef.current,
        clearAttemptState: () => {
          clearAttemptMeta();
          setAttemptError(null);
        },
        startFreshAttempt: () => startFreshAttempt(activeRunId),
        submitFreshAttempt: (nextAttemptId) => submitAttemptWithId(nextAttemptId, answersSnapshot, activeRunId, questionSnapshot),
      });
      if (!isFlowActive(activeRunId)) {
        return null;
      }
      recoveringAttemptRef.current = false;

      if (recovery.kind === "recovered") {
        autoRecoveryAttemptedRef.current = true;
        setSubmitError(null);
        setStaleDraftError(null);
        return recovery.value;
      }

      if (recovery.kind === "failed") {
        autoRecoveryAttemptedRef.current = true;
        const message = resolveStaleDraftResetMessage(locale);
        setStaleDraftError(message);
        setSubmitError(null);
        return null;
      }

      const uiError = toUiError(error, "Submit failed.", locale);
      setSubmitError(isAmbiguousSubmissionError(error) ? unconfirmedSubmissionMessage(locale) : uiError.message);
      setRetryAfterSeconds(uiError.retryAfterSeconds);
      const classified = classifyApiError(error);
      trackEvent("submit_failure", buildTestKpiTrackingPayload(testKpiMetadata, {
        stage: "submit_attempt",
        status_group: classified.statusGroup,
        status_code: classified.statusCode,
        error_code: classified.errorCode,
        route: "/tests/[slug]/take",
      }));
      captureError(error, {
        route: "/tests/[slug]/take",
        slug,
        scaleCode: testKpiMetadata.scaleCode,
        stage: "submit_attempt",
      });
      return null;
    } finally {
      recoveringAttemptRef.current = false;
      if (isFlowActive(activeRunId)) {
        setSubmitting(false);
      }
      submitInFlightRef.current = false;
    }
  };

  const finalizeSuccessfulSubmit = (resultAttemptId: string) => {
    cancelPendingSubmitSideEffects();
    resetAttempt();
    router.push(
      compareRedirectInviteId
        ? localizedPath(`/compare/mbti/${compareRedirectInviteId}`, locale)
        : withLocale(`/result/${resultAttemptId}`)
    );
  };

  const handleSubmitWithOverlay = async (pendingSelection?: LastSelectionContext) => {
    if (submitOverlayVisible || submitting) return;
    const runId = takeFlowRef.current.beginRun();
    setSubmitOverlayVisible(true);

    const resultAttemptId = await handleSubmit(pendingSelection, runId);
    if (!isFlowActive(runId)) {
      return;
    }

    if (!resultAttemptId) {
      setSubmitOverlayVisible(false);
      return;
    }

    finalizeSuccessfulSubmit(resultAttemptId);
  };

  const {
    transitionDirection,
    isTransitioning,
    selectAndAdvance,
    goPrevious,
    goNext,
    cancelPending,
  } = useAutoAdvanceFlow({
    currentIndex,
    total,
    onMove: (index) => {
      if (!isOwnerOriginalIq) {
        jump(index, total);
        return;
      }
      const activeAttemptId = ownerDeliveryAttemptIdRef.current;
      if (!activeAttemptId || ownerNavigationLockRef.current) return;
      ownerNavigationLockRef.current = true;
      setOwnerNavigationPending(true);
      setAttemptError(null);
      void prepareOwnerQuestion(activeAttemptId, index)
        .then(() => {
          if (mountedRef.current && ownerDeliveryAttemptIdRef.current === activeAttemptId) jump(index, total);
        })
        .catch((error: unknown) => {
          if (mountedRef.current) setAttemptError(toUiError(error, "Failed to load the next question.", locale).message);
        })
        .finally(() => {
          ownerNavigationLockRef.current = false;
          if (mountedRef.current) setOwnerNavigationPending(false);
        });
    },
    onLast: handleSubmitWithOverlay,
    confirmDelayMs: inlineEditorial ? 360 : 200,
    enterDurationMs: editorialTake ? 270 : 280,
    lockDuringTransition: isMbtiScaleCode(normalizedScaleCode) || isIqScale || hollandInline,
  });
  const iqTransitioning = isTransitioning || ownerNavigationPending;

  useEffect(() => {
    cancelAutoAdvanceRef.current = cancelPending;
  }, [cancelPending]);

  const inlineHandoff = isMixed52Iq && inlineContinueHref && draftReady && matchesSavedAttempt && currentIndex >= 3;
  useEffect(() => {
    if (inlineHandoff && inlineContinueHref) router.push(inlineContinueHref);
  }, [inlineHandoff, inlineContinueHref, router]);

  const hollandIntroComplete = hollandInline && draftReady && !questionsLoading && currentIndex >= 3;
  useEffect(() => {
    if (!hollandIntroComplete || !hollandInlineAnswered.current || !inlineContinueHref || hollandHandoffStarted.current) return;
    if (matchesSavedAttempt) {
      hollandHandoffStarted.current = true;
      router.replace(inlineContinueHref);
    } else if (!attemptError) {
      void ensureAttempt();
    }
  }, [attemptError, ensureAttempt, hollandIntroComplete, inlineContinueHref, matchesSavedAttempt, router]);

  if (draftReady && offerQuickMbti) {
    return (
      <div>
        <p role="status">{displayLocale === "en"
          ? "The 93-question test is now for returning participants only. To resume it, open the original test in the browser and language you used."
          : assessmentChineseCopy(displayLocale, "93 题版仅供续答。请在原浏览器中使用原作答语言打开旧版。", "93 題版僅供續答。請使用原本的瀏覽器和作答語言開啟舊版。")}</p>
        <Link href={pathname + "?form=mbti_36"} prefetch={false}>{displayLocale === "en"
          ? "Start the free 36-question test"
          : assessmentChineseCopy(displayLocale, "免费开始 36 题快速版", "免費開始 36 題快速版")}</Link>
      </div>
    );
  }

  if (hollandIntroComplete && !loadError && !staleDraftError) {
    if (!hollandInlineAnswered.current && inlineContinueHref) return (
      <div data-holland-resume>
        <p role="status">{displayLocale === "en" ? "You have a test in progress." : assessmentChineseCopy(displayLocale, "你有一份作答尚未完成。", "你有一份尚未完成的測驗。")}</p>
        <Link href={inlineContinueHref} prefetch={false}>{displayLocale === "en" ? "Continue the test" : assessmentChineseCopy(displayLocale, "继续答题", "繼續作答")}</Link>
      </div>
    );
    return attemptError ? <div role="alert"><p>{takeMessage(displayLocale, "start", attemptError)}</p>
      <Button type="button" disabled={Boolean(retryAfterSeconds && retryAfterSeconds > 0)}
        onClick={() => void ensureAttempt()}>{retryLabel(displayLocale, retryAfterSeconds)}</Button></div>
      : <p role="status">{displayLocale === "en" ? "Opening question four…" : assessmentChineseCopy(displayLocale, "正在打开第 4 题…", "正在開啟第 4 題…")}</p>;
  }

  if (inlineHandoff && inlineEditorial && displayLocale === "zh") return <IqInlineQuestionLoading />;
  if (inlineHandoff) return <p className="p-5" role="status">{displayLocale === "en" ? "Opening the dedicated test view…" : assessmentChineseCopy(displayLocale, "正在进入专注答题页…", "正在開啟專心作答畫面…")}</p>;

  if (questionsLoading || (isOwnerOriginalIq && !question && !loadError)) {
    if (isMixed52Iq && !inlineContinueHref && displayLocale === "zh") {
      return <IqInlineQuestionLoading inline={false} editorial={editorialTake} />;
    }
    if (inlineEditorial && inlineContinueHref) return <IqInlineQuestionLoading locale={displayLocale} />;
    if (hollandInline) return <p role="status">{displayLocale === "zh-TW" ? "正在載入題目…" : resolveTakeLoadingCopy(locale, false)}</p>;
    return (
      <QuizShell>
        <div
          className="space-y-4 rounded-2xl border border-[var(--fm-border)] bg-white p-4 shadow-[var(--fm-shadow-sm)] sm:p-6"
          data-testid="iq-take-loading-state"
          role="status"
          aria-live="polite"
        >
          <div className="space-y-2">
            <div className="h-3 w-24 animate-pulse rounded-full bg-[var(--fm-surface-muted)]" />
            <div className="h-7 w-2/3 animate-pulse rounded-full bg-[var(--fm-surface-muted)]" />
            <p className="m-0 text-sm leading-6 text-[var(--fm-text-muted)]">
              {displayLocale === "zh-TW"
                ? "正在載入題目…" : resolveTakeLoadingCopy(locale, isIqScale)}
            </p>
          </div>
          <div className="aspect-square w-full animate-pulse rounded-xl border border-[var(--fm-border)] bg-[var(--fm-surface-muted)]" />
          <div className="grid gap-3 min-[390px]:grid-cols-2 md:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={`iq-loading-option-${idx + 1}`}
                className="min-h-[124px] animate-pulse rounded-xl border border-[var(--fm-border)] bg-[var(--fm-surface-muted)]"
              />
            ))}
          </div>
        </div>
      </QuizShell>
    );
  }

  if (loadError) {
    return (
      <QuizShell>
        <div
          className="space-y-4 rounded-2xl border border-rose-200 bg-white p-4 shadow-[var(--fm-shadow-sm)] sm:p-6"
          data-testid="iq-take-error-state"
          role="alert"
        >
          <div className="space-y-2">
            <h2 className="m-0 text-lg font-semibold text-[var(--fm-text)]">
              {displayLocale === "zh-TW" ? "暫時無法繼續" : resolveStatusTitle(locale, "error")}
            </h2>
            <p className="m-0 text-sm leading-6 text-rose-700">{takeMessage(displayLocale, "load", loadError)}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              type="button"
              variant="outline"
              disabled={Boolean(retryAfterSeconds && retryAfterSeconds > 0)}
              onClick={() => window.location.reload()}
            >
              {retryLabel(displayLocale, retryAfterSeconds)}
            </Button>
          </div>
        </div>
      </QuizShell>
    );
  }

  if (staleDraftError) {
    return (
      <QuizShell>
        <StaleDraftResetPrompt
          locale={locale}
          traditional={displayLocale === "zh-TW"}
          message={takeMessage(displayLocale, "draft", staleDraftError) ?? staleDraftError}
          onReset={() => {
            cancelPendingSubmitSideEffects();
            autoRecoveryAttemptedRef.current = false;
            resetAttempt();
            setStaleDraftError(null);
            setSubmitError(null);
            setAttemptError(null);
          }}
        />
      </QuizShell>
    );
  }

  if (!question) {
    return (
      <QuizShell>
        <div
          className="space-y-2 rounded-2xl border border-dashed border-[var(--fm-border)] bg-white p-4 shadow-[var(--fm-shadow-sm)] sm:p-6"
          data-testid="iq-take-empty-state"
        >
          <h2 className="m-0 text-lg font-semibold text-[var(--fm-text)]">
            {displayLocale === "zh-TW" ? "暫無內容" : resolveStatusTitle(locale, "empty")}
          </h2>
          <p className="m-0 text-sm leading-6 text-[var(--fm-text-muted)]">
            {displayLocale === "zh-TW" ? "目前沒有可用的題目。" : resolveTakeEmptyCopy(locale, isIqScale)}
          </p>
        </div>
      </QuizShell>
    );
  }

  const takeUi = getAssessmentTakeUi(slug, locale);
  const focusedAssessment = Boolean(takeUi) || isJungScale;
  const answerTip = isJungScale
    ? locale === "zh"
      ? assessmentChineseCopy(displayLocale, "请根据过去三个月遇到相似情境时的实际做法作答。", "請根據過去三個月遇到相似情境時的實際做法作答。")
      : "Answer based on what you typically did in similar situations over the last three months."
    : dict.quiz.answerTip;

  if (hollandInline) {
    const questionLabel = `holland-inline-question-${question.id}`;
    return <div data-holland-inline-question={currentIndex + 1}>
      <header data-holland-inline-progress>
        <QuizTakeProgress progressText={progressText} percent={Math.round((answeredCount / Math.max(1, total)) * 100)} />
      </header>
      <h3 id={questionLabel} className="my-3 text-xl" aria-live="polite">{question.title}</h3>
      <V2LikertScale appearance="cards" positiveEnd="last" labelledBy={questionLabel} questionId={question.id}
        options={questionOptions.map(({ code, text }) => ({ code, text }))}
        value={selectedOptionId} disabled={isTransitioning}
        onChange={(code) => selectAndAdvance(() => {
          hollandInlineAnswered.current = true;
          handleAnswerSelection(question.id, code);
        }, { questionId: question.id, code })} />
      <p data-holland-inline-instruction>
        {displayLocale === "en"
          ? "Imagine doing the activity. Choose how much you’d enjoy it to move on."
          : assessmentChineseCopy(displayLocale, "想象你在做这件事，按喜欢程度选择。选完自动进入下一题。", "想像自己正在做這件事，依喜歡程度選答，就會進到下一題。")}
      </p>
      {currentIndex > 0 && <Button type="button" variant="outline" onClick={goPrevious} disabled={isTransitioning}>
        {displayLocale === "en" ? "Previous question" : assessmentChineseCopy(displayLocale, "上一题", "上一題")}
      </Button>}
    </div>;
  }

  const renderIqOptions = () => {
    const options = <IqOptionBoard questionId={question.id} options={questionOptions}
      showTextOptions={isMergedIq} focused={isMixed52Iq} lettered={editorialTake} value={selectedOptionId}
      locale={displayLocale === "zh-TW" ? "zh-TW" : locale}
      noOptionsLabel={dict.quiz.immersive.noOptions}
      disabled={iqTransitioning || submitting || submitOverlayVisible}
      onKeyboardSelect={(code) => handleAnswerSelection(question.id, code)}
      onChange={(code) => selectAndAdvance(() => {
        handleAnswerSelection(question.id, code);
      }, { questionId: question.id, code })} />;
    if (!question.memoryStimulus) return options;
    const key = `${attemptId}:${question.id}`;
    return <IqMemoryOptions key={key} stimulus={question.memoryStimulus} locale={displayLocale}
      exposed={Boolean(selectedOptionId) || memoryExposures.current.has(key)}
      onExpose={() => memoryExposures.current.add(key)}>{options}</IqMemoryOptions>;
  };

  if (isMixed52Iq) {
    const navigationDisabled = submitting || submitOverlayVisible || iqTransitioning;
    return <>
      <IqFocusedTake inline={Boolean(inlineContinueHref)} editorial={editorialTake} locale={displayLocale} current={currentIndex + 1} total={total} answered={answeredCount}
        prompt={question.title}
        artwork={question.stem?.svg || question.stem?.image
          ? <IqStemSvg stem={question.stem} focused />
          : null}
        actions={inlineEditorial ? null : <>
          <Button type="button" variant="outline" onClick={goPrevious} disabled={currentIndex === 0 || navigationDisabled}>
            {dict.quiz.immersive.previous}
          </Button>
          {isLastQuestion ? (
            <Button type="button" onClick={() => void handleSubmitWithOverlay()} disabled={!iqCanSubmit || navigationDisabled}>
              {resolveSubmitLabel(locale, submitting, dict.quiz.iq.submit)}
            </Button>
          ) : (
            <Button type="button" variant="outline" onClick={goNext} disabled={!iqCanContinue || navigationDisabled}>
              {dict.quiz.iq.next}
            </Button>
          )}
        </>}>
        {renderIqOptions()}
        {attemptError && <p className="m-0 text-sm text-rose-700" role="alert" data-testid="iq-attempt-error">{takeMessage(displayLocale, "start", attemptError)}</p>}
        {submitError && <p className="m-0 text-sm text-rose-700" role="alert" data-testid="iq-submit-error">{takeMessage(displayLocale, "submit", submitError)}</p>}
      </IqFocusedTake>
      <SubmitPhaseOverlay visible={submitOverlayVisible} phases={dict.quiz.immersive.submitPhases} phaseIndex={0} />
    </>;
  }

  const takeHeaderTitle = displayLocale === "zh-TW" && isMbtiScaleCode(normalizedScaleCode)
    ? "免費 MBTI 人格測驗"
    : displayLocale === "zh-TW" && scaleCode === "JUNG_ARCHETYPES" ? quizHeaderBrand
    : traditionalEq ? "免費情商測驗（EQ）｜60 題四向度自評" : traditionalHolland60 ? "霍蘭德職業興趣測驗（免費 60 題）" : takeUi?.title ?? quizHeaderBrand;

  if (immersiveEnabled) {
    return (
      <>
        <ImmersiveTakeLayout
          appearance={focusedAssessment ? "focused" : "default"}
          backHref={withLocale(`/tests/${slug}`)}
          backLabel={dict.quiz.immersive.backToDetails}
          current={currentIndex + 1}
          total={total}
          answered={answeredCount}
          previousLabel={dict.quiz.immersive.previous}
          previousDisabled={currentIndex === 0 || submitting || submitOverlayVisible || (isIqScale && iqTransitioning)}
          onPrevious={goPrevious}
          transitionKey={question.id}
          transitionDirection={isIqScale ? "none" : transitionDirection}
          isTransitioning={!isIqScale && isTransitioning}
          headerSlot={
            <QuizTakeHeaderV2
              appearance={focusedAssessment ? "focused" : "default"}
              brand={takeHeaderTitle}
              completedPrefix={dict.header.completedPrefix}
              completedSuffix={dict.header.completedSuffix}
              showCompletedCount={!isIqScale && showCompletedCount}
              estimatedTimeLabel={dict.quiz.estimatedTimeLabel}
              minutesUnit={dict.common.minutes_unit}
              estimatedMinutes={resolvedEstimatedMinutes}
              progressText={progressText}
              current={currentIndex + 1}
              total={total}
              answered={answeredCount}
            />
          }
          footerSlot={
            isIqScale ? (
              <div className="flex flex-col gap-[var(--fm-gap-sm)] sm:flex-row sm:items-center">
                {submitError ? (
                  <Button
                    type="button"
                    variant="outline"
                    disabled={submitting || submitOverlayVisible}
                    onClick={() => {
                      void handleSubmitWithOverlay();
                    }}
                  >
                    {dict.quiz.immersive.submitRetry}
                  </Button>
                ) : null}

                {isLastQuestion ? (
                  <Button
                    type="button"
                    onClick={() => {
                      void handleSubmitWithOverlay();
                    }}
                    disabled={!iqCanSubmit || iqTransitioning}
                  >
                    {resolveSubmitLabel(locale, submitting, dict.quiz.iq.submit)}
                  </Button>
                ) : (
                  <Button type="button" onClick={goNext} disabled={!iqCanContinue || iqTransitioning}>
                    {dict.quiz.iq.next}
                  </Button>
                )}
              </div>
            ) : submitError ? (
              <Button
                type="button"
                variant="outline"
                disabled={submitting || submitOverlayVisible}
                onClick={() => {
                  void handleSubmitWithOverlay();
                }}
              >
                {dict.quiz.immersive.submitRetry}
              </Button>
            ) : (
              <div className="min-h-[44px]" aria-hidden />
            )
          }
        >
          <article
            data-testid={isIqScale ? "iq-take-question-panel" : undefined}
            className={focusedAssessment ? takeStyles.question : "space-y-[var(--fm-space-4)] rounded-2xl border border-[var(--fm-border-strong)] bg-white p-[var(--fm-space-4)] shadow-[var(--fm-shadow-md)] sm:space-y-[var(--fm-space-5)] sm:p-[var(--fm-space-6)]"}
          >
            {!showsTitleQuizChrome ? (
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--fm-text-muted)]">{testTitle}</p>
            ) : null}
            <h2 id={focusedAssessment ? `assessment-question-${question.id}` : undefined} className={focusedAssessment ? takeStyles.questionTitle : "m-0 text-xl font-semibold leading-8 text-[var(--fm-text)] sm:text-2xl sm:leading-9"}>{question.title}</h2>


            {question.stem?.svg || question.stem?.image ? (
              <IqStemSvg stem={question.stem} className={isIqScale ? "max-h-[460px]" : "max-h-[320px]"} />
            ) : null}

            {isIqScale && !isMergedIq ? (
              <p className="m-0 text-sm font-medium text-[var(--fm-text-muted)]">{dict.quiz.iq.pickPrompt}</p>
            ) : null}

            {isIqScale ? renderIqOptions() : useV2LikertScale ? (
              <V2LikertScale
                appearance={focusedAssessment ? "cards" : "default"}
                positiveEnd={isMbtiScaleCode(normalizedScaleCode) ? "first" : "last"}
                labelledBy={focusedAssessment ? `assessment-question-${question.id}` : undefined}
                questionId={question.id}
                options={questionOptions.map((option) => ({
                  code: option.code,
                  text: option.text,
                }))}
                value={selectedOptionId}
                disabled={submitting || submitOverlayVisible || (isMbtiScaleCode(normalizedScaleCode) && isTransitioning)}
                onChange={(code) =>
                  selectAndAdvance(() => {
                    handleAnswerSelection(question.id, code);
                  }, {
                    questionId: question.id,
                    code,
                  })
                }
              />
            ) : (
              <AdaptiveOptionGroup
                questionId={question.id}
                options={questionOptions}
                value={selectedOptionId}
                disabled={submitting || submitOverlayVisible || (isMbtiScaleCode(normalizedScaleCode) && isTransitioning)}
                noOptionsLabel={dict.quiz.immersive.noOptions}
                onChange={(code) =>
                  selectAndAdvance(() => {
                    handleAnswerSelection(question.id, code);
                  }, {
                    questionId: question.id,
                    code,
                  })
                }
              />
            )}

            {focusedAssessment ? (
              <div className={takeStyles.feedback}>
                {isTransitioning ? (
                  <p className="m-0 text-sm font-medium text-[var(--fm-text-muted)]" role="status" aria-live="polite">
                    {locale === "zh" ? assessmentChineseCopy(displayLocale, "答案已记录，正在进入下一题…", "答案已記錄，正在進入下一題…") : "Answer recorded. Moving to the next question…"}
                  </p>
                ) : (
                  <p className="m-0 text-sm text-[var(--fm-text-muted)]">{answerTip}</p>
                )}
              </div>
            ) : null}
            {!focusedAssessment && ((isMbtiScaleCode(normalizedScaleCode) && isTransitioning) || (isIqScale && iqTransitioning)) ? (
              <p className="m-0 text-sm font-medium text-[var(--fm-text-muted)]" role="status" aria-live="polite">
                {locale === "zh" ? assessmentChineseCopy(displayLocale, "答案已记录，正在进入下一题…", "答案已記錄，正在進入下一題…") : "Answer recorded. Moving to the next question…"}
              </p>
            ) : null}

            {!focusedAssessment && !isIqScale ? (
              <p className="m-0 text-sm text-[var(--fm-text-muted)]">{answerTip}</p>
            ) : null}

            {iqNeedsSelection ? (
              <p className="m-0 text-sm leading-6 text-[var(--fm-text-muted)]">
                {dict.quiz.iq.selectHint}
              </p>
            ) : null}

            {attemptError ? (
              <p className="m-0 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm leading-6 text-rose-700" data-testid="iq-attempt-error">
                {takeMessage(displayLocale, "start", attemptError)}
              </p>
            ) : null}
            {submitError ? (
              <p className="m-0 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm leading-6 text-rose-700" data-testid="iq-submit-error">
                {takeMessage(displayLocale, "submit", submitError)}
              </p>
            ) : null}
          </article>
        </ImmersiveTakeLayout>

        <SubmitPhaseOverlay
          visible={submitOverlayVisible}
          phases={dict.quiz.immersive.submitPhases}
          phaseIndex={0}
        />
      </>
    );
  }

  return (
    <QuizShell>
      <QuizTakeHeaderV2
        brand={takeHeaderTitle}
        completedPrefix={dict.header.completedPrefix}
        completedSuffix={dict.header.completedSuffix}
        showCompletedCount={!isIqScale && showCompletedCount}
        estimatedTimeLabel={dict.quiz.estimatedTimeLabel}
        minutesUnit={dict.common.minutes_unit}
        estimatedMinutes={resolvedEstimatedMinutes}
        progressText={progressText}
        current={currentIndex + 1}
        total={total}
        answered={answeredCount}
      />

      <article
        data-testid={isIqScale ? "iq-take-question-panel" : undefined}
        className="space-y-[var(--fm-space-4)] rounded-2xl border border-[var(--fm-border-strong)] bg-white p-[var(--fm-space-4)] shadow-[var(--fm-shadow-md)] sm:space-y-[var(--fm-space-5)] sm:p-[var(--fm-space-6)]"
      >
        {!showsTitleQuizChrome ? (
          <p className="m-0 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--fm-text-muted)]">{testTitle}</p>
        ) : null}
        <h2 className="m-0 text-xl font-semibold leading-8 text-[var(--fm-text)] sm:text-2xl sm:leading-9">{question.title}</h2>

        {question.stem?.svg || question.stem?.image ? (
          <IqStemSvg stem={question.stem} className={isIqScale ? "max-h-[460px]" : "max-h-[360px]"} />
        ) : null}

        {isIqScale && !isMergedIq ? (
          <p className="m-0 text-sm font-medium text-[var(--fm-text-muted)]">{dict.quiz.iq.pickPrompt}</p>
        ) : null}

        {isIqScale ? renderIqOptions() : useV2LikertScale ? (
          <V2LikertScale
            questionId={question.id}
            options={questionOptions.map((option) => ({
              code: option.code,
              text: option.text,
            }))}
            value={selectedOptionId}
            disabled={submitting || submitOverlayVisible || (isMbtiScaleCode(normalizedScaleCode) && isTransitioning)}
            onChange={(code) =>
              selectAndAdvance(() => {
                handleAnswerSelection(question.id, code);
              }, {
                questionId: question.id,
                code,
              })
            }
          />
        ) : (
          <AdaptiveOptionGroup
            questionId={question.id}
            options={questionOptions}
            value={selectedOptionId}
            disabled={submitting || submitOverlayVisible || (isMbtiScaleCode(normalizedScaleCode) && isTransitioning)}
            noOptionsLabel={dict.quiz.immersive.noOptions}
            onChange={(code) =>
              selectAndAdvance(() => {
                handleAnswerSelection(question.id, code);
              }, {
                questionId: question.id,
                code,
              })
            }
          />
        )}

        {((isMbtiScaleCode(normalizedScaleCode) && isTransitioning) || (isIqScale && iqTransitioning)) ? (
          <p className="m-0 text-sm font-medium text-[var(--fm-text-muted)]" role="status" aria-live="polite">
            {locale === "zh" ? assessmentChineseCopy(displayLocale, "答案已记录，正在进入下一题…", "答案已記錄，正在進入下一題…") : "Answer recorded. Moving to the next question…"}
          </p>
        ) : null}

        {!isIqScale ? (
          <p className="m-0 text-sm text-[var(--fm-text-muted)]">{answerTip}</p>
        ) : null}

        {iqNeedsSelection ? (
          <p className="m-0 text-sm leading-6 text-[var(--fm-text-muted)]">
            {dict.quiz.iq.selectHint}
          </p>
        ) : null}

        {attemptError ? (
          <p className="m-0 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm leading-6 text-rose-700" data-testid="iq-attempt-error">
            {takeMessage(displayLocale, "start", attemptError)}
          </p>
        ) : null}
        {submitError ? (
          <p className="m-0 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm leading-6 text-rose-700" data-testid="iq-submit-error">
            {takeMessage(displayLocale, "submit", submitError)}
          </p>
        ) : null}
      </article>

      <div className="flex flex-col gap-[var(--fm-gap-sm)] sm:flex-row sm:items-center">
        <Button
          type="button"
          onClick={goPrevious}
          disabled={currentIndex === 0 || submitting || (isIqScale && iqTransitioning)}
          variant="outline"
        >
          {dict.quiz.immersive.previous}
        </Button>

        {isIqScale ? (
          <>
            {submitError ? (
              <Button
                type="button"
                variant="outline"
                disabled={submitting || submitOverlayVisible}
                onClick={() => {
                  void handleSubmitWithOverlay();
                }}
              >
                {dict.quiz.immersive.submitRetry}
              </Button>
            ) : null}
            {isLastQuestion ? (
              <Button
                type="button"
                onClick={() => {
                  void handleSubmitWithOverlay();
                }}
                disabled={!iqCanSubmit || iqTransitioning}
              >
                {resolveSubmitLabel(locale, submitting, dict.quiz.iq.submit)}
              </Button>
            ) : (
              <Button type="button" onClick={goNext} disabled={!iqCanContinue || iqTransitioning}>
                {dict.quiz.iq.next}
              </Button>
            )}
          </>
        ) : submitError ? (
          <Button
            type="button"
            variant="outline"
            disabled={submitting || submitOverlayVisible}
            onClick={() => {
              void handleSubmitWithOverlay();
            }}
          >
            {dict.quiz.immersive.submitRetry}
          </Button>
        ) : (
          <div className="min-h-[44px]" aria-hidden />
        )}
      </div>

      <SubmitPhaseOverlay
        visible={submitOverlayVisible}
        phases={dict.quiz.immersive.submitPhases}
        phaseIndex={0}
      />
    </QuizShell>
  );
}
