"use client";

import { abortAfter } from "@/lib/browser/compat";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import QRCode from "qrcode";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { CareerRefundPanel } from "@/components/commerce/CareerRefundPanel";
import { AttemptPdfDownloadButton } from "@/components/commerce/AttemptPdfDownloadButton";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  canDownloadReportPdf,
  canEnterReportPage,
  normalizeAttemptReportAccess,
  type AttemptReportAccessView,
} from "@/lib/access/unifiedAccess";
import {
  fetchAttemptReportAccess,
  getOrderStatus,
  recoverAlipayReturnContext,
  resendOrderDelivery,
  type PublicFormSummaryV1Raw,
  type OrderStatusResponse,
} from "@/lib/api/v0_3";
import { buildApiUrl } from "@/lib/api-base";
import { ApiError } from "@/lib/api-client";
import { trackEvent } from "@/lib/analytics";
import {
  normalizeCommercePayValue,
  normalizeCommercePaymentRedirectUrl,
  normalizeCommerceReportPath,
  normalizeCommerceWaitPath,
} from "@/lib/commerce/redirectUrls";
import { getDictSync } from "@/lib/i18n/getDict";
import { captureError } from "@/lib/observability/sentry";
import { getLocaleFromPathname, localizedPath } from "@/lib/i18n/locales";
import { extractMbtiAccessHubAttemptId, normalizeMbtiAccessHub } from "@/lib/mbti/accessHub";
import { buildPublicFormDisplayLabel, normalizePublicFormSummary } from "@/lib/mbti/formSummary";
import { WaffoResumeGuide } from "@/components/commerce/WaffoResumeGuide";
import { authorizeWaffoBrowser, buildCheckoutResumePath, getWaffoBrowserOrder, isWeChat, observeCheckoutResume, readWaffoResumeToken, rememberWaffoReturn, storeCheckoutResume, storedCheckoutResume, takeWaffoReturn, validateResumeToken } from "@/lib/commerce/waffoResume";
import { stashResultAccessTokenForAttempt } from "@/lib/result/resultAccessTokenHandoff";
import { clearPendingOrder, readPendingOrder } from "@/lib/commerce/pendingOrder";

type ViewStatus = "initializing" | "pending" | "paid" | "failed" | "canceled" | "refunded";
type PayType = "qr" | "html" | "redirect" | null;
type DeliveryPayload = NonNullable<OrderStatusResponse["delivery"]>;
type RecoveryMode = "not_found" | "identity_mismatch" | null;

const POLL_BACKOFF_MS = [2000, 3000, 5000, 8000, 10000];
const POLL_TIMEOUT_MS = 120000;

function normalizePayType(value: string | null): PayType {
  if (value === "qr" || value === "html" || value === "redirect") {
    return value;
  }
  return null;
}

function normalizeQueryValue(value: string | null): string | null {
  if (!value) return null;
  const normalized = value.trim();
  return normalized.length > 0 ? normalized : null;
}

function hasLocalePrefix(path: string): boolean {
  return /^\/(en|zh)(\/|$)/.test(path);
}

function normalizeLocalizedPath(pathname: string): string {
  return pathname.replace(/^\/(en|zh|zh-TW)(?=\/|$)/, "") || "/";
}

