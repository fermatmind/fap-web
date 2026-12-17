"use client";

import {useState} from "react";
import s from "./dimensions.module.css";

const groups=[
  ["整理与起草",90,"发票与凭证匹配 40% ＋ 银行对账 30% ＋ 报表初稿 20%"],
  ["分析与复核",0,"没有把分析复核单列为主要任务"],
  ["沟通、现场与决定",10,"异常复核与管理沟通 10%"],
] as const;

export type TimeLabels={
  caption:string;
  unit:string;
  labels:readonly [string,string,string];
  details:readonly [string,string,string];
  note:string;
};
export function JobTime({copy}:{copy?:TimeLabels}){
  const [hours,choose]=useState(10);
  return <figure className={s.time}>
    <figcaption>{copy?.caption??"会计示例 · 四项任务怎样合成三组工时？"}</figcaption>
    <div className={s.tabs}>
      {[10,20,40].map(item=><button key={item} type="button" aria-pressed={item===hours} onClick={()=>choose(item)}>{item} {copy?.unit??"小时"}</button>)}
    </div>
    <div aria-live="polite">
      {groups.map(([title,percent,detail],index)=><div key={title}>
        <span>{copy?.labels[index]??title} · {percent}%</span><strong>{hours*percent/100} {copy?.unit??"小时"}</strong>
        <div className={s.meter}><b style={{width:percent+"%"}}/></div>
        <small>{copy?.details[index]??detail}</small>
      </div>)}
    </div>
    <p>{copy?.note??"按样张比例换算所选时长。切换小时数只改变时间单位下的读数，答卷和报告分数保持不变。"}</p>
  </figure>;
}
