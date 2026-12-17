"use client";

import {useState} from "react";
import s from "./dimensions.module.css";

const original=[
  ["工作反馈","听到退回意见，我为什么急着解释？","如何让第一句回复更平和？","同事究竟担心哪一步？","怎样约定这轮修改的范围？"],
  ["朋友改约","失落的是没见到朋友，还是白跑一趟？","现在就回复，还是先安顿好自己？","朋友遇到了什么难处？","下次出发前，双方怎样确认时间？"],
  ["家人陪诊","除了担心，我还有什么感受？","久等时怎样避免把烦躁带进语气里？","父亲希望怎样安排这次就诊？","谁能送，谁方便接？"],
];

const tw=[
  ["工作回饋","看到退回的意見，我為什麼急著解釋？","怎麼讓回覆的第一句話平和一點？","同事最擔心的是哪個環節？","這次要改到哪裡，怎麼跟同事說清楚？"],
  ["朋友改約","失落是因為沒見到朋友，還是白跑一趟？","要現在回覆，還是等心情平復再說？","朋友臨時遇到了什麼困難？","下次出門前，兩個人要怎麼確認時間？"],
  ["陪家人回診","除了擔心，我還有什麼感受？","等得不耐煩時，我能怎麼調整語氣？","爸爸希望怎麼安排這次回診？","誰能送爸爸去，誰方便接他回來？"],
];

const en=[
  ["Work","Why do I want to defend my proposal as soon as it comes back?","How can I start my reply on a calmer note?","Which part of the proposal worries my colleague?","How can we agree on what needs revising this time?"],
  ["Friends","Am I disappointed that I won’t see my friend or annoyed that I made the trip for nothing?","Should I reply now or give myself time to settle down?","What might have made my friend change plans?","How can we confirm our plans before either of us leaves home next time?"],
  ["Family","What else am I feeling besides worry about Dad?","How can I keep the long wait from affecting my tone?","What would Dad like help with at his appointment?","Who can take him there and who can pick him up?"],
];

export function EqSituations({names,locale}:{names:string[];locale?:"zh"|"zh-TW"|"en"}){
  const scenes=locale==="zh-TW"?tw:locale==="en"?en:original;
  const [selected,select]=useState(0);
  return <figure className={s.situation}>
    <figcaption>{locale==="en"?"One situation, four ways to respond":locale==="zh-TW"?"同一件事，四種值得留意的反應":"同一件事，四种值得留意的反应"}</figcaption>
    <div className={s.tabs}>{scenes.map(([title],i)=>
      <button type="button" key={title} aria-pressed={selected===i} onClick={()=>select(i)}>{title}</button>)}
    </div>
    <dl aria-live="polite">{names.map((name,i)=><div key={name}>
      <dt>{name}</dt><dd>{scenes[selected][i+1]}</dd>
    </div>)}</dl>
  </figure>;
}
