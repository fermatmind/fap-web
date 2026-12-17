import Link from "next/link";
import { axes } from "@/content/tests/flagship/eq60/sample";
import { axes as twAxes } from "@/content/tests/flagship/eq60/sample.zh-TW";
import { axes as enAxes } from "@/content/tests/flagship/eq60/sample.en";
import { Scoring } from "./Scoring";
import layout from "./scoring.module.css";

type ScaleCopy = {caption:string; raw:string; standard:string; note:string};
function EqScale({copy,axis=axes[0]}:{copy?:ScaleCopy;axis?:{raw:number;score:number}}){
  const {raw,score}=axis;
  return <figure className={layout.ruler}>
    <figcaption>{copy?.caption ?? "自我觉察的 58 分和 109 分"}</figcaption>
    {([[copy?.raw ?? "原始分",raw,[15,30,45,60,75]],[copy?.standard ?? "标准分",score,[55,70,85,100,115,130,145]]] as const).map(([name,value,ticks])=>{
      const x=(n:number)=>28+392*(n-ticks[0])/(ticks[ticks.length-1]-ticks[0]);
      return <svg key={name} viewBox="0 0 448 106" role="img" aria-label={name+" "+value}>
        <text x="23" y="25">{name}</text>
        <path d="M28 54H420" stroke="var(--line)" strokeWidth="9" strokeLinecap="round"/>
        <path d={`M28 54H${x(value)}`} stroke="var(--rust)" strokeWidth="9" strokeLinecap="round"/>
        {ticks.map(t=><g key={t}><path d={`M${x(t)} 61v7`} stroke="var(--rust)"/>
          <text x={x(t)} y="91" textAnchor="middle">{t}</text></g>)}
        <circle cx={x(value)} cy="54" r="9" fill="#ffc47a" stroke="var(--rust)" strokeWidth="3"/>
        <text x={x(value)} y="29" textAnchor="middle" fontSize="24" fontWeight="700">{value}</text>
      </svg>;
    })}
    <p>{copy?.note ?? "58 分比起点高 43 分，占原始量程的 71.67%。下图的 109 分比参考中心高 9 分。两种读数都不能直接当作人群百分位。"}</p>
  </figure>;
}

export function EqScoring({locale="zh"}:{locale?:"zh"|"zh-TW"|"en"}){
  const copy=locale==="zh-TW" ? twScoring : locale==="en" ? enScoring : undefined;
  const data=locale==="zh-TW" ? twAxes : locale==="en" ? enAxes : axes;
  return <Scoring title={copy?.title ?? "同样选“同意”，为什么有时得 4 分，有时得 2 分？"}
    intro={copy?.intro ?? "从“非常不同意”到“非常同意”，五个选项依次记为 1 至 5。自我觉察有 11 道正向题和 4 道反向题。要把它们加在一起，得先让高分都指向更强的自我觉察。"}
    rules={copy?.rules ?? [
      ["正向题","例如第 1 题问能否识别自己当下的情绪。选“同意”，保留原值 4。"],
      ["反向题","如果描述的是难以说清自己的感受，选“同意”就记 6 − 4 = 2。中立仍记 3。"],
      ["每个维度","15 题逐项相加，最低 15 分，最高 75 分。四项原始分合计范围为 60–300。"],
    ]}
    explanation={copy?.explanation ?? <>
      <p>假设计分后有 4 题得 5 分、5 题得 4 分、6 题得 3 分。合计 4 × 5 + 5 × 4 + 6 × 3 = 58，平均每题约 3.87 分。这只是得到样张原始分的一种答法。</p>
      <p>下面用系统初始参数演算。实际计分优先使用匹配的<a href="#eq-standardization">参考参数</a>，初始值不能代表全国人口常模。</p>
    </>}
    chart={<EqScale axis={data[0]} copy={copy?.scale}/>} example={copy?.example ?? "58 分怎样换算成 109 分？"}
    steps={copy?.steps ?? [
      ["先算差值","自我觉察的原始分为 58，比参考均值 53.5 高出 4.5 分。"],
      ["用标准差作单位","参考标准差为 7.5，换算后 z = 4.5 ÷ 7.5 = 0.6。"],
      ["换到报告刻度","以 100 为中心，每个标准差对应 15 分。结果限定在 55–145 分。"],
    ]} calculation="100 + 15 × 0.6 =" result="109">
    <div className={layout.eqTable} lang={locale==="en" ? "en" : undefined}>
      <table>
        <caption id={copy ? "eq-scoring-4" : undefined}>{copy?.caption ?? "公开模拟样张的四项分数"}</caption>
        <thead><tr><th scope="col">{copy?.columns[0] ?? "维度"}</th><th scope="col">{copy?.columns[1] ?? "原始分"}</th><th scope="col">{copy?.columns[2] ?? "标准分"}</th><th scope="col">{copy?.columns[3] ?? "描述"}</th></tr></thead>
        <tbody>{data.map(a=><tr key={a.code} data-example={a.code==="SA"||undefined}>
          <th scope="row">{a.name}</th><td>{a.raw}</td><td>{a.score}</td><td>{a.band}</td>
        </tr>)}</tbody>
      </table>
      {copy?.summary ?? <>
      <p>四项原始分合计 207。综合标准分另取四项 z 值的平均数，再按同一公式换算。<Link prefetch={false} href="/zh/reports/samples/eq">完整样张</Link>只列四维，便于对照觉察和调节等差别。</p>
      <p>作答可信度低时，只显示质量反馈，付费也不会显示四维分数。详见<Link prefetch={false} href="/zh/articles/eq60-score-and-results-guide">报告解读指南</Link>。</p>
      </>}
    </div>
  </Scoring>;
}

