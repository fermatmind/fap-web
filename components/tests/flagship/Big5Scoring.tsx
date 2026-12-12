import {copy,type Big5Locale} from "@/content/tests/flagship/big5/copy";
import { ArrowRight } from "lucide-react";
import { HollandScrollRegion } from "../HollandScrollRegion";
import base from "../holland-flagship.module.css";

export function Big5Scoring({lead,locale="zh"}:{lead:string;locale?:Big5Locale}) {
const words=copy[locale];
const steps = [
  [words.alignTheDirectionOfEach, words.chooseFromToPositivelyKeyed, words.seeAnExample, "#big5-start"],
  [words.averageThreeItemsForOne, words.supposeTheThreeSelfDiscipline, words.compareAllSixFacets, "#trio-exploration"],
  [words.averageSixFacetsForOne, words.supposeTheSixConscientiousnessMeans, words.checkTheReport, "#big5-score-examples"],
] as const;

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
const example = 4;
function linearScale() {
  const value = linear(example);
  return <figure className={base.zhScoringPlot} data-linear-scale="">
    <div className={base.zhScoringFormula}>
      <p>{words.noSuitableReferenceFromTrait}</p>
      <p className={base.formula}>{words.linearScoreM}</p>
      <p>{words.mIsTheTraitMean}{example}{words.convertsTo}{value}{words.points}</p>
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
    <figcaption id="big5-linear-caption">{words.theHorizontalAxisShowsTrait}</figcaption>
  </figure>;
}


  return <div className={base.zhScoringMethod}>
    <p>{lead}{words.withASuitableSampleThe}<a className={base.zhInlineLink} href="#big5-standardization">{words.referencePercentile}</a>{words.toShowRelativeStandingOtherwise}</p>
    <section aria-labelledby="big5-steps-heading">
      <h3 id="big5-steps-heading">{words.fromOneResponseToConscientiousness}</h3>
      <ol className={base.zhScoringSteps}>
        {steps.map(([title,detail,label,href],i)=><li key={href}>
          <a href={href}>
            <span className={base.zhScoringStepBadge} aria-hidden="true">{i+1}</span>
            <div><h4>{title}</h4><p>{detail}</p><span className={base.zhScoringStepLink}>{label}<ArrowRight size={15} aria-hidden/></span></div>
          </a>
        </li>)}
      </ol>
    </section>
    <section aria-labelledby="big5-percentile-heading">
      <h3 id="big5-percentile-heading">{words.howCouldAMeanOf}</h3>
      <p>{words.supposeAReferenceGroupAverages}</p>
      <figure className={base.zhScoringPlot}>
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
      </figure>
    </section>
    <section className={base.zhScoringTableSection} id="big5-score-examples">
      <h3>{words.oneMeanOfWhyMight}</h3>
      <p>{words.theThPercentileDescribesA}<a className={base.zhInlineLink} href="#big5-linear">{words.rescalingTo}</a>{words.tellsYouNothingAboutHow}</p>
      <HollandScrollRegion labelId="big5-score-caption" locale={locale} kind="table">
        <table className={base.zhScoringTable}>
          <caption id="big5-score-caption">{words.theFirstThreeRowsUse}</caption>
          <thead><tr><th scope="col">{words.traitMeanM}</th><th scope="col">{words.reportValue}</th><th scope="col">{words.calculation}</th></tr></thead>
          <tbody>{examples.map(([m,value,detail])=><tr key={value}><th scope="row">{m}</th><td>{value}</td><td>{detail}</td></tr>)}</tbody>
        </table>
      </HollandScrollRegion>
    </section>
    <section id="big5-linear"><h3>{words.howDoIReadA}</h3><p>{words.theScaleSpansFourUnits}</p>{linearScale()}</section>
  </div>;
}
