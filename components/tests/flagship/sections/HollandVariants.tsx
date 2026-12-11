import { hollandRoles, flatExampleScores, iarExampleScores } from "@/content/tests/flagship/holland/examples";
import { hollandChapterText } from "@/content/tests/flagship/holland";
import type { FlagshipPrimaryCta } from "@/content/tests/flagship/schema";
import { FlagshipPrimaryLink } from "../FlagshipHero";
import { HollandScrollRegion } from "@/components/tests/HollandScrollRegion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import { hollandFlagshipCopy } from "@/content/tests/flagship/holland/workbench";
import { getLocalizedLanding } from "@/lib/tests/localized-landings";
import { hollandDimensions, hollandPoint, hollandReportSamples, hollandText, type HollandLocale } from "@/lib/tests/hollandLanding";
import { HollandFlagshipHexagon } from "@/components/tests/HollandFlagshipInteraction";
import { HollandRoleStories } from "./HollandRoleStories";
import { HollandScoringMethod } from "./HollandScoringMethod";
import {
  HollandAccuracy, HollandLifeStages, HollandOutcomes,
  HollandScience, HollandTakingFlow, HollandCareerChoices,
} from "./HollandEditorialSections";
import iq from "@/components/tests/trio/iq-an-landing.module.css";
import styles from "@/components/tests/holland-flagship.module.css";

function getJobExamples(locale: HollandLocale) {
  const text = hollandChapterText[locale].chapters.getJobExamples;
    return [
    [text.traceAFaultInAPower, text.useAPublishedCircuitDiagramTo, text.inATypicalWeekHowMuch],
    [text.compareTwoDatasetsToExplainA, text.usePublicDataToCompareTwo, text.howMuchTimeDoesTheTeam],
    [text.designAnExhibitionLayoutAndRevise, text.makeTwoEventPostersAskSomeone, text.howMuchOfTheJobIs],
    [text.helpAStudentIdentifyCoursesThat, text.useAPublicCourseCatalogTo, text.howManyAdvisingSessionsDoYou],
    [text.explainWhatTwoInsurancePlansCover, text.inventABudgetAndASet, text.doesTheRoleFocusOnFinding],
    [text.reviewALoanApplicationAndList, text.createAMissingDocumentChecklistFrom, text.whatRulesGuideTheCheckAnd],
  ] as const;
}

function hollandLabels(locale: HollandLocale) {
  return locale === "zh"
    ? hollandDimensions.map(([, label]) => label)
    : getLocalizedLanding(locale, "holland").cards.map(([, label]) => label);
}

const radarOutline = (scores: readonly number[]) =>
  scores.map((score, index) => hollandPoint(index, score * .76).join(",")).join(" ");

function getHollandCodeExamples(locale: HollandLocale) {
  const text = hollandChapterText[locale].chapters.getHollandCodeExamples;
    return [
    {
      key: "distinct", title: text.distinctPeaks, result: "IAS", source: text.illustrativeResult,
      scores: hollandReportSamples[0].dimensions.map(({ score }) => score),
      signal: text.label23PointsSeparateRanks3And,
      read: text.iAAndSStandOut,
      next: text.findAPatternInAPublic,
      href: `/${locale}/career/jobs/data-scientists`, link: text.seeWhatDataScientistsDo,
    },
    {
      key: "tie", title: text.tiedTopScores, result: "IAR", source: text.publicSampleReport,
      scores: iarExampleScores,
      signal: text.iAndABothScore75,
      read: text.theReportBreaksTiesInR,
      next: text.researchOneProblemAndSketchA,
      href: `/${locale}/reports/samples/holland`, link: text.openTheFullIarSampleReport,
    },
    {
      key: "flat", title: text.aFlatProfile, result: text.sixCloseScores, source: text.illustrativeResult2,
      scores: hollandDimensions.map(([code]) => flatExampleScores[code]),
      signal: text.label125PointsFromHighestTo,
      read: text.allSixScoresLieBetween52,
      next: text.spend30MinutesOnEachOf,
      href: `/${locale}/career/interest-worksheet#my-worksheet`, link: text.recordBothTrialsInTheWorksheet,
    },
  ] as const;
}

