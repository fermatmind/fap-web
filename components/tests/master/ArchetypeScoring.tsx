import Link from "next/link";
import type { ReactNode } from "react";
import { archetypeContent } from "@/content/tests/flagship/jung-test";
import { Scoring } from "./Scoring";
import layout from "./scoring.module.css";

export function ArchetypeScoring({chart,locale="zh"}:{chart:ReactNode;locale?:keyof typeof archetypeContent}){
  const {jung,sample}=archetypeContent[locale];
  const copy=locale==="zh-TW" ? twMethod : locale==="en" ? enMethod : undefined;
  const [,table,examples]=jung.chapters[6].blocks;
  if(table.type!=="table"||examples.type!=="cards") throw Error("Missing archetype calculations");
  return <Scoring title={copy?.title ?? "一题提高一档，为什么报告分就多 6.25 分？"}
    intro={copy?.intro ?? "从“完全不符合”到“非常符合”，五档选项依次记 1 到 5 分。每道题只计入一个原型。智者的四题合计从 4 到 20，共有 17 种可能，两端之间正好有 16 个间隔。"}
    rules={copy?.rules ?? [
      ["每档分值","把 100 分均分成 16 格，每格就是 6.25 分。"],
      ["换算报告分","（四题合计 − 4）× 6.25。四题都选最低档，报告分为 0。"],
      ["还原四题合计","报告分 ÷ 6.25 + 4。合计相同的两组回答可以完全不同。"],
    ]}
    explanation={copy?.explanation ?? <>
      <p>从图上找到合计 12 的点，对应的报告分是 50。四题都选“一般符合”能落在这里，两次选“不太符合”、两次选“比较符合”也能。只看中点，分不清你在哪些情境下特别认同这个角色。</p>
      <p><Link href={sample} prefetch={false}>公开样张</Link>中，探索者四题合计 16 分，智者合计 18 分。两项相差两格，换算后相差 12.5 分。读排名时还要考虑<a href="#why-choose">一格分差能说明什么</a>。</p>
    </>}
    chart={chart}
    example={copy?.example ?? "从四次选择到智者 87.5 分"}
    steps={copy?.steps ?? [
      ["把选项记成数字","假设两次选“非常符合”，两次选“比较符合”，对应 5、4、4、5。"],
      ["算出高于起点的格数","四题合计 18 分。减去起点 4，还剩 14 格。"],
      ["乘以每格的分值","14 格对应 87.5 分。若把一个 4 改成 5，智者升到 93.75，探索者仍为 75。"],
    ]} calculation="14 × 6.25 =" result="87.5"
    afterResult={<table className={layout.roleTable}>
      <caption id={copy ? "trio-method-1" : undefined}>{table.title}</caption>
      <thead><tr>{(copy?.columns ?? ["位置","答法示例","合计","得分"]).map(k=><th scope="col" key={k}>{k}</th>)}</tr></thead>
      <tbody>{table.rows.map(([name,answers,sum,score])=><tr key={name}><th scope="row">{name}</th><td>{answers}</td><td>{sum}</td><td>{score}</td></tr>)}</tbody>
    </table>}>
    <h4>{copy?.readings ?? "十二项样张分数逐项验算"}</h4>
    <p id={copy ? "trio-method-1-hint" : undefined}>{copy?.hint ?? "分数取自样张，四个选项只是一种可能的答法。例如智者的 18 分也可以由 5、5、5、3 得到。"}</p>
    <ul data-role-calculations="" data-variant="scoreReadings" className={layout.roles}>{examples.items.map(item=>{
      const [sum,note]=item.text!.split(locale==="en" ? /\. (.+)/ : /。(.+)/);
      return <li key={item.title}><h3><b>{item.badge}</b>{item.title}</h3><p title={note}>{sum}</p></li>;
    })}</ul>
  </Scoring>;
}

