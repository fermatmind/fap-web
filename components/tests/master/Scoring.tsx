import Link from "next/link";
import type { ReactNode } from "react";
import iq from "../trio/iq-an-landing.module.css";
import styles from "./scoring.module.css";

export function Scoring({title, intro, rules, explanation, chart, example, steps, calculation, result, afterResult, children}: {
  title: ReactNode; intro: ReactNode; rules: [string, ReactNode][]; explanation: ReactNode;
  chart: ReactNode; example: ReactNode; steps: [string, ReactNode][]; calculation: string;
  result: string; afterResult?: ReactNode; children: ReactNode;
}) {
  return <div className={styles.score}>
    <div className={iq.scoringMethod}>
      <h3>{title}</h3><p>{intro}</p>
      <dl>{rules.map(([term,value])=><div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
      {explanation}
    </div>
    <div className={styles.plot}>{chart}</div>
    <div className={iq.scaleExample}>
      <div className={iq.scaleWalk}>
        <h3>{example}</h3>
        <ol>{steps.map(([label,text])=><li key={label}><strong>{label}</strong><p>{text}</p></li>)}</ol>
        <div className={iq.scaleEquation}>{calculation}<strong>{result}</strong></div>
        {afterResult}
      </div>
      <div className={iq.scaleRead}>{children}</div>
    </div>
  </div>;
}

export function CareerScoring({formula,coverage}:{formula:ReactNode;coverage:ReactNode}) {
  return <Scoring title="每个维度至少要答几题？"
    intro="94 题里，最后 8 题记录你目前的处境，不计分。前 86 题按维度分别求平均。选 3 表示你选择了中间一档，会计入平均数。跳过的题不计入，答题数不足时需要补答。"
    rules={[
      ["活动兴趣 · 42 题","六类活动各 7 题，至少答 6 题。直接按喜欢程度计分。"],
      ["工作方式 · 20 题","五个维度各 4 题，至少答 3 题。反向题用 6 减去所选分值。"],
      ["工作条件 · 24 题","六项条件各 4 题，至少答 3 题。分数越高，表示你越看重这项条件。"],
    ]}
    explanation={<>
      <p>比如你喜欢自己选方法，也很少愿意照着规定的步骤做。这两个回答指向同一种偏好。把后一题的 1 分换成 5 分，两个回答就能放在同一方向上比较。</p>
      <p>各维度都把平均分 1、3、5 分别换算成 0、50、100 分。下面用四道题独立演算。你还可以在<Link href="/zh/reports/samples/career94" prefetch={false}>完整报告样张</Link>里对照工作方式和工作条件。</p>
    </>}
    chart={formula} example="工作方法自主性为什么是 75 分？"
    steps={[
      ["先统一方向","两道正向题各得 4 分。两道反向题选了 3 和 1，换算后得 3 和 5 分。"],
      ["再算有效均值","四题都作答，总和是 16。用 16 除以 4，平均分为 4。"],
      ["读出偏好","得分偏向自己选择方法。面试时可以问，哪些步骤必须照做，哪些可以自己定？"],
    ]} calculation="25 × (4 − 1) =" result="75">
    <h4>免费报告从哪些岗位里初筛？</h4>
    {coverage}
    <p>简中初筛只比较六类兴趣的起伏，把相似的工作场景合并，优先展示常见岗位。即使<a href="#career-tradeoffs">两项兴趣并列</a>，其余四项也会影响排序。</p>
    <p>六项分数的标准差小于 10 时，报告先给试做方向，暂缓排名。这个<a href="#career-evidence">分差标准</a>只决定展示方式。工作条件再重要，也不会提高初筛名次。</p>
  </Scoring>;
}

export function CareerScoringTw({formula,coverage,notes}:{formula:ReactNode;coverage:ReactNode;notes:readonly {title:string;text?:string}[]}) {
  return <Scoring title={notes[0].title}
    intro={notes[0].text}
    rules={[
      ["活動興趣 · 42 題","六類活動各 7 題，每類至少答 6 題，依喜歡的程度計分。"],
      ["工作方式 · 20 題","五個向度各 4 題，每個向度至少答 3 題。反向題用 6 減去你選的分數。"],
      ["工作條件 · 24 題","六項條件各 4 題，每項至少答 3 題。分數越高，表示你越看重這項條件。"],
    ]}
    explanation={<>
      <p>{notes[1].text}</p>
      <p>平均 1、3、5 分分別換算成 0、50、100 分。下面用四題示範算法。想看工作方式和工作條件怎麼一起讀，可以參考<Link href="/zh-TW/reports/samples/career94" prefetch={false}>完整報告範例</Link>。</p>
    </>}
    chart={formula} example={notes[1].title}
    steps={[
      ["先統一計分方向","兩道正向題各得 4 分。兩道反向題選了 3 和 1，換算後是 3 和 5 分。"],
      ["算出有效平均分數","四題都有作答。把 4、4、3、5 加起來得到 16，除以 4，平均是 4 分。"],
      ["把偏好帶進面試","這個分數偏向自己決定做法。面試時可以問，哪些步驟必須照規定做，哪些可以自行安排？"],
    ]} calculation="25 × (4 − 1) =" result="75">
    <h4>免費報告怎麼選出可以探索的職業？</h4>
    {coverage}
    <p>初步排序會比較六項興趣分數的高低起伏。即使<a href="#career-tradeoffs">兩項興趣並列</a>，其餘四項仍會影響順序。重視收入穩定，不會讓某個職業的排名提高。</p>
    <p>六項分數的標準差小於 10 時，系統暫不排名。這個<a href="#career-evidence">分差門檻</a>用來決定怎麼呈現結果。可以先試做一項有興趣的任務，再向雇主確認班別、底薪和工作地點。</p>
  </Scoring>;
}

export function CareerScoringEn({formula,coverage,notes}:{formula:ReactNode;coverage:ReactNode;notes:readonly {title:string;text?:string}[]}) {
  return <Scoring title={notes[0].title} intro={notes[0].text}
    rules={[
      ["Interests · 42 questions","Each of six interest areas has seven questions. Answer at least six in each area. Your ratings reflect how much you like the activities."],
      ["Work style · 20 questions","Answer at least three of four questions in each of five areas. For reverse-scored items, subtract your rating from 6."],
      ["Working conditions · 24 questions","Answer at least three of four questions for each of six conditions. Higher scores mean that condition matters more to you."],
    ]}
    explanation={<>
      <p>{notes[1].text}</p>
      <p>Average ratings of 1, 3 and 5 become scores of 0, 50 and 100. The four responses below illustrate the calculation. See the <Link href="/en/reports/samples/career94" prefetch={false}>full sample report</Link> to compare work style and working conditions.</p>
    </>}
    chart={formula} example={notes[1].title}
    steps={[
      ["Align the ratings","Both direct responses score 4. The reverse-scored responses of 3 and 1 become 3 and 5."],
      ["Find the average","All four answers count. Add 4, 4, 3 and 5 to get 16. Divide by 4 to get a mean of 4."],
      ["Use the result","The score leans toward choosing your own methods. Ask an interviewer which steps are mandatory and which you can adapt."],
    ]} calculation="25 × (4 − 1) =" result="75">
    <h4>How does the free report shortlist careers?</h4>
    {coverage}
    <p>The initial ranking compares the pattern across all six interest scores. If <a href="#career-tradeoffs">two interests tie</a>, the other four still affect the order. Valuing a steady income won’t move a job up the list.</p>
    <p>When the standard deviation of your six scores is below 10, the report holds back the ranking. This <a href="#career-evidence">threshold</a> determines how results appear. Try a task first, then check schedules, pay and training requirements with local employers.</p>
  </Scoring>;
}
