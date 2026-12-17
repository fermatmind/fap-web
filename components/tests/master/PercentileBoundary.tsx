"use client";
import {useState} from "react";
import s from "./accuracy.module.css";

export function PercentileBoundary({locale}:{locale:string}){
  const tw=locale==="zh-TW", en=locale==="en";
  const [value,setValue]=useState(en?28:30);
  return <figure className={s.chart}>
    <strong>{en?"Extraversion · Percentiles 28 to 32":tw?"外向性 · 放大看第 28 到第 32 百分等級":"外向性 · 参考百分位局部放大"}</strong>
    <div className={s.boundary} role="group" aria-label={en?"Select a percentile from 28 to 32":tw?"選擇第 28 到第 32 百分等級":"选择第 28 到第 32 百分位"}>
      {[28,29,30,31,32].map(n=><button key={n} type="button" aria-pressed={n===value} data-point={n===30?"from":n===31?"to":undefined} onClick={()=>setValue(n)}>{n}</button>)}
    </div>
    <div className={s.boundaryLabels}><span>{en?"Lower":"偏低"}</span><span>{en?"Middle":tw?"中間":"中间"}</span></div>
    {en?<figcaption aria-live="polite">The {value}{value===31?"st":value===32?"nd":"th"} percentile falls in the {value<=30?"lower":"middle"} band. {value===28?"This is the sample score. Try 30, then 31.":<>That’s {value-28} percentile {value===29?"point":"points"} above the sample, {value>30?"across the boundary.":"still in the same band."}</>}</figcaption>:
    tw?<figcaption aria-live="polite">第 {value} 百分等級，落在{value<=30?"偏低":"中間"}區間。{value===30?"這是報告範例的分數。點選 31，比較相鄰的兩個位置。":<>和範例相差 {Math.abs(value-30)} 個百分等級，{value>30?"跨過了分界。":"仍在同一區間。"}</>}</figcaption>:
    <figcaption aria-live="polite">第 {value} 百分位，落在{value<=30?"偏低":"中间"}区。{value===30?"这是样张读数。点 31，看看右边相邻的刻度。":<>与样张的第 30 百分位相差 {Math.abs(value-30)} 个百分点，{value>30?"跨过了分档线。":"仍在同一区间。"}</>}</figcaption>}
  </figure>;
}
