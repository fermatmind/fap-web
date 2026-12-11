import { hollandChapterText } from "@/content/tests/flagship/holland";
import { HollandScrollRegion } from "@/components/tests/HollandScrollRegion";
import { ArrowRight } from "lucide-react";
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
    const steps = [
    [text.rateTheActivityFrom1To, text.chooseHowMuchYouWouldEnjoy, text.seeHowToTakeTheTest, "#holland-flow"],
    [text.addThe10RatingsForEach, text.addingThe10RatingsForOne, text.seeARawScoreExample, "#faq-riasec-calculation"],
    [text.convertToA0100Score, text.convertEachAreaSeparatelyThenUse, text.seeTheConversionTable, "#holland-score-conversion-table"],
  ] as const;
  const conversionExamples = [
    [10, text.allTenAnswersAreRated1],
    [38, text.forExampleEightAnswersAt4],
    [39, text.raiseAnyOneAnswerInThe],
    [50, text.allTenAnswersAreRated5],
  ] as const;
  return <div className={styles.zhScoringMethod} id="faq-riasec-calculation" data-holland-scoring>
    <p>{text.theFermatmindHollandTestHas60} <a className={styles.zhInlineLink} href="#faq-riasec-code">{text.readTheThreeLetterCodeAnd}</a></p>

    <section aria-labelledby="holland-scoring-scale-heading">
      <h3 id="holland-scoring-scale-heading">{text.howDoYouConvert1050}</h3>
      <p>{text.rawTotalsOf10And50}</p>
      <ConversionChart locale={locale} />
    </section>

    <section aria-labelledby="holland-scoring-steps-heading">
      <h3 id="holland-scoring-steps-heading">{text.threeStepsFromAnswersToScores}</h3>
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
      <h3 id="holland-score-conversion-heading">{text.howFarApartAreRawTotals}</h3>
      <p>{text.aRawTotalOf38Gives}</p>
      <HollandScrollRegion labelId="holland-scoring-table-caption" locale={locale} kind="table">
        <table className={styles.zhScoringTable}>
          <caption id="holland-scoring-table-caption">{text.rawTotalsAndReportScoresFor}</caption>
          <thead><tr><th scope="col">{text.rawTotal}</th><th scope="col">{text.reportInterestScore}</th><th scope="col">{text.howTheTotalIsObtained}</th></tr></thead>
          <tbody>{conversionExamples.map(([raw, detail]) => <tr key={raw}><th scope="row">{raw}</th><td>{scaleScore(raw)}</td><td>{detail}</td></tr>)}</tbody>
        </table>
      </HollandScrollRegion>
    </section>
  </div>;
}
