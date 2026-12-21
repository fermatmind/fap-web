import { NativeFAQ } from "@/components/entertainment/landing/VisualSections";
import { TraditionalGuide } from "./TraditionalGuide";
import { usesEditorialGuide } from "@/lib/questionnaires/editorialGuides";
import { QuizArticleLink } from "@/components/tests/QuizArticleLink";
import { DISC_LANDING_PATH } from "@/lib/questionnaires/discRoutes";
import { isModeABatchFour } from "@/lib/entertainment/modeABatchFour";
import { isModeABatchThree } from "@/lib/entertainment/modeABatchThree";
import { PublicGuideShare } from "@/components/questionnaires/PublicGuideShare";
import { CANONICAL_SITE_URL } from "@/lib/site";
import { hasTraditionalOfficeTool, hasTraditionalPrivateReflection, hasTraditionalRelationshipSix, hasTraditionalSelfEvaluation, hasTraditionalSensoryExecutive, hasTraditionalStressCoping, hasTraditionalTraitsSocial, hasTraditionalValuesOrientations, hasTraditionalWorkReasoning } from "@/lib/i18n/traditionalLikertPaths";
import { hasTraditionalObservation } from "@/lib/i18n/traditionalObservationPaths";
import { QuestionnaireFds32Attribution } from "@/components/questionnaires/QuestionnaireFds32Attribution";
import { QuestionnaireCtl41Attribution } from "@/components/questionnaires/QuestionnaireCtl41Attribution";
import { AdultAgePreferencesExamples } from "@/components/questionnaires/AdultAgePreferencesExamples";
import { hasTraditionalDirectional } from "@/lib/i18n/traditionalDirectionalPaths";
import { QuestionnaireMfq2Attribution } from "@/components/questionnaires/QuestionnaireMfq2Attribution";
import { loadTraditionalAssessmentText } from "@/lib/tests/traditionalAssessmentDisplay";
import { QuestionnaireSd4Attribution } from "@/components/questionnaires/QuestionnaireSd4Attribution";
import { QuestionnairePpsAttribution } from "@/components/questionnaires/QuestionnairePpsAttribution";
import { WorkActivityContext } from "@/components/questionnaires/WorkActivityInterestsReport";
import { WorkTraitsContext } from "@/components/questionnaires/WorkTraitsReport";
import { QuestionnaireCharacterSource } from "@/components/questionnaires/QuestionnaireCharacterSource";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ArchiveLandingLead } from "@/components/tests/ArchiveLandingReading";
import { ExploreTestIntro } from "@/components/tests/ExploreTestIntro";
import { QuestionnaireClient } from "@/components/questionnaires/QuestionnaireClient";
import { QuestionnaireReport } from "@/components/questionnaires/QuestionnaireReport";
import { traditionalGuideScore } from "@/lib/questionnaires/discPublicGuide";
import { QuestionnaireResultReading } from "@/components/questionnaires/QuestionnaireResultReading";
import { QuestionnaireTakeDocument, questionnaireTakeMetadata } from "@/components/questionnaires/QuestionnaireTakeDocument";
import { QuestionnaireTakeEntry } from "@/components/questionnaires/QuestionnaireTakeEntry";
import { TraditionalQuestionnaireCopy } from "@/components/questionnaires/TraditionalQuestionnaireCopy";
import { loadTraditionalLikert } from "@/lib/i18n/zh-TW/likertQuestionnaires";
import { questionnaireGuidePath, questionnairePath } from "@/lib/questionnaires/paths";
import type { Questionnaire, QuestionnaireSection, Text } from "@/lib/questionnaires/types";

type Stage = { slug: string; take: boolean; profile?: string };
type LikertReader = {
  quiz: Questionnaire;
  takeQuiz?: Questionnaire;
  sections: QuestionnaireSection[];
  faq: Questionnaire["faq"];
  summaries: Record<string, Text>;
  extraReferences: NonNullable<Questionnaire["references"]>;
  angerNotice?: { attribution: Text; editionNotice: Text };
  catqNotice?: { attribution: Text; editionNotice: Text };
};

