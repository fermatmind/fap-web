import { ArrowRight } from "lucide-react";
import { samples } from "@/components/disc60/samples";
import type { DiscChapter, DiscFlagshipContent } from "@/content/tests/flagship/schema";
import { scoringGuide } from "@/content/tests/flagship/disc/scoringGuide";
import { HollandScrollRegion } from "../../HollandScrollRegion";
import base from "../../holland-flagship.module.css";
import { DiscScale } from "./DiscScale";

const targets = ["#take-test", "#disc-raw", "#disc-linear"];
const sample = samples["tied-d-i"];

export function DiscScoring({chapter, locale}: {chapter: DiscChapter; locale: DiscFlagshipContent["locale"]}) {
  const block = chapter.blocks.find(b => b.type === "transformScore");
  if (!block) throw new Error("Missing DISC score steps");
  const t = scoringGuide[locale];
  const example = locale === "en" ? "Follow the D / I example in chapter 05" : locale === "zh-TW" ? "對照第 05 章的 D / I 模擬答卷" : "对照第 05 章的 D / I 模拟答卷";
  return <div className={base.zhScoringMethod}>
    <p>{chapter.lead} <a className={base.zhInlineLink} href="#disc-examples">{example}</a></p>
    <section>
      <h3>{t.steps}</h3>
      <ol className={base.zhScoringSteps}>
        {block.steps.map(({label, text},i) => <li key={label}>
          <a href={targets[i]}>
            <span className={base.zhScoringStepBadge} aria-hidden>{i+1}</span>
            <div><h4>{label}</h4><p>{text}</p><span className={base.zhScoringStepLink}>{t.links[i]}<ArrowRight size={15} aria-hidden/></span></div>
          </a>
        </li>)}
      </ol>
    </section>
    <section id="disc-raw">
      <h3>{t.rawTitle}</h3>
      <p>{t.rawIntro}</p>
      <figure className={base.zhScoringPlot} data-flagship-chart="transform">
        <div className={base.zhScoringFormula}>
          <p>{t.rawLabel}</p><p className={base.formula}>{block.result}</p><p>{t.rawDetail}</p>
        </div>
        <svg viewBox="0 0 490 178" role="img" aria-label={block.result}>
          {[1,2,3,4,5].map(n => <text key={n} x="18" y={151-24*n} textAnchor="middle">{n}</text>)}
          {Array.from({length:15}, (_, i) => <g key={i} transform={`translate(${32+29*i+(i>=10?12:0)} 0)`}>
            {[1,2,3,4,5].map(n => <rect key={n} x="0" y={135-24*n} width="24" height="20" rx="3"
              fill={i>=10?"#ffe0af":n===5?"#ffffff16":"#bce1ca"}/>)}
          </g>)}
          <path className={base.zhScoringGridLine} d="M32 140H317M334 140H474"/>
          <text x="174" y="163" textAnchor="middle">10 × 4 = 40</text>
          <text x="404" y="163" className={base.zhScoringPlotValue} textAnchor="middle">5 × 5 = 25</text>
        </svg>
        <figcaption>{t.rawCaption}</figcaption>
      </figure>
    </section>
    <section className={base.zhScoringTableSection} id="disc-score-examples">
      <h3>{t.tableTitle}</h3>
      <p>{t.tableIntro}</p>
      <HollandScrollRegion labelId="disc-score-caption" locale={locale} kind="table">
        <table className={base.zhScoringTable}>
          <caption id="disc-score-caption">{t.caption}</caption>
          <thead><tr>{t.columns.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
          <tbody>{(["D","I","S","C"] as const).map((axis,i) => {
            const raw = sample.raw_sums[axis];
            const score = sample.scores_100[axis].toFixed(1);
            return <tr key={axis}><th scope="row">{axis} · {t.dimensions[i]}</th><td>{score}</td>
              <td>({raw} − 15) ÷ 60 × 100 {Number.isInteger(sample.scores_100[axis]) ? "=" : "≈"} {score}</td></tr>;
          })}</tbody>
        </table>
      </HollandScrollRegion>
    </section>
    <section id="disc-linear">
      <h3>{t.linearTitle}</h3><p>{t.linearIntro}</p>
      <DiscScale locale={locale} initial={sample.raw_sums.D}/>
    </section>
  </div>;
}
