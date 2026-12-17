import Link from "next/link";
import { Scoring } from "../master/Scoring";
import layout from "../master/scoring.module.css";
import {copy,type Big5Locale} from "@/content/tests/flagship/big5/copy";
import base from "../holland-flagship.module.css";

export function Big5Scoring({locale="zh"}:{locale?:Big5Locale}) {
const words=copy[locale];
const examples = [
  ["2.50", words.thPercentile, words.oneStandardDeviationBelowThe],
  ["3.00", words.thPercentileAlt, words.atTheReferenceMeanZ],
  ["3.50", words.thPercentileAltAlt, words.oneStandardDeviationAboveThe],
  ["3.50", words.linearScore, words.withoutASuitableReferenceRounded],
] as const;

const x = (z: number) => 252 + 60 * z;
const y = (z: number) => 184 - 148 * Math.exp(-z * z / 2);
function curve(end: number) {
  return Array.from({ length: (end + 3.5) * 20 + 1 }, (_, i) => {
    const z = i / 20 - 3.5;
    return `${i ? "L" : "M"}${x(z)} ${y(z).toFixed(2)}`;
  }).join(" ");
}

const linear = (mean: number) => 25 * (mean - 1);
const lx = (mean: number) => 54 + 99 * (mean - 1);
const ly = (value: number) => 184 - 1.52 * value;
const local = locale==="zh-TW" ? twScoring : locale==="en" ? enScoring : undefined;
const example = 3.5;
function linearScale() {
  const value = linear(example);
  return <figure className={base.zhScoringPlot} data-linear-scale="">
    <div className={base.zhScoringFormula}>
      <p>{words.noSuitableReferenceFromTrait}</p>
      <p className={base.formula}>{words.linearScoreM}</p>
      <p>{local?.linear ?? "M 是维度均分。代入 3.50 得到 62.5，四舍五入后报告显示 63 分。"}</p>
    </div>
    <svg viewBox="0 0 490 230" role="img" aria-labelledby="big5-linear-title" aria-describedby="big5-linear-caption">
      <title id="big5-linear-title">{words.traitMeansFromToMap}</title>
      {[0,25,50,75,100].map(tick => <g key={tick}>
        <line className={base.zhScoringGridLine} x1="54" x2="450" y1={ly(tick)} y2={ly(tick)}/>
        <text x="42" y={ly(tick)+6} textAnchor="end">{tick}</text>
      </g>)}
      {[1,2,3,4,5].map(mean => <g key={mean}>
        <line className={base.zhScoringGridLine} x1={lx(mean)} x2={lx(mean)} y1="32" y2="184"/>
        <text x={lx(mean)} y="210" textAnchor="middle">{mean}</text>
      </g>)}
      <path className={base.zhScoringArea} d="M54 184 L450 32 L450 184 Z"/>
      <path className={base.zhScoringDiagonal} d="M54 184 L450 32"/>
      <path className={base.zhScoringMarkerGuide} d={`M54 ${ly(value)} H${lx(example)} V184`}/>
      <circle className={base.zhScoringDot} cx={lx(example)} cy={ly(value)} r="5.5"/>
      <text className={base.zhScoringPlotValue} x={lx(example)-12} y={ly(value)-12} textAnchor="end">{example} → {value}</text>
    </svg>
    <figcaption id="big5-linear-caption">{local?.axis ?? "横轴是维度均分，纵轴是线性分。把 1 到 5 等分为 100 格，均分每增加 1 就前进 25 格。这个位置与其他答题者的表现无关。"}</figcaption>
  </figure>;
}


  const percentilePlot = <figure className={base.zhScoringPlot}>
        <div className={base.zhScoringFormula}>
          <p>{words.measureTheDistanceInStandard}</p>
          <p className={base.formula}>z = (M − μ) ÷ σ</p>
          <p>{words.mIsYourMeanFor}</p>
        </div>
        <svg viewBox="0 0 490 226" role="img" aria-label={words.standardNormalCurveTheShaded}>
          {[-3,-2,-1,0,1,2,3].map(z => <g key={z}>
            <line className={base.zhScoringGridLine} x1={x(z)} x2={x(z)} y1="32" y2="184"/>
            <text x={x(z)} y="207" textAnchor="middle">{z}</text>
          </g>)}
          <line className={base.zhScoringGridLine} x1="42" x2="462" y1="184" y2="184"/>
          <path className={base.zhScoringArea} d={curve(1)+" L312 184 H42 Z"}/>
          <path className={base.zhScoringDiagonal} d={curve(3.5)}/>
          <path className={base.zhScoringMarkerGuide} d={`M312 ${y(1)} V184`}/>
          <circle className={base.zhScoringDot} cx="312" cy={y(1)} r="5.5"/>
          <text className={base.zhScoringPlotValue} x="322" y="85">z = 1</text>
          <text className={base.zhScoringPlotValue} x="247" y="142" textAnchor="middle">{words.separator}</text>
        </svg>
        <figcaption>{words.theHorizontalAxisShowsZ}</figcaption>
      </figure>;
  return <Scoring
    title={<span id="big5-percentile-heading">{local?.title ?? "同样是 3.50，为什么会看到 84 或 63？"}</span>}
    intro={local?.intro ?? <>看尽责性时，先找报告里分数旁的标注。有适用的<a href="#big5-standardization">参照样本</a>时，参考百分位告诉你这份答卷在参照组里的相对位置。没有适用样本时，线性分只说明均分在 1 到 5 之间落在哪里。</>}
    rules={local?.rules ?? [
      ["维度均分 M","六个侧面均分相加再除以 6。侧面和维度的均分都保留两位小数。"],
      ["参考百分位","先算出均分与参照均值相差几个标准差，再用正态模型估计相对位置。"],
      ["线性分","从均分减去最低的 1 分，乘以 25，再四舍五入。"],
    ]}
    explanation={local?.explanation ?? <>
      <p>假设某组人的尽责性平均为 3.00，标准差为 0.50。均分 3.50 正好高出一个标准差。看曲线下方的阴影，约 84% 的面积落在标记左边，所以结果约为第 84 百分位。</p>
      <p>同一份答卷换到直线图上，3.50 对应 62.5，取整为 63。两张图都用教学数据，<Link href="/zh/reports/samples/big5" prefetch={false}>公开样张</Link>展示的是另一份答卷。</p>
    </>}
    chart={<div className={layout.twins}>{percentilePlot}<div id="big5-linear">{linearScale()}</div></div>}
    example={<span id="big5-steps-heading">{local?.example ?? "从一道题算到尽责性均分"}</span>}
    steps={local?.steps ?? [
      ["先统一计分方向",<>每题选 1 到 5。正向题保留原值，反向题用 6 减去原值。比如<a href="#big5-start">作答</a>时对描述拖延的反向题选 2，就记为 4（2 → 4）。</>],
      ["算出一个侧面的均分",words.supposeTheThreeSelfDiscipline],
      ["再算维度均分",<>假设<a href="#trio-exploration">尽责性的六个侧面</a>均分依次为 4、3、4、3、4、3，合计 21，除以 6 得到 M=3.50。</>],
    ]} calculation="21 ÷ 6 =" result="3.50">
    <div className={layout.norms} id="big5-score-examples">
      <table>
        <caption id="big5-score-caption">{local?.caption ?? "尽责性均分与报告读数"}</caption>
        <thead><tr><th scope="col">{local?.columns[0] ?? "均分"}</th><th scope="col">{local?.columns[1] ?? "报告读数"}</th><th scope="col">{local?.columns[2] ?? "换算依据"}</th></tr></thead>
        <tbody>{examples.map(([m,value,detail],i)=><tr key={value} data-example={i===2||undefined}><th scope="row">{m}</th><td>{value}</td><td>{detail}</td></tr>)}</tbody>
      </table>
      <p id={local ? "big5-score-caption-scroll-hint" : undefined}>{local?.note ?? "前三行用同一组假设参数。最后一行没有参照组，比较两份报告前，先确认它们用的是哪种刻度。"}</p>
    </div>
  </Scoring>;
}