export const requireLikert = cache(async (slug: string): Promise<LikertReader> => {
  if (slug === "food-disgust") {
    const { loadTraditionalMixedQuestionnaire } = await import("@/lib/i18n/zh-TW/mixedQuestionnaires");
    const item = await loadTraditionalMixedQuestionnaire(slug);
    if (!item) notFound();
    return item;
  }
  if (hasTraditionalTraitsSocial(slug)) {
    const { loadTraditionalTraitsSocial } = await import("@/lib/i18n/zh-TW/traitsSocialQuestionnaires");
    const item = await loadTraditionalTraitsSocial(slug);
    if (!item) notFound();
    return item;
  }
  if (hasTraditionalValuesOrientations(slug)) {
    const { loadTraditionalValuesOrientations } = await import("@/lib/i18n/zh-TW/valuesOrientationsQuestionnaires");
    const item = await loadTraditionalValuesOrientations(slug);
    if (!item) notFound();
    return item;
  }
  if (hasTraditionalStressCoping(slug)) {
    const { loadTraditionalStressCoping } = await import("@/lib/i18n/zh-TW/stressCopingQuestionnaires");
    const item = await loadTraditionalStressCoping(slug);
    if (!item) notFound();
    return item;
  }
  if (hasTraditionalSensoryExecutive(slug)) {
    const { loadTraditionalSensoryExecutive } = await import("@/lib/i18n/zh-TW/sensoryExecutiveQuestionnaires");
    const item = await loadTraditionalSensoryExecutive(slug);
    if (!item) notFound();
    return item;
  }
  if (hasTraditionalSelfEvaluation(slug)) {
    const { loadTraditionalSelfEvaluation } = await import("@/lib/i18n/zh-TW/selfEvaluationQuestionnaires");
    const item = await loadTraditionalSelfEvaluation(slug);
    if (!item) notFound();
    return item;
  }
  if (hasTraditionalOfficeTool(slug)) {
    const { loadTraditionalOfficeTool } = await import("@/lib/i18n/zh-TW/officeCareerTools");
    const item = await loadTraditionalOfficeTool(slug);
    if (!item) notFound();
    return item;
  }
  if (hasTraditionalRelationshipSix(slug)) {
    const { loadTraditionalRelationshipSix } = await import("@/lib/i18n/zh-TW/relationshipSixQuestionnaires");
    const item = await loadTraditionalRelationshipSix(slug);
    if (!item) notFound();
    return item;
  }
  if (hasTraditionalWorkReasoning(slug)) {
    const { loadTraditionalWorkReasoning } = await import("@/lib/i18n/zh-TW/workReasoningQuestionnaires");
    const item = await loadTraditionalWorkReasoning(slug);
    if (!item) notFound();
    return item;
  }
  if (hasTraditionalPrivateReflection(slug)) {
    const { loadTraditionalPrivateReflection } = await import("@/lib/i18n/zh-TW/privateReflectionQuestionnaires");
    const item = await loadTraditionalPrivateReflection(slug);
    if (!item) notFound();
    return item;
  }
  const item = hasTraditionalDirectional(slug)
    ? await (await import("@/lib/i18n/zh-TW/directionalQuestionnaires")).loadTraditionalDirectional(slug)
    : hasTraditionalObservation(slug)
      ? await (await import("@/lib/i18n/zh-TW/observationQuestionnaires")).loadTraditionalObservation(slug)
      : await loadTraditionalLikert(slug);
  if (!item) notFound();
  return { ...item, takeQuiz: undefined };
});

export async function traditionalLikertMetadata({ slug, take, profile }: Stage): Promise<Metadata> {
  const { quiz } = await requireLikert(slug);
  const entry = questionnairePath("zh-TW", slug);
  if (take) return questionnaireTakeMetadata(quiz.title.zh, slug === "disc" ? `/zh-TW${DISC_LANDING_PATH}` : entry);
  const result = profile ? quiz.profiles.find(item => item.id === profile) : undefined;
  if (profile && !result) notFound();
  const title = result?.seo?.title.zh ?? result?.title.zh ?? (slug === "moral-alignment" ? "道德陣營測驗：你在九宮格的哪一格？（24 題）" : quiz.seoTitle.zh);
  const description = result?.seo?.description.zh ?? result?.summary.zh ?? quiz.description.zh;
  const url = result ? questionnaireGuidePath("zh-TW", slug, result.id) : entry;
  const image = `/og/fun/${slug}?locale=zh-TW${result ? `&portrait=${result.id}` : ""}`;
  return { title, description, alternates: { canonical: url }, robots: { index: false, follow: true },
    openGraph: { title, description, locale: "zh_TW", url, images: [image] } };
}

