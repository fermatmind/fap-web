import { hollandChapterText } from "@/content/tests/flagship/holland";
import { HollandScrollRegion } from "@/components/tests/HollandScrollRegion";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Info, Check, ClipboardCheck, FlaskConical, MessageCircleQuestion } from "lucide-react";
import styles from "@/components/tests/holland-flagship.module.css";
import { type HollandLocale } from "@/lib/tests/hollandLanding";

function careerResources(locale: HollandLocale) {
  return {
    worksheet: `/${locale}/career/interest-worksheet#my-worksheet`,
    designCompare: `/${locale}/career/compare?c1=industrial-designers&c2=graphic-designers`,
    sample: `/${locale}/reports/samples/holland`,
  };
}

function Jump({ href, children }: { href: string; children: ReactNode }) {
  return <a className={styles.zhInlineLink} href={href}>{children}</a>;
}

function ReadMore({ href, children }: { href: string; children: ReactNode }) {
  return <Link className={styles.zhInlineLink} href={href} prefetch={false}>{children}</Link>;
}

function Callout({ title, actions, children }: {
  title: string;
  actions: readonly { href: string; label: string }[];
  children: ReactNode;
}) {
  return <aside className={styles.zhEditorialCallout}>
    <h4><Info size={19} aria-hidden />{title}</h4>
    {children}
    <ul className={styles.zhCalloutLinks}>
      {actions.map(({ href, label }) => <li key={href}>
        <Link href={href} prefetch={false}>{label}<ArrowUpRight size={15} aria-hidden /></Link>
      </li>)}
    </ul>
  </aside>;
}

function Cards({ items }: { items: readonly (readonly [string, ReactNode])[] }) {
  return <div className={styles.zhEditorialCards}>
    {items.map(([title, body]) => <article key={title}><h4>{title}</h4><p>{body}</p></article>)}
  </div>;
}

function Checks({ items }: { items: readonly ReactNode[] }) {
  return <ul className={styles.zhEditorialChecks}>{items.map((item, index) => <li key={index}><Check size={17} aria-hidden /><span>{item}</span></li>)}</ul>;
}

export function HollandLifeStages({ locale }: { locale: HollandLocale }) {
  const text = hollandChapterText[locale].editorial.HollandLifeStages;
    const { worksheet, designCompare } = careerResources(locale);
  return <div className={styles.zhEditorialBody}>
    <p><strong>{text.yesCareerInterestsCanPersistOver}</strong>{text.keepYourOldReportForComparison}</p>
    <p>{text.aMetaAnalysisOf49Longitudinal}<a className={styles.zhInlineLink} href="https://pubmed.ncbi.nlm.nih.gov/29494193/">{text.readTheMetaAnalysisByHoff}</a></p>
    <Callout title={text.doesAScoreOf70Mean} actions={[{ href: "#holland-method", label: text.seeHowScoresAreConverted }]}>
      <p>{text.onFermatmindS60QuestionForm}</p>
    </Callout>

    <h3>{text.whatIfYouReChoosingA}</h3>
    <p>{text.enjoyingASubjectAndEnjoyingThe}<ReadMore href={locale === "zh"
      ? "/zh/articles/college-major-choice-holland-mbti-career-test"
      : `/${locale}/career/guides/how-to-choose-college-major`}>
      {text.readTheGuideToChoosingA}
    </ReadMore></p>

    <h3>{text.whatBecomesClearerBetweenAnInternship}</h3>
    <p>{text.aStudyAssessed3023Young}<a className={styles.zhInlineLink} href="https://pubmed.ncbi.nlm.nih.gov/32730064/">{text.readTheTenYearStudyBy}</a> · <ReadMore href={designCompare}>{text.compareEverydayTasksInIndustrialAnd}</ReadMore></p>

    <h3>{text.whyDidMyCodeChangeIf}</h3>
    <p>{text.researchersLookSeparatelyAtHowGroup}<a className={styles.zhInlineLink} href="https://pubmed.ncbi.nlm.nih.gov/16187855/">{text.readTheReviewByLowAnd}</a></p>
    <Cards items={[
      [text.compareChangesInAllSixScores, text.askWhetherYouStillWantTo],
      [text.checkWhichTopInterestsSwappedPlaces, text.twoCloseScoresCanTradePlaces],
    ]} />
    <figure className={styles.zhLifeProfile}>
      <strong>{text.onePersonSCodeChangesFrom}</strong>
      <div className={styles.zhLifeProfileGrid}>
        {[
          { label: text.firstAttempt, code: "AIR", scores: [[text.aArtistic, 75], [text.iInvestigative, 72.5], [text.rRealistic, 70]] },
          { label: text.secondAttempt, code: "IAR", scores: [[text.aArtistic2, 75], [text.iInvestigative2, 77.5], [text.rRealistic2, 70]] },
        ].map(({ label, code, scores }) => (
          <div className={styles.zhLifeSnapshot} key={label}>
            <div><strong>{label}</strong><span>{code}</span></div>
            <dl>{scores.map(([dimension, score]) => (
              <div key={dimension}>
                <dt>{dimension}</dt>
                <dd><span aria-hidden="true"><i style={{ width: `${score}%` }} /></span><b>{score}</b></dd>
              </div>
            ))}</dl>
          </div>
        ))}
      </div>
      <figcaption>{text.simulatedResponsesOnTheSame0}<Jump href="#faq-riasec-code">{text.readTiesAndSmallGaps}</Jump></figcaption>
    </figure>

    <h3>{text.canAnOldReportHelpWith}</h3>
    <p>{text.startByCheckingWhetherAnInterest}</p>
    <Checks items={[
      text.ifTheReportStillMatchesYour,
      text.ifNewClassesOrWorkRepeatedly,
      <ReadMore key="worksheet" href={worksheet}>{text.useTheWorksheetToRecordBoth}</ReadMore>,
    ]} />
  </div>;
}

