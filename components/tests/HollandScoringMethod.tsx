import { HollandScrollRegion } from "./HollandScrollRegion";
import { ArrowRight } from "lucide-react";
import { hollandText, type HollandLocale } from "@/lib/tests/hollandLanding";
import styles from "./holland-flagship.module.css";

const scaleScore = (raw: number) => (raw - 10) * 2.5;
const plotX = (raw: number) => 54 + (raw - 10) * 9.9;
const plotY = (score: number) => 184 - score * 1.52;

function ConversionChart({ locale }: { locale: HollandLocale }) {
  const t = hollandText(locale);
  const raw = 38;
  const score = scaleScore(raw);
  return <figure className={styles.zhScoringPlot}>
    <div className={styles.zhScoringFormula}>
      <p id="holland-conversion-plot-heading">{t("原始分如何对应报告分？", "How do raw scores become report scores?", "原始分如何換算成報告分數？")}</p>
      <p className={styles.formula}><var>P</var> = 100 × (<var>S</var> − 10) ÷ 40</p>
      <p>{t("S 是单维原始总分，P 是换算后的兴趣分。", "S is the raw total for one interest area. P is the converted interest score.", "S 是單一興趣類型的原始總分，P 是換算後的興趣分數。")}</p>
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
    <figcaption id="holland-conversion-plot-caption">{t("横轴为原始总分（10–50），纵轴为报告兴趣分（0–100）。原始分每增加 1，报告分增加 2.5。", "The horizontal axis shows raw totals (10–50). The vertical axis shows report scores (0–100). One raw point adds 2.5 report points.", "橫軸是原始總分（10–50），縱軸是報告興趣分數（0–100）。原始分每增加 1 分，報告分增加 2.5 分。")}</figcaption>
  </figure>;
}

