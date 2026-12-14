"use client";

import { abortAfter } from "@/lib/browser/compat";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { createCheckoutOrOrder } from "@/lib/api/v0_3";
import { buildCheckoutResumePath, isMobileCheckout, isWeChat } from "@/lib/commerce/waffoResume";
import { resolveCheckoutAction } from "@/lib/commerce/checkoutAction";
import { writePendingOrder } from "@/lib/commerce/pendingOrder";
import { buildApiUrl } from "@/lib/api-base";
import { careerGuestHeaders } from "@/lib/commerce/guestOwnership";
import { getFmToken } from "@/lib/auth/fmToken";
import { normalizeCommercePaymentRedirectUrl } from "@/lib/commerce/redirectUrls";
import styles from "./CareerAssessmentResult.module.css";
import type { Career94Market, Career94Offer, Career94Result } from "./career94-api";
import type { DisplayLocale } from "@/lib/i18n/locales";
import type { Locale } from "./CareerAssessmentForm";

const subscribeToBrowser = () => () => {};
const readMobile = () => isMobileCheckout(navigator.userAgent);
const readServerMobile = () => false;

function useDisplayedOffers(offers: Career94Offer[], locale: DisplayLocale) {
  const mobile = useSyncExternalStore(subscribeToBrowser, readMobile, readServerMobile);
  if (locale !== "zh" || !mobile) return offers;
  const position = (offer: Career94Offer) => offer.currency !== "CNY" ? 2 : offer.provider === "alipay" ? 0 : 1;
  return [...offers].sort((a, b) => position(a) - position(b));
}

function WaffoReceiptNotice({ offers, locale }: { offers: Career94Offer[]; locale: DisplayLocale }) {
  if (!offers.some(offer => offer.provider === "waffo")) return null;
  const copy = {
    zh: "使用 Waffo 支付时，收银台可能会请你填写接收收据的邮箱。",
    "zh-TW": "使用 Waffo 付款時，收銀台可能會請你填寫接收收據的電子郵件。",
    en: "Waffo may ask for an email address to send your receipt.",
  };
  return <p>{copy[locale]}</p>;
}

function offerLabel(offer: Career94Offer, zh: boolean, tw = false): string {
  const channel = offer.provider === "alipay" ? (tw ? "支付寶" : zh ? "支付宝" : "Alipay")
    : offer.currency === "CNY" ? (zh ? "微信支付" : "WeChat Pay") : (tw ? "海外銀行卡" : zh ? "海外银行卡" : "International card");
  return `${channel} · ${offer.currency === "CNY" ? "¥" : "US$"}${(offer.amount_cents / 100).toFixed(2)}`;
}

async function launchCheckout(offer: Career94Offer, attemptId: string, locale: DisplayLocale, navigate: (href: string) => void) {
  const order = await createCheckoutOrOrder({ attemptId, sku: offer.sku, provider: offer.provider });
  const action = resolveCheckoutAction(order, "Checkout is unavailable.");
  if (action.kind === "error" || !action.orderNo) throw new Error("CHECKOUT_UNAVAILABLE");
  writePendingOrder({
    displayLocale: locale, orderNo: action.orderNo, attemptId, sku: offer.sku, provider: action.provider,
    waitUrl: action.waitUrl, paymentRecoveryToken: action.paymentRecoveryToken, resultUrl: action.resultUrl,
  });
  const agent = navigator.userAgent;
  if ((action.provider === "alipay" && isWeChat(agent)) || action.provider === "waffo") {
    navigate(buildCheckoutResumePath(locale, action.orderNo, order.payment_resume_token));
  } else if (offer.provider === "alipay") {
    const launchPath = action.kind === "redirect" ? action.url : action.payValue;
    if (!launchPath || !launchPath.startsWith(`/api/v0.3/orders/${encodeURIComponent(action.orderNo)}/pay/alipay?`)) {
      throw new Error("CHECKOUT_UNAVAILABLE");
    }
    const response = await fetch(buildApiUrl(launchPath), {
      cache: "no-store", credentials: "omit", redirect: "error",
      headers: { ...careerGuestHeaders(), Accept: "application/json", Authorization: `Bearer ${getFmToken() ?? ""}` },
      signal: abortAfter(15000),
    });
    if (!response.ok) throw new Error("CHECKOUT_UNAVAILABLE");
    const redirect = normalizeCommercePaymentRedirectUrl((await response.json()).redirect_url, "alipay");
    if (!redirect) throw new Error("CHECKOUT_UNAVAILABLE");
    window.location.assign(redirect);
  } else if (action.kind === "redirect") window.location.assign(action.url);
  else if (action.payType === "html" && action.payValue) window.location.assign(action.payValue);
  else navigate(`/${locale}/pay/wait?order_no=${encodeURIComponent(action.orderNo)}`);
}

