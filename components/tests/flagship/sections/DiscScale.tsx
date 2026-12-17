"use client";

import { useState } from "react";
import { scoringGuide } from "@/content/tests/flagship/disc/scoringGuide";
import type { DisplayLocale } from "@/lib/i18n/locales";
import base from "../../holland-flagship.module.css";
import s from "./disc-scale.module.css";

const x = (n:number) => 54 + 396 * (n-15)/60;
const y = (n:number) => 184 - 1.52*n;

export function DiscScale({locale, initial}: {locale: DisplayLocale; initial: number}) {
  const [raw, setRaw] = useState(initial);
  const t = scoringGuide[locale];
  const value = (raw-15)*100/60;
  const right = raw < 40;
  const point = raw + " → " + value.toFixed(1);
  return <figure className={base.zhScoringPlot+" "+s.scale} data-linear-scale="">
    <div className={base.zhScoringFormula}>
      <p>{t.formula}</p>
      <p className={base.formula}>(R − 15) ÷ 60 × 100</p>
      <output htmlFor="disc-score-input">{t.raw} {raw}　→　{t.score} {value.toFixed(1)}</output>
    </div>
    <svg viewBox={locale==="zh" ? "0 0 490 230" : "0 -10 490 240"} role="img" aria-label={t.graph+" "+point}>
      {[0,25,50,75,100].map(tick => <g key={tick}>
        <line className={base.zhScoringGridLine} x1="54" x2="450" y1={y(tick)} y2={y(tick)}/>
        <text x="42" y={y(tick)+6} textAnchor="end">{tick}</text>
      </g>)}
      {[15,30,45,60,75].map(tick => <g key={tick}>
        <line className={base.zhScoringGridLine} x1={x(tick)} x2={x(tick)} y1="32" y2="184"/>
        <text x={x(tick)} y="210" textAnchor="middle">{tick}</text>
      </g>)}
      <path className={base.zhScoringArea} d="M54 184 L450 32 L450 184 Z"/>
      <path className={base.zhScoringDiagonal} d="M54 184 L450 32"/>
      <path className={base.zhScoringMarkerGuide} d={`M54 ${y(value)} H${x(raw)} V184`}/>
      <circle className={base.zhScoringDot} cx={x(raw)} cy={y(value)} r="6"/>
      <text className={base.zhScoringPlotValue} x={x(raw)+(right?14:-14)} y={right ? y(value)-60 : y(value)-12} textAnchor={right?"start":"end"}>{point}</text>
    </svg>
    <div className={s.controls}>
      <label htmlFor="disc-score-input">{t.raw} {raw}</label>
      <input id="disc-score-input" type="range" min={15} max={75} step={1} value={raw}
        aria-valuetext={point} onChange={event => setRaw(event.currentTarget.valueAsNumber)}/>
      <button type="button" onClick={() => setRaw(initial)}>{t.reset}</button>
    </div>
    <figcaption>{t.graph} {t.captionLinear}</figcaption>
  </figure>;
}
