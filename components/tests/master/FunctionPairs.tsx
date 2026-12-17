"use client";

import {useState} from "react";
import s from "./dimensions.module.css";

type Choice = {key:string;name:string;score:number;definition:string;example:string;href:string};

const originalQuestions=[
  ["直觉","从这些迹象里，你更容易看出一种走向，还是想到几种可能？"],
  ["感觉","想查清延误，你会调出上次的记录，还是去现场跟一遍？"],
  ["思维","说项目已经完成，你要先厘清定义，还是先列出验收条件？"],
  ["情感","要改承诺时，你会先核对自己的原则，还是先听受影响的人怎么说？"],
];

const tw = {
  caption:"虛構範例 · 近三個月自評使用頻率（0–100 分）",
  questions:[
    ["直覺","看到幾個跡象，你會先推想接下來的發展，還是先列出各種可能？"],
    ["感覺","想查明延誤原因，你會先調出上次的紀錄，還是到現場看一次流程？"],
    ["思考","要確認專案是否完成，你會先釐清「完成」的定義，還是列出驗收條件？"],
    ["情感","要改變承諾時，你會先想想自己的原則，還是先聽受影響的人怎麼說？"],
  ],
  groups:["如何察覺變化","如何做決定"],
  more:"進一步認識",
};

const en:typeof tw = {
  caption:"Fictional report · Self-rated frequency over the past three months (0–100)",
  questions:[
    ["Intuition","Do the clues point you toward one likely outcome or suggest several possibilities?"],
    ["Sensing","To investigate a delay, would you pull up the last handoff record or watch the next handoff in person?"],
    ["Thinking","Would you start by defining “done” or listing the checks a project must pass?"],
    ["Feeling","Before changing a commitment, do you consider your principles first or ask how the change would affect others?"],
  ],
  groups:["How you notice change","How you make decisions"],
  more:"Explore",
};

export function FunctionPairs({pairs,locale}:{pairs:[Choice,Choice][];locale?:"zh-TW"|"en"}){
  const copy=locale==="zh-TW"?tw:locale==="en"?en:undefined;
  const questions=copy?.questions??originalQuestions;
  const [selected,select]=useState(0);
  return <>
    <figure className={s.plot} data-function-language={locale}>
      <figcaption>{copy?.caption??"虚构报告 · 过去三个月的自报使用频率（0–100 分）"}</figcaption>
      <div className={s.tabs}>
        {pairs.map(([a,b],index)=><button type="button" key={a.key} aria-pressed={selected===index} onClick={()=>select(index)}>
          {a.key} / {b.key} · {questions[index][0]}
        </button>)}
      </div>
      <div aria-live="polite">
        <strong>{questions[selected][1]}</strong>
        <div className={s.bars}>{pairs[selected].map(item=>
          <div key={item.key}>
            <span>{item.key} · {item.name}</span>
            <i><b style={{width:item.score+"%"}}/></i>
            <strong>{item.score}</strong>
          </div>
        )}</div>
      </div>
    </figure>
    {(copy?.groups??["怎样发现变化","怎样做决定"]).map((title,n)=><div key={title}>
      <h3>{title}</h3>
      <ul className={s.cards} data-pairs="" tabIndex={0} aria-label={title}>
        {pairs.slice(n*2,n*2+2).flat().map(item=><li id={item.key.toLowerCase()} key={item.key}>
          <h4>{item.key} · {item.name}</h4>
          <p><strong>{item.definition}</strong>{locale==="en"?" ":null}{item.example}</p>
          <a href={item.href}>{copy?.more??"深入了解"} {item.key} →</a>
        </li>)}
      </ul>
    </div>)}
  </>;
}