export function HollandCareerChoices({ children, locale }: { children: ReactNode; locale: HollandLocale }) {
  const text = hollandChapterText[locale].editorial.HollandCareerChoices;
    const { worksheet, designCompare } = careerResources(locale);
  const analystRoles = [text.investigateAnomalies, text.maintainReports];
  const designRoles = [text.industrialDesigner, text.graphicDesigner];
  return <div className={styles.zhEditorialBody}>
    <p><strong>{text.treatSuggestedCareersAsAShortlist}</strong>{text.theHollandTestStartsWithActivities}</p>

    <h3>{text.whenShouldYouTryATask}</h3>
    <figure className={styles.zhCareerDecision}>
      <figcaption id="holland-decision-caption">{text.chooseTheNextStepBasedOn}</figcaption>
      <HollandScrollRegion labelId="holland-decision-caption" locale={locale}>
        <ul className={styles.zhCareerDecisionList}>
          <li>
            <span className={styles.zhCareerDecisionIcon}><FlaskConical size={21} aria-hidden="true" /></span>
            <span className={styles.zhCareerDecisionCondition}>{text.youKnowTheDailyTasks}</span>
            <h4>{text.tryTheWork}</h4>
            <p>{text.chooseAFrequentTaskThatSounds}</p>
          </li>
          <li>
            <span className={styles.zhCareerDecisionIcon}><MessageCircleQuestion size={21} aria-hidden="true" /></span>
            <span className={styles.zhCareerDecisionCondition}>{text.youOnlyKnowTheJobTitle}</span>
            <h4>{text.askAboutTheDuties}</h4>
            <p>{text.askHowTheTeamSpentIts}</p>
          </li>
          <li>
            <span className={styles.zhCareerDecisionIcon}><ClipboardCheck size={21} aria-hidden="true" /></span>
            <span className={styles.zhCareerDecisionCondition}>{text.youLikeTheTasksButNeed}</span>
            <h4>{text.checkHowToEnterTheField}</h4>
            <p>{text.checkTheJobPostingForRequired}</p>
          </li>
        </ul>
      </HollandScrollRegion>
    </figure>

    <h3>{text.twoDataAnalystJobsCanInvolve}</h3>
    <p>{text.supposeInvestigativeIRanksHighFor}</p>
    <figure className={styles.zhCareerRoleExample}>
      <HollandScrollRegion labelId="holland-analyst-table-caption" locale={locale} kind="table">
        <table className={styles.zhCareerRoleTable}>
          <caption id="holland-analyst-table-caption">{text.oneJobTitleTwoSetsOf}</caption>
          <thead>
            <tr><th scope="col">{text.whatToCompare}</th><th scope="col"><span>{text.roleA}</span>{analystRoles[0]}</th><th scope="col"><span>{text.roleB}</span>{analystRoles[1]}</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">{text.dayToDayWork}</th><td>{text.breakDownResultsByChannelAnd}</td><td>{text.updateDashboardsUsingStandardDefinitionsCheck}</td></tr>
            <tr><th scope="row">{text.deliverable}</th><td>{text.aBriefDescribingWhatChangedPlausible}</td><td>{text.aConsistentWeeklyReportDeliveredOn}</td></tr>
            <tr><th scope="row">{text.howToCheck}</th><td><strong>{text.tryIt}</strong>{text.useSampleDataToDescribeAn}</td><td><strong>{text.askTheTeam}</strong>{text.doAnalystsHaveTheTimeAnd}</td></tr>
          </tbody>
        </table>
      </HollandScrollRegion>
      <figcaption>{text.bothPostingsAreFictional}<ReadMore href={`/${locale}/career/jobs/data-scientists`}>{text.seeTheTasksListedForData}</ReadMore></figcaption>
    </figure>
    <h3 id="holland-workbench">{text.oneCampusEquipmentCheckoutDeskTwo}</h3>
    <p>{text.aStudentClubIsPlanningA}</p>
    <figure className={styles.zhCareerRoleExample} data-holland-design-case>
      <HollandScrollRegion labelId="holland-design-table-caption" locale={locale} kind="table">
        <table className={styles.zhCareerRoleTable}>
          <caption id="holland-design-table-caption">{text.compareTasksAndDeliverablesInIndustrial}</caption>
          <thead><tr><th scope="col">{text.whatToCompare2}</th><th scope="col">{designRoles[0]}</th><th scope="col">{designRoles[1]}</th></tr></thead>
          <tbody>
            <tr><th scope="row">{text.problemToSolve}</th><td>{text.whereShouldItemsSitSoBorrowers}</td><td>{text.howCanBorrowersSpotTheInstructions}</td></tr>
            <tr><th scope="row">{text.deliverable2}</th><td>{text.aSketchOfTheTrayAnd}</td><td>{text.aSignWithIconsAndShort}</td></tr>
            <tr><th scope="row">{text.howToTryIt}</th><td>{text.useAPaperMockUpTo}</td><td>{text.askAClassmateToReadThe}</td></tr>
          </tbody>
        </table>
      </HollandScrollRegion>
      <figcaption>{text.thisIsAClassroomBrief}<ReadMore href={designCompare}>{text.openTheComparisonWithBothDesign}</ReadMore></figcaption>
    </figure>
    <p>{text.youCanUseTheSameApproach}<Jump href="#holland-careers">{text.findJobTasksAndSmallTrials}</Jump></p>

    <h3>{text.whatCanYouDoWithYour}</h3>
    <p>{text.bringTheReportTwoPostingsAnd}<ReadMore href={worksheet}>{text.useTheWorksheetToTrackTasks}</ReadMore></p>

    <h3 id="holland-tool-choice" className={styles.zhCareerToolHeading}>{text.howDoYouChooseBetweenHolland}</h3>
    <p>{text.ifYouWantAnotherAssessmentDecide}</p>
    {children}
    {locale !== "zh" && <p>{text.theONetInterestProfilerUses}</p>}
  </div>;
}

