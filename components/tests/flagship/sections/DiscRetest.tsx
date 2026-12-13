import Link from "next/link";
import { ArrowUpRight, Check, Info } from "lucide-react";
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

  return <div className={base.zhEditorialBody + " " + s.body}>
    <p><strong>{t.answer}</strong>{space}{chapter.lead}</p>
    <p>{t.intro}</p>
    <figure className={base.zhScoringPlot} data-flagship-chart="context">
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
              <text x="521" y="5" textAnchor="end" style={{fill:colors[j],fontWeight:650}}>{value.toFixed(1)}</text>
            </g>;
          })}
        </g>)}
      </svg>
      <figcaption id="disc-context-caption">{t.caption} <a href="#questionnaire-method">{t.examples}</a></figcaption>
    </figure>
    <aside className={base.zhEditorialCallout}>
      <h4><Info size={19} aria-hidden/>{t.caution}</h4>
      <p>{t.explanation}</p>
      <ul className={base.zhCalloutLinks}><li><a href="#questionnaire-reading-scope">{t.scope}<ArrowUpRight size={15} aria-hidden/></a></li></ul>
    </aside>
    <h3>{t.role}</h3><p>{t.meeting}</p>
    <h3>{t.research}</h3>
    <p><a className={base.zhInlineLink} href="https://pubmed.ncbi.nlm.nih.gov/11414368/">{t.paper}</a>{space}{t.finding}</p>
    <h3>{t.retest}</h3><p>{t.reason}</p>
    <div className={base.zhEditorialCards}>
      {tips.items.map(({title, text}) => <article key={title}><h4>{title}</h4><p>{text}</p></article>)}
    </div>
    <h3>{t.when}</h3><p>{t.action}</p>
    <ul className={base.zhEditorialChecks}>
      {t.checks.map((check,i) => <li key={check}><Check size={17} aria-hidden/><span>{check}
        {i===3 && <> <Link className={base.zhInlineLink} prefetch={false} href={link.href}>{link.label}<ArrowUpRight size={15} aria-hidden/></Link></>}
      </span></li>)}
    </ul>
  </div>;
}