export function HollandScoringMethod({ locale }: { locale: HollandLocale }) {
  const t = hollandText(locale);
  const steps = [
    [t("按喜欢程度选 1–5", "Rate the activity from 1 to 5", "依喜歡程度選 1–5 分"), t("每道题描述一项活动，从非常不喜欢到非常喜欢选一档。", "Choose how much you would enjoy each activity, from strong dislike to strong liking.", "每題描述一項活動，從非常不喜歡到非常喜歡選一級。"), t("了解作答流程", "See how to take the test", "了解作答流程"), "#holland-flow"],
    [t("把同一维的 10 题相加", "Add the 10 ratings for each interest area", "加總同一型的 10 題"), t("同一维的 10 个选项分相加，得到 10–50 的原始总分 S。", "Adding the 10 ratings for one interest area gives a raw total S from 10 to 50.", "同一型的 10 題分數相加，得到 10–50 的原始總分 S。"), t("查看原始分示例", "See a raw-score example", "查看原始分範例"), "#faq-riasec-calculation"],
    [t("换算成 0–100 分", "Convert to a 0–100 score", "換算成 0–100 分"), t("六个维度各自换算，再按分数由高到低排列，取前三个字母。", "Convert each area separately, then use the letters for the three highest scores.", "六型各自換算，再按分數由高到低取前三個字母。"), t("查看报告分对照", "See the conversion table", "查看報告分數對照"), "#holland-score-conversion-table"],
  ] as const;
  const conversionExamples = [
    [10, t("10 题都选 1 分时，这一维达到量尺下限。", "All ten answers are rated 1, the bottom of the scale.", "10 題都選 1 分，達到量尺下限。")],
    [38, t("例如 8 题选 4 分、2 题选 3 分。", "For example, eight answers at 4 and two at 3.", "例如 8 題選 4 分、2 題選 3 分。")],
    [39, t("在上一行的基础上，把其中一题提高一档。", "Raise any one answer in the previous example by one level.", "在上一列的基礎上，把其中一題提高一級。")],
    [50, t("10 题都选 5 分时，这一维达到量尺上限。", "All ten answers are rated 5, the top of the scale.", "10 題都選 5 分，達到量尺上限。")],
  ] as const;
  return <div className={styles.zhScoringMethod} id="faq-riasec-calculation" data-holland-scoring>
    <p>{t("费马霍兰德职业兴趣测试共 60 题，每个 RIASEC 维度各 10 题。单维的原始总分按固定公式换算为 0–100 分。", "The FermatMind Holland test has 60 questions, 10 in each RIASEC area. A fixed formula converts each raw total to a score from 0 to 100.", "費馬霍蘭德職業興趣測驗共 60 題，RIASEC 六型各 10 題。每一型的原始總分依固定公式換算為 0–100 分。")} <a className={styles.zhInlineLink} href="#faq-riasec-code">{t("阅读三字代码与近分", "Read the three-letter code and close scores", "閱讀三字何倫碼與近分")}</a></p>

    <section aria-labelledby="holland-scoring-scale-heading">
      <h3 id="holland-scoring-scale-heading">{t("怎样把 10–50 分换算成 0–100 分？", "How do you convert 10–50 to 0–100?", "如何把 10–50 分換算成 0–100 分？")}</h3>
      <p>{t("10 和 50 分别是原始分的两个端点，对应 0 和 100。它们来自题量和作答范围。图中的直线描述的是分数换算关系，人群百分位需要用另外的常模数据计算。", "Raw totals of 10 and 50 map to 0 and 100. These limits come from the item count and rating range. The line shows the score conversion. Population percentiles require separate norm data.", "原始分的兩個端點 10 和 50 分別對應 0 和 100，取決於題數與作答範圍。直線表示分數換算，群體百分等級需要另有常模資料。")}</p>
      <ConversionChart locale={locale} />
    </section>

    <section aria-labelledby="holland-scoring-steps-heading">
      <h3 id="holland-scoring-steps-heading">{t("从选项到结果的三个步骤", "Three steps from answers to scores", "從選項到結果的三個步驟")}</h3>
      <ol className={styles.zhScoringSteps}>
        {steps.map(([title, detail, label, href], index) => <li key={href}>
          <a href={href}>
            <span className={styles.zhScoringStepBadge} aria-hidden="true">{index + 1}</span>
            <div><h4>{title}</h4><p>{detail}</p><span className={styles.zhScoringStepLink}>{label}<ArrowRight size={15} aria-hidden /></span></div>
          </a>
        </li>)}
      </ol>
    </section>

    <section className={styles.zhScoringTableSection} id="holland-score-conversion-table" aria-labelledby="holland-score-conversion-heading">
      <h3 id="holland-score-conversion-heading">{t("38 分和 39 分，换算后差多少？", "How far apart are raw totals of 38 and 39?", "38 分和 39 分換算後差多少？")}</h3>
      <p>{t("原始总分为 38 时，100 × (38 − 10) ÷ 40 = 70。如果其中一题提高一档，其余不变，原始分变为 39，报告分升到 72.5。", "A raw total of 38 gives 70. If one answer goes up by one level and the rest stay the same, the raw total becomes 39 and the report score becomes 72.5.", "原始總分 38 換算為 70。如果其中一題提高一級，其餘作答不變，原始分變為 39，報告分升到 72.5。")}</p>
      <HollandScrollRegion labelId="holland-scoring-table-caption" locale={locale} kind="table">
        <table className={styles.zhScoringTable}>
          <caption id="holland-scoring-table-caption">{t("单维 10 题的原始总分与报告兴趣分对照", "Raw totals and report scores for one 10-item interest area", "單一興趣類型的 10 題原始總分與報告分數對照")}</caption>
          <thead><tr><th scope="col">{t("原始总分", "Raw total", "原始總分")}</th><th scope="col">{t("报告兴趣分", "Report interest score", "報告興趣分數")}</th><th scope="col">{t("怎样产生这组分数", "How the total is obtained", "如何得到這個總分")}</th></tr></thead>
          <tbody>{conversionExamples.map(([raw, detail]) => <tr key={raw}><th scope="row">{raw}</th><td>{scaleScore(raw)}</td><td>{detail}</td></tr>)}</tbody>
        </table>
      </HollandScrollRegion>
    </section>
  </div>;
}
