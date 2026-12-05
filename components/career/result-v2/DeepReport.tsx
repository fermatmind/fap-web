"use client";

import { useState, type ReactNode } from "react";
import { reportChrome, type Career94ReportLocale } from "@/content/career94/report-copy";
import { ShareDialog, shareButtonLabel } from "./Career94ShareCard";
import { type DeepReportData } from "./model";
import { ActionChapter, EnvironmentChapter, HistoryChapter, InsightsChapter, InterestsChapter, RolesChapter, StrategyChapter } from "./ReadingChapters";
import { Portrait } from "./ReadingPortrait";
import { PrintButton } from "./ReportControls";
import ui from "./result.module.css";
import edition from "./reading.module.css";


export function DeepReport({ preset, pdfHref, pdfAction, locale = "zh" }: { preset: DeepReportData; pdfHref?: string; pdfAction?: ReactNode; locale?: Career94ReportLocale }) {
  const [share, setShare] = useState(false);
  const shareButton = <button className={ui.secondary} type="button" onClick={() => setShare(true)}>{shareButtonLabel[locale]}</button>;
  const downloadAction = pdfAction ?? <PrintButton locale={locale} pdfHref={pdfHref} />;
  return <div className={edition.report} lang={reportChrome[locale].language} data-reading-report>
    <Portrait report={preset} locale={locale} actions={downloadAction} />
    <InterestsChapter report={preset} locale={locale} />
    <RolesChapter report={preset} locale={locale} />
    <EnvironmentChapter report={preset} locale={locale} />
    <StrategyChapter report={preset} locale={locale} />
    <HistoryChapter report={preset} locale={locale} />
    <InsightsChapter report={preset} locale={locale} />
    <ActionChapter report={preset} locale={locale} pdfHref={pdfHref} pdfAction={pdfAction} />
    <div className={`${ui.linkRow} ${edition.footerActions}`} data-a4-omit>{downloadAction}{shareButton}</div>
    {share && <ShareDialog report={preset} locale={locale} onClose={() => setShare(false)} />}
  </div>;
}
