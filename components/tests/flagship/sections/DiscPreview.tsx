"use client";

import { DiscRoundtable } from "./DiscRoundtable";
import { useState } from "react";
import type { DiscExample, DiscFlagshipContent, Three } from "@/content/tests/flagship/schema";
import { samples } from "@/components/disc60/samples";
import s from "./flagship-visuals.module.css";

const keys = ["D","I","S","C"] as const;
const labels = {
  zh: ["推进处理","表达带动","稳定支持","规范核对"],
  "zh-TW": ["推進處理","表達帶動","穩定支持","規範核對"],
  en: ["Drive","Influence","Steadiness","Precision"],
};

export function DiscPreview({ locale, preview, items }: Pick<DiscFlagshipContent, "locale" | "preview"> & { items: Three<DiscExample> }) {
  const [report, setReport] = useState(false);
  const [selected, select] = useState(1);
  const t = (zh:string,en:string,tw:string) => locale==="zh"?zh:locale==="en"?en:tw;
  const item = items[selected];
  const sample = samples[item.sample];
  const scores = sample.scores_100;
  const top = Math.max(...Object.values(scores));
  const near = sample.interpretation_leaders;
  const gap = top - [...Object.values(scores)].sort((a,b)=>b-a)[1];
  const x = (v:number) => 103 + v*2.52;
  const gold="#ffca85", mint="#65d9b7", fog="#a1c7bc";
  const limit = top - 6.25;
  return <div className={s.discProfile} data-view={report?"report":"scene"} data-disc-preview id="scored-report-example" role="group" aria-label={report ? preview.title : t("团队协作情境","Team scenario","團隊合作情境")}>
    {!report ? <DiscRoundtable scores={scores} locale={locale} onReport={()=>setReport(true)} /> : <>
    <button className={s.backScene} type="button" onClick={()=>setReport(false)}>← {t("回到协作现场","Back to the meeting","回到合作現場")}</button>
    <div role="group" aria-label={preview.title} className={s.discTabs}>
      {preview.tabs.map((label, i) => <button type="button" key={label}
        aria-pressed={selected === i} onClick={() => select(i)}>{label}</button>)}
    </div>
    <div aria-live="polite" data-disc-example={item.sample}>
      <div className={s.discReadout}>
        <div>{t("最高项","Highest","最高項")} · D<b>{top.toFixed(1)}</b></div>
        <div>{t("前两项分差","Top two gap","前兩項分差")}<b>{gap.toFixed(1)}</b></div>
        <span>{t("模拟作答","Example","模擬作答")}<strong>{near.join(" / ")}</strong></span>
      </div>
      <svg viewBox="0 0 406 242" role="img" aria-label={keys.map((k,i)=>labels[locale][i]+" "+scores[k].toFixed(1)).join(", ")}>
        <rect x={x(limit)} y="26" width={x(top)-x(limit)} height="149" fill={gold} opacity=".12"/>
        <path d={`M${x(limit)} 24V178`} stroke={gold} strokeDasharray="2 4" opacity=".75"/>
        <text x={x(top)} y="15" textAnchor="end" fill={gold} fontSize="12">{t("近分带","Top band","近分帶")} · 6.25</text>
        {[0,25,50,75,100].map(n=><g key={n}><path d={`M${x(n)} 26V175`} stroke="#c6e0d7" opacity=".12"/><text x={x(n)} y="196" fontSize="12" textAnchor="middle" fill={fog}>{n}</text></g>)}
        {keys.map((k,i)=>{
          const y=44+i*38, active=near.includes(k), color=i===0?gold:active?mint:fog;
          return <g key={k} fontSize="14" fontWeight={active?650:400}>
            <text x="0" y={y+5} fill={active?"#fff":fog}>{k}  {labels[locale][i]}</text>
            <path d={`M103 ${y}H355`} stroke={fog} opacity=".45"/>
            <path d={`M103 ${y}H${x(scores[k])}`} stroke={color} strokeWidth={active?4:2} strokeLinecap="round" opacity={active ? .86 : .45}/>
            <circle cx={x(scores[k])} cy={y} r={active?6:4.5} fill={color} stroke="#163d35" strokeWidth="1.6"/>
            <text x="405" y={y+5} textAnchor="end" fill={color}>{scores[k].toFixed(1)}</text>
          </g>;
        })}
        <path d="M0 211H406" stroke={fog} opacity=".24"/>
        <text y="237" fontSize="14" fill="#fffbef" fontWeight="600">{item.title}</text>
      </svg>
      <p>{item.text}</p>
      <footer><span>{t("行为频率分 · 非人群百分位","Frequency scores, not percentiles","行為頻率分數 · 非人口百分等級")}</span>
        <a href="#disc-examples">{t("看拆解","Details","看解析")} ↓</a></footer>
    </div>
    </>}
  </div>;
}