function HollandCodeComparison({ guide, locale }: { guide: string; locale: HollandLocale }) {
  const text = hollandChapterText[locale].chapters.HollandCodeComparison;
  const t = hollandText(locale);
  const labels = hollandLabels(locale);
  const guideLink = <Link className={styles.zhInlineLink} href={guide} prefetch={false}>
    {text.yourThreeLetterHollandCode}
  </Link>;
  return <div className={styles.zhCodeComparison}>
    <p className={styles.zhCodeIntro}>{locale === "zh-TW" ? "報告的三字何倫碼" : guideLink}{text.usesYourThreeHighestInterestScores}<a className={styles.zhInlineLink} href="#faq-riasec-calculation">{text.label0100Scale}</a>{text.andKeepTheSixInterestsIn}{locale === "zh-TW" && <> {guideLink}</>}</p>
    <div className={styles.zhCodeGrid}>
      {getHollandCodeExamples(locale).map((example) => <article className={styles.zhCodeCard} key={example.key} data-holland-code-example={example.key}>
        <header>
          <span>{example.source}</span>
          <h3>{example.title}<strong>{example.result}</strong></h3>
          <p>{example.signal}</p>
        </header>
        <div className={styles.zhCodeChart}>
          <div className={styles.zhCodeAxis} aria-hidden="true"><span>0</span><span>50</span><span>100</span></div>
          <dl aria-label={t(`${example.title}的六维兴趣分`, `Six interest scores: ${example.title}`, `${example.title}的六型興趣分數`)}>
            {hollandDimensions.map(([letter], index) => <div key={letter} data-letter={letter}>
              <dt><b>{letter}</b>{labels[index]}</dt>
              <dd><span aria-hidden="true"><i style={{ width: `${example.scores[index]}%` }} /></span><strong>{example.scores[index]}</strong></dd>
            </div>)}
          </dl>
        </div>
        <dl className={styles.zhCodeActions}>
          <div><dt>{text.howToReadIt}</dt><dd>{example.read}</dd></div>
          <div><dt>{text.whatToTry}</dt><dd>{example.next}</dd></div>
        </dl>
        <Link className={styles.textLink} href={example.href} prefetch={false}>{example.link}<ArrowRight size={15} aria-hidden /></Link>
      </article>)}
    </div>
    <aside className={styles.zhCodeNote} aria-labelledby="holland-close-scores-heading">
      <h3 id="holland-close-scores-heading">{text.whatIfTheScoresAreClose}</h3>
      <p><strong>{text.checkNeighboringRanks}</strong>{text.whereTheReportConditionsAreMet}</p>
      <p><strong>{text.checkTheShapeOfTheFull}</strong>{text.ifThePopulationStandardDeviationAcross}</p>
    </aside>
    <p className={styles.zhCodeFollowup}>{text.onceYouKnowWhichInterestsTo}<Link className={styles.zhInlineLink} href={`/${locale}/career/tests#career-interest-pilot-links`} prefetch={false}>{text.browseCareerDirectionsByHollandCode}</Link>{text.andCheckWhatPeopleActuallyDo}</p>
  </div>;
}