function CitedCopy({ text, slug }: { text: string; slug: string }) {
  return text.split(/(\[\d+\])/u).map((part, index) => /^\[\d+\]$/u.test(part)
    ? <sup key={index}><a className="underline" href={`#${slug}-reference-${part.slice(1, -1)}`}>{part}</a></sup>
    : part);
}

export async function LikertQuestionnairePage({ slug, take, profile }: Stage) {
  if (hasTraditionalObservation(slug)) {
    const { TraditionalObservationPage } = await import("./TraditionalObservationPage");
    return <TraditionalObservationPage slug={slug} take={take} profile={profile} />;
  }
  if (take && slug === "disc") {
    const { DiscTake } = await import("@/components/disc60/DiscTake");
    return <DiscTake locale="zh-TW" />;
  }
  const item = await requireLikert(slug);
  const { quiz, sections, faq, summaries, extraReferences } = item;
  const entry = questionnairePath("zh-TW", slug);
  const Disc = slug === "disc"
    ? (await import("@/components/questionnaires/DiscPage")).DiscPage
    : null;
  const FoodChoice = slug === "food-choice"
    ? (await import("@/components/questionnaires/FoodChoicePage")).FoodChoicePage
    : null;
  const Specialist = slug === "body-frame-observations"
    ? (await import("@/components/questionnaires/BodyFrameObservationsPage")).BodyFrameObservationsPage
    : slug === "outfit-line-preferences"
      ? (await import("@/components/questionnaires/OutfitLinePreferencesPage")).OutfitLinePreferencesPage
      : slug === "activity-engagement-patterns"
        ? (await import("@/components/questionnaires/ActivityEngagementPage")).ActivityEngagementPage
        : slug === "connection-meaning-reflection"
          ? (await import("@/components/questionnaires/ConnectionMeaningPage")).ConnectionMeaningPage
          : null;
  const EmotionDashboard = slug === "eq-dashboard"
    ? (await import("@/components/questionnaires/EmotionDashboardPage")).EmotionDashboardPage
    : null;
  if (take) {
    if (slug === "food-disgust" && item.takeQuiz) {
      return <TraditionalQuestionnaireCopy>
        <QuestionnaireTakeDocument quiz={quiz} locale="zh" landing={entry}>
          <QuestionnaireClient quiz={item.takeQuiz} locale="zh" fds32ReadingProfiles={quiz.profiles} />
        </QuestionnaireTakeDocument>
      </TraditionalQuestionnaireCopy>;
    }
    if (item.takeQuiz && hasTraditionalTraitsSocial(slug)) {
      const { TraditionalTraitsSocialTake } = await import("./TraditionalTraitsSocialTake");
      return <TraditionalTraitsSocialTake quiz={quiz} takeQuiz={item.takeQuiz} />;
    }
    if (item.takeQuiz && hasTraditionalValuesOrientations(slug)) {
      const { TraditionalValuesOrientationsTake } = await import("./TraditionalValuesOrientationsTake");
      return <TraditionalValuesOrientationsTake quiz={quiz} takeQuiz={item.takeQuiz} />;
    }
    if (item.takeQuiz && hasTraditionalStressCoping(slug)) {
      const { TraditionalStressCopingTake } = await import("./TraditionalStressCopingTake");
      return <TraditionalStressCopingTake quiz={quiz} takeQuiz={item.takeQuiz} />;
    }
    if (item.takeQuiz && hasTraditionalSensoryExecutive(slug)) {
      const { TraditionalSensoryExecutiveTake } = await import("./TraditionalSensoryExecutiveTake");
      return <TraditionalSensoryExecutiveTake quiz={quiz} takeQuiz={item.takeQuiz} />;
    }
    if (item.takeQuiz && hasTraditionalSelfEvaluation(slug)) {
      const { TraditionalSelfEvaluationTake } = await import("./TraditionalSelfEvaluationTake");
      return <TraditionalSelfEvaluationTake quiz={quiz} takeQuiz={item.takeQuiz} />;
    }
    if (item.takeQuiz && hasTraditionalOfficeTool(slug)) {
      const { TraditionalOfficeToolTake } = await import("./TraditionalOfficeToolTake");
      return <TraditionalOfficeToolTake quiz={quiz} takeQuiz={item.takeQuiz} />;
    }
    if (item.takeQuiz && hasTraditionalRelationshipSix(slug)) {
      const readingProps = quiz.kind === "love-type16" ? { loveTypeReadingProfiles: quiz.profiles }
        : quiz.kind === "parenting-practices" ? { parentingReadingProfiles: quiz.profiles } : undefined;
      return <TraditionalQuestionnaireCopy>
        <QuestionnaireTakeDocument quiz={quiz} locale="zh" landing={entry}>
          <QuestionnaireClient quiz={readingProps ? item.takeQuiz : quiz} locale="zh" {...readingProps} />
        </QuestionnaireTakeDocument>
      </TraditionalQuestionnaireCopy>;
    }
    if (item.takeQuiz && hasTraditionalWorkReasoning(slug)) {
      const { TraditionalWorkReasoningTake } = await import("./TraditionalWorkReasoningTake");
      return <TraditionalWorkReasoningTake quiz={quiz} takeQuiz={item.takeQuiz} />;
    }
    if (item.takeQuiz) {
      const { TraditionalPrivateReflectionTake } = await import("./TraditionalPrivateReflectionTake");
      return <TraditionalPrivateReflectionTake quiz={quiz} takeQuiz={item.takeQuiz} />;
    }
    const Client = slug === "dark-tetrad-sd4"
      ? (await import("@/components/questionnaires/QuestionnaireSd4Client")).QuestionnaireSd4Client
      : slug === "dark-triad"
        ? (await import("@/components/questionnaires/QuestionnaireDarkTriadClient")).QuestionnaireDarkTriadClient
        : slug === "attraction-experiences"
          ? (await import("@/components/questionnaires/AttractionExperiencesClient")).AttractionExperiencesClient
          : QuestionnaireClient;
    return <TraditionalQuestionnaireCopy>
      <QuestionnaireTakeDocument quiz={quiz} locale="zh" landing={entry}>
        {Specialist ? <Specialist quiz={quiz} locale="zh" take /> : <Client quiz={quiz} locale="zh" />}
      </QuestionnaireTakeDocument>
    </TraditionalQuestionnaireCopy>;
  }

  const result = profile ? quiz.profiles.find(item => item.id === profile) : undefined;
  if (profile && !result) notFound();
  const languages = <nav aria-label="測驗語言" className="flex flex-wrap gap-5 text-sm">
    {(["zh", "en"] as const).map(locale => <Link key={locale} lang={locale === "zh" ? "zh-CN" : "en"}
      className="min-h-11 py-2 underline" href={result ? questionnaireGuidePath(locale, slug, result.id) : questionnairePath(locale, slug)}>
      {locale === "zh" ? "简体中文" : "English"}
    </Link>)}
  </nav>;
  const mfq2Copy = slug === "morality-6" ? await loadTraditionalAssessmentText() : undefined;
  const WorkReasoningContext = item.takeQuiz && hasTraditionalWorkReasoning(slug)
    ? (await import("./TraditionalWorkReasoningContext")).TraditionalWorkReasoningContext : undefined;
  const workReasoningContext = WorkReasoningContext && item.takeQuiz
    ? <WorkReasoningContext quiz={item.takeQuiz} profile={profile} /> : null;
  const LoveTypeComparison = slug === "love-type-16" && result
    ? (await import("@/components/questionnaires/LoveTypeNeighborComparison")).LoveTypeNeighborComparison : undefined;

  const selfEvaluationContext = item.takeQuiz && slug === "inner-critic-voice-test"
    ? await import("@/components/questionnaires/QuestionnaireFscrs22Attribution").then(
      ({ QuestionnaireFscrs22Attribution }) => <QuestionnaireFscrs22Attribution quiz={item.takeQuiz} locale="zh" />,
    )
    : item.takeQuiz && slug === "imposter-syndrome"
      ? await import("@/lib/questionnaires/imposter20").then(({ isImposter20ConfigurationValid }) => {
        const source = item.takeQuiz;
        return isImposter20ConfigurationValid(source) ? <aside data-imposter20-attribution className="space-y-3 text-sm leading-7">
          <p>{source.imposter20.attribution.zh}</p><p>{source.imposter20.editionNotice.zh}</p>
        </aside> : null;
      })
      : null;

  const { angerNotice } = item;
  const angerAttribution = angerNotice ? <aside data-anger20-attribution className="space-y-3 text-sm leading-7">
    <p>{angerNotice.attribution.zh}</p><p>{angerNotice.editionNotice.zh}</p>
  </aside> : null;
  const cbiAttribution = slug === "burnout-risk" ? await Promise.all([
    import("@/components/questionnaires/QuestionnaireCbiAttribution"), loadTraditionalAssessmentText(),
  ]).then(([{ QuestionnaireCbiAttribution }, copy]) => <QuestionnaireCbiAttribution locale="zh" copy={copy} />) : null;
  const { catqNotice } = item;
  const traitsAttribution = catqNotice ? <aside data-catq25-attribution className="space-y-3 text-sm leading-7">
    <p>{catqNotice.attribution.zh}</p><p>{catqNotice.editionNotice.zh}</p>
  </aside> : slug === "tipi-10" ? await Promise.all([
    import("@/components/questionnaires/Tipi10Attribution"), loadTraditionalAssessmentText(),
  ]).then(([{ Tipi10Attribution }, copy]) => <Tipi10Attribution locale="zh" copy={copy} />) : slug === "caliper-style-assessment-test"
    ? <p className="text-sm leading-7">題組、主題與解釋均為費馬原創。出版方資料僅說明正式工具的題型與常模背景，無法證明本站效度、題庫授權或合作關係。</p> : null;
  const availableReferences = [...(quiz.references ?? []), ...(result ? [] : extraReferences)];
  const references = availableReferences.length ? <section className="space-y-4 leading-8">
    <h2 className="text-2xl font-semibold">題本與計分來源</h2>
    <ol>{availableReferences.map((reference, index) => <li key={reference.url} id={`${slug}-reference-${index + 1}`}>
      <a href={reference.url} target="_blank" rel="noopener noreferrer" className="inline-block min-h-11 py-2 underline">{index + 1}. {reference.title.zh}</a>
    </li>)}</ol>
  </section> : null;
  const editorial = result && usesEditorialGuide("zh-TW", slug, result.id);
  const guideScore = result && traditionalGuideScore(slug, result.id);
  if (result) return <TraditionalGuide slug={slug} entry={slug === "disc" ? `/zh-TW${DISC_LANDING_PATH}` : entry} quizTitle={quiz.title.zh}
    profile={result} profiles={quiz.profiles} languages={languages}
    originalIntro={<>
    <Link href={slug === "disc" ? `/zh-TW${DISC_LANDING_PATH}` : entry} className="inline-block min-h-11 py-2 underline">{quiz.title.zh}</Link>
    <h1 className="text-3xl font-bold">{result.title.zh}</h1></>}>
    {(isModeABatchThree(slug) || isModeABatchFour(slug)) && <PublicGuideShare url={CANONICAL_SITE_URL + questionnaireGuidePath("zh-TW", slug, result.id)} locale="zh-TW" />}
    {!editorial && <p className="leading-8">{result.summary.zh}</p>}
    {slug === "character-strengths" && <PublicGuideShare url={CANONICAL_SITE_URL + questionnaireGuidePath("zh-TW", slug, result.id)} locale="zh-TW" />}
    <QuestionnaireResultReading navigation={editorial ? false : undefined} quizSlug={slug} profile={guideScore ? {...result, scoreReading: {...result.scoreReading, zh: guideScore}} : result} locale="zh" traditional headingLevel={2} mode="guide" showSummary={false}
      sectionSupplement={slug === "moral-alignment" ? {
        sectionId: "comparison",
        content: <p>對照相鄰位置的解讀：
          {quiz.profiles.filter(other => other.id !== result.id && result.sections.some(section =>
            section.id === "comparison" && section.paragraphs.some(line => line.zh.includes(other.title.zh))
          )).map(other => <Link key={other.id} className="inline-block min-h-11 px-2 py-2 underline"
            href={questionnaireGuidePath("zh-TW", slug, other.id)}>{other.title.zh}</Link>)}
        </p>,
      } : undefined} />
    <QuizArticleLink slug={slug} locale="zh-TW" guide={result.id} />
    {LoveTypeComparison && <TraditionalQuestionnaireCopy><LoveTypeComparison quiz={quiz} id={result.id} locale="zh" /></TraditionalQuestionnaireCopy>}
    {slug === "character-strengths" && <QuestionnaireCharacterSource locale="zh" traditional />}
    {slug === "work-traits-reflection" && <WorkTraitsContext locale="zh" traditional />}
    {slug === "work-activity-interests" && <WorkActivityContext locale="zh" displayLocale="zh-TW" />}
    {slug === "people-pleaser" && <QuestionnairePpsAttribution locale="zh" traditional />}
    {slug === "dark-tetrad-sd4" && <QuestionnaireSd4Attribution locale="zh" traditional />}
    {mfq2Copy && <QuestionnaireMfq2Attribution locale="zh" traditional copy={mfq2Copy} />}
    {slug === "capacity-to-love-test" && <QuestionnaireCtl41Attribution locale="zh" traditional />}
    {workReasoningContext}
    {selfEvaluationContext}
    {slug === "food-disgust" && <QuestionnaireFds32Attribution locale="zh" traditional />}
    {cbiAttribution}
    {angerAttribution}
    {traitsAttribution}
    {references}
    <Link href={`${entry}/take`} className="inline-block min-h-11 py-2 font-semibold underline">開始免費測驗</Link>
  </TraditionalGuide>;

  if (Disc || FoodChoice) {
    const displayText = await loadTraditionalAssessmentText();
    return <>{languages}{Disc
      ? <Disc quiz={quiz} locale="zh" displayLocale="zh-TW" displayText={displayText} />
      : FoodChoice && <FoodChoice quiz={quiz} locale="zh" displayLocale="zh-TW" displayText={displayText} sections={sections} faq={faq} summaries={summaries} />}</>;
  }

  if (EmotionDashboard) {
    const copy = await loadTraditionalAssessmentText();
    return <>
      {languages}
      <EmotionDashboard quiz={quiz} locale="zh" displayLocale="zh-TW" copy={copy} sections={sections} faq={faq} summaries={summaries} />
    </>;
  }

  if (Specialist) {
    const copy = await loadTraditionalAssessmentText();
    return <>
      {languages}
      <Specialist quiz={quiz} locale="zh" displayLocale="zh-TW" copy={copy} sections={sections} faq={faq} extraReferences={extraReferences} />
    </>;
  }

  const RelationshipOverview = slug === "love-languages" || slug === "love-type-16"
    ? (await import("@/components/questionnaires/EightQuizOverview")).EightQuizOverview : undefined;
  const relationshipCopy = RelationshipOverview ? await loadTraditionalAssessmentText() : undefined;
  const adultAgeCopy = slug === "adult-age-preferences" ? await loadTraditionalAssessmentText() : undefined;
  return <div className="mx-auto w-full max-w-[1160px] space-y-8 px-[var(--fm-container-gutter)] py-10">
    {languages}
    <ExploreTestIntro slug={slug} locale="zh-TW" readingLeadInHero>
      <h1 className="mt-3 text-4xl font-semibold leading-tight">{quiz.title.zh}</h1>
      <ArchiveLandingLead slug={slug} locale="zh-TW" className="mt-5 text-lg leading-8" original={quiz.description.zh} />
      <QuestionnaireTakeEntry quiz={hasTraditionalSelfEvaluation(slug) ? item.takeQuiz ?? quiz : quiz} locale="zh" displayLocale="zh-TW" />
    </ExploreTestIntro>
    {RelationshipOverview && relationshipCopy && <RelationshipOverview quiz={quiz} locale="zh" traditionalCopy={relationshipCopy} />}
    {adultAgeCopy && <AdultAgePreferencesExamples quiz={quiz} locale="zh" displayLocale="zh-TW" copy={adultAgeCopy} />}
    <p className="whitespace-pre-line leading-8"><CitedCopy text={quiz.introduction.zh} slug={slug} /></p>
    <section id="questionnaire-results" className="space-y-4">
      <h2 className="text-2xl font-semibold">完整公開結果指南</h2>
      {quiz.profiles.map(item => <div key={item.id} className="rounded-lg border p-4">
        <Link className="inline-block min-h-11 py-2 font-semibold underline" href={questionnaireGuidePath("zh-TW", slug, item.id)}>{item.title.zh}</Link>
        <p className="leading-7">{summaries[item.id]?.zh ?? item.summary.zh}</p>
      </div>)}
    </section>
    {(quiz.kind === "written-coordination" || quiz.kind === "distributed-work24") && quiz.profiles.map(item => <section
      key={item.id} className="space-y-4 border-t pt-6">
      <h2 className="text-2xl font-semibold">{item.title.zh}</h2>
      <QuestionnaireResultReading quizSlug={slug} profile={item} locale="zh" traditional headingLevel={3} idPrefix={`public-${item.id}`} />
    </section>)}
    {slug === "social-battery-test" && quiz.profiles.map(item => <section key={item.id}
      data-social-battery-full-guide={item.id} className="my-10 border-t border-slate-200 pt-7">
      <h2 className="mb-5 text-2xl font-semibold">{item.title.zh}</h2>
      <QuestionnaireReport profile={item} locale="zh" traditional headingLevel={3} idPrefix={`social-battery-public-${item.id}`} />
    </section>)}
    <section className="space-y-5 leading-8">
      <h2 className="text-2xl font-semibold">題目、計分與結果讀法</h2>
      {[...quiz.guide, ...sections].map((section, index) => <section key={`${section.id}-${index}`} className="space-y-2">
        <h3 className="text-xl font-semibold">{section.title.zh}</h3>
        {section.paragraphs.map((paragraph, offset) => <p key={offset}><CitedCopy text={paragraph.zh} slug={slug} /></p>)}
      </section>)}
    </section>
    <NativeFAQ slug={quiz.slug} lang={"zh-TW"} name={quiz.title["zh"]}>
<section className="space-y-4 leading-8">
      <h2 className="text-2xl font-semibold">常見問題</h2>
      {[...quiz.faq, ...faq].map((item, index) => <div key={index}>
        <h3 className="text-xl font-semibold">{item.question.zh}</h3>
        <p><CitedCopy text={item.answer.zh} slug={slug} /></p>
      </div>)}
    </section>
</NativeFAQ>
    {slug === "character-strengths" && <QuestionnaireCharacterSource locale="zh" traditional />}
    {slug === "work-traits-reflection" && <WorkTraitsContext locale="zh" traditional />}
    {slug === "work-activity-interests" && <WorkActivityContext locale="zh" displayLocale="zh-TW" />}
    {slug === "people-pleaser" && <QuestionnairePpsAttribution locale="zh" traditional />}
    {slug === "dark-tetrad-sd4" && <QuestionnaireSd4Attribution locale="zh" traditional />}
    {mfq2Copy && <QuestionnaireMfq2Attribution locale="zh" traditional copy={mfq2Copy} />}
    {slug === "capacity-to-love-test" && <QuestionnaireCtl41Attribution locale="zh" traditional />}
    {workReasoningContext}
    {selfEvaluationContext}
    {slug === "food-disgust" && <QuestionnaireFds32Attribution locale="zh" traditional />}
    {cbiAttribution}
    {angerAttribution}
    {traitsAttribution}
    {references}
  </div>;
}