function localizeCommerceHref(path: string | null, localePath: (path: string) => string, isTraditional: boolean): string | null {
  if (!path) {
    return null;
  }

  const unprefixed = normalizeLocalizedPath(path);
  if (isTraditional && /^\/result\/[A-Za-z0-9_-]{1,128}(?=[?#]|$)/u.test(unprefixed)) return localePath(unprefixed);
  return hasLocalePrefix(path) ? path : localePath(path);
}

function buildCanonicalWaitHref({
  orderNo,
  localePath,
  paymentRecoveryToken,
  payType,
  payValue,
  provider,
}: {
  orderNo: string;
  localePath: (path: string) => string;
  paymentRecoveryToken?: string | null;
  payType?: PayType;
  payValue?: string | null;
  provider?: string | null;
}): string {
  const params = new URLSearchParams({ order_no: orderNo });

  const safePayValue = normalizeCommercePayValue({ payType, value: payValue, provider });
  if ((payType === "qr" || payType === "html" || payType === "redirect") && safePayValue) {
    params.set("pay_type", payType);
    params.set("pay_value", safePayValue);
  }

  if (provider) {
    params.set("provider", provider);
  }

  if (paymentRecoveryToken) {
    params.set("payment_recovery_token", paymentRecoveryToken);
  }

  return localePath(`/pay/wait?${params.toString()}`);
}

function formatDeliveryEmailTimestamp(value: string | null | undefined, locale: "en" | "zh"): string | null {
  const normalized = normalizeQueryValue(value ?? null);
  if (!normalized) {
    return null;
  }

  const parsed = new Date(normalized);
  if (Number.isNaN(parsed.getTime())) {
    return normalized;
  }

  return new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(parsed);
}

export default function OrdersClient({
  orderNo,
  paymentRecoveryToken,
}: {
  orderNo: string;
  paymentRecoveryToken?: string | null;
}) {
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const searchParams = useSearchParams();
  const resumeRoute = /\/pay\/resume\/?$/.test(pathname);
  const waitRoute = /\/pay\/wait\/?$/.test(pathname);
  const refundMode = searchParams.get("refund") === "1";
  const locale = getLocaleFromPathname(pathname);
  const [traditionalCheckout, setTraditionalCheckout] = useState(false);
  useEffect(() => {
    const pending = readPendingOrder();
    setTraditionalCheckout(pending?.orderNo === orderNo && pending.displayLocale === "zh-TW");
  }, [orderNo]);
  const isTraditional = pathname.startsWith("/zh-TW/") || traditionalCheckout;
  const dict = getDictSync(isTraditional ? "zh-TW" : locale);
  const withLocale = useCallback((path: string) => {
    if (isTraditional && /^\/(?:pay\/wait|orders\/lookup|support|result\/[A-Za-z0-9_-]{1,128})(?=[?#]|$)/u.test(path)) {
      return `/zh-TW${path}`;
    }
    return localizedPath(path, locale);
  }, [isTraditional, locale]);
  const initializingMessage = isTraditional ? "正在載入訂單狀態…" : locale === "zh" ? "正在加载订单状态..." : "Loading order status...";
  const identityMismatchTitle =
    isTraditional ? "目前登入的帳號與訂單持有人不符。" : locale === "zh" ? "当前登录身份与订单所有者不匹配。" : "This order belongs to a different signed-in identity.";
  const identityMismatchHint =
    isTraditional ? "請使用原購買帳號登入。若當時未登入，請透過訂單查詢繼續付款流程。" : locale === "zh"
      ? "请使用原购买账号登录，或在匿名购买场景下通过订单查询恢复支付流程。"
      : "Sign in with the account used for purchase, or use order lookup if you checked out as a guest.";
  const queryPayType = useMemo(() => normalizePayType(searchParams.get("pay_type")), [searchParams]);
  const queryPayProvider = useMemo(() => normalizeQueryValue(searchParams.get("provider")), [searchParams]);
  const queryPayValue = useMemo(
    () =>
      normalizeCommercePayValue({
        payType: queryPayType,
        value: searchParams.get("pay_value"),
        provider: queryPayProvider,
      }),
    [queryPayProvider, queryPayType, searchParams]
  );
  const effectiveQueryPayType = queryPayValue ? queryPayType : null;
  const queryPaymentRecoveryToken = useMemo(
    () => normalizeQueryValue(searchParams.get("payment_recovery_token") ?? searchParams.get("paymentRecoveryToken")),
    [searchParams]
  );
  const [resume, setResume] = useState<{ token: string | null; wechat: boolean; handoff: boolean } | null>(null);
  const initializedResume = useRef<string | null>(null);
  useEffect(() => {
    const key = orderNo + ":" + resumeRoute;
    if (initializedResume.current === key) return;
    initializedResume.current = key;
    const url = new URL(window.location.href);
    const inWeChat = isWeChat(navigator.userAgent);
    const tokenInFragment = readWaffoResumeToken(url.hash);
    const tokenInQuery = resumeRoute ? validateResumeToken(url.searchParams.get("resume_token")) : null;
    const returnedToken = takeWaffoReturn(orderNo);
    const token = tokenInQuery ?? tokenInFragment ?? returnedToken ?? (resumeRoute ? storedCheckoutResume(orderNo) : null);
    if (token) storeCheckoutResume(orderNo, token);
    if (!inWeChat && (url.searchParams.has("resume_token") || tokenInFragment)) {
      url.searchParams.delete("resume_token");
      if (tokenInFragment) url.hash = "";
      window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    }
    if (returnedToken && returnedToken === token) observeCheckoutResume(token, "return");
    setResume({ token, wechat: inWeChat, handoff: resumeRoute || Boolean(tokenInFragment) });
  }, [orderNo, resumeRoute]);
  const resumeToken = resume?.token ?? null;
  const effectivePaymentRecoveryToken = normalizeQueryValue(resumeToken ?? paymentRecoveryToken ?? queryPaymentRecoveryToken);
  const readyForPolling = resume !== null;
  const openedCheckout = useRef(false);
  const autoLaunched = useRef(false);
  const openingCheckout = useRef(false);
  const [checkoutLaunchFailed, setCheckoutLaunchFailed] = useState(false);
  const [queryProtected, setQueryProtected] = useState(false);

  const [status, setStatus] = useState<ViewStatus>("initializing");
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [orderBoundAttemptId, setOrderBoundAttemptId] = useState<string | null>(null);
  const [orderBoundResultHref, setOrderBoundResultHref] = useState<string | null>(null);
  const [accessView, setAccessView] = useState<AttemptReportAccessView | null>(null);
  const [delivery, setDelivery] = useState<DeliveryPayload | null>(null);
  const [accessHubRaw, setAccessHubRaw] = useState<OrderStatusResponse["mbti_access_hub_v1"] | null>(null);
  const [formSummaryRaw, setFormSummaryRaw] = useState<PublicFormSummaryV1Raw | null>(null);
  const [payType, setPayType] = useState<PayType>(effectiveQueryPayType);
  const [payValue, setPayValue] = useState<string | null>(queryPayValue);
  const [payProvider, setPayProvider] = useState<string | null>(queryPayProvider);
  const [message, setMessage] = useState<string>(initializingMessage);
  const [recoveryMode, setRecoveryMode] = useState<RecoveryMode>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isResendingDelivery, setIsResendingDelivery] = useState(false);
  const [deliveryFeedback, setDeliveryFeedback] = useState<{
    tone: "success" | "error";
    message: string;
  } | null>(null);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string | null>(null);
  const [qrCodeError, setQrCodeError] = useState(false);
  const oldOrderRouteRecoveryRef = useRef(false);

  const pollTimerRef = useRef<number | null>(null);
  const pollStepRef = useRef(0);
  const pollStartedAtRef = useRef(Date.now());
  const isPollingRef = useRef(true);
  const payProviderRef = useRef<string | null>(payProvider);
  const payTypeRef = useRef<PayType>(effectiveQueryPayType);
  const payValueRef = useRef<string | null>(queryPayValue);
  const reportedStatusRef = useRef<ViewStatus | null>(null);
  const didAutoRedirectRef = useRef(false);
  const triggerPollRef = useRef<((options?: { manual?: boolean }) => void) | null>(null);
  const orderLookupHref = useMemo(() => {
    const query = new URLSearchParams({ orderNo });
    return withLocale(`/orders/lookup?${query.toString()}`);
  }, [orderNo, withLocale]);

  useEffect(() => {
    if (effectiveQueryPayType) {
      setPayType(effectiveQueryPayType);
    }
    if (queryPayValue) {
      setPayValue(queryPayValue);
    }
    if (queryPayProvider) {
      setPayProvider(queryPayProvider);
    }
  }, [effectiveQueryPayType, queryPayProvider, queryPayValue]);

  useEffect(() => {
    if (oldOrderRouteRecoveryRef.current) {
      return;
    }

    if (normalizeLocalizedPath(pathname) !== `/orders/${orderNo}`) {
      return;
    }

    const pendingOrder = readPendingOrder();
    const pendingMatchesOrder = pendingOrder?.orderNo === orderNo ? pendingOrder : null;
    const recoveryToken = effectivePaymentRecoveryToken ?? pendingMatchesOrder?.paymentRecoveryToken ?? null;
    const pendingWaitHref = normalizeCommerceWaitPath(pendingMatchesOrder?.waitUrl ?? null);
    const normalizedSearchEntries = Array.from(searchParams.entries()).map(([key, value]) => [
      key,
      normalizeQueryValue(value),
    ] as const);
    const returnParams = Object.fromEntries(normalizedSearchEntries);
    const hasNativeAlipayReturnContext = Boolean(
      returnParams.out_trade_no || returnParams.outTradeNo || returnParams.trade_no || returnParams.tradeNo || returnParams.sign
    );

    const nextHref =
      pendingWaitHref
        ? withLocale(pendingWaitHref)
        : recoveryToken
          ? buildCanonicalWaitHref({
              orderNo,
              localePath: withLocale,
              paymentRecoveryToken: recoveryToken,
              payType: effectiveQueryPayType,
              payValue: queryPayValue,
              provider: queryPayProvider,
            })
          : null;

    if (!nextHref) {
      if (!hasNativeAlipayReturnContext) {
        return;
      }

      oldOrderRouteRecoveryRef.current = true;
      void (async () => {
        try {
          const recovered = await recoverAlipayReturnContext({
            orderNo,
            query: {
              ...returnParams,
              order_no: returnParams.order_no ?? returnParams.orderNo ?? orderNo,
              out_trade_no: returnParams.out_trade_no ?? returnParams.outTradeNo ?? orderNo,
            },
          });
          const recoveredWaitHref = normalizeCommerceWaitPath(recovered.wait_url ?? null);
          const recoveredToken = normalizeQueryValue(recovered.payment_recovery_token ?? null);
          if (recoveredWaitHref) {
            router.replace(withLocale(recoveredWaitHref));
            return;
          }

          if (recoveredToken) {
            router.replace(
              buildCanonicalWaitHref({
                orderNo,
                localePath: withLocale,
                paymentRecoveryToken: recoveredToken,
                payType: effectiveQueryPayType,
                payValue: queryPayValue,
                provider: queryPayProvider,
              })
            );
            return;
          }
        } catch {
          // Fall through to the existing order recovery UI.
        }
      })();

      return;
    }

    oldOrderRouteRecoveryRef.current = true;
    router.replace(nextHref);
  }, [
    effectivePaymentRecoveryToken,
    orderNo,
    pathname,
    queryPayProvider,
    effectiveQueryPayType,
    queryPayValue,
    searchParams,
    router,
    withLocale,
  ]);

  useEffect(() => {
    payProviderRef.current = payProvider;
  }, [payProvider]);

  useEffect(() => {
    payTypeRef.current = payType;
  }, [payType]);

  useEffect(() => {
    payValueRef.current = payValue;
  }, [payValue]);

  useEffect(() => {
    let active = true;

    if (payType !== "qr" || !payValue) {
      setQrCodeDataUrl(null);
      setQrCodeError(false);
      return () => {
        active = false;
      };
    }

    setQrCodeDataUrl(null);
    setQrCodeError(false);
    void QRCode.toDataURL(payValue, {
      width: 280,
      margin: 2,
    })
      .then((dataUrl: string) => {
        if (!active) return;
        setQrCodeDataUrl(dataUrl);
      })
      .catch(() => {
        if (!active) return;
        setQrCodeError(true);
      });

    return () => {
      active = false;
    };
  }, [payType, payValue]);

  useEffect(() => {
    if (!readyForPolling) return;
    let active = true;

    const timeoutMessage =
      isTraditional ? "訂單確認逾時，請重新整理或聯絡客服。" : locale === "zh"
        ? "订单确认超时，请刷新或联系客服。"
        : "Payment confirmation timed out. Please refresh or contact support.";
    let requestInFlight = false;
    const requestFailedMessage =
      isTraditional ? "無法查詢訂單狀態，請稍後再試。" : locale === "zh" ? "订单状态查询失败，请稍后再试。" : "Unable to check order status. Please try again.";

    const clearPollTimer = () => {
      if (!pollTimerRef.current) return;
      window.clearTimeout(pollTimerRef.current);
      pollTimerRef.current = null;
    };

    const stopPolling = () => {
      isPollingRef.current = false;
      clearPollTimer();
    };

    const hasTimedOut = () => Date.now() - pollStartedAtRef.current >= POLL_TIMEOUT_MS;

    const scheduleNextPoll = (poll: (options?: { manual?: boolean }) => Promise<void>) => {
      if (!active || !isPollingRef.current) return;
      const delay = POLL_BACKOFF_MS[Math.min(pollStepRef.current, POLL_BACKOFF_MS.length - 1)] ?? 10000;
      pollStepRef.current = Math.min(pollStepRef.current + 1, POLL_BACKOFF_MS.length - 1);
      clearPollTimer();
      pollTimerRef.current = window.setTimeout(() => {
        void poll();
      }, delay);
    };

    const poll = async (options: { manual?: boolean } = {}) => {
      const { manual = false } = options;

      if (!active || requestInFlight) return;
      requestInFlight = true;
      if (manual) {
        setIsRefreshing(true);
        setStatus("initializing");
        setMessage(initializingMessage);
        setRecoveryMode(null);
        setTimedOut(false);
        clearPollTimer();
        isPollingRef.current = true;
        pollStartedAtRef.current = Date.now();
        pollStepRef.current = 0;
      }

      const includePaymentAction = !effectiveQueryPayType && (!payTypeRef.current || !payValueRef.current);

      try {
        const checkBrowserReturn = waitRoute && resume?.wechat === false && !effectivePaymentRecoveryToken;
        const browserOrder = checkBrowserReturn
          ? await getWaffoBrowserOrder(orderNo, isTraditional ? "zh-TW" : locale).catch(() => null)
          : null;
        // A payment return can lose the checkout cookie while the original tab still has its signed proof.
        const savedResumeToken = checkBrowserReturn && !browserOrder ? storedCheckoutResume(orderNo) : null;
        const resumedOrder = savedResumeToken ? await getOrderStatus({
          orderNo,
          includePaymentAction: false,
          paymentRecoveryToken: savedResumeToken,
          recoveryHeaderOnly: true,
          locale,
        }).catch((cause: unknown) => {
          if (cause instanceof ApiError && (cause.status === 403 || cause.status === 404)) return null;
          throw cause;
        }) : null;
        const verifiedResumeToken = resumedOrder ? savedResumeToken : resumeToken;
        const response = browserOrder ?? resumedOrder ?? await getOrderStatus({
          orderNo,
          includePaymentAction,
          paymentRecoveryToken: effectivePaymentRecoveryToken ?? undefined,
          ...(resumeToken !== null ? { recoveryHeaderOnly: true } : {}),
          locale,
        });
        if (!active || (resume?.handoff && !resume.wechat && openedCheckout.current && !manual)) return;

        setRecoveryMode(null);
        setTimedOut(false);
        const nextStatus = (response.status ?? "pending") as ViewStatus;
        const responsePayNode = response.pay && typeof response.pay === "object" ? response.pay : null;
        const responsePayType = normalizePayType(
          typeof responsePayNode?.type === "string" ? responsePayNode.type : null
        );
        const responsePayProvider =
          normalizeQueryValue(typeof response.provider === "string" ? response.provider : null)
          ?? normalizeQueryValue(typeof responsePayNode?.provider === "string" ? responsePayNode.provider : null);
        if (nextStatus === "pending" && (responsePayProvider === "waffo" || responsePayProvider === "alipay")
          && resume?.handoff && !resumeToken && response.payment_resume_token) {
          storeCheckoutResume(orderNo, response.payment_resume_token);
          setResume({ ...resume, token: response.payment_resume_token });
        }
        const responsePayValue = normalizeCommercePayValue({
          payType: responsePayType,
          value: typeof responsePayNode?.value === "string" ? responsePayNode.value : null,
          provider: responsePayProvider,
        });
        const responseOrderBoundAttemptId =
          normalizeQueryValue(response.exact_result_entry?.attempt_id ?? null)
          ?? normalizeQueryValue(response.attempt_id ?? null);
        const responseExactResultEntryReady =
          response.exact_result_entry?.access_state === "ready"
          && response.exact_result_entry?.report_state === "ready";
        const responseOrderBoundResultHref = normalizeCommerceReportPath(
          typeof response.exact_result_entry?.actions?.page_href === "string"
            ? response.exact_result_entry.actions.page_href
            : response.result_url
        );
        const responseIsCareer94 = Boolean(responseOrderBoundResultHref
          && /^\/career\/assessment\/result\/[a-f0-9-]{36}$/i.test(normalizeLocalizedPath(responseOrderBoundResultHref)));
        const responseAttemptId =
          normalizeQueryValue(response.exact_result_entry?.attempt_id ?? null)
          ?? normalizeQueryValue(response.attempt_id ?? null)
          ?? extractMbtiAccessHubAttemptId(response.mbti_access_hub_v1 ?? null);
        let responseFormSummaryRaw: PublicFormSummaryV1Raw | null =
          response.big5_form_v1
          ?? response.mbti_form_v1
          ?? response.exact_result_entry?.big5_form_v1
          ?? response.exact_result_entry?.mbti_form_v1
          ?? null;
        let nextAccessView = normalizeAttemptReportAccess(response.exact_result_entry ?? null, locale);
        if (!browserOrder && !verifiedResumeToken && !nextAccessView && responseAttemptId && !responseIsCareer94) {
          try {
            const accessResponse = await fetchAttemptReportAccess({ attemptId: responseAttemptId, locale });
            nextAccessView = normalizeAttemptReportAccess(accessResponse, locale);
            responseFormSummaryRaw =
              responseFormSummaryRaw
              ?? accessResponse.big5_form_v1
              ?? accessResponse.mbti_form_v1
              ?? null;
          } catch (accessCause) {
            setAccessView(null);
            captureError(accessCause, {
              route: "/orders/[orderNo]",
              orderNo,
              attemptId: responseAttemptId,
              stage: "load_report_access",
            });
          }
        }

        setStatus(nextStatus);
        setAttemptId(responseAttemptId);
        if (responseOrderBoundAttemptId) {
          setOrderBoundAttemptId(responseOrderBoundAttemptId);
        }
        if (responseOrderBoundResultHref) {
          setOrderBoundResultHref(responseOrderBoundResultHref);
        }
        setAccessView(nextAccessView);
        setDelivery((response.delivery ?? null) as DeliveryPayload | null);
        setAccessHubRaw(response.mbti_access_hub_v1 ?? null);
        setFormSummaryRaw(responseFormSummaryRaw);
        if (!effectiveQueryPayType && responsePayType && responsePayValue) {
          setPayType(responsePayType);
          setPayValue(responsePayValue);
        }
        if (!queryPayProvider && responsePayProvider) {
          setPayProvider(responsePayProvider);
        }

        if (nextStatus === "paid") {
          clearPendingOrder();
          const exactResultHref = normalizeCommerceReportPath(
            nextAccessView?.actions.pageHref ?? responseOrderBoundResultHref ?? null
          );
          const exactResultReady =
            (canEnterReportPage(nextAccessView) || responseExactResultEntryReady)
            && Boolean(exactResultHref);
          if (reportedStatusRef.current !== "paid") {
            const maskedOrder = `${orderNo.slice(0, 6)}...${orderNo.slice(-4)}`;
            const maskedAttempt = response.attempt_id
              ? `${response.attempt_id.slice(0, 6)}...${response.attempt_id.slice(-4)}`
              : "";
            const amountRaw = (response as { amount?: unknown; amount_cents?: unknown }).amount
              ?? (response as { amount?: unknown; amount_cents?: unknown }).amount_cents;
            const amount = typeof amountRaw === "number" ? amountRaw : Number.parseFloat(String(amountRaw ?? ""));
            const currency = String((response as { currency?: unknown }).currency ?? "");

            trackEvent("payment_confirmed", {
              orderNoMasked: maskedOrder,
              attemptIdMasked: maskedAttempt,
              form_code: normalizePublicFormSummary(responseFormSummaryRaw)?.formCode ?? undefined,
              locale,
              ...(payProviderRef.current ? { provider: payProviderRef.current } : {}),
            });
            trackEvent("purchase_success", {
              orderNoMasked: maskedOrder,
              attemptIdMasked: maskedAttempt,
              transaction_id_hash: maskedOrder,
              ...(Number.isFinite(amount) ? { amount } : {}),
              ...(currency ? { currency } : {}),
              form_code: normalizePublicFormSummary(responseFormSummaryRaw)?.formCode ?? undefined,
              locale,
              ...(payProviderRef.current ? { provider: payProviderRef.current } : {}),
            });
            reportedStatusRef.current = "paid";
          }

          if (exactResultReady && exactResultHref) {
            setMessage(dict.orders.reportReady);
            stopPolling();
            if (!didAutoRedirectRef.current && !refundMode) {
              if (resumeRoute && resume?.wechat === false && resumeToken && responsePayProvider === "waffo") {
                await authorizeWaffoBrowser(orderNo, resumeToken);
                if (!active) return;
                didAutoRedirectRef.current = true;
                window.location.replace(withLocale("/pay/wait") + "?" + new URLSearchParams({ order_no: orderNo }));
                return;
              }
              const resultToken = browserOrder ? response.exact_result_entry?.result_access_token : verifiedResumeToken;
              if (resultToken && responseOrderBoundAttemptId && responseExactResultEntryReady) {
                stashResultAccessTokenForAttempt(responseOrderBoundAttemptId, resultToken);
              }
              didAutoRedirectRef.current = true;
              router.replace(localizeCommerceHref(exactResultHref, withLocale, isTraditional) ?? withLocale("/orders/lookup"));
            }
            return;
          }

          setMessage(dict.orders.reportPendingAfterPayment);
          if (hasTimedOut()) {
            stopPolling();
            setTimedOut(true);
            setStatus("failed");
            setMessage(timeoutMessage);
            return;
          }

          scheduleNextPoll(poll);
          return;
        }

        if (nextStatus === "failed" || nextStatus === "canceled" || nextStatus === "refunded") {
          clearPendingOrder();
          const fallbackMessage =
            nextStatus === "failed"
              ? dict.orders.failed
              : nextStatus === "canceled"
                ? dict.orders.canceled
                : dict.orders.refunded;
          setMessage(response.message ?? fallbackMessage);
          setTimedOut(false);
          stopPolling();

          if (reportedStatusRef.current !== nextStatus) {
            trackEvent("payment_failed", {
              orderNoMasked: `${orderNo.slice(0, 6)}...${orderNo.slice(-4)}`,
              reason: response.message ?? fallbackMessage,
              form_code: normalizePublicFormSummary(responseFormSummaryRaw)?.formCode ?? undefined,
              locale,
              ...(payProviderRef.current ? { provider: payProviderRef.current } : {}),
            });
            reportedStatusRef.current = nextStatus;
          }
          return;
        }

        setMessage(response.message ?? dict.orders.pending);

        if (hasTimedOut()) {
          stopPolling();
          setTimedOut(true);
          setStatus("failed");
          setMessage(timeoutMessage);
          return;
        }

        scheduleNextPoll(poll);
      } catch (cause) {
        if (!active) return;
        stopPolling();

        if (cause instanceof ApiError && (
          (cause.status === 404 && cause.errorCode === "NOT_FOUND")
          || (resumeRoute && cause.status === 403
            && ["PAYMENT_RECOVERY_TOKEN_EXPIRED", "PAYMENT_RECOVERY_TOKEN_INVALID"].includes(cause.errorCode))
        )) {
          setRecoveryMode("not_found");
          setTimedOut(false);
          setStatus("failed");
          setMessage(dict.orders.recoveryRequired);
          setIsRefreshing(false);
          return;
        }

        if (cause instanceof ApiError && cause.status === 403 && cause.errorCode === "IDENTITY_MISMATCH") {
          setRecoveryMode("identity_mismatch");
          setTimedOut(false);
          setStatus("failed");
          setMessage(identityMismatchTitle);
          setIsRefreshing(false);
          return;
        }

        setStatus("failed");
        setTimedOut(false);
        setMessage(requestFailedMessage);
        captureError(cause, {
          route: "/orders/[orderNo]",
          orderNo,
          stage: "poll_order_status",
        });
      } finally {
        requestInFlight = false;
        if (active) {
          setIsRefreshing(false);
        }
      }
    };

    triggerPollRef.current = (options = {}) => {
      void poll(options);
    };

    pollStartedAtRef.current = Date.now();
    pollStepRef.current = 0;
    isPollingRef.current = true;
    didAutoRedirectRef.current = false;
    reportedStatusRef.current = null;
    void poll();

    return () => {
      active = false;
      triggerPollRef.current = null;
      clearPollTimer();
    };
  }, [
    readyForPolling,
    resumeRoute,
    waitRoute,
    resume,
    resumeToken,
    refundMode,
    dict,
    effectivePaymentRecoveryToken,
    identityMismatchTitle,
    initializingMessage,
    isTraditional,
    locale,
    orderNo,
    queryPayProvider,
    effectiveQueryPayType,
    queryPayValue,
    router,
    withLocale,
  ]);

  useEffect(() => {
    const resume = () => {
      if (document.visibilityState === "visible" && !didAutoRedirectRef.current) {
        triggerPollRef.current?.({ manual: true });
      }
    };
    window.addEventListener("focus", resume);
    document.addEventListener("visibilitychange", resume);
    return () => {
      window.removeEventListener("focus", resume);
      document.removeEventListener("visibilitychange", resume);
    };
  }, []);

  const handleManualRefresh = useCallback(() => {
    if (isRefreshing) return;
    setDeliveryFeedback(null);
    triggerPollRef.current?.({ manual: true });
  }, [isRefreshing]);

  const resumeLocale = isTraditional ? "zh-TW" : locale;
  const showWechatGuide = Boolean(resume?.wechat && resume.handoff && resumeToken && status === "pending"
    && (payProvider === "waffo" || payProvider === "alipay") && payType !== "qr");
  useEffect(() => {
    if (!showWechatGuide) return;
    const controller = new AbortController();
    // The runtime may be promoted before the ingress. Probe without a capability.
    void fetch(buildCheckoutResumePath(resumeLocale, orderNo), {
      method: "HEAD", cache: "no-store", redirect: "error", signal: controller.signal,
    }).then(response => {
      if (response.ok && response.headers.get("X-Checkout-Resume-Protection") === "v1") setQueryProtected(true);
    }).catch(() => undefined);
    return () => controller.abort();
  }, [orderNo, resumeLocale, showWechatGuide]);

  useEffect(() => {
    if (!showWechatGuide || !resumeToken) return;
    const path = buildCheckoutResumePath(resumeLocale, orderNo, resumeToken, queryProtected);
    if (window.location.pathname + window.location.search + window.location.hash !== path) {
      window.history.replaceState(window.history.state, "", path);
    }
  }, [orderNo, queryProtected, resumeLocale, resumeToken, showWechatGuide]);

  useEffect(() => {
    if (resumeToken && resume?.wechat === false) observeCheckoutResume(resumeToken, "resume");
  }, [resume?.wechat, resumeToken]);

  useEffect(() => {
    const onReturn = () => {
      if (document.visibilityState === "visible" && openedCheckout.current) {
        openedCheckout.current = false;
        observeCheckoutResume(resumeToken, "return");
      }
    };
    document.addEventListener("visibilitychange", onReturn);
    return () => document.removeEventListener("visibilitychange", onReturn);
  }, [resumeToken]);

  const handleOpenPaymentPage = useCallback(async () => {
    const supportedProvider = payProvider === "waffo" || payProvider === "alipay";
    if ((supportedProvider && resume?.wechat) || openingCheckout.current) return;
    if ((payType !== "html" && payType !== "redirect") || !payValue) return;
    const safePayUrl = normalizeCommercePaymentRedirectUrl(payValue, payProvider);
    if (!safePayUrl) return;
    if (!supportedProvider || !resumeToken) {
      window.open(safePayUrl, "_blank", "noopener,noreferrer");
      return;
    }
    openingCheckout.current = true;
    setCheckoutLaunchFailed(false);
    try {
      let target = safePayUrl;
      if (payProvider === "waffo") {
        const order = await authorizeWaffoBrowser(orderNo, resumeToken);
        if (order.status !== "pending") {
          window.location.replace(withLocale("/pay/wait") + "?" + new URLSearchParams({ order_no: orderNo }));
          return;
        }
      } else {
        const launchPath = "/api/v0.3/orders/" + encodeURIComponent(orderNo) + "/pay/alipay?scene=mobile";
        const response = await fetch(buildApiUrl(launchPath), {
          credentials: "omit", cache: "no-store", redirect: "error", referrerPolicy: "no-referrer",
          headers: { Accept: "application/json", "X-Payment-Recovery-Token": resumeToken },
          signal: abortAfter(15000),
        });
        const redirect = response.ok ? normalizeCommercePaymentRedirectUrl((await response.json()).redirect_url, "alipay") : null;
        if (!redirect || !redirect.startsWith("https://")) throw new Error("Checkout unavailable");
        target = redirect;
      }
      openedCheckout.current = true;
      if (payProvider === "alipay") rememberWaffoReturn(orderNo, resumeToken);
      observeCheckoutResume(resumeToken, "attempt_open");
      const checkoutLink = document.createElement("a");
      checkoutLink.href = target;
      checkoutLink.rel = "noreferrer";
      document.body.append(checkoutLink);
      checkoutLink.click();
      checkoutLink.remove();
    } catch {
      setCheckoutLaunchFailed(true);
    } finally {
      openingCheckout.current = false;
    }
  }, [orderNo, payProvider, payType, payValue, resume?.wechat, resumeToken, withLocale]);

  useEffect(() => {
    if (!resume?.handoff || resume.wechat || !resumeToken || autoLaunched.current || status !== "pending"
      || (payProvider !== "waffo" && payProvider !== "alipay") || !payValue || (payType !== "html" && payType !== "redirect")) return;
    const timer = window.setTimeout(() => {
      autoLaunched.current = true;
      void handleOpenPaymentPage();
    }, 350);
    return () => window.clearTimeout(timer);
  }, [handleOpenPaymentPage, payProvider, payType, payValue, resume, resumeToken, status]);

  const handleRetryPayment = useCallback(() => {
    if ((payType === "html" || payType === "redirect") && payValue) {
      handleOpenPaymentPage();
      return;
    }

    handleManualRefresh();
  }, [handleManualRefresh, handleOpenPaymentPage, payType, payValue]);

  const handleResendDelivery = useCallback(async () => {
    if (isResendingDelivery) return;

    setIsResendingDelivery(true);
    setDeliveryFeedback(null);

    trackEvent("ui_card_interaction", {
      slug: "orders-client",
      visual_kind: "order_resend_delivery",
      interaction: "click",
      form_code: normalizePublicFormSummary(formSummaryRaw)?.formCode ?? undefined,
      locale,
    });

    try {
      const response = await resendOrderDelivery({ orderNo });
      setDeliveryFeedback({
        tone: "success",
        message: response.message ?? (isTraditional ? "報告寄送郵件已重新寄出。" : locale === "zh" ? "交付邮件已重新发送。" : "Delivery email sent again."),
      });
    } catch (cause) {
      setDeliveryFeedback({
        tone: "error",
        message:
          cause instanceof Error && cause.message
            ? cause.message
            : isTraditional ? "無法重新寄送報告郵件，請稍後再試。" : locale === "zh"
              ? "重发交付邮件失败，请稍后再试。"
              : "Failed to resend the delivery email. Please try again.",
      });
      captureError(cause, {
        route: "/orders/[orderNo]",
        orderNo,
        stage: "resend_delivery",
      });
    } finally {
      setIsResendingDelivery(false);
    }
  }, [formSummaryRaw, isResendingDelivery, isTraditional, locale, orderNo]);

  const icon = useMemo(() => {
    if (status === "paid") return <CheckCircle2 className="h-6 w-6 text-emerald-600" />;
    if (status === "pending" || status === "initializing") return <Loader2 className="h-6 w-6 animate-spin text-slate-600" />;
    return <XCircle className="h-6 w-6 text-rose-600" />;
  }, [status]);

  const accessHub = useMemo(
    () => normalizeMbtiAccessHub(accessHubRaw ?? null, locale),
    [accessHubRaw, locale]
  );
  const formSummary = useMemo(() => normalizePublicFormSummary(formSummaryRaw), [formSummaryRaw]);
  const formSummaryLabel = useMemo(
    () => buildPublicFormDisplayLabel(formSummary, { includeScaleCode: true, locale }),
    [formSummary, locale]
  );
  const deliveryLastSentAt = useMemo(
    () => formatDeliveryEmailTimestamp(delivery?.last_delivery_email_sent_at ?? null, locale),
    [delivery?.last_delivery_email_sent_at, locale]
  );
  const claimRecoveryHref = useMemo(() => {
    if (accessHub?.recovery.claimHref) {
      return accessHub.recovery.claimHref;
    }

    if (delivery?.can_request_claim_email !== true) {
      return null;
    }

    const query = new URLSearchParams({
      orderNo,
      mode: "claim",
    });
    return withLocale(`/orders/lookup?${query.toString()}`);
  }, [accessHub?.recovery.claimHref, delivery?.can_request_claim_email, orderNo, withLocale]);
  const canViewReport = canEnterReportPage(accessView);
  const resolvedReportHref = normalizeCommerceReportPath(accessView?.actions.pageHref ?? null);
  const reportEntryHref = canViewReport ? localizeCommerceHref(resolvedReportHref, withLocale, isTraditional) : null;
  const backToResultHref = useMemo(() => {
    const safeOrderBoundResultHref = normalizeCommerceReportPath(orderBoundResultHref);
    const localizedOrderBoundResultHref = localizeCommerceHref(safeOrderBoundResultHref, withLocale, isTraditional);
    if (localizedOrderBoundResultHref) {
      return localizedOrderBoundResultHref;
    }

    if (orderBoundAttemptId) {
      return withLocale(`/result/${orderBoundAttemptId}`);
    }

    return null;
  }, [isTraditional, orderBoundAttemptId, orderBoundResultHref, withLocale]);
  const canDownloadPdf = canDownloadReportPdf(accessView);
  const resolvedPdfHref = accessView?.actions.pdfHref ?? null;
  const canResendDelivery = accessHub?.recovery.canResend ?? (delivery?.can_resend === true);
  const canRequestClaimEmail = accessHub
    ? accessHub.recovery.canRequestClaimEmail && Boolean(claimRecoveryHref)
    : delivery?.can_request_claim_email === true && Boolean(claimRecoveryHref);
  const hasDeliveryInfo =
    typeof delivery?.contact_email_present === "boolean" || Boolean(deliveryLastSentAt);
  const isExactResultReady = Boolean(reportEntryHref);
  const paidStatusAlert = isExactResultReady ? dict.orders.reportReady : dict.orders.reportPendingAfterPayment;


  const handleRefunded = useCallback(() => {
    setStatus("refunded");
    setAccessView(null);
    setMessage(dict.orders.refunded);
  }, [dict.orders.refunded]);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl items-center px-4 py-10">
      <Card className="w-full">
        <CardHeader className="space-y-3">
          <div className="flex items-center gap-2">
            {icon}
            <CardTitle>{dict.orders.title} #{orderNo}</CardTitle>
          </div>
          {formSummaryLabel ? (
            <p className="m-0 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500" data-testid="order-form-summary">
              {formSummaryLabel}
            </p>
          ) : null}
          {status !== "pending" ? <p className="m-0 text-sm text-slate-600">{message}</p> : null}
        </CardHeader>

        <CardContent className="space-y-3">
          {status === "initializing" ? (
            <div className="space-y-3">
              <Alert className="border-slate-200 bg-slate-50 text-slate-700">{initializingMessage}</Alert>
            </div>
          ) : null}

          {status === "pending" ? (
            <div className="space-y-3">
              <Alert className="border-slate-200 bg-slate-50 text-slate-700">
                {isTraditional ? "付款完成後會自動開啟完整報告，無需再次購買。" : locale === "zh"
                  ? "支付完成后会自动打开完整报告，无需再次购买。"
                  : "Your full report opens automatically after payment is confirmed. No need to purchase again."}
              </Alert>

              {resume?.handoff && !resume.wechat && resumeToken && !checkoutLaunchFailed && (payProvider === "waffo" || payProvider === "alipay") && (
                <p role="status" className="m-0 text-sm text-slate-600">
                  {isTraditional ? "正在銜接原訂單收銀台…" : locale === "zh" ? "正在衔接原订单收银台…" : "Opening checkout for your existing order…"}
                </p>
              )}
              {resume?.wechat && (payProvider === "waffo" || payProvider === "alipay") && payType !== "qr" ? (
                resume.handoff && resumeToken ? (
                  <WaffoResumeGuide traditional={isTraditional} onRefresh={handleManualRefresh}
                    onClose={() => backToResultHref ? router.replace(backToResultHref) : router.back()}
                    link={window.location.origin + buildCheckoutResumePath(resumeLocale, orderNo, resumeToken, queryProtected)} />
                ) : (
                  <Link href={buildCheckoutResumePath(isTraditional ? "zh-TW" : locale, orderNo)} className="underline">
                    {locale === "zh" ? "打开原单续付指引" : "Open payment instructions"}
                  </Link>
                )
              ) : payType === "qr" || payType === "html" || payType === "redirect" ? (
                <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="m-0 text-sm font-semibold text-slate-900">{dict.orders.paymentActionTitle}</p>
                  {payProvider ? (
                    <p className="m-0 text-xs text-slate-600">
                      {dict.orders.paymentProviderLabel}: {payProvider}
                    </p>
                  ) : null}

                  {payType === "qr" ? (
                    <div className="space-y-3">
                      <p className="m-0 text-sm text-slate-600">{dict.orders.qrCodeHint}</p>
                      {qrCodeDataUrl ? (
                        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-3">
                          <Image
                            src={qrCodeDataUrl}
                            alt={dict.orders.qrCodeHint}
                            className="h-64 w-64"
                            width={256}
                            height={256}
                            unoptimized
                          />
                        </div>
                      ) : null}
                      {!qrCodeDataUrl && !qrCodeError ? (
                        <Alert className="border-slate-200 bg-white text-slate-700">{dict.orders.qrCodeGenerating}</Alert>
                      ) : null}
                      {qrCodeError ? (
                        <Alert>{dict.orders.qrCodeUnavailable}</Alert>
                      ) : null}
                    </div>
                  ) : null}

                  {payType === "html" || payType === "redirect" ? (
                    <div className="space-y-3">
                      <p className="m-0 text-sm text-slate-600">{dict.orders.openPaymentHint}</p>
                      <Button type="button" onClick={handleOpenPaymentPage}>
                        {resumeToken && locale === "zh"
                          ? (isTraditional ? "繼續支付原訂單" : "继续支付原订单")
                          : dict.orders.openPaymentPage}
                      </Button>
                      {checkoutLaunchFailed && <p role="status" className="m-0 text-sm">{locale === "zh" ? "收银台暂时未打开，请点击继续支付原订单。" : "Checkout did not open. Continue payment to try again."}</p>}
                    </div>
                  ) : null}
                </div>
              ) : null}

              <div className="flex flex-wrap gap-2" data-testid="order-wait-actions-pending">
                {!resumeToken && backToResultHref ? (
                  <Link href={backToResultHref} data-testid="order-back-to-result-link" className="inline-flex">
                    <Button type="button" variant="outline">
                      {dict.orders.backToMyResult}
                    </Button>
                  </Link>
                ) : null}
                <Button type="button" onClick={handleManualRefresh} disabled={isRefreshing} data-testid="order-refresh-button">
                  {isRefreshing ? `${dict.orders.refresh}...` : dict.orders.refresh}
                </Button>
                <Link href={withLocale("/support")} data-testid="order-contact-support-link">
                  <Button type="button" variant="secondary">
                    {dict.orders.contactSupport}
                  </Button>
                </Link>
              </div>
            </div>
          ) : null}

          {recoveryMode ? (
            <div className="space-y-3">
              <Alert data-testid="order-recovery-required">
                {recoveryMode === "identity_mismatch" ? identityMismatchTitle : dict.orders.recoveryRequired}
              </Alert>
              <p className="m-0 text-sm text-slate-600">
                {recoveryMode === "identity_mismatch" ? identityMismatchHint : waitRoute
                  ? isTraditional
                    ? "請切回開始付款的瀏覽器分頁查看結果。若已驗證電子郵件並儲存這份報告，也可用該信箱找回。無需再次付款。"
                    : locale === "zh"
                      ? "请切回开始付款的浏览器标签页查看结果。如果已验证邮箱并保存这份报告，也可以用该邮箱找回。无需再次付款。"
                      : "Switch back to the browser tab where you started payment. If you saved the report with a verified email, you can also use that address to recover it. You do not need to pay again."
                  : dict.orders.recoveryHint}
              </p>
              <div className="flex flex-wrap gap-2">
                {waitRoute && recoveryMode === "not_found" && (
                  <Button type="button" variant="outline" onClick={handleManualRefresh} disabled={isRefreshing} data-testid="order-recovery-refresh-button">
                    {dict.orders.refresh}
                  </Button>
                )}
                <Link href={orderLookupHref} data-testid="order-recovery-lookup-link">
                  <Button type="button">{dict.orders.openOrderLookup}</Button>
                </Link>
                {waitRoute && recoveryMode === "not_found" && (
                  <Link className="inline-flex items-center px-3 text-sm underline" href={withLocale("/results/lookup")}>
                    {isTraditional ? "用電郵找回報告" : locale === "zh" ? "用邮箱找回报告" : "Recover report by email"}
                  </Link>
                )}
                <Link href={withLocale("/support")}>
                  <Button type="button" variant="secondary">
                    {dict.orders.contactSupport}
                  </Button>
                </Link>
              </div>
            </div>
          ) : null}

          {(status === "paid" || status === "refunded") && <CareerRefundPanel orderNo={orderNo} locale={locale} onRefunded={handleRefunded} />}

          {status === "paid" ? (
            <div className="space-y-3">
              <Alert className="border-emerald-200 bg-emerald-50 text-emerald-800">{paidStatusAlert}</Alert>
              {hasDeliveryInfo ? (
                <div
                  data-testid="order-delivery-meta"
                  className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700"
                >
                  {typeof delivery?.contact_email_present === "boolean" ? (
                    <p className="m-0" data-testid="order-delivery-contact-email">
                      {delivery.contact_email_present
                        ? isTraditional ? "已記錄購買時使用的電子郵件" : locale === "zh"
                          ? "已记录购买邮箱"
                          : "Purchase email on file"
                        : isTraditional ? "尚未記錄購買時使用的電子郵件" : locale === "zh"
                          ? "尚未记录购买邮箱"
                          : "No purchase email on file"}
                    </p>
                  ) : null}
                  {deliveryLastSentAt ? (
                    <p className="m-0" data-testid="order-delivery-last-email-sent">
                      {isTraditional ? "最近寄送時間" : locale === "zh" ? "最近发送时间" : "Last delivery email"}: {deliveryLastSentAt}
                    </p>
                  ) : null}
                </div>
              ) : null}
              {isExactResultReady ? (
                <>
                  <div data-testid="order-delivery-actions" className="grid gap-2 sm:grid-cols-2">
                    {reportEntryHref ? (
                      <Link href={reportEntryHref} className="inline-flex w-full" data-testid="order-workspace-lite-entry">
                        <Button className="w-full" type="button">
                          {isTraditional ? "我的 MBTI 報告" : locale === "zh" ? "我的 MBTI 报告" : "My MBTI report"}
                        </Button>
                      </Link>
                    ) : null}
                    {canDownloadPdf ? (
                      <AttemptPdfDownloadButton
                        attemptId={accessView?.attemptId ?? attemptId}
                        locale={locale}
                        label={isTraditional ? "下載 PDF" : locale === "zh" ? "下载 PDF" : "Download PDF"}
                        loadingLabel={isTraditional ? "正在下載 PDF…" : locale === "zh" ? "正在下载 PDF..." : "Downloading PDF..."}
                        errorMessage={isTraditional ? "無法下載 PDF，請稍後再試。" : locale === "zh" ? "PDF 下载失败，请稍后重试。" : "Failed to download the PDF. Please try again."}
                        filenamePrefix="report"
                        pdfVariant="order_delivery_hub"
                        accessProjection={accessView}
                        pdfUrl={resolvedPdfHref}
                        fallbackUrl={resolvedPdfHref}
                        className="w-full"
                        buttonClassName="w-full"
                        testId="order-download-pdf"
                      />
                    ) : null}
                    {canResendDelivery ? (
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full"
                        onClick={() => void handleResendDelivery()}
                        disabled={isResendingDelivery}
                        data-testid="order-resend-delivery"
                      >
                        {isResendingDelivery
                          ? isTraditional ? "正在重新寄送…" : locale === "zh"
                            ? "正在重发..."
                            : "Resending..."
                          : isTraditional ? "重新寄送報告郵件" : locale === "zh"
                            ? "重发交付邮件"
                            : "Resend delivery email"}
                      </Button>
                    ) : null}
                    {canRequestClaimEmail && claimRecoveryHref ? (
                      <Link href={claimRecoveryHref} className="inline-flex w-full" data-testid="order-recover-with-email-link">
                        <Button className="w-full" type="button" variant="outline">
                          {isTraditional ? "使用購買時的電子郵件找回報告" : locale === "zh" ? "用购买邮箱恢复报告" : "Recover with purchase email"}
                        </Button>
                      </Link>
                    ) : null}
                    <Link href={withLocale("/support")} className="inline-flex w-full">
                      <Button className="w-full" type="button" variant="secondary">
                        {dict.orders.contactSupport}
                      </Button>
                    </Link>
                  </div>
                  {deliveryFeedback ? (
                    <Alert
                      className={
                        deliveryFeedback.tone === "success"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                          : undefined
                      }
                    >
                      {deliveryFeedback.message}
                    </Alert>
                  ) : null}
                  <div className="flex flex-wrap gap-2" data-testid="order-wait-actions-paid-ready">
                    {backToResultHref ? (
                      <Link href={backToResultHref} data-testid="order-back-to-result-link" className="inline-flex">
                        <Button type="button" variant="outline">
                          {dict.orders.backToMyResult}
                        </Button>
                      </Link>
                    ) : null}
                    <Button type="button" onClick={handleManualRefresh} disabled={isRefreshing} data-testid="order-refresh-button">
                      {isRefreshing ? `${dict.orders.refresh}...` : dict.orders.refresh}
                    </Button>
                    <Link href={withLocale("/support")} data-testid="order-contact-support-link">
                      <Button type="button" variant="secondary">
                        {dict.orders.contactSupport}
                      </Button>
                    </Link>
                  </div>
                </>
              ) : (
                <>
                  <Alert data-testid="order-paid-processing-state">{dict.orders.reportPendingAfterPayment}</Alert>
                  <div className="flex flex-wrap gap-2" data-testid="order-wait-actions-paid-processing">
                    {canRequestClaimEmail && claimRecoveryHref ? (
                      <Link href={claimRecoveryHref} className="inline-flex" data-testid="order-recover-with-email-link">
                        <Button type="button" variant="outline">
                          {isTraditional ? "使用購買時的電子郵件找回報告" : locale === "zh" ? "用购买邮箱恢复报告" : "Recover with purchase email"}
                        </Button>
                      </Link>
                    ) : null}
                    {backToResultHref ? (
                      <Link href={backToResultHref} data-testid="order-back-to-result-link" className="inline-flex">
                        <Button type="button" variant="outline">
                          {dict.orders.backToMyResult}
                        </Button>
                      </Link>
                    ) : null}
                    <Button type="button" onClick={handleManualRefresh} disabled={isRefreshing} data-testid="order-refresh-button">
                      {isRefreshing ? `${dict.orders.refresh}...` : dict.orders.refresh}
                    </Button>
                    <Link href={withLocale("/support")} data-testid="order-contact-support-link">
                      <Button type="button" variant="secondary">
                        {dict.orders.contactSupport}
                      </Button>
                    </Link>
                  </div>
                </>
              )}
            </div>
          ) : null}

          {!recoveryMode && timedOut ? (
            <div className="space-y-3" data-testid="order-timeout-state">
              <Alert>{message}</Alert>
              <div className="flex flex-wrap gap-2" data-testid="order-wait-actions-timeout">
                {backToResultHref ? (
                  <Link href={backToResultHref} data-testid="order-back-to-result-link" className="inline-flex">
                    <Button type="button" variant="outline">
                      {dict.orders.backToMyResult}
                    </Button>
                  </Link>
                ) : null}
                <Button type="button" onClick={handleManualRefresh} disabled={isRefreshing} data-testid="order-refresh-button">
                  {isRefreshing ? `${dict.orders.refresh}...` : dict.orders.refresh}
                </Button>
                {payType || attemptId ? (
                  <Button type="button" onClick={handleRetryPayment}>
                    {dict.orders.retryPayment}
                  </Button>
                ) : null}
                <Link href={withLocale("/support")} data-testid="order-contact-support-link">
                  <Button type="button" variant="secondary">
                    {dict.orders.contactSupport}
                  </Button>
                </Link>
              </div>
            </div>
          ) : null}

          {!recoveryMode && !timedOut && (status === "failed" || status === "canceled") ? (
            <div className="space-y-3">
              <Alert>{message}</Alert>
              <div className="flex flex-wrap gap-2">
                <Button type="button" onClick={handleManualRefresh} variant="outline" disabled={isRefreshing}>
                  {isRefreshing ? `${dict.orders.refresh}...` : dict.orders.refresh}
                </Button>
                {payType || attemptId ? (
                  <Button type="button" onClick={handleRetryPayment}>
                    {dict.orders.retryPayment}
                  </Button>
                ) : null}
                <Link href={withLocale("/support")}>
                  <Button type="button" variant="secondary">
                    {dict.orders.contactSupport}
                  </Button>
                </Link>
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>
    </main>
  );
}