function HollandResultOverview({ locale }: { locale: HollandLocale }) {
  const text = hollandChapterText[locale].chapters.HollandResultOverview;
    const labels = hollandLabels(locale);
  return <div className={`${iq.split} ${styles.zhResultOverview}`}>
    <div className={`${iq.whyCopy} ${styles.zhResultCopy}`}>
      <p>{text.theHollandCareerInterestTestAsks}</p>
      <p>{text.whenChoosingAMajorLookingFor}</p>
      <ul className={iq.checks}>
        <li><Check size={16} aria-hidden /><span><strong>{text.startWithTheHigherScores}</strong>{text.inThe}<Link className={styles.zhInlineLink} href={`/${locale}/reports/samples/holland`} prefetch={false}>{text.publicIarSampleReport}</Link>{text.investigativeIAndArtisticABoth}</span></li>
        <li><Check size={16} aria-hidden /><span><strong>{text.useThe}<a className={styles.zhInlineLink} href="#faq-riasec-code">{text.threeLetterCode}</a>{text.asASearchClue}</strong>{text.theSampleSCodeIsIar}</span></li>
        <li><Check size={16} aria-hidden /><span><strong>{text.lowScoresCanBeUsefulToo}</strong>{text.theSampleScores0OnConventional}</span></li>
        <li><Check size={16} aria-hidden /><span><strong>{text.tryASmallTaskFirst}</strong>{text.forACampusLendingStationUse}<Link className={styles.zhInlineLink} href={`/${locale}/career/interest-worksheet#my-worksheet`} prefetch={false}>{text.worksheetToRecordTwoTrials}</Link>{text.wouldYouRatherKeepRefiningThe}</span></li>
      </ul>
      <Link className={styles.textLink} href={`/${locale}/reports/samples/holland`} prefetch={false}>{text.openTheFullIarSampleReport}<ArrowUpRight size={16} aria-hidden /></Link>
    </div>
    <figure className={`${iq.instrument} ${styles.slotInstrument} ${styles.zhResultFigure}`}>
      <figcaption><h3>{text.howDoTheSixInterestsCompare}</h3><p>{text.publicIarSampleReport0100}</p></figcaption>
      <svg viewBox="0 0 220 220" aria-hidden="true" className={styles.zhSampleRadar}>
        {[100, 75, 50, 25].map(score => <polygon key={score} points={radarOutline(iarExampleScores.map(() => score))} />)}
        {hollandDimensions.map(([code], index) => {
          const [x, y] = hollandPoint(index, 76);
          const [lx, ly] = hollandPoint(index, 96);
          return <g key={code}><line x1="110" y1="110" x2={x} y2={y} /><text x={lx} y={ly} textAnchor="middle" dominantBaseline="central">{code}</text></g>;
        })}
        <polygon className={styles.zhRadarProfile} points={radarOutline(iarExampleScores)} />
        {iarExampleScores.map((score, index) => {
          const [x, y] = hollandPoint(index, score * .76);
          return <circle key={hollandDimensions[index][0]} cx={x} cy={y} r="3.5" />;
        })}
      </svg>
      <dl className={iq.bands}>{hollandDimensions.map(([code], index) => <div className={iq.band} key={code} data-letter={code}>
        <dt>{code} · {labels[index]}</dt>
        <dd><span className={iq.bandTrack} aria-hidden><span style={{ width: `${iarExampleScores[index]}%` }} /></span><strong>{iarExampleScores[index]}</strong></dd>
      </div>)}</dl>
      <p className={styles.zhFigureNote}>{text.iAndATieAt75}</p>
    </figure>
  </div>;
}

function getHollandHistory(locale: HollandLocale) {
  const text = hollandChapterText[locale].chapters.getHollandHistory;
    return [
    ["1959", text.theoryOfVocationalChoice, text.aSharedVocabularyForDiscussingPeople, text.journalArticleRecord, "#holland-reference-1959"],
    ["1969", text.theHexagonEntersTheResearch, text.distanceOnTheHexagonRepresentsHow, text.actResearchReport, "https://www.act.org/content/dam/act/unsecured/documents/ACT_RR29.pdf"],
    ["1973", text.theTheoryInBookForm, text.hollandSBookSetsOutThe, text.authorSRetrospective, "https://garfield.library.upenn.edu/classics1980/A1980JR23200001.pdf"],
    ["1985", text.thirdEditionOfTheSds, text.revisedInstructionsAndItemsAndAn, text.sdsPublisher, "https://self-directed-search.com/about-john-holland/"],
    ["1999", text.oNetInterestProfiler, text.workActivityQuestionsAssessAllSix, text.oNetDevelopmentReport, "https://www.onetcenter.org/reports/IP.html"],
    [text.thisPage, text.fermatmindS60QuestionTest, text.rateEachActivityAccordingToHow, text.seeFermatmindSScoringMethod, "#holland-method"],
  ] as const;
}

function HollandHistoryScope({ locale }: { locale: HollandLocale }) {
  const text = hollandChapterText[locale].chapters.HollandHistoryScope;
    return <div className={styles.historyScope} data-holland-history-scope>
    <div>
      <article>
        <h3>{text.whatTheHollandTestMeasures}</h3>
        <p>{text.itMeasuresHowMuchYouEnjoy}</p>
      </article>
      <article>
        <h3 id="holland-score-scale-heading">{text.whatTheHollandTestDoesNot}</h3>
        <p>{text.itDoesNotMeasureCurrentSkills}</p>
      </article>
    </div>
    <a className={styles.textLink} href="#holland-method">{text.seeHowTheFermatmind60Item}<ArrowRight size={16} aria-hidden /></a>
  </div>;
}

