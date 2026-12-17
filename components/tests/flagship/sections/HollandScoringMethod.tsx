import Link from "next/link";
import { Scoring } from "../../master/Scoring";
import layout from "../../master/scoring.module.css";
import { hollandChapterText } from "@/content/tests/flagship/holland";
import { type HollandLocale } from "@/lib/tests/hollandLanding";
import styles from "@/components/tests/holland-flagship.module.css";

const scaleScore = (raw: number) => (raw - 10) * 2.5;
const plotX = (raw: number) => 54 + (raw - 10) * 9.9;
const plotY = (score: number) => 184 - score * 1.52;

function ConversionChart({ locale }: { locale: HollandLocale }) {
  const text = hollandChapterText[locale].scoring.ConversionChart;
  const raw = 38;
  const score = scaleScore(raw);
  return <figure className={styles.zhScoringPlot}>
    <div className={styles.zhScoringFormula}>
      <p id="holland-conversion-plot-heading">{text.howDoRawScoresBecomeReport}</p>
      <p className={styles.formula}><var>P</var> = 100 × (<var>S</var> − 10) ÷ 40</p>
      <p>{text.sIsTheRawTotalFor}</p>
    </div>
    <svg viewBox="0 0 480 225" role="img" aria-labelledby="holland-conversion-plot-heading" aria-describedby="holland-conversion-plot-caption">
      {[0, 25, 50, 75, 100].map((tick) => <g key={tick}>
        <line className={styles.zhScoringGridLine} x1={54} y1={plotY(tick)} x2={450} y2={plotY(tick)} />
        {tick % 50 === 0 && <text x="43" y={plotY(tick) + 6} textAnchor="end">{tick}</text>}
      </g>)}
      {[10, 20, 30, 40, 50].map((tick) => <g key={tick}>
        <line className={styles.zhScoringGridLine} x1={plotX(tick)} y1={32} x2={plotX(tick)} y2={184} />
        <text x={plotX(tick)} y="210" textAnchor="middle">{tick}</text>
      </g>)}
      <path className={styles.zhScoringArea} d="M54 184 L450 32 L450 184 Z" />
      <path className={styles.zhScoringDiagonal} d="M54 184 L450 32" />
      <path className={styles.zhScoringMarkerGuide} d={`M54 ${plotY(score)} H${plotX(raw)} V184`} />
      <circle className={styles.zhScoringDot} cx={plotX(raw)} cy={plotY(score)} r="5.5" />
      <text className={styles.zhScoringPlotValue} x={plotX(raw) - 12} y={plotY(score) - 12} textAnchor="end">38 → 70</text>
    </svg>
    <figcaption id="holland-conversion-plot-caption">{text.theHorizontalAxisShowsRawTotals}</figcaption>
  </figure>;
}

