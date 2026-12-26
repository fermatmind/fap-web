"use client";

import type { ReactNode } from "react";
import { displayNavigationPath } from "@/lib/i18n/traditionalRoutes";
import type { DisplayLocale } from "@/lib/i18n/locales";
import type { IqResultPresentation } from "@/lib/iq/presentation";
import { IqBar, IqResultEditorial, IqResultShare, iqText, type ReasoningRow } from "./IqResultEditorial";
import { ScoreDistribution } from "./IqScoreDistribution";
import { IqAccuracyChart } from "./IqAccuracyChart";
import "./iq-v40.css";

const questionTypes = [
  ["VSPR", "图形规律", "圖形規律", "Pattern", "Visual patterns"],
  ["VSI", "视觉空间", "視覺空間", "Visual-spatial", "Visual-spatial"],
  ["NPR", "数字规律", "數字規律", "Numerical", "Number patterns"],
  ["LGR", "逻辑推理", "邏輯推理", "Logic", "Logical reasoning"],
  ["WMR", "工作记忆", "工作記憶", "Working memory", "Working memory"],
  ["PLN", "规划", "規劃", "Planning", "Planning"],
  ["ATN", "注意力", "注意力", "Attention", "Attention"],
  ["VRB", "语言推理", "語文推理", "Verbal", "Verbal reasoning"],
] as const;

export type StandardPresentation = Pick<IqResultPresentation,
  "total" | "correct" | "percentCorrect" | "standardScore" | "scoreKind" | "referenceSource" | "dimensions" | "blocked"
> & Partial<Pick<IqResultPresentation, "durationMs" | "percentile" | "referencePopulation" | "irt">>;

function percent(value: number | null) {
  return value === null ? "—" : `${Number(value.toFixed(1))}%`;
}

