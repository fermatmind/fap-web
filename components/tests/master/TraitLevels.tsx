"use client";
import {useState,type ReactNode} from "react";
import s from "./science.module.css";

const examples=[
  "先看外向性。它概括一个人在人际互动和活动中通常有多活跃。光看这个总分，很难判断他会不会参加漂流。",
  "再看群体参与和刺激寻求。喜欢约朋友出门，却更愿意在岸边野餐，这两种倾向完全可以同时出现。",
  "最后回想不同场合。除了和朋友出游，你平常会主动参加集体活动吗？每个侧面用三道题取样，图中只列行为示例。"
];
export function TraitLevels({levels,caption,hints=examples}:{hints?:string[];levels:[string,ReactNode][];caption:string}){
  const [step,pick]=useState(0);
  return <figure className={s.traits} aria-labelledby="big5-map-caption">
    <figcaption id="big5-map-caption">{caption}</figcaption>
    <ol>{levels.map(([name,children],i)=><li key={name}>
      <button type="button" aria-pressed={step===i} aria-controls="big5-example" onClick={()=>pick(i)}>{name}</button>
      <section aria-label={name}>{children}</section>
    </li>)}</ol>
    <p id="big5-example" aria-live="polite">{hints[step]}</p>
  </figure>;
}
