import { ChangeGuide } from "../../master/ChangeGuide";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { samples } from "@/components/disc60/samples";
import type { DiscChapter, DiscFlagshipContent } from "@/content/tests/flagship/schema";
import { contextGuide } from "@/content/tests/flagship/disc/contextGuide";
import base from "../../holland-flagship.module.css";
import s from "./disc-retest.module.css";

const axes = ["D", "I", "S", "C"] as const;
const colors = ["#ffc779", "#8fe2c8"];
const x = (value: number) => 108 + value * 3.46;

export function DiscRetest({ chapter, locale }: { chapter: DiscChapter; locale: DiscFlagshipContent["locale"] }) {
  const comparison = chapter.blocks.find(b => b.type === "contextComparison");
  const link = chapter.blocks.find(b => b.type === "links")?.items[0];
  const tips = chapter.blocks.find(b => b.type === "cards");
  if (!comparison || !link || tips?.items.length !== 2) throw new Error("Incomplete DISC context chapter");
  const t = contextGuide[locale];
  const space = locale === "en" ? " " : "";
  const profiles = comparison.items.map(item => ({ ...item, scores: samples[item.sample].scores_100 }));

  const plot = <figure className={base.zhScoringPlot} data-flagship-chart="context">
      <div className={base.zhScoringFormula}><p>{t.chart}</p></div>
      <div className={s.legend}>
        {profiles.map(({ sample, title, text }, i) => <div key={sample} data-disc-example={sample}>
          <strong><i style={{ backgroundColor: colors[i] }}/>{title}</strong>
          <span>{text}</span>
        </div>)}
      </div>
      <svg viewBox="0 0 526 287" role="img" aria-labelledby="disc-context-chart" aria-describedby="disc-context-caption">
        <title id="disc-context-chart">{profiles.map(({title, scores}) =>
          title+" · "+axes.map((axis,i) => axis+" "+t.axes[i]+" "+scores[axis].toFixed(1)).join(", ")
        ).join(" / ")}</title>
        {[0,25,50,75,100].map(tick => <g key={tick}>
          <line className={base.zhScoringGridLine} x1={x(tick)} x2={x(tick)} y1="10" y2="251"/>
          <text x={x(tick)} y="276" textAnchor="middle">{tick}</text>
        </g>)}
        {axes.map((axis,i) => <g key={axis} transform={`translate(0 ${38+i*61})`}>
          <text x="1" y="6">{axis}</text>
          <text x="23" y="6" className={s.name}>{t.axes[i]}</text>
          {profiles.map(({sample, scores}, j) => {
            const value = scores[axis];
            return <g key={sample} transform={`translate(0 ${j===0?-11:11})`}>
              <path d={`M108 0H${x(value)}`} stroke={colors[j]} strokeWidth="5" strokeLinecap="round"/>
              <circle cx={x(value)} cy="0" r="5" fill={colors[j]} stroke="#123c31" strokeWidth="1.5"/>
              <text x="521" y={locale!=="zh" ? (j===0 ? 1 : 9) : 5} textAnchor="end" style={{fill:colors[j],fontWeight:650}}>{value.toFixed(1)}</text>
            </g>;
          })}
        </g>)}
      </svg>
      <figcaption id="disc-context-caption">{t.caption} <a href="#questionnaire-method">{t.examples}</a></figcaption>
    </figure>;
  const retest = locale==="zh-TW" ? {
    comparison: "籌備時 D 最高，驗收時 C 最高。兩份答卷的 I 都是 63.3 分，S 也都是 46.7 分。看完最高分，再看看",
    gaps: "其他三項各差幾分",
    caption: "另舉一例，D 相差 5 分代表什麼？",
    rows: [["第一次・原始分數 65","83.3 分"],["第二次・原始分數 62","78.3 分"],["15 題合計","原始分數少了 3 分"],["一種可能的情況","有三題計分後各少 1 分"]],
    note: "兩次都用同一版 60 題試算。舊版 24 題統計二選一的次數，無法直接和這裡的頻率分數相減。",
    advice: "等你能舉出幾次類似的經驗，再測會更有參考價值。",
    meeting: "回想幾次都由你主持的會議。沒有人接手任務時，你會直接指派負責人，還是先問大家的意見？",
  } : locale==="en" ? {
    comparison: "D leads in planning and C in review, but both profiles score 63.3 on I and 46.7 on S. After you find the highest score, ",
    gaps: "compare it with the other three",
    caption: "A separate example: why did D drop five points?",
    rows: [["First raw total of 65","83.3"],["Second raw total of 62","78.3"],["Change across 15 items","3 fewer raw points"],["One possible explanation","Three items scored one point lower each"]],
    note: "Both totals come from the 60-item version. The older 24-item test counted choices between pairs. You can’t subtract those counts from frequency scores.",
    advice: "Retest once you have several similar experiences to compare.",
    meeting: "Think of meetings you chaired. When nobody volunteered for a task, did you assign it yourself or ask the team for ideas first?",
  } : null;
  return <div className={s.body}>
    <ChangeGuide intro={<><strong>{t.answer}</strong>{space}{chapter.lead}</>} chart={plot} examples={[
      [t.caution,retest ? <>{retest.comparison}<a href="#questionnaire-reading-scope">{retest.gaps}<ArrowUpRight size={15} className="inline" aria-hidden/></a>{locale==="en" ? "." : "。"}</> : <>两份答卷分别由 D 和 C 领先，I 却都是 63.3 分，S 也同为 46.7 分。看完首位字母，再看<a href="#questionnaire-reading-scope">另外三项和它差多少<ArrowUpRight size={15} className="inline" aria-hidden/></a>。</>],
      [t.role,t.meeting],
    ]} question={t.when} caption={retest?.caption ?? "另举一例，D 相差 5 分意味着什么？"} rows={retest ? retest.rows.map(([a,b])=>[a,b]) : [
      ["第一次 · 原始分 65","83.3 分"],["第二次 · 原始分 62","78.3 分"],["15 题合计变化","少了 3 个原始分"],["一种可能的答法","三道题计分后各少 1 分"],
    ]} note={retest?.note ?? <>这里用同一版 60 题试算。旧版 24 题统计二选一的次数，不能与这里的频率分直接相减。</>}>
      <p>{retest ? <><strong>{retest.advice}</strong>{space}{retest.meeting}</> : <><strong>当你能举出几次可比的经历时，复测更有参考价值。</strong>同样由你主持，任务无人认领时，你是先指定负责人，还是先问大家的意见？</>}</p>
      <p><a href="https://pubmed.ncbi.nlm.nih.gov/11414368/">{t.paper}<ArrowUpRight size={15} className="inline" aria-hidden/></a>{space}{t.finding}</p>
      <ul className={base.zhEditorialChecks}>
        {t.checks.map((check,i)=><li key={check}><Check size={17} aria-hidden/><span>{check}
          {i===3 && <> <Link prefetch={false} href={link.href}>{link.label}<ArrowUpRight size={15} aria-hidden/></Link></>}
        </span></li>)}
      </ul>
    </ChangeGuide>
  </div>;
}
