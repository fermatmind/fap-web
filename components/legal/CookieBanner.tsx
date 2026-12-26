"use client";

import { Suspense, useEffect, useState, useSyncExternalStore } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useLocale } from "@/components/i18n/LocaleContext";
import { isCookieBannerPath } from "@/lib/consent/bannerPaths";
import { hasSensitiveAnalyticsQuery } from "@/lib/tracking/browserAnalyticsSuppression";
import { COOKIE_BANNER_ENABLED } from "@/components/layout/siteChromeRules";
import { getConsent, setAnalyticsConsent, type AnalyticsConsent } from "@/lib/consent/store";
import { readBrowserCookies, writeBrowserCookie } from "@/lib/browser/storage";
import { getDictSync } from "@/lib/i18n/getDict";

type BannerConsent = AnalyticsConsent;
type BannerSnapshot = BannerConsent | "pending";

const CONSENT_UPDATED_EVENT = "fm:analytics-consent-updated";

function subscribeConsentStore(onStoreChange: () => void) {
  window.addEventListener(CONSENT_UPDATED_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);

  return () => {
    window.removeEventListener(CONSENT_UPDATED_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function subscribeToHash(listener: () => void) {
  window.addEventListener("hashchange", listener);
  window.addEventListener("popstate", listener);
  return () => {
    window.removeEventListener("hashchange", listener);
    window.removeEventListener("popstate", listener);
  };
}

function getConsentSnapshot(): BannerSnapshot {
  return getConsent().analytics;
}

function getServerConsentSnapshot(): BannerSnapshot {
  return "pending";
}

type NativeCookieCopy = { locale: string; message: string; accept: string; decline: string; change: string };
export function CookieBanner({ traditional = false, native }: { traditional?: boolean; native?: NativeCookieCopy } = {}) {
  return <Suspense fallback={null}><ConsentPrompt traditional={traditional} native={native} /></Suspense>;
}

function ConsentPrompt({ traditional, native }: { traditional: boolean; native?: NativeCookieCopy }) {
  const pathname = usePathname() ?? "";
  const locale = useLocale();
  const search = useSearchParams();
  const [editingPath, setEditingPath] = useState("");
  const hash = useSyncExternalStore(subscribeToHash, () => window.location.hash, () => "");
  const copy = native ?? (traditional ? {
    message: "我們會使用必要的 Cookie 維持網站運作。你可以選擇是否同意使用分析 Cookie，幫助我們改善網站。",
    accept: "同意分析 Cookie",
    decline: "僅使用必要 Cookie",
  } : getDictSync(locale).cookie);
  const consent = useSyncExternalStore(subscribeConsentStore, getConsentSnapshot, getServerConsentSnapshot);

  useEffect(() => {
    if (!COOKIE_BANNER_ENABLED || consent === "pending") return;
    const hasVisitConsent = readBrowserCookies().split(/;\s*/).includes("fm_uv_consent=1");
    if (consent === "granted" && !hasVisitConsent) {
      writeBrowserCookie("fm_uv_consent=1; Path=/; Max-Age=31536000; SameSite=Lax; Secure");
    } else if (consent !== "granted" && hasVisitConsent) {
      writeBrowserCookie("fm_uv_consent=; Path=/; Max-Age=0; SameSite=Lax; Secure");
    }
  }, [consent]);

  const updateConsent = (next: Extract<BannerConsent, "granted" | "denied">) => {
    setEditingPath("");
    setAnalyticsConsent(next);
    window.dispatchEvent(
      new CustomEvent(CONSENT_UPDATED_EVENT, {
        detail: { analytics: next },
      })
    );
    if (consent === "granted" && next === "denied") {
      writeBrowserCookie("fm_uv_consent=; Path=/; Max-Age=0; SameSite=Lax; Secure");
      // A fresh document unloads third-party scripts, including their timers.
      window.location.reload();
    }
  };

  if (native && !("/" + native.locale === pathname || pathname.startsWith("/" + native.locale + "/"))) return null;
  if (!COOKIE_BANNER_ENABLED || consent === "pending" || !isCookieBannerPath(pathname, hash)
    || hasSensitiveAnalyticsQuery(search.toString())) return null;

  if (consent !== "unknown" && editingPath !== pathname) {
    if (native ? pathname !== "/" + native.locale : !pathname.endsWith("/privacy")) return null;
    return (
      <button type="button" className="mx-auto block min-h-11 p-3 underline print:hidden"
        onClick={() => setEditingPath(pathname)}>
        {native ? native.change : traditional ? "更改分析 Cookie 設定" : locale === "zh" ? "更改分析 Cookie 设置" : "Change analytics cookie settings"}
      </button>
    );
  }

  const answering = /\/take\/?$/.test(pathname);
  return (
    <div
      data-visual-volatile="true"
      data-cookie-banner="true"
      className={answering ? "mx-auto w-full max-w-xl bg-white p-3 print:hidden" : "fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom,0px))] z-40 mx-auto max-w-[340px] rounded-xl border border-[var(--fm-border)] bg-white/95 p-3 shadow-md print:hidden min-[1280px]:right-5 min-[1280px]:bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] min-[1280px]:left-auto min-[1280px]:m-0 min-[1280px]:w-[min(340px,calc((100vw_-_680px)/2_-_20px))] min-[1280px]:p-4 min-[1280px]:backdrop-blur"}
    >
      <p className="m-0 text-sm text-slate-700">{copy.message}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          className="min-h-11 rounded-full bg-[#111827] px-4 text-sm font-semibold text-white hover:bg-[#283346] focus-visible:outline-2 focus-visible:outline-offset-2"
          data-testid="cookie-banner-accept"
          onClick={() => updateConsent("granted")}
        >
          {copy.accept}
        </button>
        <button
          type="button"
          className="min-h-11 rounded-full border border-[var(--fm-border)] px-4 text-sm font-semibold text-[var(--fm-text)] hover:bg-[var(--fm-surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2"
          data-testid="cookie-banner-decline"
          onClick={() => updateConsent("denied")}
        >
          {copy.decline}
        </button>
      </div>
    </div>
  );
}
