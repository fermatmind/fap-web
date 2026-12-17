import Link from "next/link";
import { Scoring } from "../../master/Scoring";
import layout from "../../master/scoring.module.css";
import { samples } from "@/components/disc60/samples";
import type { DiscChapter, DiscFlagshipContent } from "@/content/tests/flagship/schema";
import { scoringGuide } from "@/content/tests/flagship/disc/scoringGuide";
import base from "../../holland-flagship.module.css";
import { DiscScale } from "./DiscScale";

const sample = samples["tied-d-i"];

export function DiscScoring({chapter, locale}: {chapter: DiscChapter; locale: DiscFlagshipContent["locale"]}) {
  const block = chapter.blocks.find(b => b.type === "transformScore");
  if (!block) throw new Error("Missing DISC score steps");
  const t = scoringGuide[locale];
  const pitch = locale==="zh" ? 24 : 30;
  const baseY = 15+5*pitch;
  const grid = <figure className={base.zhScoringPlot} data-flagship-chart="transform">
        <div className={base.zhScoringFormula}>
          <p>{t.rawLabel}</p><p className={base.formula}>{block.result}</p><p>{t.rawDetail}</p>
        </div>
        <svg viewBox={`0 0 490 ${baseY+43}`} role="img" aria-label={block.result}>
          {[1,2,3,4,5].map(n => <text key={n} x="18" y={baseY+16-pitch*n} textAnchor="middle">{n}</text>)}
          {Array.from({length:15}, (_, i) => <g key={i} transform={`translate(${32+29*i+(i>=10?12:0)} 0)`}>
            {[1,2,3,4,5].map(n => <rect key={n} x="0" y={baseY-pitch*n} width="24" height={pitch-4} rx="3"
              fill={i>=10?"#ffe0af":n===5?"#ffffff16":"#bce1ca"}/>)}
          </g>)}
          <path className={base.zhScoringGridLine} d={`M32 ${baseY+5}H317M334 ${baseY+5}H474`}/>
          <text x="174" y={baseY+28} textAnchor="middle">10 × 4 = 40</text>
          <text x="404" y={baseY+28} className={base.zhScoringPlotValue} textAnchor="middle">5 × 5 = 25</text>
        </svg>
        <figcaption>{t.rawCaption}</figcaption>
      </figure>;
  const copy=locale==="zh-TW" ? twMethod : locale==="en" ? enMethod : undefined;
  return <Scoring
    title={copy?.title ?? "D 的 15 道题怎样加到 65 分？"}
    intro={copy?.intro ?? <>按过去三个月的<a href="#disc-steps">行为频率</a>作答，五档选项从 1 到 5 分。如果题目描述的做法与所测方向相反，系统会先把分数调转。作答时照实选就好。</>}
    rules={copy?.rules ?? [
      ["正向题","选“很少”是 2 分，计入这一项的也是 2 分。"],
      ["反向题","同样选“很少”，计入 6 − 2 = 4 分。选中间一档仍计 3 分。"],
      ["四项分别换算","每项原始分在 15 到 75 之间。报告分 =（原始分 − 15）÷ 60 × 100。"],
    ]}
    explanation={copy?.explanation ?? <>
      <p><Link href="/zh/reports/samples/disc?version=2" prefetch={false}>D / I 模拟答卷</Link>里，推进处理（D）原始分为 65。看方格图，每列代表一道题，每个填色方格代表 1 分。把 10 个 4 分和 5 个 5 分加起来，就能得到 65。</p>
      <p>把滑块移到 45，报告分正好是 50。原始分每增加 1，报告分增加约 1.67。移动滑块只改变演算图，<a href="#disc-score-examples">四项对照表</a>保留样张读数。</p>
    </>}
    chart={<div className={layout.twins}><div id="disc-raw">{grid}</div><div id="disc-linear"><DiscScale locale={locale} initial={sample.raw_sums.D}/></div></div>}
    example={copy?.example ?? "为什么 D 和 I 会放在一起解读？"}
    steps={copy?.steps ?? [
      ["找出最高分","D 的原始分最高。减去起点 15，得到 50。再除以 60，换算到百分制约为 83.3 分。"],
      ["比较原始分","表达带动（I）得 62 分，落后 3 分。按同一公式换算，两项报告分相差 5 分。"],
      ["核对组合规则",<>和最高项相差不超过 6.25 个报告分，就进入<a href="#questionnaire-reading-scope">解读组合</a>。这相当于最多差 3 个原始分。</>],
    ]} calculation="(65 − 62) ÷ 60 × 100 =" result="5">
    <div className={layout.norms} id="disc-score-examples">
      <table>
        <caption id="disc-score-caption">{t.caption}</caption>
        <thead><tr><th scope="col">{copy?.columns[0] ?? "维度"}</th><th scope="col">{copy?.columns[1] ?? "原始分"}</th><th scope="col">{copy?.columns[2] ?? "报告分"}</th></tr></thead>
        <tbody>{(["D","I","S","C"] as const).map((axis,i)=>{
          const score=sample.scores_100[axis];
          return <tr key={axis} data-example={sample.interpretation_leaders.includes(axis)||undefined}>
            <th scope="row">{axis} · {t.dimensions[i]}</th><td>{sample.raw_sums[axis]}</td>
            <td>{score.toFixed(1)}<svg role="img" aria-label={axis+" · "+score.toFixed(1)+" / 100"} viewBox="0 0 104 10">
              <path d="M2 5H102" stroke="var(--line)" strokeWidth="4" strokeLinecap="round"/>
              <path d={`M2 5h${score}`} stroke="var(--rust)" strokeWidth="4" strokeLinecap="round"/>
              <path d="M52 1v8" stroke="var(--ink)" strokeWidth=".7"/>
              <circle cx={2+score} cy={5} r="2" fill="white" stroke="var(--rust)"/>
            </svg></td>
          </tr>;
        })}</tbody>
      </table>
      <p id={copy ? "disc-score-caption-scroll-hint" : undefined}>{copy?.end ?? <>竖线标出量尺中点 50。如果 I 少得 1 个原始分，差距就变成约 6.67 分，超出界线。系统用原始分判断，表里只显示一位小数。可以再看<a href="#disc-examples">不同组合的样张</a>。</>}</p>
    </div>
  </Scoring>;
}