function HollandHistory({ locale }: { locale: HollandLocale }) {
  const text = hollandChapterText[locale].chapters.HollandHistory;
    return <div className={styles.zhHistory}>
    <p>{text.aHollandCodeTestAsksWhich}</p>
    <h3>{text.whyDidHollandStudyPeopleAnd}</h3>
    <p>{text.hollandUsedTheSameCategoriesTo}</p>
    <p>{text.theFrameworkLedToTwoKinds}<a className={styles.zhInlineLink} href="#holland-fit">{text.riasecHexagon}</a>{text.showsWhichInterestsSitCloseTogether}</p>
    <figure className={styles.zhHistoryFigure}>
      <HollandScrollRegion labelId="holland-timeline-caption" locale={locale}>
        <ol className={styles.zhHistoryTimeline}>
          {getHollandHistory(locale).map(([year, title, summary, source, href]) => (
            <li key={year}>
              <div>
                <strong>{year}</strong>
                <h4>{title}</h4>
                <p>{summary}</p>
                <a href={href}>{source}</a>
              </div>
              <span aria-hidden="true" />
            </li>
          ))}
        </ol>
      </HollandScrollRegion>
      <figcaption id="holland-timeline-caption">{text.fromVocationalChoiceTheoryToThe}</figcaption>
    </figure>
    <HollandHistoryScope locale={locale} />
  </div>;
}

