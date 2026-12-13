import { DereCard } from "./DereCard";
import { archetypeCardVariant, wave3bArchetypeVariant } from "@/lib/questionnaires/archetypeResultCard";
import { archetypeResultCopy } from "@/lib/questionnaires/archetypeResultShare";
import { UnifiedQuizResult, unifiedResultEnabled } from "./UnifiedQuizResult";
import { chiikawaCard } from "@/lib/questionnaires/unifiedCard/adapters";
import { recordEntertainmentActivity } from "@/lib/entertainment/activity";
import { ArchetypeHonorCard } from "./ArchetypeHonorCard";
import { Wave3bArchetypeHonorCard } from "./Wave3bArchetypeHonorCard";
import { getArchiveExperience } from "@/lib/entertainment/archiveExperience";
import { ArchiveQuestionnaireNextStep, ArchiveReadingSnapshot } from "@/components/questionnaires/ArchiveQuestionnaireExperience";
import { traditionalPortraitCopy } from "@/lib/questionnaires/traditionalPortraitCopy";
import { QuestionnaireArchetypeChoiceChart } from "./QuestionnaireArchetypeChoiceChart";
import { useQuestionnaireDisplayCopy } from "./TraditionalQuestionnaireCopy";
import { hasTraditionalArchetype } from "@/lib/i18n/traditionalArchetypePaths";
import { MoonPhaseComparison } from "./MoonPhaseComparison";
import { MoonPhaseReveal } from "./MoonPhaseReveal";
import { BleachReveal } from "./BleachReveal";
import { PhilosopherReport } from "./PhilosopherReport";
import { auraShareCardPath } from "@/lib/questionnaires/auraColors";
import { QuestionnaireResultReading } from "./QuestionnaireResultReading";
import Link from "next/link";
import { questionnaireGuidePath } from "@/lib/questionnaires/paths";
import type { Questionnaire, QuestionnaireProfile, QuestionnaireAnswers } from "@/lib/questionnaires/types";
import type { ArchetypeResult } from "@/lib/questionnaires/scoring";
import type { Locale } from "@/lib/i18n/locales";
import styles from "./QuestionnaireResultPresentation.module.css";
import { PortraitResultLead, portraitResultLeadKind } from "./PortraitResultLead";
import { ChiikawaPortrait } from "./ChiikawaPortrait";
import { EdgerunnersPortrait } from "./EdgerunnersPortrait";
import { SpaceMarineChapterReveal } from "./SpaceMarineChapterReveal";
import { FantasyArchetypeReport } from "./FantasyArchetypeReport";
import { hasFantasyArtwork } from "./FantasyRoster";

const comparisonFirst = new Set(["moon-phase", "bleach", "cyberpunk-edgerunners", "south-park", "space-marine-chapter", "dexter", "dungeons-dragons-class", "blue-lock", "naruto-character", "gilmore-girls", "philosopher-personality-test"]);
const chartAfterLead = new Set(["anime-character-archetype-test", "spirit-animal", "tsundere-dere-type"]);
const chartAfterReading = new Set(["aura-color", "which-tarot-card-are-you"]);

/** Existing section identities across the original animal, character and symbolic editions. */
function previewSections(profile: QuestionnaireProfile) {
  const ids = new Set(profile.sections.map(section => section.id));
  const pick = (candidates: string[]) => candidates.find(id => ids.has(id));
  return [
    pick(["meaning", "motivation", "lens", "context", "route", "opening", "entrance", "selected", "image", "source-context", "theme", "cues", "what-it-opens", "reading-1", `${profile.id}-1`]),
    pick(["worked-example", "everyday", "example", "examples", "scene", "ordinary-example", "project", "reading-2", `${profile.id}-2`]),
    pick(["observation", "experiment", "optional-try", "try", "play", "next", "optional-check", "reading-5", `${profile.id}-5`]),
  ].filter((id): id is string => Boolean(id));
}

