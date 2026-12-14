"use client";

import { projectTraditionalResultDisplay } from "@/lib/tests/traditionalAssessmentDisplay";
import { abortAfter } from "@/lib/browser/compat";
import dynamic from "next/dynamic";
import Link from "next/link";
import { SavePaidReport } from "@/components/account/SavePaidReport";
import { SavedReportPdfButton } from "@/components/career/result-v2/SavedReportPdfButton";
import { contextKeys, fromCareerProfile, type DeepReportData, type ProtectedReport } from "@/components/career/result-v2/model";
import reportStyles from "@/components/career/result-v2/result.module.css";
import { useEffect, useState } from "react";
import { LANGUAGE_MENU_LABELS, LANGUAGE_MENU_ORDER, type DisplayLocale } from "@/lib/i18n/locales";
import { assembleRiasecResultViewModel } from "@/lib/riasec/resultAssembler";
import { CareerAssessmentResult } from "./CareerAssessmentResult";
import { Career94ReportView } from "./Career94FreeReport";
import { Career94Checkout } from "./Career94Purchase";
import { hasTaiwanCareerReading, requestCareer94Result, type Career94Result } from "./career94-api";

const DeepReport = dynamic(() => import("@/components/career/result-v2/DeepReport").then(module => module.DeepReport));
const ProtectedReportContents = dynamic(() => import("@/components/career/result-v2/ProtectedPreview").then(module => module.ProtectedReportContents));

const copy = {
  zh: {
    loading: "正在加载职业报告…", login: "请在保存结果时使用的浏览器打开报告，或登录保存这份结果的账户。",
    unavailable: "这份报告暂时无法读取。请核对登录账户。", account: "打开我的账户", retry: "重新加载",
    refunded: "此订单已退款。", hasOrder: "此报告已有订单。", continuePayment: "继续当前订单支付", order: "查看订单",
    languages: "报告语言",
  },
  "zh-TW": {
    loading: "正在載入職涯報告…", login: "請在儲存結果時使用的瀏覽器開啟報告，或登入儲存這份結果的帳戶。",
    unavailable: "目前無法讀取這份報告。請確認登入的帳戶。", account: "開啟我的帳戶", retry: "重新載入",
    refunded: "此訂單已退款。", hasOrder: "此報告已有訂單。", continuePayment: "繼續支付目前的訂單", order: "查看訂單",
    languages: "報告語言",
  },
  en: {
    loading: "Loading your career report…", login: "Use the browser that saved this result, or sign in to the account that saved it.",
    unavailable: "This report is unavailable. Check which account is signed in.", account: "Open my account", retry: "Reload report",
    refunded: "This order was refunded.", hasOrder: "There is an existing order for this report.", continuePayment: "Continue payment", order: "View order",
    languages: "Report language",
  },
} as const;

type SavedReportState = {
  result: Career94Result;
  report: DeepReportData | ProtectedReport | null;
};