const twMethod = {
  title:"D 的 15 題怎麼加總成 65 分？",
  intro:<>回想過去三個月，依照每種<a href="#disc-steps">行為出現的頻率</a>作答。五個選項依序計為 1 到 5 分。遇到反向題，系統會自動換算，照實選就好。</>,
  rules:[
    ["正向題","選「很少」是 2 分，計入這個向度的也是 2 分。"],
    ["反向題","同樣選「很少」，計入的分數是 6 − 2 = 4 分。選中間的選項仍是 3 分。"],
    ["四個向度分別換算","各向度的原始分數介於 15 到 75 分。報告分數 =（原始分數 − 15）÷ 60 × 100。"],
  ] as [string,string][],
  explanation:<>
    <p>在<Link href="/zh-TW/reports/samples/disc?version=2" prefetch={false}>D / I 模擬答卷</Link>中，推進處理（D）的原始分數是 65 分。方格圖中每一欄代表一道題，每個上色的方格代表 1 分。10 題得 4 分，5 題得 5 分，加起來就是 65 分。</p>
    <p>把滑桿移到 45，報告分數剛好是 50 分。原始分數每增加 1 分，報告分數就增加約 1.67 分。移動滑桿只會改變試算圖，<a href="#disc-score-examples">四個向度的對照表</a>會保留範例分數。</p>
  </>,
  example:"為什麼報告把 D 和 I 放在一起解讀？",
  steps:[
    ["找出最高分","D 的原始分數最高。從 65 扣掉起點的 15，得到 50。除以 60 再乘以 100，約為 83.3 分。"],
    ["比較原始分數","表達帶動（I）得 62 分，比 D 少 3 分。用同一個公式換算後，兩者的報告分數相差 5 分。"],
    ["核對解讀規則",<>如果兩個向度的報告分數都在最高分的 6.25 分以內，就會列入同一個<a href="#questionnaire-reading-scope">解讀組合</a>。換成原始分數，最多可以差 3 分。</>],
  ] as [string,React.ReactNode][],
  columns:["向度","原始分數","報告分數"],
  end:<>直線標出量尺中點 50 分。假如 I 的原始分數再少 1 分，換算後的差距就會變成約 6.67 分，超出 6.25 分的界線。表格只顯示到小數點後一位，系統會用原始分數判斷。也可以比較<a href="#disc-examples">不同組合的報告範例</a>。</>,
};

const enMethod = {
  title:"How do 15 answers add up to 65 for Drive?",
  intro:<>Think about <a href="#disc-steps">how often you acted this way</a> over the past three months. The five options run from 1 to 5. Answer each statement as written. The test handles reverse scoring for you.</>,
  rules:[
    ["Direct scoring","Choosing “Rarely” gives a rating of 2 and adds 2 points to the total."],
    ["Reverse scoring","The same answer now adds 6 − 2 = 4 points. “Sometimes” still counts as 3."],
    ["Each dimension","Raw totals range from 15 to 75. Report score = (raw total − 15) ÷ 60 × 100."],
  ] as [string,string][],
  explanation:<>
    <p>In the <Link href="/en/reports/samples/disc?version=2" prefetch={false}>D / I sample report</Link>, Drive (D) has a raw total of 65. Each column in the grid represents one question and each filled square is one point. Ten 4s and five 5s add up to 65.</p>
    <p>Move the slider to 45 to see the midpoint of 50. Each extra raw point adds about 1.67 points on the report scale. The slider changes the graph while the <a href="#disc-score-examples">four scores in the table</a> stay fixed.</p>
  </>,
  example:"Why does the report group D and I together?",
  steps:[
    ["Find the top score","D leads with 65. Subtract the minimum of 15 to get 50. Divide by 60 and multiply by 100 for a report score of about 83.3."],
    ["Compare raw totals","Influence (I) scores 62, three raw points behind D. On the report scale, the gap is five points."],
    ["Check the cutoff",<>The report <a href="#questionnaire-reading-scope">groups dimensions</a> within 6.25 points of the highest score. That allows a gap of up to three whole raw points.</>],
  ] as [string,React.ReactNode][],
  columns:["Dimension","Raw","Report score"],
  end:<>The vertical mark shows the midpoint of 50. If I dropped one raw point, the gap would widen to about 6.67, beyond the cutoff. The table rounds to one decimal place, but the test uses raw totals to group scores. Compare <a href="#disc-examples">other sample profiles</a>.</>,
};
