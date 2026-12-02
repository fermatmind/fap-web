"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { browserErrorKind, reportBrowserError } from "@/lib/observability/browserErrorReport";

export type BoundaryError = Error & { digest?: string };

const subscribe = () => () => {};

export function useErrorLocale(fallback?: DisplayLocale): DisplayLocale {
  return useSyncExternalStore(subscribe, () => {
    const prefix = window.location.pathname.split("/")[1];
    if (prefix === "zh" || prefix === "zh-TW" || prefix === "en") return prefix;
    if (fallback) return fallback;
    const language = navigator.language?.toLowerCase() ?? "";
    if (/^zh-(?:tw|hk|mo|hant)(?:-|$)/.test(language)) return "zh-TW";
    return language.startsWith("zh") ? "zh" : "en";
  }, () => fallback ?? "zh");
}

export function useBoundaryReport(error: BoundaryError, surface: string) {
  const lastError = useRef<BoundaryError>(null);
  useEffect(() => {
    if (lastError.current === error) return;
    lastError.current = error;
    reportBrowserError(error, surface);
  }, [error, surface]);
}

export const recoveryCopy = {
  zh: {
    title: "暂时无法加载此页面",
    body: "你可以重新加载，或复制链接到浏览器打开。",
    reload: "重新加载",
    reloading: "正在重新加载…",
    copy: "复制当前链接",
    copied: "链接已复制，请在浏览器中打开。",
    manual: "请长按复制下方链接，然后在浏览器中打开。",
    back: "返回测评目录",
  },
  "zh-TW": {
    title: "暫時無法載入此頁面",
    body: "你可以重新載入，或複製連結到瀏覽器開啟。",
    reload: "重新載入",
    reloading: "正在重新載入…",
    copy: "複製目前連結",
    copied: "已複製連結，請在瀏覽器中開啟。",
    manual: "請長按複製下方連結，然後在瀏覽器中開啟。",
    back: "返回測評目錄",
  },
  en: {
    title: "Something went wrong",
    body: "Reload this page or copy the link to open it in your browser.",
    reload: "Reload",
    reloading: "Reloading…",
    copy: "Copy current link",
    copied: "Link copied. Open it in your browser.",
    manual: "Press and hold the link to copy it, then open it in your browser.",
    back: "Back to tests",
  },
};

export function ErrorRecovery({ error, locale, retry, retrying = false }: {
  error: BoundaryError;
  locale: DisplayLocale;
  retry: () => void;
  retrying?: boolean;
}) {
  const copy = recoveryCopy[locale];
  const [status, setStatus] = useState("");
  const [manualLink, setManualLink] = useState("");
  const { name, capability } = browserErrorKind(error.name, error.message);

  const copyLink = async () => {
    const link = window.location.href;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(link);
      setManualLink("");
      setStatus(copy.copied);
    } catch {
      setManualLink(link);
      setStatus(copy.manual);
    }
  };

  return (
    <>
      <div className="flex flex-wrap gap-3">
        <Button type="button" onClick={retry} disabled={retrying} aria-busy={retrying}>
          {retrying ? copy.reloading : copy.reload}
        </Button>
        <Button type="button" variant="outline" onClick={copyLink}>{copy.copy}</Button>
      </div>
      {status && <p role="status" className="mt-3 text-sm">{status}</p>}
      {manualLink && <p className="select-all break-all rounded border p-2 text-sm">{manualLink}</p>}
      <p className="mt-4 text-xs text-slate-500">err: {name}{capability && ` / ${capability}`}</p>
    </>
  );
}