export function HollandTakingFlow({ action, locale }: { action: ReactNode; locale: HollandLocale }) {
  const text = hollandChapterText[locale].editorial.HollandTakingFlow;
    const { sample } = careerResources(locale);
  return <div className={`${styles.zhEditorialBody} ${styles.zhEditorialDark}`}>
    <p className={styles.zhFlowIntro}>{text.fermatmindS60QuestionHollandTest}</p>

    <ol className={styles.zhFlowSteps} aria-label={text.threeStepsFromTheFirstAnswer}>
      <li>
        <span className={styles.zhFlowStepNumber} aria-hidden="true">1</span>
        <h3>{text.rateHowMuchYouDEnjoy}</h3>
        <p>{text.thereAre60ActivityQuestionsTen}</p>
        <div className={styles.zhFlowExample}><span>{text.exampleResponse}</span><p>{text.forAnItemAboutFixingA}</p></div>
      </li>
      <li>
        <span className={styles.zhFlowStepNumber} aria-hidden="true">2</span>
        <h3>{text.combineAnswersOnACommonScale}</h3>
        <p>{text.afterYouSubmitTheAnswersFor}<Jump href="#holland-method">{text.seeTheFullScoringMethod}</Jump></p>
      </li>
      <li>
        <span className={styles.zhFlowStepNumber} aria-hidden="true">3</span>
        <h3>{text.readTheSixScoresBeforeThe}</h3>
        <p>{text.theCodeUsesTheThreeHighest}</p>
        <div className={styles.zhFlowExample}><span>{text.reportExample}</span><p>{text.inTheIarSampleInvestigativeAnd}<ReadMore href={sample}>{text.openTheIarSampleReport}</ReadMore></p></div>
      </li>
    </ol>

    <div className={styles.zhFlowStart}>{action}</div>
  </div>;
}

