"use client";

import { ResultExportPanel } from "@/components/result-export/ResultExportPanel";
import { buildIqResultExport } from "@/lib/iq/export";
import { IqAbilityRadar } from "./IqAbilityRadar";
import { IqStandardResult } from "./IqStandardResult";
import { ScoreDistribution } from "./IqScoreDistribution";
import { iqResultCopy } from "@/lib/iq/resultCopy";
import { Alert } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AttemptReportAccessView } from "@/lib/access/unifiedAccess";
import type { ReportResponse, ResultResponse } from "@/lib/api/v0_3";
import { buildIqResultViewModel } from "@/lib/iq/result";
import { buildIqResultPresentation, type IqPerformanceDimension } from "@/lib/iq/presentation";
import type { DisplayLocale, Locale } from "@/lib/i18n/locales";
import { assessmentChineseCopy } from "@/lib/tests/traditionalAssessmentDisplay";

export { ScoreDistribution } from "./IqScoreDistribution";

const TAIWAN_DIMENSION_LABELS = {
  VSI: "視覺空間洞察",
  VSPR: "視覺空間模式推理",
  NPR: "數字規律推理",
} as const;

const mixedLabels = {
  VSPR: ["模式识别", "模式辨識", "Pattern recognition"], VSI: ["视觉空间", "視覺空間", "Visual-spatial reasoning"],
  NPR: ["数值推理", "數值推理", "Numerical reasoning"], LGR: ["逻辑推理", "邏輯推理", "Logical reasoning"],
  VRB: ["语言推理", "語文推理", "Verbal reasoning"], WMR: ["工作记忆", "工作記憶", "Working memory"],
  PLN: ["规划", "規劃", "Planning"], ATN: ["注意辨别", "注意辨別", "Attention to detail"],
} as const;


function percent(value: number | null): string {
  if (value === null) return "—";
  // Keep rare percentiles readable; 0.5 on a 0–100 scale must remain 0.5%.
  if (value > 0 && value < 0.01) return "<0.01%";
  if (value > 99.99 && value < 100) return ">99.99%";
  return `${Number(value.toFixed(value < 1 || value > 99 ? 2 : 1))}%`;
}

function duration(value: number | null): string {
  if (value === null) return "—";
  const seconds = Math.floor(value / 1000);
  return `${Math.floor(seconds / 60).toString().padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`;
}

function PerformanceRadar({ dimensions, locale, displayLocale }: { dimensions: IqPerformanceDimension[]; locale: Locale; displayLocale: DisplayLocale }) {
  const zh = locale === "zh";
  const copy = (source: string, traditional: string) => assessmentChineseCopy(displayLocale, source, traditional);
  const dimension = (code: string) => dimensions.find((item) => item.code === code);
  const measured = (code: string, label: string) => ({ code, label,
    correct: dimension(code)?.correct ?? null, total: dimension(code)?.total ?? null });
  // The bank has three content categories. Logic and verbal are unmeasured;
  // never duplicate spatial values or interpolate a fictional five-factor profile.
  return <IqAbilityRadar locale={locale} displayLocale={displayLocale} axes={[
    measured("NPR", zh ? copy("数字", "數字") : "Numbers"),
    { code: "logic", label: zh ? copy("逻辑", "邏輯") : "Logic", correct: null, total: null, unmeasured: true },
    measured("VSPR", zh ? copy("图形", "圖形") : "Patterns"),
    { code: "verbal", label: zh ? copy("言语", "語文") : "Verbal", correct: null, total: null, unmeasured: true },
    measured("VSI", zh ? copy("空间", "空間") : "Spatial"),
  ]} />;
}

