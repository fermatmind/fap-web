"use client";

import {useState} from "react";
import s from "./dimensions.module.css";

type Entry={label:string;score:number;drive?:string;question?:string};

const tw={
  title:"選兩個候選類型，看看各自在意什麼",
  source:"公開報告範例 · 九項分數分別計算（0–100 分）",
  labels:["第一個候選類型","第二個候選類型"],
};

const en:typeof tw={
  title:"Compare the motivations behind two types",
  source:"Sample report · Each type has its own score from 0 to 100.",
  labels:["First type to compare","Second type to compare"],
};

export function MotivationPair({entries,locale}:{entries:Entry[];locale?:"zh-TW"|"zh"|"en"}){
  const copy=locale==="zh-TW"?tw:locale==="en"?en:undefined;
  const [pair,setPair]=useState([4,0]);
  const gap=Math.abs(entries[pair[0]].score-entries[pair[1]].score);
  return <figure className={s.motive}>
    <figcaption>{copy?.title??"选两个候选类型，比较各自的顾虑"}</figcaption>
    <p>{copy?.source??"公开样张 · 九项分别计分（0–100）"}</p>
    <div className={s.columns}>
      {pair.map((index,n)=>{
        const item=entries[index];
        return <div key={n}>
          <select aria-label={copy?.labels[n]??(n?"第二个候选类型":"第一个候选类型")} value={index}
            onChange={e=>setPair(pair.map((v,i)=>i===n?Number(e.target.value):v))}>
            {entries.map((entry,i)=><option key={entry.label} value={i} disabled={pair[1-n]===i}>{entry.label}</option>)}
          </select>
          <strong>{item.score.toFixed(2)}{locale==="en"?null:" 分"}</strong>
          <div className={s.meter}><b style={{width:item.score+"%"}}/></div>
          <p>{item.drive}</p>
          <p>{item.question}</p>
        </div>;
      })}
    </div>
    <div aria-live="polite">{locale==="en"?<>
      {entries[pair[0]].label} and {entries[pair[1]].label} are <b>{gap.toFixed(2)} points</b> apart. The gap describes this set of answers. It can’t tell you the probability of being either type.
    </>:copy?<>{entries[pair[0]].label}和{entries[pair[1]].label}相差 <b>{gap.toFixed(2)} 分</b>。分差只反映這次作答，無法換算成你屬於哪一型的機率。</>:<>{entries[pair[0]].label}与{entries[pair[1]].label}相差 <b>{gap.toFixed(2)} 分</b>。分差只描述这份答卷，不能换算成定型概率。</>}</div>
  </figure>;
}