export function Career94SavedResult({ locale, attemptId, reading = false }: { locale: DisplayLocale; attemptId: string; reading?: boolean }) {
  const t = copy[locale];
  const baseLocale = locale === "en" ? "en" : "zh";
  const [saved, setSaved] = useState<SavedReportState>();
  const [error, setError] = useState<"login" | "unavailable">();
  const [retry, setRetry] = useState(0);
  const resultPath = `/career/assessment/result/${attemptId}`;

  useEffect(() => {
    const abort = new AbortController();
    const signal = abortAfter(15000, abort.signal);
    void requestCareer94Result(`/${attemptId}`, undefined, signal, locale)
      .then(async result => {
        if (result.attempt_id.toLowerCase() !== attemptId.toLowerCase()) throw new Error("RESULT_UNAVAILABLE");
        const { buildSavedCareer94Report } = await import("@/components/career/result-v2/savedReportData");
        const report = await buildSavedCareer94Report(result);
        const visible = !report && reading && locale === "zh-TW" && !hasTaiwanCareerReading(result.result)
          ? { ...result, result: await projectTraditionalResultDisplay(result.result, locale) }
          : result;
        if (!abort.signal.aborted) setSaved({ result: visible, report });
      })
      .catch(err => {
        if (!abort.signal.aborted) setError(err instanceof Error && err.message === "ACCOUNT_REQUIRED" ? "login" : "unavailable");
      });
    return () => abort.abort();
  }, [attemptId, retry, locale, reading]);

  if (!saved) {
    if (!error) return <p className="mx-auto max-w-xl p-8" role="status">{t.loading}</p>;
    return <div className="mx-auto max-w-xl space-y-3 p-8">
      <p role="alert">{t[error]}</p>
      <Link className="underline" href={`/${locale}/account`} target="_blank" rel="noopener">{t.account}</Link>
      {" · "}
      <button className="underline" type="button" onClick={() => { setError(undefined); setRetry(value => value + 1); }}>{t.retry}</button>
    </div>;
  }

  const { result, report } = saved;
  async function authorizeDownload(current: DeepReportData) {
    try {
      const fresh = await requestCareer94Result(`/${attemptId}`, undefined, undefined, locale);
      if (fresh.unlocked !== true || fresh.attempt_id.toLowerCase() !== current.id.toLowerCase() || fresh.market !== result.market) return false;
      const { isCareer94ProfilePayload } = await import("@/components/career/result-v2/savedReportData");
      if (!isCareer94ProfilePayload(fresh.result)) return false;
      const answers = fromCareerProfile(fresh.result);
      return (["interest", "style", "value"] as const).every(axis =>
        JSON.stringify(answers[axis]) === JSON.stringify(current.answers[axis]),
      ) && contextKeys.every(key => answers.context[key] === current.answers.context[key]);
    } catch (error) {
      if (error instanceof Error && error.message === "ACCOUNT_REQUIRED") return false;
      throw error;
    }
  }

  if (report) return <div className={reportStyles.preview} data-career94-saved-report={report.kind}>
    <div className={reportStyles.width}>
      <nav aria-label={t.languages} className="flex flex-wrap justify-end gap-3 pb-3 text-sm print:hidden">
        {LANGUAGE_MENU_ORDER.map(language => language === locale
          ? <span key={language} lang={language} aria-current="page">{LANGUAGE_MENU_LABELS[language]}</span>
          : <Link key={language} href={`/${language}${resultPath}${reading ? "/report" : ""}`} prefetch={false} lang={language} className="underline">
            {LANGUAGE_MENU_LABELS[language]}
          </Link>)}
      </nav>
      {report.kind === "protected" ? <ProtectedReportContents report={report} locale={locale} /> : <>
        <DeepReport preset={report} locale={locale} pdfAction={<SavedReportPdfButton locale={locale} authorize={() => authorizeDownload(report)} />} />
        <SavePaidReport attemptId={attemptId} locale={locale} />
      </>}
    </div>
  </div>;

  const model = assembleRiasecResultViewModel(result.result, baseLocale);
  if (reading) {
    return <Career94ReportView model={model} locale={baseLocale} displayLocale={locale} backHref={`/${locale}${resultPath}`} />;
  }
  const pending = ["created", "pending"].includes(result.payment_state ?? "");
  return <>
    {result.unlocked && <SavePaidReport attemptId={attemptId} locale={locale} />}
    <CareerAssessmentResult nativeTaiwan={hasTaiwanCareerReading(result.result)} model={model} locale={baseLocale} displayLocale={locale}
      premium={result.unlocked ? result.premium : undefined}
      pdfAction={result.unlocked && result.premium ? <SavedReportPdfButton locale={locale} scope="[data-career94-premium-report]" authorize={async () => {
        const fresh = await requestCareer94Result(`/${attemptId}`, undefined, undefined, locale);
        return fresh.unlocked === true && fresh.attempt_id.toLowerCase() === attemptId.toLowerCase()
          && fresh.market === result.market && JSON.stringify(fresh.premium) === JSON.stringify(result.premium);
      }} /> : undefined}
      purchase={result.order_no && !result.unlocked && result.payment_state !== "canceled" ? (
        <p role="status">{result.payment_state === "refunded" ? t.refunded : t.hasOrder}{" "}
          <Link className="underline" href={`/${locale}/pay/${pending ? "resume" : "wait"}?order_no=${encodeURIComponent(result.order_no)}`}>
            {pending ? t.continuePayment : t.order}
          </Link>
        </p>
      ) : result.offers.length > 0 && <Career94Checkout locale={baseLocale} displayLocale={locale} attemptId={attemptId} offers={result.offers} />}
    />
  </>;
}