const twScoring = {
  title:"同樣是 3.50，為什麼報告會顯示 84 或 63？",
  intro:<>以盡責性為例，先看數字旁的標示。有合適的<a href="#big5-standardization">參照樣本</a>時，百分等級可以估計你在這群人中的相對位置。沒有合適的樣本時，線性分只顯示你的平均分數落在 1 到 5 的哪個位置。</>,
  rules:[
    ["維度平均分數 M","將六個面向的平均分數相加再除以 6。面向與維度的平均分數都取到小數點後兩位。"],
    ["參考百分等級","先算出你的分數與參照群體的平均數相差幾個標準差，再用常態分配估計相對位置。"],
    ["線性分","將平均分數減去最低的 1 分，再乘以 25，四捨五入取整數。"],
  ] as [string,string][],
  explanation:<>
    <p>假設參照群體的盡責性平均為 3.00，標準差為 0.50。你的平均分數是 3.50，剛好高出一個標準差。曲線下方約有 84% 的面積落在標記左側，換算後約為第 84 百分等級。</p>
    <p>把同一份答案放到直線圖上，3.50 對應 62.5，四捨五入後是 63 分。兩張圖都用假設資料說明換算方式。<Link href="/zh-TW/reports/samples/big5" prefetch={false}>公開報告範例</Link>使用的是另一份答案。</p>
  </>,
  linear:"M 是維度平均分數。代入 3.50 得到 62.5，四捨五入後顯示 63 分。",
  axis:"橫軸是維度平均分數，縱軸是線性分。平均分數每增加 1，線性分就增加 25。這把量尺無法告訴你有多少人的分數比你低。",
  example:"從一道題算出盡責性的平均分數",
  steps:[
    ["統一計分方向",<>每題選 1 到 5。正向題保留原值，反向題用 6 減去原值。例如<a href="#big5-start">作答</a>時，描述拖延的反向題選 2，就記為 4（2 → 4）。</>],
    ["算出一個面向的平均分數",copy["zh-TW"].supposeTheThreeSelfDiscipline],
    ["算出維度平均分數",<>假設<a href="#trio-exploration">盡責性的六個面向</a>平均分數依序為 4、3、4、3、4、3，合計 21，除以 6 得到 M=3.50。</>],
  ] as [string,React.ReactNode][],
  caption:"盡責性平均分數與報告數值對照",
  columns:["平均分數","報告數值","換算方式"],
  note:"前三列採用同一組假設的參照數據。最後一列沒有參照群體。比較兩份報告之前，先確認兩者採用哪一種量尺。",
};