export function HollandScoringMethod({ locale }: { locale: HollandLocale }) {
  const text = hollandChapterText[locale].scoring.HollandScoringMethod;
  const conversionExamples = [
    [10, text.allTenAnswersAreRated1],
    [38, text.forExampleEightAnswersAt4],
    [39, text.raiseAnyOneAnswerInThe],
    [50, text.allTenAnswersAreRated5],
  ] as const;
  const copy = locale==="zh-TW" ? traditionalScoring : locale==="en" ? englishScoring : undefined;
  return <div id="faq-riasec-calculation" data-holland-scoring className={layout.holland}>
    <Scoring title={<span id="holland-scoring-scale-heading">{copy?.title ?? "为什么原始分要先减去 10？"}</span>}
      intro={copy?.intro ?? <>按<a href="#holland-flow">作答规则</a>，每项活动最低选 1 分，最高选 5 分。哪怕十项都选“非常不喜欢”，加起来也有 10 分。先减掉这 10 分，才知道你的回答比最低一档高出多少。</>}
      rules={copy?.rules ?? [
        ["原始分","同一维度 10 题相加，最低 10 分，最高 50 分。"],
        ["可变化的范围","50 − 10 = 40。十道题每道都能从 1 往上调四档。"],
        ["报告分","（原始分 − 10）÷ 40 × 100。每提高一档，报告分增加 2.5 分。"],
      ]}
      explanation={copy?.explanation ?? <>
        <p>如果十道题都选中间一档，原始分是 30，换算后是 50。五题选 1、五题选 5 也会得到 50。前一种答法对各项活动感受相近，后一种有明显的好恶，值得回头看看特别喜欢哪几项。</p>
        <p><Link href="/zh/reports/samples/holland" prefetch={false}>公开样张</Link>中，研究型 I 和艺术型 A 的原始分都是 40，换算后同为 75 分。系统按 R、I、A、S、E、C 的顺序显示<a href="#faq-riasec-code">并列的字母</a>，排在前面的 I 和 A 其实一样高。</p>
      </>}
      chart={<ConversionChart locale={locale} />} example={<span id="holland-scoring-steps-heading">{copy?.example ?? "现实型的 70 分是怎么算出的？"}</span>}
      steps={copy?.steps ?? [
        ["把十道题加起来","假设八项活动选了“喜欢”，两项选了中间一档。8 × 4 + 2 × 3 = 38。"],
        ["减去最低分","38 − 10 = 28。和十项都选最低分相比，这组回答一共高出 28 档。"],
        ["换算到百分制","28 除以 40 得到 0.7。换算后的 70 分只表示喜欢程度，不能据此判断超过了多少人。"],
      ]} calculation="28 ÷ 40 × 100 =" result="70">
      <div id="holland-score-conversion-table">
        <div role="region" tabIndex={0} aria-labelledby="holland-scoring-table-caption" aria-describedby="holland-scoring-table-caption-scroll-hint">
          <table>
            <caption id="holland-scoring-table-caption"><span id="holland-score-conversion-heading">{copy?.caption ?? "原始分和报告分对照"}</span></caption>
            <thead><tr><th scope="col">{copy?.columns[0] ?? "原始分"}</th><th scope="col">{copy?.columns[1] ?? "报告分"}</th><th scope="col">{copy?.columns[2] ?? "量尺位置"}</th></tr></thead>
            <tbody>{conversionExamples.map(([raw, detail])=><tr key={raw} data-example={raw===38||undefined}>
              <th scope="row" title={detail}>{raw}</th><td>{scaleScore(raw)}</td><td><span className={layout.track}><span style={{width:scaleScore(raw)+"%"}} /></span></td>
            </tr>)}</tbody>
          </table>
        </div>
        <p id="holland-scoring-table-caption-scroll-hint">{copy?.hint ?? "把其中一项从 3 改成 4，原始分就从 38 变成 39，报告分从 70 变成 72.5。其余五类兴趣分保持不变。"}</p>
        <p>{copy?.note ?? <>查职业时，系统比较六维兴趣的高低起伏。六项分数的标准差小于 10 时，先给试做示例，暂缓个性化排序。743 组<a href="https://www.onetcenter.org/reports/OIP.html">职业兴趣数据</a>和 1,046 份<Link prefetch={false} href="/zh/career">公开职业档案</Link>是职业参考资料，不能用来计算人群百分位。</>}</p>
      </div>
    </Scoring>
  </div>;
}