export function IqStandardResult({ locale, presentation, sample = false, notice, samplePdfHref, onDownload, pending }: {
  locale: DisplayLocale; presentation: StandardPresentation; sample?: boolean; notice?: ReactNode;
  samplePdfHref?: string; onDownload?: () => Promise<void>; pending?: boolean;
}) {
  const t = iqText(locale);
  const { total, correct, percentCorrect, standardScore, scoreKind, referenceSource, dimensions, blocked } = presentation;
  const title = t("智商测试", "智力測驗（IQ）", "IQ Test");
  const { irt } = presentation;
  const irtNotice = irt?.status === "invalid"
    ? t("本次作答未达到参考分的估算条件，仍可查看答对题数和正确率。建议在安静环境下重测。", "本次作答未達到參考分的估算條件，仍可查看答對題數和答對率。建議在安靜環境下重測。", "This attempt did not meet the criteria for estimating a reference score. Your correct answers and accuracy are available. Consider retaking the test in a quiet setting.")
    : irt?.status === "caution"
      ? t("本次得分接近低分段边界，单次估算波动较大，建议复测确认。", "本次得分接近低分段邊界，單次估算波動較大，建議複測確認。", "This result is near the lower end of the scale and may vary. Consider retaking the test.")
      : irt?.status === "unavailable"
        ? t("暂无法估算参考分。", "暫時無法估算參考分。", "The reference score is currently unavailable.")
        : null;
  const rawOnly = total === 52 && standardScore === null;
  const complete = total === 40 || total === 52;
  const form = total === null ? "—" : t(`${complete ? "完整测试 · " : ""}${total} 题`, `${complete ? "完整測驗 · " : ""}${total} 題`, `${complete ? "Complete · " : ""}${total} questions`);
  const mixed52Beta = total === 52 && scoreKind === "beta_reference";
  const modelName = mixed52Beta
    ? "Mixed 52 Beta v1"
    : (referenceSource?.includes("merged40_proportional") || (total === 40 && scoreKind === "beta_reference"))
    ? t("混合 40 题 Beta v1", "混合 40 題 Beta v1", "Mixed 40 Beta v1")
    : referenceSource?.includes("owner30_design") || (total === 30 && scoreKind === "beta_reference")
      ? t("原创 30 题 Beta v1", "原創 30 題 Beta v1", "Original 30 Beta v1")
      : referenceSource ?? "—";
  const beta = scoreKind === "beta_reference";
  const rows: ReasoningRow[] = questionTypes.flatMap(([code, zh, tw, en, detail]) => {
    const result = dimensions.find((dimension) => dimension.code === code);
    if (code === "VRB" && total !== 52 && !result) return [];
    return [{ code, label: t(zh, tw, en), detail: t(zh, tw, detail), correct: result?.correct ?? null, total: result?.total ?? null, accuracy: result?.percentCorrect ?? null }];
  });
  const formLabel = t("题本", "題本", "Test");
  const creditLabel = t("答题正确率", "答對率", "Answer accuracy");
  const correctLabel = t("答对题数", "答對題數", "Correct answers");
  const modelLabel = irt ? t("计分模型", "計分模型", "Scoring model") : mixed52Beta ? "Reference curve" : t("参考曲线", "參考曲線", "Reference curve");
  const scoreLabel = irt ? t("模型估算参考分", "模型估算參考分", "Model-estimated reference score") : t("费马参考量尺上的 IQ 分数", "費馬參考量尺上的 IQ 分數", "IQ score on the FermatMind reference scale");
  const correctCount = correct !== null && total !== null ? `${correct}/${total}` : "—";
  const accuracy = percent(percentCorrect);
  const summary = sample ? [title, `${formLabel} · ${form}`, `${rawOnly ? correctLabel : scoreLabel} · ${rawOnly ? correctCount : irt?.label ?? standardScore ?? "—"}`,
    ...(!rawOnly && total === 52 ? [`${correctLabel} · ${correctCount}`] : []),
    `${creditLabel} · ${accuracy}`, ...rows.filter(row => row.accuracy !== null).map(row => `${row.label} · ${row.correct}/${row.total} · ${percent(row.accuracy)}`)].join("\n") : undefined;
  const durationMs = presentation.durationMs;
  const elapsed = durationMs ? new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(durationMs / 60_000) : null;
  const scoringNotes = [
    correct !== null ? t(`答对 ${correctCount} 题，正确率为 ${accuracy}。`, `答對 ${correctCount} 題，答對率為 ${accuracy}。`, `${correctCount} correct, for ${accuracy} accuracy.`) : null,
    total === 52
      ? t("每题答对计 1 分。正确率等于答对题数除以总题数。", "每題答對計 1 分。答對率等於答對題數除以總題數。", "Each correct answer earns one point. Accuracy is the number correct divided by the number of questions.")
      : t("正确率等于答对题数除以总题数。", "答對率等於答對題數除以總題數。", "Accuracy is the number correct divided by the number of questions."),
    standardScore === null ? t("当前结果未提供 IQ 参考分。", "目前結果未提供 IQ 參考分。", "This result does not include an IQ reference score.") : beta
      ? t(`${modelName} 将本次答题表现换算为 ${standardScore} 分。`, `${modelName} 將本次作答表現換算為 ${standardScore} 分。`, `${modelName} maps this performance to a score of ${standardScore}.`)
      : t("参考分来自本题本的计分模型。", "參考分來自本題本的計分模型。", "The reference score comes from the scoring model for this form."),
    total === 52 && beta ? t("该分数采用本题本的 Beta 设计量尺，尚未经人群常模校准。", "此分數採用本題本的 Beta 設計量尺，尚未經人群常模校準。", "This score uses the form’s designed Beta scale and has no population norm calibration.") : null,
    t("题型明细仅描述本次作答。", "題型明細僅描述本次作答。", "The breakdown describes the answers given in this attempt."),
  ];

  return <div className="iq-v40" data-testid="iq-result-shell">
    <div className="wrap">
      <section className="intro" aria-labelledby="iq-title">
        <h1 id="iq-title">{title}</h1>
        <div className="reference-copy">
          <ul className="report-meta">
            <li>{t("出品 · ", "出品 · ", "Created by ")}<a href={displayNavigationPath("/about", locale)}><strong>{t("费马测试团队", "費馬測試團隊", "FermatMind team")}</strong></a></li>
            <li>{t("研究与方法", "研究與方法", "Research and methods")} · <strong>{t("费马测试研究院", "費馬測試研究院", "FermatMind Research Institute")}</strong></li>
            {sample && total !== 52 && <li>{t("结果页样张", "結果頁範例", "Sample result preview")}</li>}
          </ul>
          <p className="reference-form">{form}</p>
          {!rawOnly && <h2>{scoreLabel}</h2>}
        </div>
        {notice && <p role="status">{notice}</p>}
        {irtNotice && <p role="status" data-testid="iq-irt-validity">{irtNotice}</p>}
        {rawOnly ? <div className="distribution raw-result">
          <IqAccuracyChart correct={correct} total={52} correctCount={correctCount}
            accuracy={accuracy} correctLabel={correctLabel} accuracyLabel={creditLabel} />
        </div> : <div className="distribution" data-testid="iq-standard-score-module" lang={locale}>
          <ScoreDistribution score={standardScore} scoreLabel={irt?.label} locale={locale === "en" ? "en" : "zh"} displayLocale={locale} showCaption={false} />
          {total === 52 ? <div className="chart-caption">
            <p>{t("IQ 分数 · 均值 100，标准差 15", "IQ 分數 · 平均值 100，標準差 15", "IQ score · mean 100, SD 15")}</p>
            {irt && <p lang={locale}>{t("参考分基于 3PL-IRT 预设参数，尚无人群常模。", "參考分基於 3PL-IRT 預設參數，尚無人群常模。", "The reference score uses preset 3PL-IRT parameters without population norms.")}</p>}
            {irt?.interval && <p lang={locale} data-testid="iq-irt-interval">{t("95% 模型估算区间", "95% 模型估算區間", "95% model interval")} · {irt.interval.join("–")}</p>}
            {mixed52Beta && <p>{t(`曲线展示这套题的参考模型。图中的 ${standardScore} 分来自本${sample ? "样张" : "报告"}的作答记录。`, `曲線呈現這份測驗的參照模型。圖中的 ${standardScore} 分來自本${sample ? "範例" : "報告"}的作答紀錄。`, `The curve shows the reference model for this test. The score of ${standardScore} comes from the answers in this ${sample ? "sample report" : "report"}.`)}</p>}
          </div> : <div className="chart-caption">
            <p>{t("IQ 分数 · 均值 100，标准差 15", "IQ 分數 · 平均值 100，標準差 15", "IQ score · mean 100, SD 15")}</p>
            <p>{blocked ? t("本次结果未完成有效评分。", "本次結果未完成有效評分。", "This attempt could not be scored.")
              : standardScore === null ? scoringNotes[2]
                : beta ? t("曲线展示本题本的设计参考模型。分数依据本次作答生成。", "曲線呈現本題本的設計參考模型。分數依本次作答產生。", "The curve shows the designed reference model for this form. The score comes from the answers in this report.")
                  : t("曲线为参考量尺示意。", "曲線為參考量尺示意。", "Illustrative reference distribution.")}</p>
          </div>}
        </div>}
        <dl className="stats">
          {standardScore === null && !rawOnly && correct !== null
            ? <div data-testid="iq-correct-count"><dt>{correctLabel}</dt><dd>{correctCount}</dd></div>
            : <div><dt>{formLabel}</dt><dd>{form}</dd></div>}
          <div data-testid="iq-accuracy"><dt>{creditLabel}</dt><dd>{accuracy}</dd></div>
          <div lang={mixed52Beta ? "en" : undefined}><dt>{rawOnly ? t("计分规则", "計分規則", "Scoring") : modelLabel}</dt><dd title={referenceSource ?? undefined}>
            {rawOnly ? t("答对一题得 1 分", "答對一題得 1 分", "1 point per correct answer") : modelName}
          </dd></div>
        </dl>
      </section>
      <section className="readout" aria-labelledby="breakdown">
        <h2 id="breakdown">{t("各题型得分", "各題型得分", "Credit by question type")}</h2>
        <ul className="groups">{rows.map(row => <li key={row.code} data-testid={`iq-performance-${row.code.toLowerCase()}`}>
          <span>{row.label}{row.correct !== null && row.total !== null && ` · ${row.correct}/${row.total}`}</span>
          <IqBar value={row.accuracy} /><strong>{percent(row.accuracy)}</strong>
        </li>)}</ul>
      </section>
      <details id="scoring">
        <summary>{t("这个结果是怎么算的？", "這個結果是怎麼算的？", "How this result was calculated")}</summary>
        <div><ul>
          {scoringNotes.filter(Boolean).map(note => <li key={note}>{note}</li>)}
          {elapsed && <li>{t(`用时 ${elapsed} 分钟。`, `用時 ${elapsed} 分鐘。`, `Time taken: ${elapsed} min.`)}</li>}
          {presentation.percentile != null && <li>{beta || irt ? t("模型参考百分位", "模型參考百分位", "Model-reference percentile") : t("参考样本百分位", "參考樣本百分位", "Reference-sample percentile")} · {presentation.percentile.toFixed(2)}%</li>}
          {presentation.referencePopulation && <li>{t("参考样本", "參考樣本", "Reference population")} · {presentation.referencePopulation}</li>}
        </ul></div>
      </details>
      <IqResultShare locale={locale} total={total} summary={summary} samplePdfHref={samplePdfHref} onDownload={onDownload} pending={pending} />
      <IqResultEditorial locale={locale} accuracy={percentCorrect} referenceScore={irt ? null : standardScore}
        benchmark={total === 40 && beta} form={form} rows={rows} sample={sample} total={total} />
    </div>
  </div>;
}