const enScoring = {
  title:"Why might the same average of 3.50 give you 84 or 63?",
  intro:<>Look at the label beside your Conscientiousness score. When a suitable <a href="#big5-standardization">reference group</a> is available, a percentile estimates where you stand in that group. Otherwise, a linear score shows where your average falls on the original 1–5 scale.</>,
  rules:[
    ["Trait mean (M)","Add the six facet means and divide by six. Both facet and trait means are rounded to two decimal places."],
    ["Reference percentile","Find how many standard deviations your score falls above or below the group mean. A normal distribution gives an estimate of your percentile."],
    ["Linear score","Subtract 1 from your mean, multiply by 25 and round to the nearest whole number."],
  ] as [string,string][],
  explanation:<>
    <p>Suppose a group averages 3.00 on Conscientiousness with a standard deviation of 0.50. Your average of 3.50 puts you one standard deviation above the mean. About 84% of the area under the curve lies to the left of that point, placing you around the 84th percentile.</p>
    <p>On the straight line, the same 3.50 maps to 62.5, which rounds to 63. Both charts use hypothetical figures. The <Link href="/en/reports/samples/big5" prefetch={false}>sample report</Link> shows a different set of answers.</p>
  </>,
  linear:"M is the trait mean. With M = 3.50, the calculation gives 62.5, which rounds to 63.",
  axis:"Read the trait mean across the bottom and the linear score up the side. Each extra point in the mean adds 25 to the score. This scale tells you nothing about how many people scored lower.",
  example:"From one answer to a Conscientiousness score",
  steps:[
    ["Score each answer",<>Keep the original 1–5 rating for a positive item. For a reverse-scored item, subtract the rating from 6. An <a href="#big5-start">answer</a> of 2 on an item about putting off work becomes a 4 (2 → 4).</>],
    ["Average three items for one facet","Suppose the three self-discipline scores are 4, 3 and 5 after reverse scoring. Their mean is (4 + 3 + 5) ÷ 3 = 4.00."],
    ["Average the six facets",<>Suppose the <a href="#trio-exploration">six facets of Conscientiousness</a> have means of 4, 3, 4, 3, 4 and 3. Divide their sum of 21 by 6 to get M = 3.50.</>],
  ] as [string,React.ReactNode][],
  caption:"Conscientiousness averages and report scores",
  columns:["Mean","Report score","Calculation"],
  note:"The first three rows use the same hypothetical reference group. The last uses no reference group. Check the scale before comparing scores from two reports.",
};
