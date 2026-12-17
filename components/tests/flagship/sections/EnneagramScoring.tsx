import { Scoring } from "../../master/Scoring";
import layout from "../../master/scoring.module.css";
import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import type { DisplayLocale } from "@/lib/i18n/locales";
import Link from "next/link";
import { enneagramLanding } from "@/content/tests/flagship/enneagram-personality-test-nine-types";
import styles from "../../holland-flagship.module.css";

const scale = (r: number) => 25 * (r + 2);
const x = (r: number) => 54 + (r + 2) * 99;
const y = (score: number) => 184 - score * 1.52;
const five = 0.331818;

function ConversionPlot({ locale }: { locale: DisplayLocale }) {
  const t = wording(locale);
  const score = scale(five);
  return (
    <figure className={styles.zhScoringPlot} data-flagship-chart="signedWeights">
      <div className={styles.zhScoringFormula}>
        <p id="enneagram-plot-title">{t("原始强度与报告分数的对应关系", "原始強度與報告分數的對應關係", "From raw intensity to report score")}</p>
        <p className={styles.formula}>{t("显示分 = 25 × (", "顯示分 = 25 × (", "Score = 25 × (")}<var>R</var> + 2)</p>
        <p>{t("横轴为原始强度 R，纵轴为显示分。原始强度每增加 1，显示分就增加 25 分。", "橫軸為原始強度 R，縱軸為顯示分。原始強度每增加 1，顯示分就增加 25 分。", "The horizontal axis shows raw intensity R. Each increase of 1 in R adds 25 points on the vertical axis.")}</p>
      </div>
      <svg viewBox="0 0 480 225" role="img" aria-labelledby="enneagram-plot-title" aria-describedby="enneagram-plot-caption">
        {[-2, -1, 0, 1, 2].map(r => (
          <g key={r}>
            <line className={styles.zhScoringGridLine} x1={54} y1={y(scale(r))} x2={450} y2={y(scale(r))} />
            <line className={styles.zhScoringGridLine} x1={x(r)} y1={32} x2={x(r)} y2={184} />
            <text x={locale==="zh-TW" || (locale==="en" && r===-2) ? 34 : 43} y={y(scale(r)) + 6} textAnchor="end">{scale(r)}</text>
            <text x={x(r)} y={locale==="zh" ? 210 : 216} textAnchor="middle">{r}</text>
          </g>
        ))}
        <path className={styles.zhScoringArea} d="M54 184 L450 32 L450 184 Z" />
        <path className={styles.zhScoringDiagonal} d="M54 184 L450 32" />
        <path className={styles.zhScoringMarkerGuide} d={`M54 ${y(score)} H${x(five)} V184`} />
        <circle className={styles.zhScoringDot} cx={x(five)} cy={y(score)} r={5.5} />
        <text className={styles.zhScoringPlotValue} x={x(five) - 12} y={y(score) - 14} textAnchor="end">{five.toFixed(3)} → {score.toFixed(2)}</text>
      </svg>
      <figcaption id="enneagram-plot-caption">{t("琥珀色圆点标出公开样张中的五号。计算时用 0.331818，图中简写为 0.332，换算后为 58.30 分。", "琥珀色圓點標出公開範例中的五號。計算時用 0.331818，圖中簡寫為 0.332，換算後為 58.30 分。", "The amber dot marks Type 5 in the sample. The chart abbreviates 0.331818 to 0.332. Using the full six decimals gives 58.30.")}</figcaption>
    </figure>
  );
}

