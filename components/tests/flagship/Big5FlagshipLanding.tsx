import { LocalizedAssessmentSchema } from "../LocalizedAssessmentSchema";
import {getLocalizedLanding} from "@/lib/tests/localized-landings";
import {copy,type Big5Locale} from "@/content/tests/flagship/big5/copy";
import { Big5Accuracy, Big5Outcomes } from "./Big5Evidence";
import { Big5Application } from "./Big5Application";
import { Big5ProfileCases } from "./Big5ProfileCases";
import { Big5Measurement } from "./Big5Measurement";
import Image from "next/image";
import type { ChapterHeading, FlagshipPrimaryCta, Thirteen } from "@/content/tests/flagship/schema";
import { editorialSlots, type Slot } from "@/content/tests/flagship/editorial";
import { editions } from "@/content/tests/flagship/big5";
import { validateFlagshipVariants, validatePortraits } from "@/lib/tests/flagshipValidation";
import Link from "next/link";

import { findHistoryPerson, historyPeople } from "@/lib/entertainment/global-history/people";
import { globalHistoryPortraitPath, globalHistoryResultPath } from "@/lib/entertainment/global-history/config";
import { defineFlagshipLanding } from "./FlagshipLandingShell";
import { FlagshipFirstQuestionCard } from "./FlagshipFirstQuestionCard";
import { FlagshipFaqSchema } from "./FlagshipFaqSection";
import { FlagshipPrimaryLink } from "./FlagshipHero";
import { Big5ProfilePreview } from "./Big5ProfilePreview";
import { Big5FirstAnswer } from "./Big5FirstAnswer";
import { EditorialSlot } from "./sections/EditorialSlot";
import { Big5Scoring } from "./Big5Scoring";
import { Big5Retest } from "./Big5Retest";
import base from "../holland-flagship.module.css";
import s from "./big5.module.css";