function HollandScoreStepFigure({ locale }: { locale: HollandLocale }) {
  const text = hollandChapterText[locale].editorial.HollandScoreStepFigure;
    return <figure className={styles.zhAccuracyFigure}>
      <strong>{text.howDoesOneHigherAnswerAffect}</strong>
      <div className={styles.zhAccuracyPlot} aria-hidden="true">
        <div className={styles.zhAccuracyChange}><span>{text.oneAnswerUpALevel2}</span></div>
        <div className={styles.zhAccuracyScale}>
          {[65, 67.5, 70, 72.5, 75].map(score => <div key={score} data-point={score === 70 ? "from" : score === 72.5 ? "to" : undefined}>
            <i /><span>{score}</span>
          </div>)}
        </div>
      </div>
      <figcaption>{text.inThisExampleTheReportScore}</figcaption>
    </figure>;
}

export function HollandAccuracy({ locale }: { locale: HollandLocale }) {
  const text = hollandChapterText[locale].editorial.HollandAccuracy;
    return <div className={`${styles.zhEditorialBody} ${styles.zhAccuracy}`}>
    <p><strong>{text.anOnlineHollandTestCanOrganize}</strong></p>

    <h3>{text.whatDoReliabilityAndValidityTell}</h3>
    <p>{text.reliabilityConcernsHowConsistentlyTheTest}</p>
    <Checks items={[
      <><strong>{text.internalConsistency}</strong>{text.doItemsInTheSameGroup}</>,
      <><strong>{text.testRetestReliability}</strong>{text.howSimilarAreTheScoresOr}</>,
      <><strong>{text.validity}</strong>{text.whatSupportsReadingTheseScoresAs}</>,
    ]} />
    <p>{text.theONetInterestProfilerManual}<a className={styles.zhInlineLink} href="https://www.onetcenter.org/reports/IP_Manual.html">{text.seeTheONetTechnicalManual}</a> · <a className={styles.zhInlineLink} href="https://www.testingstandards.net/open-access-files.html">{text.readTheStandardsForEducationalAnd}</a></p>

    <h3>{text.whatDoesAGapBetweenScores}</h3>
    <p>{text.thisFigureShowsWhatChangesUnder}</p>
    <HollandScoreStepFigure locale={locale} />
    <p>{text.seeHowToInterpret}<Jump href="#faq-riasec-code">{text.tiesAndCloseScores}</Jump>{text.orCheck}<Jump href="#holland-life-stages">{text.whenItMakesSenseToRetake}</Jump>{text.label}</p>

    <h3>{text.whenShouldYouAskATeacher}</h3>
    <p>{text.ifYouReDecidingBetweenTwo}</p>
  </div>;
}

