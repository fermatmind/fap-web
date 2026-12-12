import {copy,type Big5Locale} from "@/content/tests/flagship/big5/copy";
import Link from "next/link";
import { ArrowUpRight, Check, Info } from "lucide-react";
import { editions } from "@/content/tests/flagship/big5";
import base from "../holland-flagship.module.css";

export function Big5Retest({lead,locale="zh"}:{lead:string;locale?:Big5Locale}) {
const words=copy[locale];
const { more }=editions[locale];
const stability = [
  [words.childhood, .31], [words.college, .54], [words.age, .64], [words.separatorAlt, .74],
] as const;
const y = (r: number) => 225 - 180 * r;
const x = (i: number) => 86 + i * 122;


  const guide = more[8][0];
  return <div className={base.zhEditorialBody}>
    <p><strong>{words.yesTheTimingAndSize}</strong>{lead}</p>
    <p>{words.researchersCompareTheRelativeOrder}</p>
    <figure className={base.zhScoringPlot}>
      <div className={base.zhScoringFormula}><p>{words.rankOrderStabilityOfPersonality}</p></div>
      <svg viewBox="0 0 526 278" role="img" aria-labelledby="rank-title" aria-describedby="rank-note">
        <title id="rank-title">{words.groupEstimatesByAge + stability.map(([label,r])=>label+" "+r).join(words.comma)}</title>
        {[0,.25,.5,.75,1].map(r=><g key={r}>
          <line className={base.zhScoringGridLine} x1="62" x2="506" y1={y(r)} y2={y(r)}/>
          <text x="52" y={y(r)+6} textAnchor="end">{r.toFixed(2)}</text>
        </g>)}
        <text x="506" y="28" textAnchor="end">{words.upperLimitR}</text>
        <polyline fill="none" stroke="#ffc779" strokeWidth="4" points={stability.map(([,r],i)=>x(i)+","+y(r)).join(" ")}/>
        {stability.map(([label,r],i)=><g key={label} data-r={r}>
          <circle cx={x(i)} cy={y(r)} r="6" fill="#ffc779"/>
          <text x={x(i)} y={y(r)-15} textAnchor="middle">{r}</text>
          <text x={x(i)} y="258" textAnchor="middle">{label}</text>
        </g>)}
      </svg>
      <figcaption id="rank-note">{words.greaterStabilityStillAllowsChange}<a href="https://pubmed.ncbi.nlm.nih.gov/10668348/">{words.robertsDelVecchioPMID}</a></figcaption>
    </figure>
    <aside className={base.zhEditorialCallout}>
      <h4><Info size={19} aria-hidden/>{words.doesRMeanThatOf}</h4>
      <p>{words.noImagineEveryoneInA}</p>
      <ul className={base.zhCalloutLinks}><li><a href="#big5-standardization">{words.howToInterpretScores}<ArrowUpRight size={15} aria-hidden/></a></li></ul>
    </aside>
    <h3>{words.didYourFirstJobMake}</h3>
    <p>{words.atSchoolYouMightHave}</p>
    <h3>{words.isPersonalityFixedAfter}</h3>
    <p><a className={base.zhInlineLink} href="https://pubmed.ncbi.nlm.nih.gov/35834197/">{words.aMetaAnalysisByBleidorn}</a>{words.foundLimitedEvidenceOfFurther}</p>
    <h3>{words.whyMightARetestScore}</h3>
    <p>{words.poorSleepOrARecent}</p>
    <div className={base.zhEditorialCards}>
      <article><h4>{words.firstCheckWhetherTheReports}</h4><p>{words.checkTheVersionUnitsAnd}</p></article>
      <article><h4>{words.countOpportunitiesAsWellAs}</h4><p>{words.ifMeetingsWentFromWeekly}</p></article>
    </div>
    <h3>{words.whenIsItWorthRetaking}</h3>
    <p>{words.findASentenceInAn}</p>
    <ul className={base.zhEditorialChecks}>
      <li><Check size={17} aria-hidden/><span>{words.afterAnArgumentOrSeveral}</span></li>
      <li><Check size={17} aria-hidden/><span>{words.afterAMoveOrJob}</span></li>
      <li><Check size={17} aria-hidden/><span>{words.useTheSameVersionUnder}</span></li>
      <li><Check size={17} aria-hidden/><span>{words.keepBothReportsAndNote}<Link className={base.zhInlineLink} href={guide.href} prefetch={false}>{guide.label}<ArrowUpRight size={15} aria-hidden/></Link></span></li>
    </ul>
  </div>;
}