export function EnneagramScoring({ locale }: { locale: DisplayLocale }) {
  const t = wording(locale);
  const chapter = enneagramLanding[locale].chapters[6];
  const [method, , , links] = chapter.blocks;
  const one = 0.273885;
  const rows = [
    [-2, t("量尺下限", "量尺下限", "Lower endpoint")],
    [0, t("所有题都选中立，或正负贡献恰好抵消", "所有題都選中立，或正負分數恰好抵消", "All neutral answers, or exactly offsetting contributions")],
    [one, method.examples[1].label + " · " + method.examples[1].text],
    [five, method.examples[0].label + " · " + method.examples[0].text],
    [2, t("量尺上限", "量尺上限", "Upper endpoint")],
  ] as const;
  const note = links.items[0];
  const local = locale==="zh-TW" ? twMethod(note.href) : locale==="en" ? enMethod(note.href) : undefined;
  return <div id={chapter.aliases[0]} className={layout.weighted}>
    <Scoring title={<span id="enneagram-scale-heading">{local?.title ?? "同一道题为什么能让两项分数一升一降？"}</span>}
      intro={local?.intro ?? "从“非常不同意”到“非常同意”，五档回答依次记为 −2、−1、0、+1、+2。每道题对不同类型有各自的权重。把答案值乘以权重，才知道这一题给该型加了几分或减了几分。"}
      rules={local?.rules ?? [
        ["第 14 题选 +2",<span key="q14" id="enneagram-weights">选“非常同意”时，同一个回答分别计入九号与八号。</span>],
        ["九号 · 正权重","+2 × 1.00 = +2.00。累计分增加 2.00。"],
        ["八号 · 负权重","+2 × (−0.35) = −0.70。累计分减少 0.70。"],
      ]}
      explanation={local?.explanation ?? <>
        <p>负号已经改变计分方向，不需要再反向算一次。把每一型的贡献相加，再除以该型所有权重的绝对值之和，得到 −2 到 +2 之间的原始强度。<Link href={note.href} prefetch={false}>计分技术说明</Link>列出了具体规则。</p>
        <p>原始强度为 0 时，报告显示 50 分。逐题都选中立，或正负贡献刚好抵消，都可能得到这个分数。九项分别换算，合计无需等于 100。</p>
      </>}
      chart={<ConversionPlot locale={locale}/>}
      example={<span id="enneagram-steps-heading">{local?.example ?? "五号为什么比一号高 1.45 分？"}</span>}
      steps={local?.steps ?? [
        ["先看累计分",<>在<Link href="/zh/reports/samples/enneagram" prefetch={false}>公开样张</Link>中，一号累计 4.30，五号累计 3.65。单看这一项，一号更高。</>],
        ["比较权重总量",<>按<a href="#enneagram-weights">第 14 题的算法</a>，负权重也取绝对值计入分母。一号除以 15.70，五号只需除以 11.00。</>],
        ["比较原始强度",<>看<a href="#enneagram-conversion">换算表</a>，五号反超一号约 0.057933。将差值乘以 25，得到报告分差。</>],
      ]} calculation="58.30 − 56.85 =" result="1.45">
      <div className={layout.norms} id="enneagram-conversion">
        <table><caption id="enneagram-table-caption"><span id="enneagram-table-heading">{local?.caption ?? "原始强度与报告分数"}</span></caption>
          <thead><tr><th scope="col">{local?.raw ?? "原始强度"}</th><th scope="col">{local?.score ?? "报告分"}</th><th scope="col">{local?.detail ?? "换算示例"}</th></tr></thead>
          <tbody>{rows.map(([r,detail])=><tr key={r} data-example={r===five||undefined}><th scope="row">{r}</th>
            <td>{Number.isInteger(r)?scale(r):scale(r).toFixed(2)}</td><td>{detail}</td></tr>)}</tbody>
        </table>
        <p id={local ? "enneagram-table-caption-scroll-hint" : undefined}>{local?.end ?? <>排序时，每项原始强度都减去九项的平均值，差值相同就按型号先后显示。读<a href="#profiles">近分报告</a>时，可以把两个候选都留下来。</>}</p>
      </div>
    </Scoring>
  </div>;
}

