import { DiscDimensions } from "./DiscDimensions";
import { EvidenceTimelineFigure } from "./MeasurementSections";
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

export function StepRuler() {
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

export function DiscBlocks({ block, locale }: { block: DiscBlock; locale: DisplayLocale; sample: FlagshipLink }) {
  switch (block.type) {
    case "discDimensions": return <DiscDimensions block={block} locale={locale}/>;
    case "timeline": return <div className={s.discBasics}><EvidenceTimelineFigure data={block}/></div>;
    case "profilePreview": {
      const scores = samples["tied-d-i"].scores_100;
      const axes = ["D", "I", "S", "C"] as const;
      const copy = locale === "en"
        ? { names: ["Drive", "Influence", "Steadiness", "Careful checking"], sample: "Sample · 60 items", gap: "D / I gap" }
        : locale === "zh-TW"
          ? { names: ["推進處理", "表達帶動", "穩定支援", "規範核對"], sample: "模擬作答 · 60 題", gap: "D 與 I 的分差" }
          : { names: ["推进处理", "表达带动", "稳定支持", "规范核对"], sample: "模拟作答 · 60 题", gap: "D 与 I 的分差" };
      return (
        <figure className={s.discReport} data-flagship-chart="profile" data-disc-example="tied-d-i">
          <figcaption>{block.title}<small>{copy.sample}</small></figcaption>
          <svg viewBox={locale==="en" ? "0 0 420 268" : "0 0 420 250"} role="img" aria-label={axes.map((axis,i) => axis+" "+copy.names[i]+" "+scores[axis].toFixed(1)).join(", ")}>
            {[0,25,50,75,100].map(tick => <g key={tick} transform={`translate(0 ${186-tick*1.6})`}>
              <path d="M37 0H415" stroke="currentColor" opacity={tick ? .16 : .45} strokeDasharray={tick ? "3 4" : undefined}/>
              <text x="29" y="5" fontSize="13" textAnchor="end" fill="#b7d1c9">{tick}</text>
            </g>)}
            {axes.map((axis,i) => {
              const height = scores[axis]*1.6;
              return <g key={axis} transform={`translate(${84+i*94} 186)`} textAnchor="middle" fill={["#ffc587","#74d9c1","#a8c7c1","#a8c7c1"][i]}>
                <rect x="-23" y={-height} width="46" height={height} fillOpacity=".17"/>
                <rect x="-23" y={-height} width="46" height="4"/>
                <text y={-height-9} fontSize="21" fontWeight="650">{scores[axis].toFixed(1)}</text>
                <text y={locale==="zh" ? 26 : 22} fontFamily="Georgia,serif" fontSize="22" fontWeight="bold">{axis}</text>
                <text y={locale==="zh" ? 47 : 51} fill="#e3efe9" fontSize="14">{locale==="zh" ? copy.names[i] : copy.names[i].split(" ").map((word,j) => <tspan key={word} x="0" dy={j ? 17 : 0}>{j ? " " : ""}{word}</tspan>)}</text>
              </g>;
            })}
          </svg>
          <div className={s.discDelta}>
            <span>{copy.gap}<b>{(scores.D-scores.I).toFixed(1)}</b></span>
            <p>{block.caption}</p>
          </div>
        </figure>
      );
    }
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