export function QuestionnaireArchetypeReport({ quiz, result, locale, answers, onRetake }: { quiz: Questionnaire; result: Extract<ArchetypeResult, { status: "complete" }>; locale: Locale; answers?: QuestionnaireAnswers; onRetake?: () => void }) {
  const { displayText, traditional } = useQuestionnaireDisplayCopy();
  const localized = traditional && (hasTraditionalArchetype(quiz.slug) || quiz.slug === "chiikawa");
  const displayLocale = localized ? "zh-TW" : locale;
  const copy = localized ? displayText : (value: string) => value;
  const portraitCopy = traditionalPortraitCopy(localized ? displayText : undefined);
  if (hasFantasyArtwork(quiz.slug)) return <FantasyArchetypeReport quiz={quiz} result={result} locale={locale} answers={answers} onRetake={onRetake} />;
  if (quiz.slug === "philosopher-personality-test") return <PhilosopherReport quiz={quiz} result={result} locale={locale} displayLocale={displayLocale} copy={portraitCopy} onRetake={onRetake} />;
  const zh = locale === "zh";
  const lead = portraitResultLeadKind(quiz.slug);
  const edgerunners = quiz.slug === "cyberpunk-edgerunners";
  const chiikawa = quiz.slug === "chiikawa";
  const guideInNewTab = ["hogwarts-house-quiz", "hazbin-hotel-character-quiz", "hello-kitty", "spirit-animal", "flower", "what-dog-breed-am-i", "mythical-creature", "superpower-test", "jungian-archetype", "temperament", "leadership-style", "travel-personality-test", "aesthetic-core-test", "tsundere-dere-type", "greek-god", "which-tarot-card-are-you", "what-element-am-i", "past-life", "bojack-horseman-character-quiz", "disney-princess", "naruto-character", "death-note", "star-wars-character", "dungeons-dragons-class", "socionics", "inner-child-personality-test", "inkblot-personality-quiz", "aura-color", "philosopher-personality-test", "space-marine-chapter", "bleach", "moon-phase", "cyberpunk-edgerunners", "chiikawa"].includes(quiz.slug);
  const chiikawaMethod = chiikawa ? quiz.profiles[0].sections.find(section => section.id === "scoring") : undefined;
  const Portrait = chiikawa ? ChiikawaPortrait : EdgerunnersPortrait;
  const placement = chiikawa ? "after" : edgerunners && result.profileIds.length === 1 ? "between" :
    comparisonFirst.has(quiz.slug) ? "before" : chartAfterLead.has(quiz.slug) ? "between" : chartAfterReading.has(quiz.slug) ? "after" : undefined;
  const matched = result.profileIds.map(id => quiz.profiles.find(p => p.id === id)!);
  const archiveHonor = wave3bArchetypeVariant(quiz.slug);
  const honor = archetypeCardVariant(quiz.slug, displayLocale);
  const HonorCard = archiveHonor ? Wave3bArchetypeHonorCard : ArchetypeHonorCard;
  const showRadar = edgerunners || chiikawa || placement === "before" || quiz.slug === "anime-character-archetype-test";
  const chart = <QuestionnaireArchetypeChoiceChart quiz={quiz} result={result} locale={locale} copy={copy} showRadar={showRadar} placement={placement} />;
  const counts = chiikawa || placement === "before" || placement === "between" ? chart :
    <details className="border-t border-slate-200 pt-4" data-archetype-counts-details>
      <summary className="min-h-11 cursor-pointer py-2 font-semibold">{placement
        ? (zh ? copy("查看全部选择次数") : "View all choice counts")
        : (zh ? copy("为什么得到这些结果？查看全部选择次数") : "Why these results? View all choice counts")}</summary>
      {placement ? chart : <section className="mt-4" aria-label={zh ? copy("本次选择次数") : "Choice counts for this attempt"}>
        <h3 className="text-xl font-semibold">{zh ? copy("全部结果的本次计数") : "Your counts for every result"}</h3>
        <dl className="mt-4 space-y-3">{quiz.directions.map(direction => <div key={direction.id} className="flex justify-between gap-4" data-archetype-count={direction.id}>
          <dt>{direction.title[locale]}</dt><dd>{result.counts[direction.id]} / {direction.comparisons}</dd>
        </div>)}</dl>
        <p className="mt-4 text-sm leading-7">{zh ? copy("分母是这一类选项出现的次数，不是相似度百分比。所有最高计数都保留；差1次不代表已经验证的显著差异、固定主次型或人群排名。") : "The denominator is how often that result’s options appeared, not a match percentage. Every highest count is kept. One extra choice is not an established significant difference, a fixed primary or secondary type, or a population rank."}</p>
      </section>}
    </details>;
  return <div className={styles.profileReadings} data-profile-category={quiz.category} data-choice-chart-placement={placement}>
    {displayLocale === "en" && quiz.slug === "tsundere-dere-type" && onRetake ? <DereCard result={result} onRetake={onRetake} /> : honor && (chiikawa && unifiedResultEnabled
      ? <UnifiedQuizResult card={chiikawaCard(quiz,result,matched,displayLocale,locale,portraitCopy)} onRetake={onRetake}
          onShare={method => recordEntertainmentActivity(quiz.slug, quiz.version, displayLocale, "share", "single", method)} />
      : <HonorCard quiz={quiz} result={result} profiles={matched} locale={displayLocale} copy={portraitCopy} onRetake={onRetake} />)}
    {quiz.slug === "moon-phase" && <MoonPhaseReveal quiz={quiz} result={result} locale={locale} answers={answers} traditionalCopy={localized ? displayText : undefined} />}
    {quiz.slug === "bleach" && <BleachReveal quiz={quiz} result={result} locale={locale} displayLocale={displayLocale} copy={portraitCopy} answers={answers} />}
    {quiz.slug === "space-marine-chapter" && <SpaceMarineChapterReveal quiz={quiz} result={result} locale={locale} answers={answers} />}
    {quiz.slug === "philosopher-personality-test" && <p className="leading-7">{zh ? copy("下面是本次选择对应的原典阅读入口。先读最高项，再比较其他指南；次数不表示你与历史人物有多像，也不代表赞同其全部学说。") : "These are primary-text reading paths associated with your choices. Start with the highest counts, then compare other guides; counts measure neither resemblance to a historical person nor agreement with an entire philosophy."}</p>}
    {result.profileIds.length > 1 && <p className="leading-7">{zh ? copy(`本次保留${result.profileIds.length}项并列匹配，可以分别阅读；顺序不代表主次。`) : `All ${result.profileIds.length} tied matches are kept. Read each in turn; their order does not imply priority.`}</p>}
    {placement && matched.length > 1 && <nav className={styles.matchNav} aria-label={zh ? copy("跳到匹配结果") : "Jump to a match"}>
      {matched.map(profile => <a key={profile.id} href={`#animal-title-${profile.id}`}>
        {(edgerunners || chiikawa) && <Portrait id={profile.id} className="mr-2 inline-block size-8 rounded-md align-middle" />}
        {profile.title[locale]}
      </a>)}
    </nav>}
    {quiz.slug === "moon-phase" && <MoonPhaseComparison locale={locale} selected={result.profileIds} traditionalCopy={localized ? displayText : undefined} result />}
    {chiikawa && <a className="inline-block min-h-11 py-2 underline" href="#chiikawa-choice-counts">
      {zh ? copy("跳到本次选择次数") : "Jump to your choice counts"}
    </a>}
    {(placement === "before" || quiz.slug === "aura-color") && counts}
    {matched.map((profile, index) => {
      const id = profile.id;
      const titleId = `animal-title-${id}`;
      // Chiikawa editions use one common counting method for all six profiles.
      const readingProfile = chiikawaMethod ? {
        ...profile,
        scoreReading: profile.summary,
        sections: profile.sections.filter(section => section.id !== "scoring"),
      } : profile;
      const body = (
        <div className={styles.profileBody}>
          <QuestionnaireResultReading quizSlug={quiz.slug} profile={readingProfile} locale={locale} traditional={localized} headingLevel={4} idPrefix={`report-${id}`} mode={chiikawaMethod ? "guide" : "result"} showHeadline={false} showSummary={false} navigation={chiikawaMethod ? false : undefined} previewSectionIds={previewSections(profile)} />
          <Link prefetch={false} className="mt-5 inline-block min-h-11 py-2 underline" href={questionnaireGuidePath(displayLocale, quiz.slug, id)} target={guideInNewTab ? "_blank" : undefined} rel={guideInNewTab ? "noopener" : undefined}>{honor ? `${archetypeResultCopy[displayLocale].guide} →` : zh ? copy("单独阅读这项结果的完整指南") : "Read this result’s full guide separately"}{guideInNewTab && (zh ? copy("（新标签页）") : " (new tab)")}</Link>
          {quiz.slug === "philosopher-personality-test" && <a className="ml-5 inline-block min-h-11 py-2 underline" href={`/og/fun/${quiz.slug}?locale=${locale}&portrait=${id}&v=${quiz.version}-reading`} target="_blank" rel="noopener">
            {zh ? copy("预览这份公开阅读指南的分享图（新标签页）") : "Preview this public reading guide’s share card (new tab)"}
          </a>}
          {quiz.slug === "aura-color" && <a className="ml-5 inline-block min-h-11 py-2 underline" href={auraShareCardPath(displayLocale, id, quiz.version)} target="_blank" rel="noopener">
            {zh ? copy("预览该颜色的公开分享图（新标签页）") : "Preview this color’s public share card (new tab)"}
          </a>}
        </div>
      );
      return <section key={id} aria-labelledby={titleId} data-archetype-match={id} className={styles.profileChapter}>
        {lead && quiz.slug !== "moon-phase" ? <PortraitResultLead kind={lead} quiz={quiz} profile={profile} result={result} locale={locale} titleId={titleId} displayText={localized ? displayText : undefined} /> : <header>
          <h3 id={titleId} className="scroll-mt-24 text-2xl font-semibold leading-snug">{profile.title[locale]}</h3>
          {quiz.slug !== "moon-phase" && <p className={styles.summary}>{profile.summary[locale]}</p>}
        </header>}
        <ArchiveReadingSnapshot slug={quiz.slug} id={id} locale={displayLocale} />
        {placement === "between" && index === 0 && counts}
        {quiz.slug === "moon-phase" ? <details data-moon-phase-full-reading open={matched.length === 1}>
          <summary aria-label={copy(`${profile.title[locale]} · ${zh ? "展开这项完整解读" : "Read this match in full"}`)} className="min-h-11 cursor-pointer py-3 font-semibold">{zh ? copy("展开这项完整解读") : "Read this match in full"}</summary>
          <p className={styles.summary}>{profile.summary[locale]}</p>
          <p className="text-sm leading-7">{profile.headline[locale]}</p>
          {body}
        </details> : <>
          {body}
        </>}

      </section>;
    })}
    {chiikawaMethod && <section data-chiikawa-score-method className="space-y-3">
      <h3 className="text-xl font-semibold">{chiikawaMethod.title[locale]}</h3>
      {chiikawaMethod.paragraphs.map((paragraph, index) => <p key={index} className="leading-8">{paragraph[locale]}</p>)}
    </section>}
    {chiikawa ? <section id="chiikawa-choice-counts" tabIndex={-1} className="scroll-mt-24" aria-label={zh ? copy("本次选择次数") : "Choice counts for this attempt"}>{counts}</section>
      : (!placement || placement === "after") && quiz.slug !== "aura-color" && counts}
    {!archiveHonor && getArchiveExperience(quiz.slug) && <ArchiveQuestionnaireNextStep slug={quiz.slug} locale={displayLocale} />}
  </div>;
}
