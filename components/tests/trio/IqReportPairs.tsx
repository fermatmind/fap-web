"use client";

import { iqAnText, type IqAnLocale } from "@/lib/iq/landingAnPreview";
import { useState } from "react";
import type { IqPerformanceDimension } from "@/lib/iq/presentation";
import styles from "./iq-an-landing.module.css";


export function IqReportPairs({ locale, rows }: { locale: IqAnLocale; rows: IqPerformanceDimension[] }) {
  const t = iqAnText(locale);
const names = {
  VSI: t("视觉空间", "Spatial reasoning", "視覺空間"), WMR: t("工作记忆", "Working memory", "工作記憶"), VSPR: t("图形规律", "Visual patterns", "圖形規律"), PLN: t("规划", "Planning", "規劃"), ATN: t("注意力", "Attention", "注意力"),
};
const examples = [
  {
    codes: ["VSI", "WMR"],
    question: t("同样是 75%，表现一样吗？", "How much can one answer change a score of 75%?", "同樣是 75%，表現一樣嗎？"),
    title: t("正确率相同，题量差了一倍", "Same accuracy, twice as many items", "答對率相同，視覺空間的題數是工作記憶的兩倍"),
    body: t("视觉空间题答对 6 道，工作记忆题答对 3 道。两组正确率相同，但工作记忆只有 4 题，少答对一道就会从 75% 降到 50%。单看百分比，容易忽略题量的影响。", "Both scores are 75%, with 6 of 8 spatial questions and 3 of 4 memory questions correct. One more missed memory question would take that score from 75% to 50%, a drop of 25 percentage points.", "視覺空間題答對 6 道，工作記憶題答對 3 道。兩組答對率相同，但工作記憶只有 4 題，少答對一道就會從 75% 降到 50%。單看百分比，容易忽略題量的影響。"),
  },
  {
    codes: ["VSPR", "VSI"],
    question: t("答对得更多，正确率反而更低？", "More right answers but lower accuracy?", "答對得更多，答對率反而更低？"),
    title: t("先看每组一共有多少题", "Check how many questions each group contains", "先看每組一共有多少題"),
    body: t("图形规律答对 10 道，比视觉空间多答对 4 道，但总题数也多了 6 道。比较这两组时，先用各自的题量算出正确率，再回想找规律和转图形时分别卡在哪一步。", "The sample shows four more correct answers on visual patterns than on spatial reasoning. But there were six more questions, too. Getting 10 out of 14 right gives 71.4%, below the 75% for 6 out of 8.", "圖形規律答對 10 題，比視覺空間多答對 4 題。不過，兩組的總題數分別是 14 題和 8 題。換算後，圖形規律的答對率是 71.4%，低於視覺空間的 75%。"),
  },
  {
    codes: ["PLN", "ATN"],
    question: t("正确率相差一倍，能力也差一倍吗？", "Does twice the accuracy mean twice the ability?", "答對率相差一倍，能力也差一倍嗎？"),
    title: t("两组各有 3 题，实际只差一道", "Three questions each, one answer apart", "兩組各有 3 題，實際只差一道"),
    body: t("规划题答对 2 道，注意力题答对 1 道。正确率相差一倍，无法据此认定规划能力是注意力的两倍。可以先回想，当时是漏看了条件，还是没来得及逐项核对。", "The sample shows 2 out of 3 correct for planning and 1 out of 3 for attention. One answer doubles the percentage here. It can’t tell you that one ability is twice as strong. Think back to the task. Did you overlook a condition or run out of time to check each step?", "規劃題答對 2 道，注意力題答對 1 道。答對率相差一倍，無法據此認定規劃能力是注意力的兩倍。可以先回想，當時是漏看了條件，還是沒來得及逐項核對。"),
  },
] as const;

  const [selected, setSelected] = useState(0);
  const example = examples[selected];
  return (
    <div className={styles.reportPairs}>
      <div>
        <h3>{t("各题型的正确率怎么比较？", "How should I compare task accuracy?", "各題型的答對率怎麼比較？")}</h3>
        <p>{t("从同一份样张中选一组对照，看看题量怎样影响读数。", "Choose a pair from the same sample to see how item counts affect the comparison.", "選一組題型，看看題數多寡如何影響你對答對率的解讀。")}</p>
        <div role="group" aria-label={t("选择报告对照示例", "Choose a report comparison", "選擇報告對照範例")}>
          {examples.map(({ question, codes }, index) => (
            <article key={question}>
              <button type="button" aria-pressed={index === selected} aria-controls="iq-pair-chart" onClick={() => setSelected(index)}>
                <span>{names[codes[0]]} {t("与", " and ", "與")} {names[codes[1]]}</span>
                <strong>{question}</strong>
              </button>
            </article>
          ))}
        </div>
      </div>
      <figure id="iq-pair-chart" aria-live="polite" aria-atomic="true">
        <figcaption>{t("公开报告样张", "Public sample report", "公開報告範例")}<span>{t("每格 1 题，蓝色为答对数，按数量汇总", "One square per item, grouped by result. Blue means correct.", "每格代表 1 題，藍色表示答對。方格依答對與否分組。")}</span></figcaption>
        {example.codes.map(code => {
          const row = rows.find(item => item.code === code);
          if (!row?.total || row.correct === null || row.percentCorrect === null) return null;
          const { correct, total, percentCorrect } = row;
          return <div key={code} className={styles.pairRow}>
            <div><strong>{names[code]}</strong><span>{t("答对", "Correct answers: ", "答對")} {correct}/{total} {t("题", " questions", "題")}</span><b>{Number(percentCorrect.toFixed(1))}%</b></div>
            <div aria-hidden="true">
              {Array.from({ length: total }, (_, index) => <i key={index} data-filled={index < correct} />)}
            </div>
          </div>;
        })}
        <div className={styles.pairNote}><strong>{example.title}</strong><p>{example.body}</p></div>
      </figure>
    </div>
  );
}
