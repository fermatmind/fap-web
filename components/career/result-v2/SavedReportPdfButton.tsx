"use client";

import { useState, type MouseEvent } from "react";
import { conversationChrome } from "@/content/career94/localizedConversation";
import type { Career94ReportLocale } from "@/content/career94/report-copy";
import ui from "./result.module.css";
import edition from "./reading.module.css";

export const downloadStatus = {
  zh: { loading: "正在生成 PDF…", denied: "当前无法下载这份报告。请核对账户和报告权限。", error: "暂时无法生成 PDF，请重试。" },
  "zh-TW": { loading: "正在產生 PDF…", denied: "目前無法下載這份報告。請確認帳戶和報告權限。", error: "目前無法產生 PDF，請重試。" },
  en: { loading: "Preparing the PDF…", denied: "This report cannot be downloaded. Check your account and report access.", error: "The PDF could not be generated. Try again." },
} as const;

export function SavedReportPdfButton({ locale, authorize, scope = "[data-reading-report]" }: { locale: Career94ReportLocale; authorize: () => Promise<boolean>; scope?: string }) {
  const [state, setState] = useState<"idle" | "loading" | "denied" | "error">("idle");
  const copy = downloadStatus[locale];

  async function download(event: MouseEvent<HTMLButtonElement>) {
    const report = event.currentTarget.closest<HTMLElement>(scope);
    if (!report || state === "loading") return;
    setState("loading");
    let denied = false;
    try {
      const { downloadReportImageA4 } = await import("@/lib/result-export/reportImageA4");
      await downloadReportImageA4(report, `FermatMind-Career94-${locale}-A4.pdf`, async () => {
        const allowed = await authorize();
        denied = !allowed;
        return allowed;
      });
      setState("idle");
    } catch {
      setState(denied ? "denied" : "error");
    }
  }

  return <div data-pdf-exclude className={edition.promptPdf}>
    <button type="button" className={ui.secondary} onClick={download} disabled={state === "loading"}>
      {state === "loading" ? copy.loading : conversationChrome[locale].pdf}
    </button>
    {(state === "denied" || state === "error") && <p role="alert">{copy[state]}</p>}
  </div>;
}