function twMethod(href:string){
  return {
    title:"為什麼同一個回答會讓一項加分、另一項扣分？",
    intro:"從「非常不同意」到「非常同意」，五個選項依序計為 −2、−1、0、+1、+2。將答案的分數乘以這道題對各型的權重，就知道這一題分別替哪些類型加了幾分、扣了幾分。",
    rules:[
      ["第 14 題選 +2",<span key="q14" id="enneagram-weights">選「非常同意」時，這個回答會同時計入九號與八號。</span>],
      ["九號的權重為正","+2 × 1.00 = +2.00。九號的累計分數增加 2.00 分。"],
      ["八號的權重為負","+2 × (−0.35) = −0.70。八號的累計分數減少 0.70 分。"],
    ] as [string,React.ReactNode][],
    explanation:<>
      <p>負號已經改變計分方向，不必再反向計分。加總同一型各題的加權分數，再除以該型所有權重的絕對值總和，就得到 −2 到 +2 之間的原始強度。詳細規則可查閱<Link href={href} prefetch={false}>計分技術說明</Link>。</p>
      <p>原始強度為 0 時，報告會顯示 50 分。每題都選中立，或正負分數剛好抵銷，都會得到這個結果。九項分數各自換算，加起來不必等於 100。</p>
    </>,
    example:"為什麼五號比一號高出 1.45 分？",
    steps:[
      ["看累計分數",<>在<Link href="/zh-TW/reports/samples/enneagram" prefetch={false}>公開報告範例</Link>中，一號累計 4.30 分，五號累計 3.65 分。光看累計分數，一號比較高。</>],
      ["比較分母",<>以<a href="#enneagram-weights">第 14 題的權重</a>為例，八號的 −0.35 要以 0.35 計入分母。算完各題後，一號的累計分數要除以 15.70，五號只需除以 11.00。</>],
      ["比較原始強度",<>對照<a href="#enneagram-conversion">換算表</a>，五號的原始強度反而比一號高出約 0.057933。把差距乘以 25，就是報告中的分數差距。</>],
    ] as [string,React.ReactNode][],
    caption:"原始強度與報告分數對照",raw:"原始強度",score:"報告分數",detail:"換算範例",
    end:<>排序時，各型的原始強度都會減去九型的平均值。差值相同時，依型號由小到大顯示。遇到<a href="#profiles">分數接近的情形</a>，可以先保留兩個候選類型。</>,
  };
}

function enMethod(href:string){
  return {
    title:"How can one answer raise one score and lower another?",
    intro:"The five responses from “Strongly disagree” to “Strongly agree” count as −2, −1, 0, +1 and +2. Multiply your response by the weight the question carries for each type to see how much it adds or subtracts.",
    rules:[
      ["Item 14",<span key="q14" id="enneagram-weights">Choosing “Strongly agree” gives a response value of +2 for both Type 9 and Type 8.</span>],
      ["Type 9 · Positive weight","+2 × 1.00 = +2.00. The weighted total rises by 2.00."],
      ["Type 8 · Negative weight","+2 × (−0.35) = −0.70. The weighted total falls by 0.70."],
    ] as [string,React.ReactNode][],
    explanation:<>
      <p>The negative weight already reverses the direction. For each type, add the weighted responses and divide by the sum of the absolute weights. This gives a raw intensity between −2 and +2. See the <Link href={href} prefetch={false}>technical notes</Link> for the scoring method.</p>
      <p>A raw intensity of 0 gives a report score of 50. You can reach that midpoint by choosing neutral every time or when positive and negative contributions cancel out. Each type has its own score, so the nine scores don’t have to add up to 100.</p>
    </>,
    example:"Why does Type 5 finish 1.45 points ahead of Type 1?",
    steps:[
      ["Compare the totals",<>In the <Link href="/en/reports/samples/enneagram" prefetch={false}>sample report</Link>, Type 1 has the higher weighted total at 4.30, compared with 3.65 for Type 5.</>],
      ["Check the denominators",<>For <a href="#enneagram-weights">item 14</a>, the weight of −0.35 counts as 0.35 in the denominator for Type 8. Adding the absolute weights across all items gives 15.70 for Type 1 and just 11.00 for Type 5.</>],
      ["Compare raw intensities",<>After division, the <a href="#enneagram-conversion">conversion table</a> shows Type 5 ahead by about 0.057933. Multiply the gap by 25 to get the difference in report scores.</>],
    ] as [string,React.ReactNode][],
    caption:"Raw intensities and report scores",raw:"Raw intensity",score:"Score",detail:"Example",
    end:<>To rank the types, the test subtracts the average of all nine raw intensities from each one. Ties appear in type number order. If your <a href="#profiles">top scores are close</a>, consider both candidates.</>,
  };
}