export function IqResultShell({ locale, displayLocale = locale, reportData, resultData, accessView, exportPdfState = "unavailable", onDownloadPdf, printMode = false, sample = false, samplePdfHref }: {
  locale: Locale;
  displayLocale?: DisplayLocale;
  reportData: ReportResponse | null;
  resultData: ResultResponse | null;
  accessView: AttemptReportAccessView | null;
  exportPdfState?: "ready" | "pending" | "unavailable";
  onDownloadPdf?: () => Promise<void>;
  printMode?: boolean;
  sample?: boolean;
  samplePdfHref?: string;
}) {
  const viewModel = buildIqResultViewModel({ locale, reportData, resultData, accessView });
  const presentation = buildIqResultPresentation({ locale, reportData, resultData, locked: viewModel.locked });
  const exportProjection = buildIqResultExport({ locale, reportData, resultData, accessView });
  const zh = locale === "zh";
  const copy = (source: string, traditional: string) => assessmentChineseCopy(displayLocale, source, traditional);
  const beta = presentation.scoreKind === "beta_reference";
  const modelPercentile = beta || presentation.irt !== undefined;
  const percentileText = beta && presentation.percentile !== null
    ? `${presentation.percentile.toFixed(2)}%` : percent(presentation.percentile);
  const correctText = presentation.correct !== null && presentation.total !== null
    ? `${presentation.correct}/${presentation.total}` : "—";
  const resultCopy = iqResultCopy(presentation.standardScore, locale, displayLocale);
  const mixed = presentation.isMixed52;
  const mixedLocale = displayLocale === "en" ? 2 : displayLocale === "zh-TW" ? 1 : 0;
  if (!printMode) {
    return <IqStandardResult locale={displayLocale} presentation={presentation} sample={sample} samplePdfHref={samplePdfHref}
      notice={viewModel.bankStatus ? <span data-testid="iq-bank-placeholder-notice" data-bank-id={viewModel.bankStatus.bankId}>{copy(viewModel.bankStatus.notice, "50 題 Beta 版本尚未開放。")}</span>
        : viewModel.lockedMessage ? <span data-testid="iq-report-locked-notice">{copy(viewModel.lockedMessage, "目前顯示免費預覽。取得存取權後可查看完整報告。")}</span> : null}
      onDownload={!viewModel.locked && exportPdfState !== "unavailable" ? onDownloadPdf : undefined}
      pending={exportPdfState === "pending"} />;
  }

  return (
    <div className="space-y-[var(--fm-gap-lg)]" data-testid="iq-result-shell">
      {viewModel.lockedMessage ? <Alert><span data-testid="iq-report-locked-notice">{copy(viewModel.lockedMessage, "目前為免費預覽。完整 IQ 報告須在取得後端授權後才會顯示。")}</span></Alert> : null}
      {viewModel.bankStatus ? <Alert><span data-testid="iq-bank-placeholder-notice" data-bank-id={viewModel.bankStatus.bankId}>{copy(viewModel.bankStatus.notice, "此結果屬於未來的 50 題 beta 版本。題庫、計分與常模完成驗證前，作答入口維持關閉。")}</span></Alert> : null}
      <div className="grid gap-[var(--fm-gap-lg)] lg:grid-cols-[minmax(280px,1.1fr)_minmax(0,1fr)]">
        {(!mixed || presentation.irt?.label) && <Card data-testid="iq-standard-score-module">
          <CardHeader><CardTitle>{zh ? copy("IQ预估得分", "IQ預估得分") : "Estimated IQ score"}</CardTitle></CardHeader>
          <CardContent>
            <ScoreDistribution score={presentation.standardScore} scoreLabel={presentation.irt?.label} locale={locale} displayLocale={displayLocale} />
            {beta ? <p className="mt-2 text-center text-sm text-[var(--fm-text-muted)]">
              <span>{zh ? copy("按本题本模型估算", "依本題本模型估算") : "Estimated using this form’s scoring model"}</span>
            </p> : null}
            {presentation.standardScore === null ? <p className="text-center text-sm text-[var(--fm-text-muted)]" data-testid="iq-standard-score-status">
              {zh ? copy("暂无法估计", "暫無法估計") : "Not available yet"}
            </p> : null}
          </CardContent>
        </Card>}
        <Card data-testid="iq-result-overview">
          <CardHeader><CardTitle data-testid="iq-result-band" data-band={resultCopy.band}>{mixed ? zh ? copy("本次答题表现", "本次答題表現") : "Your test performance" : resultCopy.title}</CardTitle></CardHeader>
          <CardContent className="space-y-[var(--fm-gap-lg)]">
            <p className="max-w-xl text-base leading-7 text-[var(--fm-text-secondary)]">{presentation.blocked
              ? zh ? copy("本次结果未完成有效评分，请重新完成测试。", "本次結果未完成有效評分，請重新完成測試。") : "This attempt could not be scored. Please complete the test again."
              : mixed ? zh ? copy("每题答对计 1 分。分项结果反映你这次在对应题型上的表现。", "每題答對計 1 分。分項結果反映你這次在對應題型上的表現。") : "Each correct answer earns one point. The breakdown shows how you did on each question type."
              : resultCopy.description}</p>
            <dl className="grid grid-cols-2 gap-x-[var(--fm-gap-lg)] gap-y-[var(--fm-gap-xl)]">
              {[
                { label: modelPercentile ? zh ? copy("模型参考百分位", "模型參照百分位") : "Model-reference percentile" : zh ? copy("参考样本百分位", "參照樣本百分位") : "Reference-sample percentile", value: percentileText, testId: presentation.percentile !== null ? "iq-percentile" : "iq-percentile-unavailable" },
                { label: zh ? copy("答题正确率", "答對率") : "Answer accuracy", value: percent(presentation.percentCorrect), testId: "iq-accuracy" },
                { label: zh ? copy("答对题数", "答對題數") : "Correct answers", value: correctText, testId: "iq-correct-count" },
                { label: zh ? copy("用时", "作答時間") : "Time taken", value: duration(presentation.durationMs), testId: "iq-duration" },
              ].filter((metric) => !mixed || metric.testId !== "iq-percentile-unavailable").map((metric) => <div key={metric.testId} className="border-t border-[var(--fm-border)] pt-3" data-testid={metric.testId}>
                <dt className="text-sm text-[var(--fm-text-muted)]">{metric.label}</dt>
                <dd className="mt-2 text-2xl font-semibold tabular-nums text-[var(--fm-text)] sm:text-3xl">{metric.value}</dd>
              </div>)}
            </dl>
            {presentation.referencePopulation ? <p className="text-xs leading-5 text-[var(--fm-text-muted)]" data-testid="iq-reference-population">{zh ? copy("参考人群：", "參照群體：") : "Reference population: "}{presentation.referencePopulation}</p> : null}
          </CardContent>
        </Card>
      </div>
      <Card data-testid="iq-performance-radar-module">
        <CardHeader>
          <CardTitle>{zh ? copy("本题本表现", "本題本表現") : "Performance on this form"}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid items-center gap-[var(--fm-gap-lg)] md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            {mixed
              ? <p className="self-start text-sm leading-6 text-[var(--fm-text-muted)]">{zh
                ? copy("核心推理含 42 道题。工作记忆、规划和注意辨别含 10 道补充任务。", "核心推理含 42 道題。工作記憶、規劃與注意辨別含 10 道補充任務。")
                : "The core reasoning groups cover 42 questions. Working memory, planning and attention to detail account for 10 additional tasks."}</p>
              : <PerformanceRadar dimensions={presentation.dimensions} locale={locale} displayLocale={displayLocale} />}
            <dl className="space-y-[var(--fm-gap-md)]">
              {presentation.dimensions.map((dimension) => <div key={dimension.code} className="border-b border-[var(--fm-border)] pb-4" data-testid={`iq-performance-${dimension.code.toLowerCase()}`}>
                <dt className="text-sm text-[var(--fm-text-secondary)]">{mixed ? mixedLabels[dimension.code][mixedLocale] : displayLocale === "zh-TW" ? TAIWAN_DIMENSION_LABELS[dimension.code as keyof typeof TAIWAN_DIMENSION_LABELS] : viewModel.dimensions.find((item) => item.code === dimension.code)?.label}</dt>
                <dd className="mt-2 flex items-baseline justify-between gap-4">
                  <span className="text-xl font-semibold tabular-nums text-[var(--fm-text)]">{percent(dimension.percentCorrect)}</span>
                  <span className="text-sm tabular-nums text-[var(--fm-text-muted)]">{dimension.correct !== null && dimension.total !== null ? `${dimension.correct}/${dimension.total}` : zh ? copy("数据暂缺", "資料暫缺") : "Not available"}</span>
                </dd>
              </div>)}
            </dl>
          </div>
        </CardContent>
      </Card>
      {exportProjection ? <ResultExportPanel projection={exportProjection} locale={displayLocale} pdfState={exportPdfState} onDownloadPdf={onDownloadPdf} /> : null}
    </div>
  );
}