const twMethod = {
  title:"一題調高一級，為什麼報告就多了 6.25 分？",
  intro:"從「完全不符合」到「非常符合」，五個選項依序計為 1 到 5 分。每題只計入一個原型。智者的四題合計最低 4 分，最高 20 分，共有 17 種可能的總分，兩端之間剛好有 16 格。",
  rules:[
    ["每格幾分","把 100 分平分成 16 格，每格就是 6.25 分。"],
    ["換算報告分數","（四題合計 − 4）× 6.25。四題都選最低分，報告就顯示 0 分。"],
    ["推回四題總分","報告分數 ÷ 6.25 + 4。即使總分相同，四題的答案也可能完全不同。"],
  ] as [string,string][],
  explanation:<>
    <p>從橫軸的 12 往上看，對應的報告分數是 50 分。四題都選「一般符合」，或是兩題選「不太符合」、兩題選「比較符合」，都會得到 50 分。只看總分，無法判斷你在哪些情境下特別認同這個角色。</p>
    <p><Link href={archetypeContent["zh-TW"].sample} prefetch={false}>公開報告範例</Link>中，探索者的四題合計 16 分，智者合計 18 分。兩者相差兩格，換算後就差了 12.5 分。看排名時，可以先了解<a href="#why-choose">相差一格代表什麼</a>。</p>
  </>,
  example:"從四個答案算出智者的 87.5 分",
  steps:[
    ["記下四題的分數","假設兩題選「非常符合」，兩題選「比較符合」，依序得到 5、4、4、5 分。"],
    ["算出比起點多幾格","四題合計 18 分，扣掉起點的 4 分，還有 14 格。"],
    ["乘上每格的分數","14 格換算後是 87.5 分。把一個 4 改成 5，智者會升到 93.75 分，探索者仍是 75 分。"],
  ] as [string,string][],
  columns:["位置","作答範例","合計","得分"],readings:"逐一驗算範例中的十二項分數",
  hint:"分數取自報告範例，列出的四個答案只是其中一種可能。智者的 18 分也可以由 5、5、5、3 加總得出。",
};

const enMethod = {
  title:"Why does moving up one step add 6.25 points?",
  intro:"The five choices range from “Not at all like me” (1) to “Very much like me” (5). Each answer counts toward one archetype. The four Sage questions can add up to any whole number from 4 to 20. That gives 17 possible totals with 16 steps between them.",
  rules:[
    ["Value of one step","Divide the 100-point scale into 16 equal steps. Each step is worth 6.25 points."],
    ["Find the report score","Subtract 4 from the total and multiply by 6.25. Four ratings of 1 give a score of 0."],
    ["Recover the total","Divide the report score by 6.25 and add 4. Different answers can give the same total."],
  ] as [string,string][],
  explanation:<>
    <p>Trace up from 12 on the horizontal axis to a score of 50. Four answers of “Somewhat like me” land here. So do two ratings of “A little like me” and two of “Mostly like me.” The midpoint alone can’t tell you which situations brought out the strongest response.</p>
    <p>In the <Link href={archetypeContent.en.sample} prefetch={false}>sample report</Link>, Explorer totals 16 and Sage totals 18. Two steps on the chart give a gap of 12.5 points. Before reading much into the ranking, check <a href="#why-choose">what a one-step gap means</a>.</p>
  </>,
  example:"How four answers give Sage a score of 87.5",
  steps:[
    ["Write down the ratings","Suppose you choose “Very much like me” twice and “Mostly like me” twice, giving ratings of 5, 4, 4 and 5."],
    ["Count steps from the minimum","The four ratings add up to 18. Subtract the minimum of 4 to get 14 steps."],
    ["Multiply by 6.25","Fourteen steps give you 87.5. Change one 4 to a 5 and Sage rises to 93.75. Explorer stays at 75."],
  ] as [string,string][],
  columns:["Position","Ratings","Total","Score"],readings:"Check all twelve scores in the sample",
  hint:"The scores come from the sample report. Each set of four ratings is one possible way to get that score. Sage could also reach 18 with ratings of 5, 5, 5 and 3.",
};
