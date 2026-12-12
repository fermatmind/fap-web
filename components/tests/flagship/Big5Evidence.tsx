import {copy,type Big5Locale} from "@/content/tests/flagship/big5/copy";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { editions } from "@/content/tests/flagship/big5";
import { HollandScrollRegion } from "../HollandScrollRegion";
import { BandRuler, EffectFigure } from "./sections/EditorialSlot";
import base from "../holland-flagship.module.css";
import iq from "../trio/iq-an-landing.module.css";
import s from "./big5.module.css";

export function Big5Accuracy({lead,locale="zh"}:{lead:string;locale?:Big5Locale}) {
const words=copy[locale];
const { more, slots }=editions[locale];
const checks = [
  [words.internalConsistency, words.doItemsWithinAFacet],
  [words.testRetestReliability, words.howConsistentAreResultsWhen],
  [words.validity, words.whatIndependentEvidenceSupportsThe],
] as const;


  const data = slots[11];
  const [bias, validity] = more[11];
  return <div className={base.zhEditorialBody+" "+base.zhAccuracy}>
    <p><strong>{lead}</strong></p>
    <h3>{words.whatDoReliabilityAndValidity}</h3>
    <p>{words.reliabilityConcernsConsistencyValidityConcerns}</p>
    <ul className={base.zhEditorialChecks}>
      {checks.map(([title,detail])=><li key={title}><Check size={17} aria-hidden/><span><strong>{title}{words.period}</strong>{detail}</span></li>)}
    </ul>
    <p>{words.answeringAsThePersonYou}<Link className={base.zhInlineLink} href={bias.href}>{bias.label}</Link> · <Link className={base.zhInlineLink} href={validity.href}>{validity.label}</Link></p>
    <h3>{words.howDifferentAreTheTh}</h3>
    <p>{data.accuracy}</p>
    <figure className={base.zhAccuracyFigure}>
      <strong>{words.extraversionIllustrativePercentileBands}</strong>
      <div className={base.zhAccuracyPlot} aria-hidden="true">
        <div className={base.zhAccuracyChange}><span>{words.percentilePoint}</span></div>
        <div className={base.zhAccuracyScale}>
          {[28,29,30,31,32].map(n=><div key={n} data-point={n===30?"from":n===31?"to":undefined}><i/><span>{n}</span></div>)}
        </div>
      </div>
      <figcaption>{words.theThPercentileIsIn}{data.critical}{words.theGapAloneCannotTell}</figcaption>
    </figure>
    <p>{words.nowLookAtAllFive}</p>
    <div className={s.bandGuide}><BandRuler data={data}/></div>
    <div className={base.zhEditorialCards}>
      <article><h4>{data.sample.title}</h4><p>{data.sample.text}</p></article>
      <article><h4>{data.limits.title}</h4>{data.limits.items.map(item=><p key={item}>{item}</p>)}</article>
    </div>
    <p>{words.beforeComparingReportsCheck}<a href="#big5-scoring" className={base.zhInlineLink}>{words.howScoresWereConverted}</a>{words.andTheReferenceGroupThen}<a href="#big5-retest" className={base.zhInlineLink}>{words.whenToRetest}</a>{words.period}</p>
    <h3>{words.whenShouldYouAskSomeone}</h3>
    <p>{words.supposeYouScoreLowOn}</p>
  </div>;
}

export function Big5Outcomes({lead,locale="zh"}:{lead:string;locale?:Big5Locale}) {
const words=copy[locale];
const { more, slots, socialExperiment }=editions[locale];
const activity = [
  [3,words.readTheSample,words.compareConscientiousnessOrderlinessAndSelf],
  [5,words.compareTwoExperiences,words.recallATimelyStartAnd],
  [8,words.takeOneSmallStep,words.produceAVisibleFirstDraft],
  [4,words.keepARecord,words.logPlannedAndActualStart],
] as const;


  const { studies, experiment } = slots[12];
  const [plan] = more[12];
  return <div className={base.zhEditorialBody}>
    <p>{lead}</p>
    <h3>{words.whatDidTheTwoReviews}</h3>
    <p>{words.oneReviewComparedAcademicAnd}</p>
    <div className={iq.equations+" "+base.slotResearch+" "+s.studies}>
      {studies.map((study,i)=><article className={base.evidence} key={study.source.href}>
        <p className={base.overline}>{i===0?words.zellLesick:words.wilmotOnes}</p>
        <strong>{i===0?"54":"92"}{words.metaAnalyses}</strong>
        <h3>{i===0?words.conscientiousnessAndPerformanceAtSchool:words.conscientiousnessAndOccupationalVariables}</h3>
        <EffectFigure study={study}/>
        <p>{study.interpretation}</p>
        <a href={study.source.href} aria-label={study.source.label}>{words.readTheStudyPMID}{study.source.label.split("PMID ")[1]}<ArrowUpRight size={15} aria-hidden/></a>
      </article>)}
    </div>
    <p className={base.note}>{words.bothChartsUseToDisplay}</p>
    <aside className={base.zhEditorialCallout}>
      <h4>{words.howLargeIsACorrelation}</h4>
      <p><a className={base.zhInlineLink} href="https://doi.org/10.1177/2515245919847202">{words.funderOzer}</a>{words.proposedBenchmarksForPersonalityAnd}</p>
      <div className={s.effects}>{[words.tiny,words.small,words.medium,words.large].map(label=><span key={label}>{label}</span>)}</div>
      <p>{words.theseExamplesReferToR}</p>
    </aside>
    <article className={base.slotSubsection} aria-labelledby="big5-practice-heading">
      <h3 id="big5-practice-heading">{words.aMinuteExerciseInConscientiousness}</h3>
      <p>{words.tryThisAloneOrWith}</p>
      <div className={base.classroom}>
        <p>{words.timeAllocationSegmentLengthsCorrespond}</p>
        <div className={base.timebar} aria-hidden>{activity.map(([minutes])=><span key={minutes} style={{flex:minutes}}>{minutes}</span>)}</div>
        <HollandScrollRegion labelId="big5-practice-heading" locale={locale}>
          <ol>{activity.map(([minutes,title,detail])=><li key={title}><span>{minutes}{words.min}</span><h4>{title}</h4><p>{detail}</p></li>)}</ol>
        </HollandScrollRegion>
        <div className={base.links}>
          <Link className={base.zhInlineLink} prefetch={false} href={`/${locale}/reports/samples/big5`}>{words.openTheSampleReport}</Link>
          <a className={base.zhInlineLink} href="#trio-insight">{words.compareFacets}</a>
          <a className={base.zhInlineLink} href="#big5-application">{words.exploreWorkSituations}</a>
        </div>
      </div>
    </article>
    <h3>{words.whatCanYouLearnIn}</h3>
    <p>{words.chooseOneSettingTheFirst}</p>
    <div className={base.zhEditorialCards+" "+s.trials}>
      {[experiment,socialExperiment].map(e=><article key={e.action}>
        <h4>{e.action}</h4><blockquote>{e.example}</blockquote><p>{e.output}</p><p>{e.check}</p>
      </article>)}
    </div>
    <p><Link className={base.zhInlineLink} href={plan.href}>{plan.label}<ArrowUpRight size={15} aria-hidden/></Link></p>
  </div>;
}