function scienceSources(locale: HollandLocale) {
  const text = hollandChapterText[locale].editorial.scienceSources;
    return [
    {
      label: text.originalTheory1959,
      title: text.whyStudyPeopleAndEnvironmentsTogether,
      detail: text.hollandSPaperExplainsVocationalChoice,
      id: "holland-reference-1959",
      href: null,
      source: "Holland, J. L. (1959). A theory of vocational choice. Journal of Counseling Psychology, 6(1), 35–45. DOI 10.1037/h0040767",
    },
    {
      label: text.technicalReport1969,
      title: text.whyArrangeTheInterestsInA,
      detail: text.hollandAndColleaguesFoundThatDistances,
      href: "https://eric.ed.gov/?id=ED031194",
      source: text.actResearchReportNo29,
    },
    {
      label: text.crossCulturalStudy1996,
      title: text.doesTheSameArrangementHoldAcross,
      detail: text.roundsAndTraceyDidNotFind,
      id: "holland-reference-1996",
      href: null,
      source: "Rounds, J., & Tracey, T. J. (1996). Cross-cultural structural equivalence of RIASEC models and measures. Journal of Counseling Psychology, 43(3), 310–329. DOI 10.1037/0022-0167.43.3.310",
    },
    {
      label: text.technicalManual2021,
      title: text.howDoesONetUseInterests,
      detail: text.theManualExplainsTheFormsScoring,
      href: "https://www.onetcenter.org/reports/IP_Manual.html",
      source: text.oNetResourceCenter,
    },
  ] as const;
}

export function HollandScience({ hexagon, locale }: { hexagon: ReactNode; locale: HollandLocale }) {
  const text = hollandChapterText[locale].editorial.HollandScience;
    const sources = scienceSources(locale);
  return <div className={`${styles.zhEditorialBody} ${styles.zhScience}`}>
    <p><strong>{text.fermatmindS60QuestionHollandTest}</strong>{text.hollandUsedTheSameSixCategories}<Jump href="#holland-history">{text.traceTheHistoryOfTheModel}</Jump></p>

    <h3>{text.howDoesTheHexagonShowRelationships}</h3>
    <p>{text.riasecGoesAroundTheHexagonIn}</p>
    <Callout title={text.whatDistanceOnTheHexagonRepresents} actions={[{ href: `#${sources[2].id}`, label: text.viewTheCrossCulturalStudyRecord }]}>
      <p>{text.distancesOnTheHexagonDescribeProposed}</p>
    </Callout>

    <h3>{text.howDoesONetDescribePeople}</h3>
    <p>{text.theUSDepartmentOfLabor}<a className={styles.zhInlineLink} href="https://www.onetcenter.org/reports/OIP.html">{text.readTheTechnicalReportOnO}</a></p>

    <h3>{text.howCanOneFrameworkHelpCompare}</h3>
    <div className={styles.zhScienceDiagram}>
      <div className={styles.zhScienceTracks}>
        <article><span>{text.personalInterests}</span><h4>{text.whatYouWouldEnjoyDoing}</h4><p>{text.yourActivityRatingsProduceSixScores}</p></article>
        <article><span>{text.workEnvironment}</span><h4>{text.whatTheRoleRegularlyInvolves}</h4><p>{text.useCareerProfilesToCheckThe}</p></article>
      </div>
      <div className={styles.zhScienceShared}>
        <h4>{text.compareBothUsingTheSixInterest}</h4>
        <p>{text.selectALetterToSeeIts}</p>
        {hexagon}
      </div>
      <p className={styles.zhScienceDiagramFoot}>{text.lookForActivitiesYouEnjoyThat}<Jump href="#holland-careers">{text.seeJobExamplesForTheSix}</Jump></p>
    </div>

    <div className={styles.zhScienceTableWrap}>
      <HollandScrollRegion labelId="holland-science-table-caption" locale={locale} kind="table">
        <table className={styles.zhScienceTable}>
          <caption id="holland-science-table-caption">{text.whatTheTheoryCareerProfilesAnd}</caption>
          <thead><tr><th scope="col">{text.source}</th><th scope="col">{text.questionItAnswers}</th><th scope="col">{text.howToUseIt}</th></tr></thead>
          <tbody>
            <tr><th scope="row">{text.hollandSRiasecModel}</th><td>{text.whatAreTheSixActivityTypes}</td><td>{text.exploreRelatedInterestsTogether}</td></tr>
            <tr><th scope="row">{text.oNetCareerInformation}</th><td>{text.whatInterestsAndTasksCharacterizeWork}</td><td>{text.findOccupationsToExploreThenCheck}</td></tr>
            <tr><th scope="row">{text.fermatmindS60QuestionTest}</th><td>{text.whichActivitiesAppealedMostToYou}</td><td>{text.useTheSixScoresToMake}<Jump href="#holland-method">{text.seeHowThisTestIsScored}</Jump></td></tr>
          </tbody>
        </table>
      </HollandScrollRegion>
    </div>

    <h3>{text.sourcesOnHollandSTheoryAnd}</h3>
    <ul className={styles.zhScienceSources}>
      {sources.map((entry) => {
        const {label, title, detail, href, source} = entry;
        const id = "id" in entry ? entry.id : undefined;
        return <li key={href ?? id} id={id}>
          <span>{label}</span>
          <h4>{href ? <a href={href}>{title}</a> : title}</h4>
          <p>{detail}</p>
          <small>{source}</small>
        </li>;
      })}
    </ul>
    <p className={styles.zhScienceNext}>{text.onceYouKnowTheSixInterests}<Jump href="#faq-riasec-code">{text.learnHowToReadTheScores}</Jump>{text.label}</p>
  </div>;
}