const twScoring = {
  title:"同樣選「同意」，為什麼有時得 4 分，有時得 2 分？",
  intro:"從「非常不同意」到「非常同意」，五個選項依序計為 1 到 5 分。自我覺察有 11 題正向題和 4 題反向題。先統一計分方向，再加總各題分數。分數越高，表示你越認同自己能察覺情緒。",
  rules:[
    ["正向題","第 1 題問你能不能辨認自己當下的情緒。選「同意」，保留原來的 4 分。"],
    ["反向題","如果題目描述的是難以說清楚自己的感受，選「同意」就記為 6 − 4 = 2 分。選「中立」仍是 3 分。"],
    ["各向度的分數","每個向度各有 15 題，合計最低 15 分，最高 75 分。四個向度的原始總分介於 60 到 300 分。"],
  ] as [string,string][],
  explanation:<>
    <p>假設計分後有 4 題得 5 分、5 題得 4 分、6 題得 3 分，合計 4 × 5 + 5 × 4 + 6 × 3 = 58 分，平均每題約 3.87 分。這只是其中一種答法，無法從總分推回作答者選了幾次「同意」。</p>
    <p>以下用系統的初始設定示範。實際計分會優先採用符合條件的<a href="#eq-standardization">參考參數</a>。初始值不能當作全國常模。</p>
  </>,
  scale:{caption:"自我覺察的 58 分與 109 分",raw:"原始分數",standard:"標準分數",note:"上圖的 58 分比起點高出 43 分，走過整段量尺的 43 ÷ 60 ≈ 71.67%。下圖的 109 分比參考中心高出 9 分。兩個數字都無法直接告訴你超過多少人。"},
  example:"58 分怎麼換算成 109 分？",
  steps:[
    ["算出差距","自我覺察的原始分數是 58 分，比參考平均數 53.5 高出 4.5 分。"],
    ["換算成標準差的倍數","參考標準差為 7.5，因此 z = 4.5 ÷ 7.5 = 0.6。"],
    ["換成報告上的分數","以 100 分為中心，每個標準差相當於 15 分。報告顯示的標準分數介於 55 到 145 分。"],
  ] as [string,string][],
  caption:"模擬報告範例中的四個向度",columns:["向度","原始分數","標準分數","描述"],
  summary:<>
    <p id="eq-scoring-4-hint">四個向度的原始分數合計 207 分。綜合標準分數要先算出四個 z 值的平均，再套用相同公式。<Link prefetch={false} href="/zh-TW/reports/samples/eq">完整報告範例</Link>分別列出四個向度，方便比較自我覺察的 109 分和情緒調節的 87 分。</p>
    <p>若作答可信度偏低，報告只提供作答品質回饋，即使付費也看不到四個向度的分數。詳見<Link prefetch={false} href="/zh-TW/articles/eq60-score-and-results-guide">情商測驗報告解讀指南</Link>。</p>
  </>,
};

const enScoring = {
  title:"Why does “Agree” earn 4 points on one question and 2 on another?",
  intro:"The five choices run from Strongly Disagree (1) to Strongly Agree (5). Of the 15 self-awareness questions, 11 are scored directly and four in reverse. That way, a higher score always means you rate your awareness more highly.",
  rules:[
    ["Direct scoring","The first question asks how well you can identify what you’re feeling. Choose Agree and you keep the original 4 points."],
    ["Reverse scoring","If a statement describes trouble putting your feelings into words, Agree counts as 6 − 4 = 2 points. Neutral still counts as 3."],
    ["Raw scores","Adding 15 items gives a score of 15 to 75 for each dimension. Across all four, the raw total ranges from 60 to 300."],
  ] as [string,string][],
  explanation:<>
    <p>Suppose four items score 5, five score 4 and six score 3 after reverse scoring. That gives 4 × 5 + 5 × 4 + 6 × 3 = 58, or about 3.87 points per item. Several response patterns could produce this total.</p>
    <p>This example uses the test’s initial <a href="#eq-standardization">reference values</a>. The scoring system uses a matching set of values when one is available. The initial values don’t represent national norms.</p>
  </>,
  scale:{caption:"Self-awareness on two scales",raw:"Raw score",standard:"Standard score",note:"On the first scale, 58 is 43 points above the minimum, or 43 ÷ 60 ≈ 71.67% of the way across. On the second, 109 is 9 points above the reference center. Neither number is a percentile."},
  example:"How does a raw score of 58 become 109?",
  steps:[
    ["Find the difference","The raw self-awareness score of 58 is 4.5 points above the reference mean of 53.5."],
    ["Express it in standard deviations","Divide by the reference standard deviation of 7.5 to get z = 4.5 ÷ 7.5 = 0.6."],
    ["Convert to the report scale","Start at 100 and add 15 points per standard deviation above the mean. The report limits scores to 55–145."],
  ] as [string,string][],
  caption:"Four scores from the simulated report",columns:["Dimension","Raw",<abbr key="std" title="Standard score">Std.</abbr>,"Band"],
  summary:<>
    <p id="eq-scoring-4-hint">The raw scores add up to 207. To calculate an overall standard score, the test averages the four z-scores and applies the same formula. The <Link prefetch={false} href="/en/reports/samples/eq">full sample report</Link> shows the four dimensions separately so you can compare self-awareness at 109 with emotion regulation at 87.</p>
    <p>If answers fail the quality checks, the report shows only quality feedback. Paying cannot reveal the four scores. See <Link prefetch={false} href="/en/articles/eq60-score-and-results-guide">how to read your EQ60 report</Link>.</p>
  </>,
};
