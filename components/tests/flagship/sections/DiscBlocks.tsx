import { Check } from "lucide-react";
import type { DiscBlock, DiscExample, FlagshipLink } from "@/content/tests/flagship/schema";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { DiscBars } from "@/components/disc60/DiscBars";
import { samples } from "@/components/disc60/samples";
import { FlagshipTextLink } from "../FlagshipHero";
import { Plot } from "./EditorialSvg";
import s from "./flagship-visuals.module.css";
import local from "@/components/tests/career94-rebuild.module.css";

export function ExampleChart({ item, locale }: { item: DiscExample; locale: DisplayLocale }) {
  return <figure className={s.discExample} data-flagship-chart="profile" data-disc-example={item.sample}>
    <figcaption>{item.title}</figcaption>
    <DiscBars locale={locale} scores={samples[item.sample].scores_100} />
    <p>{item.text}</p>
  </figure>;
}

function StepRuler() {
  // Detail of the first six score steps only. The continuous cut lies between steps 3 and 4.
  return <Plot width={300} height={97}>
    <path d="M18 49H282" stroke="#64746e" strokeWidth="2"/>
    <path d="M18 49H183" stroke="#144235" strokeWidth="6"/>
    <path d="M183 28V64" stroke="#c28522" strokeWidth="2" strokeDasharray="4 2"/>
    <rect x="158" y="3" width="50" height="23" rx="10" fill="#fdf6e7" stroke="#c28522"/>
    <text x="183" y="19" textAnchor="middle" className={s.em}>6.25</text>
    {[0, 1, 2, 3, 4, 5, 6].map(n => <g key={n} transform={`translate(${18 + 44*n} 49)`}>
      {n <= 3 ? <circle r="5" fill="white" stroke="#144235" strokeWidth="2"/> :
        <rect x="-4" y="-4" width="8" height="8" fill="#64746e"/>}
      <text y="29" textAnchor="middle">{Number((n*100/60).toFixed(2))}</text>
    </g>)}
  </Plot>;
}

function Connector() {
  return <svg width="22" height="26" viewBox="0 0 22 26" aria-hidden="true">
    <path d="M11 3v18m-6-6 6 6 6-6" fill="none" stroke="#64746e" strokeWidth="1.6" />
  </svg>;
}

export function DiscBlocks({ block, locale, sample }: { block: DiscBlock; locale: DisplayLocale; sample: FlagshipLink }) {
  switch (block.type) {
    case "profilePreview": return <div className={s.discSpread}>
      <ul>{block.checklist.map(text => <li key={text}><Check aria-hidden size={24}/>{text}</li>)}</ul>
      <div className={s.discSheet}>
        <ExampleChart locale={locale} item={{ sample: "tied-d-i", title: block.title, text: block.caption }}/>
        <FlagshipTextLink item={sample}/>
      </div>
    </div>;
    case "profileCases":
    case "contextComparison": return <div className={s.discCases} data-count={block.items.length}>
      {block.items.map(item => <ExampleChart key={item.sample} item={item} locale={locale}/>)}
    </div>;
    case "transformScore": return <figure className={s.panel} data-flagship-chart="transform">
      <ol className={s.discFlow}>{block.steps.map(({ label, text }, i) => <li key={label}>
        <strong>{label}</strong>
        <Plot height={52}>
          <path d="M100 24h56l-8-6m8 6-8 6" fill="none" stroke="#64746e" strokeWidth="2" />
          {([["2","6 − 2 = 4"],["15 × (1–5)","15–75"],["65","83.3"]] as const)[i].map((value,k) =>
            <g key={value} data-pill={k === 1 ? "teal" : "amber"}>
              <rect x={k ? 163 : 3} y="8" width="90" height="32" rx="16"/>
              <text x={k ? 208 : 48} y="29" textAnchor="middle">{value}</text>
            </g>)}
        </Plot>
        <span>{text}</span>
      </li>)}</ol>
      <figcaption className={s.discSum}>{block.result}</figcaption>
    </figure>;
    case "stepRuler": return <figure className={s.panel} data-flagship-chart="step-ruler">
      <figcaption>{block.title}</figcaption>
      <div className={s.rulerPlot}><StepRuler /></div>
      <ul className={s.discLegend}><li>○ {block.inside}</li><li>■ {block.outside}</li></ul>
      <p>{block.caption}</p>
    </figure>;
    case "evidenceScope": return <div className={local.grid} data-columns="2">
      {block.items.map(item => <figure key={item.title} className={s.panel} data-flagship-chart="evidence-scope">
        <figcaption>{item.title}</figcaption>
        <div className={s.discEvidence}>
          <strong>{item.sample}</strong><Connector/><span>{item.contrast}</span><Connector/><strong>{item.finding}</strong>
        </div>
        <p>{item.limit}</p>
        <FlagshipTextLink item={item.source}/>
      </figure>)}
    </div>;
    case "readingList": return <details className={local.note} id="questionnaire-references">
      <summary>{block.title}</summary>
      <ol>{block.references.map((item,i) => <li key={item.href} id={`disc-reference-${i+1}`}>
        <FlagshipTextLink item={item} className={local.cardLink}/>
      </li>)}</ol>
    </details>;
  }
}