export function hollandSections({ locale, primaryCta, brand }: {
  locale: HollandLocale; primaryCta: FlagshipPrimaryCta; brand: string;
}) {
  const text = hollandChapterText[locale].chapters.hollandSections;
  const t = hollandText(locale);
  const c = hollandFlagshipCopy[locale];
  const profile = getLocalizedLanding(locale === "zh" ? "en" : locale, "holland");
  const root = `/${locale}`;
  const guide = locale === "en" ? "/en/articles/what-is-riasec-holland-code-career-interest-test" : `${root}/articles/riasec-holland-career-interest-test-explained`;
  const name = brand;
  const jobExamples = getJobExamples(locale);
  const table = [
    [name, text.whichWorkActivitiesDoIEnjoy, text.label60ItemsAbout8Min, text.findAShortlistToExplore, null],
    ["O*NET Interest Profiler", text.whichUSOccupationsCouldI, text.label30ItemMiniIp60Item, text.useUSOccupationalResources, "https://www.onetcenter.org/IP.html"],
    [text.fermatmindCareer94, text.whatWorkStyleAndConditionsMatter, text.label94Items1215Min, text.weighTradeOffsBetweenOptions, `${root}${CAREER_ASSESSMENT_LANDING_PATH}`],
    ["MBTI", text.howDoIPreferToTake, text.label93Or144Items, text.understandPreferencesAndCollaboration, `${root}/tests/mbti-personality-test-16-personality-types`],
  ] as const;
  const tableHeaders = [
    text.assessment, text.whatItHelpsYouAnswer,
    text.itemsAndTiming, text.usefulWhenYouWantTo,
  ];
  return {
      resultShowcase: <HollandResultOverview locale={locale} />,
      structure: <HollandHistory locale={locale} />,
      comparisonCards: <HollandCodeComparison guide={guide} locale={locale} />,
      showcaseGrid: <HollandRoleStories locale={locale} />,
      scoring: <>
      <HollandScoringMethod locale={locale} />
      <h3 className={styles.zhScoringMatchHeading}>{text.howCanYouUseTheSix}</h3>
      <div className={styles.pool}>
        <div><strong>743</strong><h3>{text.uSONetOccupationVectors}</h3>
          <p>{text.cosineSimilarityComparesTheDirectionOf}</p></div>
        <div><strong>1,046</strong><h3>{text.publicCareerProfiles}</h3>
          <p>{text.browseThePublicLibraryForDuties}</p>
          <Link href={`${root}/career`} prefetch={false}>{text.browseCareerProfiles} <ArrowUpRight size={15} aria-hidden /></Link></div>
      </div>
      <p className={styles.note}>{text.theseCountsDescribeTheCareerReference} {c.limitText} <a href="https://www.onetcenter.org/reports/OIP.html">{text.oNetOccupationalInterestProfiles}</a></p>
      </>,
      stageComparison: <HollandLifeStages locale={locale} />,
      toolsCompare: <HollandCareerChoices locale={locale}>
      <div className={styles.zhCareerToolWrap}><HollandScrollRegion labelId="holland-tool-table-caption" locale={locale} kind="table"><table className={`${iq.reference} ${styles.table}`}>
        <caption id="holland-tool-table-caption">{text.fourAssessmentsPurposeLengthAndUses}</caption><thead><tr>{tableHeaders.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
        <tbody>{table.map(([heading, question, items, use, link]) => <tr key={heading} data-current={!link || undefined}>
          <th scope="row">{link ? <Link href={link} prefetch={false}>{heading} <ArrowUpRight size={14} aria-hidden /></Link> : heading}</th>
          {[question, items, use].map(value => <td key={value}>{value}</td>)}
        </tr>)}</tbody></table></HollandScrollRegion></div>
      <Link className={styles.textLink} href={`${root}/career/tests`} prefetch={false}>{text.compareMoreCareerAssessments}<ArrowRight size={16} aria-hidden /></Link>
      </HollandCareerChoices>,
      steps: <HollandTakingFlow locale={locale} action={<FlagshipPrimaryLink cta={primaryCta} />} />,
      evidenceBoundary: <HollandAccuracy locale={locale} />,
      dimensionSpectrum: <>
      <p className={styles.zhCareerIntro}>{text.investigativeInterestsOftenShowUpIn}<br />{text.oneJobCanInvolveSeveralKinds}</p>
      {locale !== "zh" && <p className={styles.zhCareerIntro}>{text.theCareerProfilesBelowUseU}</p>}
      <div className={styles.jobGrid}>{hollandRoles.map(([slug, zh, en, tw], i) => {
        const [code, dimension] = hollandDimensions[i];
        const [activity, trial, question] = jobExamples[i];
        return <article key={code} className={styles.job} data-letter={code}><header><b>{code}</b><h3>{locale === "zh" ? dimension : profile.cards[i][1]}</h3></header>
          <p>{activity}</p><Link href={`${root}/career/jobs/${slug}`} prefetch={false}>{t(zh,en,tw)}<ArrowUpRight size={15} aria-hidden /></Link>
          <dl><div><dt>{text.tryIt}</dt><dd>{trial}</dd></div>
          <div><dt>{text.askSomeoneInTheRole}</dt><dd>{question}</dd></div></dl>
        </article>;
      })}</div>
      <aside className={styles.zhCareerTakeaway} aria-labelledby="holland-careers-takeaway">
        <h3 id="holland-careers-takeaway">{text.threeWaysToAssessJobFit}</h3>
        <p>{text.useYourInterestsToChooseA}</p>
      </aside>
      </>,
      framework: <HollandScience locale={locale} hexagon={<HollandFlagshipHexagon locale={locale} />} />,
      actionPlan: <HollandOutcomes locale={locale}>
      <div className={`${iq.equations} ${styles.slotResearch}`}>{[
        ["Hoff et al. · 2020","ρ = 0.19",text.interestFitAndOverallJobSatisfaction,
          text.across105StudiesAnd39602,
          "https://doi.org/10.1016/j.jvb.2020.103503"],
        ["Nye et al. · 2012",text.label60Studies,text.vocationalInterestsPerformanceAndPersistence,
          text.inWorkAndEducationInterestsWere,
          "https://pubmed.ncbi.nlm.nih.gov/26168474/"],
      ].map(([source, number, heading, body, link]) => <article key={source} className={styles.evidence}>
        <p className={styles.overline}>{source}</p><strong>{number}</strong><h3>{heading}</h3><p>{body}</p><a href={link}>{text.readTheStudy} <ArrowUpRight size={15} aria-hidden /></a>
      </article>)}</div>
      <p className={styles.note}>{text.theseStudiesCoverTheInstrumentsAnd}</p>
      </HollandOutcomes>,
  };
}
