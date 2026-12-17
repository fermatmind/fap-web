"use client";

import { iqAnText, type IqAnLocale } from "@/lib/iq/landingAnPreview";
import { type PointerEvent, useId, useState } from "react";
import styles from "./iq-an-landing.module.css";

// The visible axis stops at ±3 SD. Tail shares include all mass beyond those limits.
const edges = [55, 80, 90, 110, 120, 130, 145];
// Each question uses the same example score as the chart marker.

const x = (value: number) => (value - 55) * 10;
const density = (value: number) => Math.exp(-0.5 * ((value - 100) / 15) ** 2);
const contours = Array.from({ length: 21 }, (_, i) =>
  Array.from({ length: 91 }, (_, j) => {
    const depth = (1 - i / 21) ** Math.exp(1.2 * Math.sin((j - 45) / 11 - i / 10));
    return (j ? "L" : "M") + j * 10 + " " + (200 - 200 * density(j + 55) * depth).toFixed(2);
  }).join("")
);

// Midpoint integration from the mean, at integer scores only. No user or attempt data.
const percentiles = Array.from({ length: 91 }, (_, i) => {
  const step = (i - 45) / 300;
  let area = 0;
  for (let j = 0; j < 300; j++) area += density(100 + (j + 0.5) * step);
  return (50 + 100 * area * step / (15 * Math.sqrt(2 * Math.PI))).toFixed(1);
});

type Band = { label: string; share: string; meaning: string };

// One score drives the pin, cumulative percentage, highlighted interval and selected card.
// Hovering a card chooses its example. Moving on the plot must preserve the exact score
// within that band. Never snap back on leave or move focus during hover.
export function IqScoreExplorer({ locale, bands }: { locale: IqAnLocale; bands: Band[] }) {
  const t = iqAnText(locale);
const examples = [
  { score: 70, question: t("IQ 70 分意味着什么？", "What does an IQ of 70 mean?", "IQ 70 分代表什麼？") },
  { score: 85, question: t("IQ 85 分算正常吗？", "Is 85 within the typical IQ range?", "IQ 85 分算正常嗎？") },
  { score: 100, question: t("智商多少算平均水平？", "What is an average IQ score?", "智商多少算是平均水準？") },
  { score: 115, question: t("IQ 115 分算高吗？", "Is 115 a high IQ?", "IQ 115 分算高嗎？") },
  { score: 125, question: t("IQ 125 分能排前多少？", "What percentile is an IQ of 125?", "IQ 125 分大約排在前百分之幾？") },
  { score: 130, question: t("IQ 130 分就进前 2% 吗？", "Does IQ 130 put you in the top 2%?", "IQ 130 分就進前 2% 嗎？") },
];
  const [score, setScore] = useState(115);
  const id = useId();
  const index = edges.slice(1, -1).filter(edge => score >= edge).length;
  const active = bands[index];
  const percentile = percentiles[score - 55];

  function followMouse(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || event.buttons !== 0) return;
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const position = Math.max(0, Math.min(1, (event.clientX - left) / width));
    setScore(Math.round(55 + 90 * position));
  }

  return <div className={styles.explorer}>
    <div className={styles.plotPanel}>
      <div data-score-example="" className={styles.readout}>
        <strong>{score}<small> {t("分", "", "分")}</small></strong>
        <div>
          <b>{t("约", "About", "約")} {percentile}{t("% 的分数低于", "% of scores fall below ", "% 的分數低於")} {score} {t("分", "", "分")}</b>
          <p>{t("区间占比", "Band share: ", "區間佔比")} {active.share}{locale === "en" ? ` (${active.label})` : `（${active.label}）`}</p>
        </div>
        <span>{t("移动鼠标或轻触图表和卡片", "Hover or tap the chart or a band", "移動滑鼠或輕觸圖表和卡片")}</span>
      </div>
      <div className={styles.plot} onPointerEnter={followMouse} onPointerMove={followMouse}>
        <svg viewBox="0 0 900 200" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={id+"-fill"} x2="0" y2="1">
              <stop stopColor="#245aff"/><stop offset="1" stopColor="#8353ef"/>
            </linearGradient>
            <clipPath id={id+"-clip"}><path d={contours[0]+"V200H0Z"}/></clipPath>
          </defs>
          <g clipPath={`url(#${id}-clip)`}>
            <rect width="900" height="200" fill="#eef2ff"/>
            <rect x={x(edges[index])} width={x(edges[index+1])-x(edges[index])} height="200" fill={`url(#${id}-fill)`}/>
            {contours.map((d,i) => <path key={i} d={d} fill="none" stroke="#4165ff" opacity={i ? .42 : 1} vectorEffect="non-scaling-stroke"/>)}
            {edges.map(n => <path key={n} d={`M${x(n)} 0v200`} stroke="white" strokeWidth="2"/>)}
          </g>
        </svg>
        {[55,70,80,90,100,110,120,130,145].map(n => <span key={n} className={styles.scaleTick} style={{left:x(n)/9+"%"}}>{n}</span>)}
        <div aria-hidden="true" className={styles.pin} style={{left:x(score)/9+"%",height:density(score)*100+"%"}}><b>{score}</b></div>
        <input type="range" min="55" max="145" step="1" value={score}
          aria-label={t("理论分布中的 IQ 示例分数", "Example IQ score on a normal distribution", "理論分布中的 IQ 範例分數")}
          aria-valuetext={t(`${score} 分，约 ${percentile}% 的分数低于此值，所在区间占 ${active.share}`, `IQ ${score}, about ${percentile}% below, band share ${active.share}`, `${score} 分，約 ${percentile}% 的分數低於此值，所在區間佔 ${active.share}`)}
          onChange={event => setScore(event.currentTarget.valueAsNumber)} />
      </div>
    </div>
    <dl className={styles.bandCards}>
      {bands.map(({label,share,meaning},i) => (
        <div key={label} data-selected={i === index || undefined}
          onPointerEnter={event => {
            if (event.pointerType === "mouse" && event.buttons === 0) setScore(examples[i].score);
          }}>
          <dt><button type="button" aria-pressed={i === index}
            aria-label={t(`${label}，查看 ${examples[i].score} 分示例`, `${label}, show IQ ${examples[i].score}`, `${label}，檢視 ${examples[i].score} 分示例`)}
            onClick={() => setScore(examples[i].score)}>{label}</button></dt>
          <dd>{share}</dd>
          <dd><strong>{examples[i].question}</strong>{meaning}</dd>
        </div>
      ))}
    </dl>
  </div>;
}
