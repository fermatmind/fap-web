import { reportChrome, type Career94ReportLocale } from "@/content/career94/report-copy";
import { ActionChapter, EnvironmentChapter, HistoryChapter, InsightsChapter, InterestsChapter, RolesChapter, StrategyChapter } from "./ReadingChapters";
import { ReadingActions } from "./ReadingActions";
import { Portrait } from "./ReadingPortrait";
import edition from "./reading.module.css";
import { DeepReport } from "./DeepReport";
import type { DeepReportData } from "./model";
import { PreviewSession } from "./session";
import ui from "./result.module.css";

export function CareerResultPreview({ preset, pdfHref, locale = "zh" }: { preset: DeepReportData; pdfHref?: string; locale?: Career94ReportLocale }) {
  return <PreviewSession preset={preset.id}>
    <div className={ui.preview} data-career94-local-preview data-view={preset.kind}>
      <main className={ui.width}><DeepReport preset={preset} pdfHref={pdfHref} locale={locale} /></main>
    </div>
  </PreviewSession>;
}

export function CareerChapterPreview({ preset, locale, chapter }: {
  preset: DeepReportData;
  locale: Career94ReportLocale;
  chapter: "portrait" | "interests" | "roles" | "environment" | "choice" | "history" | "insights" | "action" | "ai";
}) {
  return <div className={ui.preview} lang={reportChrome[locale].language} data-career94-local-preview data-view={chapter}>
    <main className={ui.width}>
      <div className={edition.report}>
        {chapter === "portrait" && <Portrait report={preset} locale={locale} />}
        {chapter === "interests" && <InterestsChapter report={preset} locale={locale} />}
        {chapter === "roles" && <RolesChapter report={preset} locale={locale} />}
        {chapter === "environment" && <EnvironmentChapter report={preset} locale={locale} />}
        {chapter === "choice" && <StrategyChapter report={preset} locale={locale} />}
        {chapter === "history" && <HistoryChapter report={preset} locale={locale} />}
        {chapter === "insights" && <InsightsChapter report={preset} locale={locale} />}
        {chapter === "action" && <ActionChapter report={preset} locale={locale} />}
        {chapter === "ai" && <ReadingActions report={preset} locale={locale} />}
      </div>
    </main>
  </div>;
}