const traditionalScoring = {
  title:"為什麼要先從原始分數扣掉 10 分？",
  intro:<>依照<a href="#holland-flow">作答方式</a>，每項活動最少 1 分，最多 5 分。即使十題都選「非常不喜歡」，加起來還是有 10 分。先扣掉這 10 分，才看得出你的選擇比最低分高多少。</>,
  rules:[
    ["原始總分","把同一型的 10 題相加，最低 10 分，最高 50 分。"],
    ["可變動的範圍","50 − 10 = 40。每題從 1 分開始，最多能往上調四級。"],
    ["報告分數","（原始總分 − 10）÷ 40 × 100。單題提高一級，報告分數增加 2.5 分。"],
  ] as [string,string][],
  explanation:<>
    <p>十題都選中間的 3 分，原始總分是 30，換算後是 50 分。五題選 1、五題選 5，也會得到 50 分。前一種答法對各項活動的感受相近，後一種則有明顯的好惡，值得回頭看看自己特別喜歡哪幾項活動。</p>
    <p><Link href="/zh-TW/reports/samples/holland" prefetch={false}>公開報告範例</Link>中，研究型 I 和藝術型 A 的原始總分都是 40，換算後同為 75 分。三字何倫碼依 R、I、A、S、E、C 的順序顯示<a href="#faq-riasec-code">同分的字母</a>。I 雖然排在 A 前面，兩者的興趣分數一樣高。</p>
  </>,
  example:"實作型的 70 分怎麼算出來？",
  steps:[
    ["加總十題的分數","假設八項活動選了「喜歡」，兩項選了中間那一格。8 × 4 + 2 × 3 = 38。"],
    ["扣掉最低分","38 − 10 = 28。和十題都選最低分相比，這組回答加起來多了 28 分。"],
    ["換算成報告分數","28 除以 40 得到 0.7，再乘以 100 得到 70 分。這個分數表示喜歡的程度，無法看出你超過多少人。"],
  ] as [string,string][],
  caption:"原始總分與報告分數對照",
  columns:["原始總分","報告分數","量尺位置"],
  hint:"把其中一題從 3 改成 4，原始總分就從 38 變成 39，報告分數從 70 變成 72.5。其他五型的分數不變。",
  note:<>系統會比對六型興趣分數的高低起伏。六項分數的標準差小於 10 時，先選一項任務試做，報告暫不列出職業排名。743 組<a href="https://www.onetcenter.org/reports/OIP.html">職業興趣資料</a>和 1,046 份<Link prefetch={false} href="/zh-TW/career">公開職業檔案</Link>可供探索職業，無法用來計算個人的百分等級。</>,
};

const englishScoring = {
  title:"Why subtract 10 from the raw score?",
  intro:<>You <a href="#holland-flow">rate each activity</a> from 1 to 5. Even if you strongly dislike all ten activities, your ratings add up to 10. Subtracting 10 tells you how far your total sits above that minimum.</>,
  rules:[
    ["Raw score","Add the ten ratings for one interest area. The lowest possible total is 10 and the highest is 50."],
    ["Range","50 − 10 = 40. Each of the ten ratings can rise four steps from 1 to 5."],
    ["Report score","(Raw score − 10) ÷ 40 × 100. Raising one rating by one step adds 2.5 points."],
  ] as [string,string][],
  explanation:<>
    <p>Ten ratings of 3 add up to 30, giving you a score of 50. Five ratings of 1 and five of 5 also give you 50. In the second case, the midpoint hides strong preferences. Which five activities would you jump at the chance to do?</p>
    <p>In the <Link href="/en/reports/samples/holland" prefetch={false}>sample report</Link>, Investigative (I) and Artistic (A) both have raw scores of 40, or 75 on the report. The code reads IAR because the report lists <a href="#faq-riasec-code">tied interests</a> in R, I, A, S, E, C order. I and A carry equal weight here.</p>
  </>,
  example:"How do you get a score of 70 for Realistic interests?",
  steps:[
    ["Add the ten ratings","Suppose you give eight activities a 4 and two a 3. The total is 8 × 4 + 2 × 3 = 38."],
    ["Subtract the minimum","38 − 10 = 28. Your ratings add up to 28 points above the lowest possible total."],
    ["Convert to a 0–100 score","Divide 28 by 40 to get 0.7 and multiply by 100. Your score of 70 describes how much you like these activities. It tells you nothing about how many people scored below you."],
  ] as [string,string][],
  caption:"Raw scores and report scores for one interest area",
  columns:["Raw score","Report score","Scale (0–100)"],
  hint:"Change one rating from 3 to 4. Your raw score rises from 38 to 39 and your report score from 70 to 72.5. The other five interest scores stay the same.",
  note:<>Career suggestions depend on how much your six scores vary. If their standard deviation is below 10, the report suggests tasks to try and holds off on ranking careers. The 743 <a href="https://www.onetcenter.org/reports/OIP.html">occupational interest profiles</a> and 1,046 <Link href="/en/career" prefetch={false}>career guides</Link> describe occupations. They can’t tell you your percentile among other test takers.</>,
};