function landingFor(locale: Big5Locale){
const words=copy[locale];
const { chapterMeta, faq, more, slots, socialExperiment, stories, toolLinks, measurementLeads, dimensionGuide, traits }=editions[locale];
const leads = [
  words.theBigFiveDescribesHow,
  measurementLeads[2],
  measurementLeads[3],
  measurementLeads[4],
  words.eachTraitSummarizesSixFacets,
  words.theSampleShowsHowSomeone,
  words.fermatmindGroupsYourAnswersInto,
  words.ifYouTakeTheTest,
  words.whenAnotherTeamWantsRush,
  words.allowAboutMinutesForQuestions,
  words.onlineSelfReportCanHelp,
  words.onAverageHigherConscientiousnessIs,
  words.eightAnswersAboutTakingThe,
];
const big5Chapters = chapterMeta.map((meta,i) => {
  const slot = (i+1) as Slot;
  const block = slots[slot];
  return { ...meta, lead: leads[i], mode: editorialSlots[slot], blocks: block ? [block] : [] };
});
function Preview() {
  return <div id="scored-report-example" className={s.preview} role="group" aria-label={words.sampleBigFiveProfile}>
    <Big5ProfilePreview locale={locale} rows={slots[1].readings.map(({label,value})=>({label,value}))}
      cases={slots[5].cases.map(({baseline,facets})=>({baseline,facets}))}/>
  </div>;
}

function ReportValue() {
  const { readings } = slots[1];
  const [o, c, e, a, n] = readings;
  const [social, work] = slots[5].cases;
  const [, assertion, excitement] = social.facets;
  const groups = [
    { title:words.workAndExploration, scores:[o, c] },
    { title:words.socialInteraction, scores:[e, a] },
    { title:words.emotionalBaseline, scores:[n] },
  ];
  const contrasts = [
    { trait:e, facets:[assertion, excitement] },
    { trait:c, facets:[work.facets[0], work.facets[2]] },
  ];
  return (
    <div data-report-guide="">
      <div>
        <p>{big5Chapters[0].lead}</p>
        <p>{words.thinkOfARecentReaction}</p>
        <ul>
          <li><strong>{words.howYouExploreIdeasAnd}</strong>{o.behavior}{c.behavior}</li>
          <li><strong>{words.howYouSocializeAndCollaborate}</strong>{e.behavior}{a.behavior}</li>
          <li><strong>{words.howYouRespondToStress}</strong>{n.behavior}</li>
          <li><strong>{words.whatOverallScoresCanHide}</strong>{words.inTheExampleExtraversionIs}{e.value}{words.lookCloser}{assertion.label}{words.at}{assertion.value}{locale==="en"?" with ":words.comma}{excitement.label}{words.isOnly}{excitement.value}{words.thatHelpsExplainHowSomeone}</li>
        </ul>
      </div>
      <figure className={s.report}>
        <figcaption>{words.twoWaysToReadThe}</figcaption>
        <h4>{words.freeYourFiveTraitProfile}</h4>
        <dl>{groups.map(({title,scores}) => <div key={title}>
          <dt>{title}</dt>
          {scores.map(r => <dd key={r.label}>{r.label} <b>{r.value}</b></dd>)}
        </div>)}</dl>
        <p>{words.lowerNeuroticismAndExtraversionSuggest}</p>
        <h4>{words.fullReportCompareFacets}</h4>
        <dl>{contrasts.map(({trait, facets}) => <div key={trait.label}>
          <dt>{trait.label} {trait.value}</dt>
          {facets.map(f => <dd key={f.axis}>{f.label} <b>{f.value}</b></dd>)}
        </div>)}</dl>
        <div className={s.access}><div><strong>{words.freeNoAccount}</strong>{words.fiveScoresAndBasicInterpretations}</div><div><strong>{words.onePaymentNoSubscription}</strong>{words.facetsAndPracticalSuggestions}</div></div>
        <small>{words.referencePercentilesAlt}<br/>{words.publicExampleBasedOnSample}</small>
      </figure>
    </div>
  );
}

function DimensionGuide() {
  const [order, , discipline] = slots[5].cases[1].facets;
  const { intro, examples, sample } = dimensionGuide;
  return <>
    <p className={s.dimensionIntro}>
      {intro.lead}<a href="#big5-standardization">{intro.bands}</a>{intro.explanation}
      <a href="#trio-insight">{intro.facets}</a>{intro.closing}
    </p>
    <div className={s.dimensionGrid} data-dimension-guide="">
      {traits.map(([axis, name, english], index) => {
        const [question, contrast, check] = examples[axis];
        return <article key={axis}>
          <h3><span>{axis}</span><a href={slots[3].groups[index].href}>{name} ↗</a>{locale!=="en" && <small>{english}</small>}</h3>
          <strong>{question}</strong>
          <p>{contrast}</p>
          <footer>{check}</footer>
        </article>;
      })}
      <article>
        <h3><span aria-hidden="true">↳</span>{words.facetComparison}<small>{words.sampleReport}</small></h3>
        <strong>{sample[0]}</strong>
        <p>{words.inThisExample}{order.label}{words.at}{order.value}{locale==="en"?" and ":words.comma}{discipline.label}{words.at}{discipline.value}{words.period}{sample[1]}</p>
        <footer>{sample[2]}</footer>
      </article>
    </div>
    <details className={s.dimensionDetails}>
      <summary><span>{words.compareHigherAndLowerScores}<small>{words.sixHighlightedExamplesIncludeE}</small></span></summary>
      <EditorialSlot chapters={big5Chapters} slot={3} plan={editorialSlots}/>
    </details>
  </>;
}

function Portraits({ lead }: { lead: string }) {
  validatePortraits(stories);
  return <div className={base.zhRoleStories}>
    <p>{lead}{words.mandelaAddressedACrowdIn}<a className={base.zhInlineLink} href="#trio-insight">{words.assertivenessAlt}</a>{words.neitherTellsUsHowMuch}</p>
    <p>{words.theseEightExamplesComeFrom}{historyPeople.length}{words.historicalFiguresOpenACard}</p>
    <ul className={base.zhRoleGrid}>{stories.map(({personId,shortName,sourceTitle,evidenceId,activity,interest}) => {
      const fullName = findHistoryPerson(personId)!.name[locale] ?? shortName;
      const id = "source-" + personId;
      return <li key={personId} data-flagship-portrait={personId} className={s.person}>
        <div className={base.zhRolePortrait}>
          <Image src={globalHistoryPortraitPath(personId)} alt="" width={108} height={108}/>
          <h3><button type="button" popoverTarget={id} aria-label={shortName+words.viewTheHistoricalSource}>{shortName}</button></h3>
        </div>
        <div className={base.zhRoleCardCopy}><strong>{words.observation}{interest}</strong><p>{activity}</p></div>
        <div popover="auto" id={id} className={s.source} aria-labelledby={id+"-name"}>
          <h3 id={id+"-name"}>{fullName}</h3><strong>{sourceTitle}</strong><p>{activity.split(words.period)[0]}{words.period}</p>
          <Link prefetch={false} href={globalHistoryResultPath(locale,personId)+"#"+evidenceId}>{words.readTheSourceRecord}</Link>
          <button type="button" popoverTarget={id} popoverTargetAction="hide">{words.close}</button>
        </div>
      </li>;
    })}</ul>
    <h3>{words.howDoesThisCompareWith}</h3>
    <ol className={s.selfCheck}>
      <li><strong>{words.nameTheBehavior}</strong>{words.lastTimeWeSplitThe}</li>
      <li><strong>{words.findAnException}</strong>{words.whenElseCouldIHave}</li>
      <li><strong>{words.compareConditions}</strong>{words.didTimeExperienceOrResponsibilities}</li>
    </ol>
  </div>;
}

function TakingFlow({ lead, cta }: { lead: string; cta: FlagshipPrimaryCta }) {
  const { baseline, facets } = slots[5].cases[0];
  return <div className={base.zhEditorialBody+" "+base.zhEditorialDark}>
    <p className={base.zhFlowIntro}>{lead}</p>
    <ol className={base.zhFlowSteps} aria-label={words.threeStepsFromAnsweringTo}>
      <li>
        <span className={base.zhFlowStepNumber} aria-hidden="true">1</span>
        <h3>{words.chooseWhatUsuallyFits}</h3>
        <p>{words.eachItemHasFiveOptions}</p>
        <div className={base.zhFlowExample}><span>{words.tryAnItem}</span>
          <p>{words.forITendToWorry}</p>
        </div>
      </li>
      <li>
        <span className={base.zhFlowStepNumber} aria-hidden="true">2</span>
        <h3>{words.getYourFiveScores}</h3>
        <p>{words.theSystemAlignsPositivelyKeyed}<a className={base.zhInlineLink} href="#big5-scoring">{words.seeTheScoringRules}</a></p>
      </li>
      <li>
        <span className={base.zhFlowStepNumber} aria-hidden="true">3</span>
        <h3>{words.startWithTraitsThenCompare}</h3>
        <p>{words.pickASurprisingScoreAnd}</p>
        <div className={base.zhFlowExample}><span>{words.sampleReportAlt}</span>
          <p>{words.inTheExampleExtraversionIsAlt}{baseline.value}{words.and}{facets[1].label}{words.isAtPercentile}{facets[1].value}{words.endPercentile}<Link className={base.zhInlineLink} href={`/${locale}/reports/samples/big5`} prefetch={false}>{words.openTheSampleReport}</Link></p>
        </div>
      </li>
    </ol>
    <div className={base.zhFlowStart}><FlagshipPrimaryLink cta={cta}/></div>
    <div className={s.flowTrust}>{words.aboutMinutesNoAccountFive}</div>
  </div>;
}

const Big5FlagshipLanding = defineFlagshipLanding(function configure({primaryCta,faqAllowed}:{
  primaryCta:FlagshipPrimaryCta; faqAllowed:boolean;
}) {
  validateFlagshipVariants(big5Chapters,editorialSlots);
  const headings = big5Chapters.map(({id,title,label},i):ChapterHeading => ({
    id,title,question:label,number:String(i+1).padStart(2,"0"),tone:i===9?"dark":i===3||i===5?"warm":undefined,
  })) as unknown as Thirteen<ChapterHeading>;
  return {
    locale,root:"div",className:s.landing,attributes:{"data-big5-flagship":true,...(locale==="zh"?{}:{"data-big5-edition":locale})},
    brand:words.bigFive,primaryCta,toc:words.onThisPage,sections:words.sections,
    hero:{ breadcrumb:{home:{label:words.home,href:locale==="zh"?"/":"/"+locale},tests:{label:words.tests,href:"/"+locale+"/tests"},label:words.breadcrumb},
      eyebrow:null,title:words.freeBigFiveTest,titleSuffix:{prefix:"",text:words.discoverYourComplete},
      subtitle:words.oceanTraitProfile,subtitlePlacement:"inside",
      intro:words.theBigFivePersonalityTest,
      secondaryCta:{label:words.viewSampleReport,href:"/"+locale+"/reports/samples/big5"},
      trustBadges:[words.itemsReverseKeyed,words.aboutMinutes,words.noAccountNeeded] },
    heroPreview:<Preview/>,
    headContent:<><link rel="preload" as="image" href="/brand/mark-20261013.png" />{faqAllowed && (locale==="zh" ? <FlagshipFaqSchema faq={faq} id="big5-questions"/> :
      <LocalizedAssessmentSchema locale={locale} kind="big5" hasEntry={Boolean(primaryCta.href)}
        profile={{ ...getLocalizedLanding(locale,"big5"), faq:faq.map(({question,answer})=>[question,answer]) }}/> )}<span className={s.anchor} id="what-it-is"/><span className={s.anchor} id="choose-version"/></>,
    firstQuestion:<FlagshipFirstQuestionCard interaction={Big5FirstAnswer} handoff={{locale,cta:primaryCta,practiceClass:base.practice+" "+s.rating}}/>,
    chapters:headings,
    renderChapters:closing => Object.fromEntries(big5Chapters.map((chapter,i) => {
      const n=i+1, links=more[n as keyof typeof more];
      if (n === 11) return [chapter.id, <Big5Accuracy locale={locale} key={chapter.id} lead={chapter.lead}/>];
      if (n === 12) return [chapter.id, <Big5Outcomes locale={locale} key={chapter.id} lead={chapter.lead}/>];
      if (n === 10) return [chapter.id, <TakingFlow key={chapter.id} lead={chapter.lead} cta={primaryCta}/>];
      if (n === 9) return [chapter.id, <div key={chapter.id}>
        <Big5Application locale={locale} lead={chapter.lead}/>
      </div>];
      if (n === 8) return [chapter.id, <Big5Retest locale={locale} key={chapter.id} lead={chapter.lead}/>];
      if (n === 7) return [chapter.id, <div key={chapter.id}>
        {chapter.aliases.map(id=><span className={s.anchor} id={id} key={id}/>)}
        <Big5Scoring locale={locale} lead={chapter.lead}/>
      </div>];
      if (n === 6) return [chapter.id, <Portraits key={chapter.id} lead={chapter.lead}/>];
      if (n === 5) return [chapter.id, <div key={chapter.id}>
        {chapter.aliases.map(id=><span className={s.anchor} id={id} key={id}/>)}
        <Big5ProfileCases locale={locale} lead={chapter.lead}/>
      </div>];
      if (n === 4) return [chapter.id, <div key={chapter.id}>
        {chapter.aliases.map(id=><span className={s.anchor} id={id} key={id}/>)}
        <Big5Measurement locale={locale}/>
      </div>];
      return [chapter.id,<div key={chapter.id} className={s.content}>
        {chapter.aliases.map(id=><span className={s.anchor} id={id} key={id}/>)}
        {n===1 ? <ReportValue/> : n===3 ? <DimensionGuide/> : chapter.mode ? <EditorialSlot chapters={big5Chapters} slot={n as Slot} plan={editorialSlots}
          toolLinks={toolLinks} secondExperiment={socialExperiment}/> :
          <><p>{chapter.lead}</p>{n===13 && <>{closing}</>}</>}
        {links && <div className={s.links}>{links.map(link=><a key={link.href} href={link.href}>{link.label} ↗</a>)}</div>}
      </div>];
    })),
    faq,faqAnchorPrefix:"big5-faq",closingCtaTestId:"free-assessment-start-closing",
    closingId:"big5-finish",closing:{title:words.discoverTheContrastsInYour,subtitle:words.thinkBackToEverydaySituations,trustBadges:[words.noAccountNeeded,words.aboutMinutes,words.fiveFreeScores]},
  };
});

return {big5Chapters,Big5FlagshipLanding};
}
export const {big5Chapters,Big5FlagshipLanding}=landingFor("zh");
export const big5Localized = {en:landingFor("en").Big5FlagshipLanding,"zh-TW":landingFor("zh-TW").Big5FlagshipLanding};
