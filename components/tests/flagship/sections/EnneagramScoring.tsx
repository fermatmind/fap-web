import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { HollandScrollRegion } from "@/components/tests/HollandScrollRegion";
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
            <text x={43} y={y(scale(r)) + 6} textAnchor="end">{scale(r)}</text>
            <text x={x(r)} y={210} textAnchor="middle">{r}</text>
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
  const [method, comparison, direction, links] = chapter.blocks;
  const one = 0.273885;
  const steps = [
    [t("查看作答说明", "查看作答說明", "See how to answer"), "#choose-version"],
    [t("看第 14 题的权重", "看第 14 題的權重", "Check the weights for item 14"), "#enneagram-weights"],
    [t("对照换算表", "對照換算表", "See the conversion table"), "#enneagram-conversion"],
  ] as const;

  const rows = [
    [-2, t("量尺下限", "量尺下限", "Lower endpoint")],
    [0, t("所有题都选中立，或正负贡献恰好抵消", "所有題都選中立，或正負分數恰好抵消", "All neutral answers, or exactly offsetting contributions")],
    [one, method.examples[1].label + " · " + method.examples[1].text],
    [five, method.examples[0].label + " · " + method.examples[0].text],
    [2, t("量尺上限", "量尺上限", "Upper endpoint")],
  ] as const;
  const note = links.items[0];
  return <>
    <div id={chapter.aliases[0]} className={styles.zhScoringMethod + " " + styles.zhScoringTableSection}>
      <p>{chapter.lead}{t("可以先看", "可以先看", "Compare the ")}<a className={styles.zhInlineLink} href="#profiles">{t("三种分数分布", "三種分數分佈", "three score patterns")}</a>{t("，再用下面的算例核对结果。", "，再用下面的算例核對結果。", " and check the arithmetic below.")}</p>
      <section aria-labelledby="enneagram-scale-heading">
        <h3 id="enneagram-scale-heading">{t("为什么 50 分是中立线？", "為什麼 50 分是中立線？", "Why is 50 neutral?")}</h3>
        <p>{t("每一型的原始强度都在 −2 到 +2 之间。把两端换算成 0 分和 100 分，正中间的 0 就对应 50 分。这个中点由公式决定，与其他人的得分无关。", "每一型的原始強度都在 −2 到 +2 之間。把兩端換算成 0 分和 100 分，正中間的 0 就對應 50 分。這個中點由公式決定，與其他人的得分無關。", "Raw intensity ranges from −2 to +2. Mapping those endpoints to 0 and 100 puts zero at 50. The formula sets that midpoint independently of anyone else’s scores.")}</p>
        <ConversionPlot locale={locale} />
      </section>
      <section aria-labelledby="enneagram-steps-heading">
        <h3 id="enneagram-steps-heading">{t("从 105 个回答到九项分数，只需三步", "從 105 個回答到九項分數，只需三步", "From 105 responses to nine scores in three steps")}</h3>
        <ol className={styles.zhScoringSteps}>
          {method.steps.map(({ label, text }, i) => (
            <li key={label}>
              <a href={steps[i][1]}>
                <span className={styles.zhScoringStepBadge} aria-hidden>{i + 1}</span>
                <div><h4>{label}</h4><p>{text}</p><span className={styles.zhScoringStepLink}>{steps[i][0]}<ArrowRight size={15} aria-hidden /></span></div>
              </a>
            </li>
          ))}
        </ol>
      </section>
      <section className={styles.zhScoringTableSection} id="enneagram-conversion" aria-labelledby="enneagram-table-heading">
        <h3 id="enneagram-table-heading">{comparison.title}</h3>
        <p>{comparison.text}</p>
        <HollandScrollRegion labelId="enneagram-table-caption" locale={locale} kind="table">
          <table className={styles.zhScoringTable}>
            <caption id="enneagram-table-caption">{t("原始强度与显示分换算表 · 一号和五号取自固定公开样张", "原始強度與顯示分換算表 · 一號和五號取自固定公開範例", "Score conversion · Types 1 and 5 come from the fixed sample")}</caption>
            <thead><tr><th scope="col">{t("原始强度 R", "原始強度 R", "Raw intensity R")}</th><th scope="col">{t("显示分", "顯示分", "Score")}</th><th scope="col">{t("计算示例与量尺位置", "計算示例與量尺位置", "Calculation or position")}</th></tr></thead>
            <tbody>{rows.map(([r, detail]) => (
              <tr key={r}><th scope="row" data-heading={locale === "zh" ? undefined : t("原始强度 R", "原始強度 R", "Raw intensity R")}>{r}</th><td data-heading={locale === "zh" ? undefined : t("显示分", "顯示分", "Score")}>{Number.isInteger(r) ? scale(r) : scale(r).toFixed(2)}</td><td data-heading={locale === "zh" ? undefined : t("计算示例与量尺位置", "計算示例與量尺位置", "Calculation or position")}>{detail}</td></tr>
            ))}</tbody>
          </table>
        </HollandScrollRegion>
      </section>
    </div>
    <h3 className={styles.zhScoringMatchHeading + " " + styles.zhScoringTableSection} id="enneagram-weights">{direction.title}</h3>
    <div className={styles.pool}>
      <div><strong>+2.00</strong><h3>{t("九号 · 正权重", "九號 · 正權重", "Type 9 · Positive weight")}</h3><p>{t("+2 × 1.00 = +2.00。九号的累计分增加 2.00，权重绝对值之和增加 1.00。", "+2 × 1.00 = +2.00。九號的累計分增加 2.00，權重絕對值之和增加 1.00。", "+2 × 1.00 = +2.00. The weighted sum increases by 2.00. The denominator includes 1.00.")}</p></div>
      <div><strong>−0.70</strong><h3>{t("八号 · 负权重", "八號 · 負權重", "Type 8 · Negative weight")}</h3><p>{t("+2 × (−0.35) = −0.70。八号的累计分减少 0.70，权重绝对值之和增加 0.35。", "+2 × (−0.35) = −0.70。八號的累計分減少 0.70，權重絕對值之和增加 0.35。", "+2 × (−0.35) = −0.70. The weighted sum falls by 0.70. The denominator includes 0.35.")}</p></div>
    </div>
    <p className={styles.note}>{direction.text}{t("九项分数各自换算，无需加到 100。", "九項分數各自換算，無需加到 100。", " Each scale stands alone. There’s no required total. ")}<Link href={note.href} prefetch={false}>{note.label}</Link></p>
  </>;
}
