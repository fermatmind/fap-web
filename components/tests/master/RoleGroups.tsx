"use client";

import {useState} from "react";
import s from "./dimensions.module.css";

type Group={label:string;question:string;roles:{name:string;score:number}[]};
const tw={
  title:"公開報告範例 · 四組動機與十二個原型的分數（0–100 分）",
  note:"同一間社區書屋，換個問題，牽動你的動機也可能跟著變。十二項分數來自同一份虛構答卷，每組的三個原型各自計分。",
};
const en:typeof tw={
  title:"Sample report · Twelve archetype scores in four groups (0–100)",
  note:"Different decisions at the same community reading room can bring out different motivations. All twelve scores come from one fictional response set. Each archetype is scored separately.",
};
export function RoleGroups({groups,locale}:{groups:Group[];locale:"zh"|"zh-TW"|"en"}){
  const copy=locale==="zh-TW"?tw:locale==="en"?en:undefined;
  const [selected,select]=useState(1);
  const group=groups[selected];
  return <figure className={s.roles} data-labels={locale==="en"?"en":undefined}>
    <figcaption>{copy?.title??"公开样张 · 四组动机中的十二项原型分数（0–100）"}</figcaption>
    <div className={s.tabs}>{groups.map((item,i)=>
      <button key={item.label} type="button" aria-pressed={i===selected} onClick={()=>select(i)}>{item.label}</button>)}</div>
    <div aria-live="polite">
      <strong>{group.question}</strong>
      <div className={s.bars}>
        {group.roles.map(({name,score})=><div key={name}>
          <span>{name}</span>
          <i><b style={{width:score+"%"}}/></i>
          <strong>{score}</strong>
        </div>)}
      </div>
      <p>{copy?.note??"同一座社区书屋，换一个问题，值得留意的动机也会变。各项分数来自同一份虚构答卷，组内三项各自计分。"}</p>
    </div>
  </figure>;
}
