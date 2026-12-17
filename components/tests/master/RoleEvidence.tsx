"use client";
import {useState} from "react";
import s from "./science.module.css";
const original=[
 ["猜想","智者 · 87.5","想弄清哪里耽搁了","店员说退货太慢。你先记录每一步花了多久，期待找出订单查找和退款确认中哪一步最费时间。"],
 ["另解","探索者 · 75","想试试其他路径","同样是去门店，你也可能想试试不同的操作顺序。假如已经知道原因，你还想亲手试一遍吗？"],
 ["核实","观察任务","做完后还想继续吗","请两位店员各试一种流程。记下等待时间和出错次数，再回想自己更喜欢查明原因，还是试出新做法。"]
];
const taiwan=[
 ["猜想","智者 · 87.5","想找出哪一步最花時間","店員說退貨處理得太慢。你記下每個步驟花了多久，想知道查詢訂單和確認退款，哪一步讓顧客等得更久。"],
 ["另一種解釋","探索者 · 75","想試試不同的做法","你也可能是想親自試試看，調整操作順序會有什麼不同。如果已經知道原因了，你還會想跑一趟門市嗎？"],
 ["驗證","觀察任務","做完之後，還想繼續嗎？","請兩位店員各試一種流程，記下顧客等了多久、店員出錯幾次。回想一下，你比較喜歡找出原因，還是試出新做法？"]
];
const english=[
 ["Hypothesis","Sage · 87.5","Where’s the bottleneck?","Staff say returns take too long. You time each step to find out whether customers wait longer while staff look up an order or confirm a refund."],
 ["Alternative","Explorer · 75","Could a different sequence work?","You might visit the store to try the steps in a different order. If you already knew what caused the delay, would you still want to try it yourself?"],
 ["Check","Observe the task","Would you do it again?","Have two staff members each try one process. Record wait times and errors. Which did you enjoy more, finding the cause or trying out a new approach?"]
];
export function RoleEvidence({locale="zh"}:{locale?:"zh"|"zh-TW"|"en"}){
  const en=locale==="en",tw=locale==="zh-TW";
  const checks=en?english:tw?taiwan:original;
  const [choice,select]=useState(0);
  return <section className={s.roles} aria-label={en?"Observing a store return":tw?"退貨流程觀察練習":"退货流程观察练习"} data-role-evidence="">
    <strong>{en?"What drew you to the store?":tw?"同樣是去門市，背後可能有哪些動機？":"同一次到店，可能有几种动机？"}</strong>
    <p>{en?"Fictional example · self-ratings from 0 to 100":tw?"虛構範例 · 自評範圍 0–100 分":"虚构样张 · 自评范围 0–100 分"}</p>
    <div>{checks.map(([name,score],i)=><button key={name} type="button" aria-pressed={choice===i} aria-controls="role-evidence-answer" onClick={()=>select(i)}>
      <b>{i+1} · {name}</b>{score}</button>)}</div>
    <div id="role-evidence-answer" aria-live="polite"><strong>{checks[choice][2]}</strong><p>{checks[choice][3]}</p></div>
    <small>{en?"Both scores come from one questionnaire. Step 3 requires direct observation. The scores alone can’t tell you how the task went.":tw?"兩項分數來自同一份答卷。第 3 步要另外做觀察紀錄，無法從分數推算。":"两项分数来自同一份答卷。步骤 3 需要另外收集观察记录，无法由分数推算。"}</small>
  </section>;
}
