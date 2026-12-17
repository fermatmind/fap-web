"use client";

import {useState} from "react";
import s from "./dimensions.module.css";

type Series=Record<"D"|"I"|"S"|"C",number>;
const tw={
  title:"兩份 60 題模擬答卷 · 四項行為頻率分數（0–100 分）",
  tabs:["甲 · D / I","乙 · S / C"],
  examples:["甲先提議照常開放報名，再請大家推薦能代班的人。","乙先和代班的夥伴確認時間，再一起核對報名表和簽到名單。"],
};
const en:typeof tw={
  title:"Two sample responses to the 60-item test · Four behavior frequency scores (0–100)",
  tabs:["A · D / I","B · S / C"],
  examples:["A suggests opening registration on time and asks the group to nominate a replacement.","B checks when the replacement can help, then goes over the registration and check-in lists with them."],
};
export function DiscProfiles({scores,names,locale}:{scores:Series[];names:string[];locale:"zh"|"zh-TW"|"en"}){
  const copy=locale==="zh-TW"?tw:locale==="en"?en:undefined;
  const [active,select]=useState(0);
  return <figure className={s.discPlot} data-labels={locale==="en"?"en":undefined}>
    <figcaption>{copy?.title??"两份 60 题模拟答卷 · 四项行为频率分（0–100）"}</figcaption>
    <div className={s.tabs}>
      {(copy?.tabs??["甲 · D / I","乙 · S / C"]).map((name,i)=>
        <button key={name} type="button" aria-pressed={active===i} onClick={()=>select(i)}>{name}</button>)}
    </div>
    <div aria-live="polite">
      <div className={s.bars}>
        {(["D","I","S","C"] as const).map((key,i)=>{
          const score=scores[active][key];
          return <div data-active={Math.floor(i/2)===active} key={key}>
            <span>{key} · {names[i]}</span>
            <i><b style={{width:score+"%"}}/></i><strong>{score.toFixed(1)}</strong>
          </div>;
        })}
      </div>
      <p>{copy?copy.examples[active]:active===0?"甲先提议照常开放报名，再邀请大家补充替补人选。":"乙先和接班人确认时间，再一起核对报名表和签到名单。"}</p>
    </div>
  </figure>;
}