export function Career94SaveResult({ locale, offers, onSave, complimentary = false }: {
  locale: DisplayLocale;
  offers: Career94Offer[];
  complimentary?: boolean;
  onSave: (market: Career94Market) => Promise<Career94Result>;
}) {
  const zh = locale !== "en";
  const tw = locale === "zh-TW";
  const router = useRouter();
  const [state, setState] = useState<"idle" | "busy" | "failed">("idle");
  const displayedOffers = useDisplayedOffers(offers, locale);

  async function openReport(offer?: Career94Offer) {
    setState("busy");
    try {
      const market = offer ? (offer.currency === "CNY" ? "CN_MAINLAND" : "INTERNATIONAL") : (zh ? "CN_MAINLAND" : "INTERNATIONAL");
      const saved = await onSave(market);
      if (saved.unlocked) {
        router.push(`/${locale}/career/assessment/result/${saved.attempt_id}`);
        return;
      }
      if (!offer) throw new Error("REPORT_ACCESS_REQUIRED");
      if (saved.order_no && saved.payment_state !== "canceled") {
        const pending = ["created", "pending"].includes(saved.payment_state ?? "");
        router.push(`/${locale}/pay/${pending ? "resume" : "wait"}?order_no=${encodeURIComponent(saved.order_no)}`);
        return;
      }
      const available = saved.offers.find(item => item.sku === offer.sku && item.provider === offer.provider);
      if (!available) throw new Error("CHECKOUT_UNAVAILABLE");
      await launchCheckout(available, saved.attempt_id, locale, router.push);
    } catch {
      setState("failed");
    }
  }

  if (complimentary) return <div className={styles.purchase}>
    <button type="button" className={styles.cta} onClick={() => void openReport()} disabled={state === "busy"}>
      {state === "busy" ? (tw ? "正在產生完整報告…" : zh ? "正在生成完整报告…" : "Preparing your full report…") : (tw ? "查看完整報告" : zh ? "查看完整报告" : "View full report")}
    </button>
    {state === "failed" && <p role="alert">{tw ? "暫時無法開啟完整報告，請重試。" : zh ? "暂时无法打开完整报告，请重试。" : "The full report is unavailable. Try again."}</p>}
  </div>;

  return <div className={styles.purchase}>
    {displayedOffers.map(offer => <button key={`${offer.sku}:${offer.provider}`} type="button" className={styles.cta}
      onClick={() => void openReport(offer)} disabled={state === "busy"}>
      {state === "busy" ? (tw ? "正在開啟收銀台…" : zh ? "正在打开收银台…" : "Opening checkout…") : offerLabel(offer, zh, tw)}
    </button>)}
    <p>{tw ? "一次付款，解鎖本次完整報告。" : zh ? "一次付款，解锁本次完整报告。" : "One payment unlocks this full report."}{" "}
      <Link href={tw ? "/zh-TW/support/payment-refund" : `/${locale}/refund`}>{zh ? "退款政策" : "Refund policy"}</Link>
    </p>
    <WaffoReceiptNotice offers={offers} locale={locale} />
    {state === "failed" && <p role="alert">{tw ? "暫時無法開啟付款頁面，請重試。" : zh ? "暂时无法打开支付，请重试。" : "Checkout is unavailable. Please try again."}</p>}
  </div>;
}

export function Career94Checkout({ locale, attemptId, offers, displayLocale = locale, onPaymentClick }: {
  locale: Locale;
  onPaymentClick?: () => void;
  attemptId: string;
  offers: Career94Offer[];
  displayLocale?: DisplayLocale;
}) {
  const zh = locale === "zh";
  const copy = (source: string, traditional: string) => displayLocale === "zh-TW" ? traditional : source;
  const router = useRouter();
  const failure = zh ? copy("暂时无法发起支付。请重试或查看已有订单。", "暫時無法發起付款。請重試或查看現有訂單。") : "Checkout is unavailable. Try again or check your existing order.";
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const displayedOffers = useDisplayedOffers(offers, displayLocale);

  async function checkout(offer: Career94Offer) {
    setBusy(true);
    setFailed(false);
    try {
      await launchCheckout(offer, attemptId, displayLocale, router.push);
    } catch {
      setFailed(true);
      setBusy(false);
    }
  }

  return <div className={styles.purchase}>
    {displayedOffers.map(offer => {
      return <button key={`${offer.provider}:${offer.sku}`} type="button" className={styles.cta} onClick={() => { onPaymentClick?.(); void checkout(offer); }} disabled={busy}>
        {busy ? (zh ? copy("正在打开收银台…", "正在開啟收銀台…") : "Opening checkout…") : offerLabel(offer, zh, displayLocale === "zh-TW")}
      </button>;
    })}
    <p>{zh ? copy("一次付款，解锁本次报告。请在付款前查看", "一次付款，解鎖本次報告。請在付款前查看") : "One payment unlocks this report. Before paying, review the"}{" "}
      <Link href={`/${displayLocale}/support/payment-refund`}>{zh ? "退款政策" : "refund policy"}</Link>
      {zh ? "。" : "."}
    </p>
    <WaffoReceiptNotice offers={offers} locale={displayLocale} />
    {offers.some(offer => offer.currency === "USD") && <p>{zh ? copy("发卡机构可能按本币结算。", "發卡機構可能按本幣結算。") : "Your card issuer may convert the charge to your local currency."}</p>}
    {failed && <p role="alert">{failure}{" "}<Link href={`/${displayLocale}/account?section=orders`}>{zh ? copy("我的订单", "我的訂單") : "My orders"}</Link></p>}
  </div>;
}
