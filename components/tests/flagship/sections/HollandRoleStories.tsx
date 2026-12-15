import type { FlagshipPortrait } from "@/content/tests/flagship/schema";
import { hollandChapterText } from "@/content/tests/flagship/holland";
import Link from "next/link";
import { BookOpen, ChartNoAxesColumnIncreasing, ClipboardList, Files, LibraryBig, Scale } from "lucide-react";
import {
  globalHistoryPath,
  globalHistoryResultPath,
} from "@/lib/entertainment/global-history/config";
import { historyPeople } from "@/lib/entertainment/global-history/people";
import styles from "@/components/tests/holland-flagship.module.css";
import { HistoryPortraitGrid } from "./HistoryPortraitGrid";
import { type HollandLocale } from "@/lib/tests/hollandLanding";

// The interest label describes the documented activity on the cited card.
function roleStories(locale: HollandLocale): readonly FlagshipPortrait[] {
  const text = hollandChapterText[locale].roleStories.roleStories;
    return [
    { personId: "leonardo-da-vinci", evidenceId: "e1", activity: text.sketchedTheMechanismOfALathe, interest: text.rMakingAndBuilding },
    { personId: "marie-curie", evidenceId: "e1", activity: text.separatedOreFractionsAndMeasuredTheir, interest: text.iTestingAHypothesis },
    { personId: "du-fu", evidenceId: "e1", activity: text.wroteAPoemAboutHisLeaking, interest: text.aWritingToExpressAnExperience },
    { personId: "florence-nightingale", displayName: locale === "zh-TW" ? "佛羅倫斯·南丁格爾" : undefined, evidenceId: "e1", activity: text.usedChartsToCompareCausesOf, interest: text.iAnalyzingData },
    { personId: "benjamin-franklin", displayName: locale === "zh-TW" ? "班傑明·富蘭克林" : undefined, evidenceId: "e1", activity: text.urgedDelegatesAtTheConstitutionalConvention, interest: text.ePersuadingAGroup },
    { personId: "ada-lovelace", displayName: locale === "zh-TW" ? "艾達·洛夫萊斯" : undefined, evidenceId: "e1", activity: text.putTheStepsForCalculatingBernoulli, interest: text.cOrganizingAProcess },
    { personId: "william-shakespeare", displayName: locale === "zh-TW" ? "威廉·莎士比亞" : undefined, evidenceId: "e1", activity: text.retoldAClassicalStoryInVenus, interest: text.aCreativeWriting },
    { personId: "charles-darwin", evidenceId: "e1", activity: text.comparedBreedsOfDomesticPigeonsAnd, interest: text.iComparingAndReasoningFromEvidence },
  ] as const;
}

function historyResources(locale: HollandLocale) {
  return {
    historyDirectory: `${globalHistoryPath(locale)}#history-directory`,
    hollandGuide: locale === "en"
      ? "/en/articles/what-is-riasec-holland-code-career-interest-test"
      : `/${locale}/articles/riasec-holland-career-interest-test-explained`,
    explorationWorksheet: `/${locale}/career/interest-worksheet#my-worksheet`,
  };
}
function resources(locale: HollandLocale) {
  const text = hollandChapterText[locale].roleStories.resources;
    const { historyDirectory, hollandGuide, explorationWorksheet } = historyResources(locale);
  return [
    [LibraryBig, text.historicalProfiles, text.findDocumentedWorkDecisionsAndOriginal, [
      [text.browseHistoricalProfiles, historyDirectory],
      [text.seeLeonardoSManuscript, `${globalHistoryResultPath(locale, "leonardo-da-vinci")}#e1`],
    ]],
    [BookOpen, text.hollandCodeGuide, text.getToKnowTheSixWork, [
      [text.readTheFullGuide, hollandGuide],
      [text.compareCloseScores, "#faq-riasec-code"],
    ]],
    [Files, text.publicIarSampleReport, text.practiceReadingSixInterestScoresAnd, [
      [text.openTheIarSample, `/${locale}/reports/samples/holland`],
    ]],
    [Scale, text.compareTwoCareers, text.compareEverydayTasksInIndustrialAnd, [
      [text.compareTheDesignRoles, `/${locale}/career/compare?c1=industrial-designers&c2=graphic-designers`],
    ]],
    [ClipboardList, text.careerExplorationWorksheet, text.recordATaskToTryAnd, [
      [text.openTheWorksheet, explorationWorksheet],
    ]],
    [ChartNoAxesColumnIncreasing, text.scoringThe60QuestionHollandTest, text.seeHowRawTotalsBecomeInterest, [
      [text.seeTheScoringExample, "#faq-riasec-calculation"],
      [text.seeHowTheTestWorks, "#holland-flow"],
    ]],
  ] as const;
};

export function HollandRoleStories({ locale }: { locale: HollandLocale }) {
  const text = hollandChapterText[locale].roleStories.HollandRoleStories;
    const { historyDirectory, hollandGuide, explorationWorksheet } = historyResources(locale);
  return <div className={styles.zhRoleStories}>
    <p>{text.marieAndPierreCurie}<Link className={styles.zhInlineLink} href={`${globalHistoryResultPath(locale, "marie-curie")}#e1`} prefetch={false}>{text.separatedOreFractionsAndMeasuredTheir}</Link>{text.florenceNightingale}<Link className={styles.zhInlineLink} href={`${globalHistoryResultPath(locale, "florence-nightingale")}#e1`} prefetch={false}>{text.chartedCausesOfMilitaryDeathsIn}</Link>{text.oneUsedExperimentsAndTheOther}<Link className={styles.zhInlineLink} href={hollandGuide} prefetch={false}>{text.sixHollandInterests}</Link>{text.label}</p>
    <p>{text.theseEightExamplesComeFromA}{historyPeople.length}{text.peopleInThe}<Link className={styles.zhInlineLink} href={historyDirectory} prefetch={false}>{text.fermatmindHistoryDirectory}</Link>{text.openAProfileToCheckThe}</p>
    <HistoryPortraitGrid locale={locale} stories={roleStories(locale)} holland />
    <h3>{text.tryAnActivityFromOneOf}</h3>
    <p>{text.pickTwoActivitiesThatAppealTo}<Link className={styles.zhInlineLink} href={explorationWorksheet} prefetch={false}>{text.careerExplorationWorksheet}</Link>{text.toRecordWhichStepYouWould}</p>
    <div className={styles.zhRoleResources}>
      {resources(locale).map(([Icon, title, detail, links]) => (
        <article className={styles.zhRoleResource} key={title}>
          <span className={styles.zhRoleResourceIcon}><Icon size={18} aria-hidden /></span>
          <h4>{title}</h4>
          <p>{detail}</p>
          <div className={styles.zhRoleResourceLinks}>
            {links.map(([label, href]) => href.startsWith("#")
              ? <a key={href} href={href}>{label}</a>
              : <Link key={href} href={href} prefetch={false}>{label}</Link>)}
          </div>
        </article>
      ))}
    </div>
  </div>;
}