function advisingSteps(locale: HollandLocale) {
  const text = hollandChapterText[locale].editorial.advisingSteps;
    return [
    [4, text.readTheIarSampleReport, text.findIAndATiedAt],
    [6, text.compareTwoDesignRoles, text.openTheComparisonAndFindOne],
    [8, text.makeAQuickDraft, text.useTheCampusEquipmentCheckoutDesk],
    [2, text.writeOneQuestionToCheck, text.noteOneChoiceOrChangeYou],
  ] as const;
}

function HollandAdvisingActivity({ locale }: { locale: HollandLocale }) {
  const text = hollandChapterText[locale].editorial.HollandAdvisingActivity;
    const { sample, designCompare, worksheet } = careerResources(locale);
  const steps = advisingSteps(locale);
  return <article id="holland-advising" className={styles.slotSubsection} aria-labelledby="holland-advising-heading">
    <h3 id="holland-advising-heading">{text.a20MinuteClassroomActivityFor}</h3>
    <p>{text.useTheSameFictionalIarReport}</p>
    <div className={styles.classroom} data-holland-advising>
      <div className={styles.timebar} aria-hidden="true">{steps.map(([minutes]) => <span key={minutes} style={{ flex: minutes }}>{minutes}</span>)}</div>
      <HollandScrollRegion labelId="holland-advising-heading" locale={locale}>
        <ol>{steps.map(([minutes, title, instruction]) => <li key={title}>
          <span>{minutes}{text.min}</span><h4>{title}</h4><p>{instruction}</p>
        </li>)}</ol>
      </HollandScrollRegion>
      <div className={styles.links}>
        <ReadMore href={sample}>{text.openTheIarSampleReport}</ReadMore>
        <ReadMore href={designCompare}>{text.openThePreselectedComparison}</ReadMore>
        <ReadMore href={worksheet}>{text.openTheExplorationWorksheet}</ReadMore>
        <Jump href="#holland-workbench">{text.readTheLendingStationBrief}</Jump>
      </div>
    </div>
  </article>;
}

export function HollandOutcomes({ children, locale }: { children: ReactNode; locale: HollandLocale }) {
  const text = hollandChapterText[locale].editorial.HollandOutcomes;
    return <div className={styles.zhEditorialBody}>
    <p>{text.thereIsARelationshipPeopleWhose}</p>
    <h3>{text.whatDidTheTwoMetaAnalyses}</h3>
    <p>{text.onePooledResearchOnOverallJob}</p>
    {children}
    <HollandAdvisingActivity locale={locale} />
  </div>;
}
