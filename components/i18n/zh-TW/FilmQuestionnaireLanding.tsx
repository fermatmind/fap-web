import { NativeFAQ } from "@/components/entertainment/landing/VisualSections";
import Link from "next/link";
import { notFound } from "next/navigation";
import { barbieLandingFaq, barbieLandingSections } from "@/components/questionnaires/BarbieLandingEditorial";
import { avengersLandingFaq, avengersLandingSections } from "@/components/questionnaires/AvengersLandingEditorial";
import { wednesdayLandingFaq, wednesdayLandingSections } from "@/components/questionnaires/WednesdayLandingEditorial";
import { twilightLandingFaq, twilightLandingSections } from "@/components/questionnaires/TwilightLandingEditorial";
import { strangerThingsLandingFaq, strangerThingsLandingSections } from "@/components/questionnaires/StrangerThingsLandingEditorial";
import { ginnyGeorgiaLandingFaq, ginnyGeorgiaLandingSections } from "@/components/questionnaires/GinnyGeorgiaLandingEditorial";
import { gilmoreGirlsLandingFaq, gilmoreGirlsLandingSections } from "@/components/questionnaires/GilmoreGirlsLandingEditorial";
import { dexterLandingFaq, dexterLandingSections } from "@/components/questionnaires/DexterLandingEditorial";
import { gossipGirlLandingFaq, gossipGirlLandingSections } from "@/components/questionnaires/GossipGirlLandingEditorial";
import { gameOfThronesLandingFaq, gameOfThronesLandingSections } from "@/components/questionnaires/GameOfThronesLandingEditorial";
import { harryPotterLandingFaq, harryPotterLandingSections } from "@/components/questionnaires/HarryPotterLandingEditorial";
import { euphoriaLandingFaq, euphoriaLandingSections } from "@/components/questionnaires/EuphoriaLandingEditorial";
import { hazbinHotelLandingFaq, hazbinHotelLandingSections } from "@/components/questionnaires/HazbinHotelLandingEditorial";
import { myHeroAcademiaLandingFaq, myHeroAcademiaLandingSections } from "@/components/questionnaires/MyHeroAcademiaLandingEditorial";
import { myLittlePonyLandingFaq, myLittlePonyLandingSections } from "@/components/questionnaires/MyLittlePonyLandingEditorial";
import { nanaLandingFaq, nanaLandingSections } from "@/components/questionnaires/NanaLandingEditorial";
import { southParkLandingFaq, southParkLandingSections } from "@/components/questionnaires/SouthParkLandingEditorial";
import { jujutsuKaisenLandingFaq, jujutsuKaisenLandingSections } from "@/components/questionnaires/JujutsuKaisenLandingEditorial";
import { digitalCircusLandingFaq, digitalCircusLandingSections } from "@/components/questionnaires/DigitalCircusLandingEditorial";
import { blueLockLandingFaq, blueLockLandingSections } from "@/components/questionnaires/BlueLockLandingEditorial";
import { animeStoryRolesLandingFaq, animeStoryRolesLandingSections } from "@/components/questionnaires/AnimeStoryRolesLandingEditorial";
import { spaceMarineChaptersLandingFaq, spaceMarineChaptersLandingSections } from "@/components/questionnaires/SpaceMarineChaptersLandingEditorial";
import { storybookFriendsLandingFaq, storybookFriendsLandingSections } from "@/components/questionnaires/StorybookFriendsLandingEditorial";
import { apocalypseLandingFaq, apocalypseLandingSections } from "@/components/questionnaires/ApocalypseLandingEditorial";
import { nextLifeLandingFaq, nextLifeLandingSections } from "@/components/questionnaires/NextLifeLandingEditorial";
import { villainEraLandingFaq, villainEraLandingSections } from "@/components/questionnaires/VillainEraLandingEditorial";
import { bigFishLandingFaq, bigFishLandingSections } from "@/components/questionnaires/BigFishLandingEditorial";
import { decadeLandingFaq, decadeLandingSections } from "@/components/questionnaires/DecadeLandingEditorial";
import { foundFamilyRoleLandingFaq, foundFamilyRoleLandingSections } from "@/components/questionnaires/FoundFamilyRoleLandingEditorial";
import { chineseZodiacLandingFaq, chineseZodiacLandingSections } from "@/components/questionnaires/ChineseZodiacLandingEditorial";
import { zodiacStoryLandingFaq, zodiacStoryLandingSections } from "@/components/questionnaires/ZodiacStoryLandingEditorial";
import { maleRoleLandingFaq, maleRoleLandingSections } from "@/components/questionnaires/MaleRoleLandingEditorial";
import { wojakLandingFaq, wojakLandingSections } from "@/components/questionnaires/WojakLandingEditorial";
import { EightQuizOverview } from "@/components/questionnaires/EightQuizOverview";
import { colorSeasonLandingFaq, colorSeasonLandingReferences, colorSeasonLandingSections } from "@/components/questionnaires/ColorSeasonLandingEditorial";
import { sakeTypeLandingFaq, sakeTypeLandingReferences, sakeTypeLandingSections } from "@/components/questionnaires/SakeTypeLandingEditorial";
import { everydayMixupsLandingFaq, everydayMixupsLandingReferences, everydayMixupsLandingSections } from "@/components/questionnaires/EverydayMixupsLandingEditorial";
import { MoonPhaseComparison } from "@/components/questionnaires/MoonPhaseComparison";
import { MoonPhaseExamples } from "@/components/questionnaires/MoonPhaseExamples";
import Image from "next/image";
import { bleachPortraitPath } from "@/lib/questionnaires/bleachPresentation";
import { BleachExamples } from "@/components/questionnaires/BleachExamples";
import { bleachExperienceFaq } from "@/components/questionnaires/BleachLandingEditorial";
import { PhilosopherRoster } from "@/components/questionnaires/PhilosopherRoster";
import { PhilosopherResultExamples } from "@/components/questionnaires/PhilosopherResultExamples";
import { philosopherLandingSections, philosopherLandingFaq } from "@/components/questionnaires/PhilosopherLandingEditorial";
import { EdgerunnersResultExamples } from "@/components/questionnaires/EdgerunnersResultExamples";
import { EdgerunnersPortrait } from "@/components/questionnaires/EdgerunnersPortrait";
import { edgerunnersLandingSections, edgerunnersLandingFaq } from "@/components/questionnaires/EdgerunnersLandingEditorial";
import { AuraColorResultExamples } from "@/components/questionnaires/AuraColorResultExamples";
import { auraColors } from "@/lib/questionnaires/auraColors";
import { inkblotLandingFaq, inkblotLandingSections } from "@/components/questionnaires/InkblotLandingEditorial";
import { thinkingApproachLandingFaq, thinkingApproachLandingSections } from "@/components/questionnaires/ThinkingApproachLandingEditorial";
import { ikigaiLandingFaq, ikigaiLandingSections } from "@/components/questionnaires/IkigaiLandingEditorial";
import { moralDilemmaLandingFaq, moralDilemmaLandingSections } from "@/components/questionnaires/MoralDilemmaLandingEditorial";
import { deluluLandingFaq, deluluLandingSections } from "@/components/questionnaires/DeluluLandingEditorial";
import { QuestionnaireTakeEntry } from "@/components/questionnaires/QuestionnaireTakeEntry";
import { ArchiveLandingLead } from "@/components/tests/ArchiveLandingReading";
import { ExploreTestIntro } from "@/components/tests/ExploreTestIntro";
import { archetypeEditorial, archetypeLandingSummary, archetypePrivacyAnswer } from "@/lib/i18n/zh-TW/archetypeQuestionnaires";
import { questionnaireGuidePath } from "@/lib/questionnaires/paths";
import type { Questionnaire } from "@/lib/questionnaires/types";

const editorials = {
  "barbie-character": { sections: barbieLandingSections, faq: barbieLandingFaq },
  "avengers-character": { sections: avengersLandingSections, faq: avengersLandingFaq },
  "wednesday-addams-character": { sections: wednesdayLandingSections, faq: wednesdayLandingFaq },
  "twilight-character": { sections: twilightLandingSections, faq: twilightLandingFaq },
  "stranger-things": { sections: strangerThingsLandingSections, faq: strangerThingsLandingFaq },
  "ginny-and-georgia-character-quiz": { sections: ginnyGeorgiaLandingSections, faq: ginnyGeorgiaLandingFaq },
  "gilmore-girls": { sections: gilmoreGirlsLandingSections, faq: gilmoreGirlsLandingFaq },
  "dexter": { sections: dexterLandingSections, faq: dexterLandingFaq },
  "gossip-girl": { sections: gossipGirlLandingSections, faq: gossipGirlLandingFaq },
  "game-of-thrones": { sections: gameOfThronesLandingSections, faq: gameOfThronesLandingFaq },
  "harry-potter-character": { sections: harryPotterLandingSections, faq: harryPotterLandingFaq },
  "euphoria-character-quiz": { sections: euphoriaLandingSections, faq: euphoriaLandingFaq },
  "hazbin-hotel-character-quiz": { sections: hazbinHotelLandingSections, faq: hazbinHotelLandingFaq },
  "my-hero-academia-character-quiz": { sections: myHeroAcademiaLandingSections, faq: myHeroAcademiaLandingFaq },
  "my-little-pony-character-quiz": { sections: myLittlePonyLandingSections, faq: myLittlePonyLandingFaq },
  "nana-character": { sections: nanaLandingSections, faq: nanaLandingFaq },
  "south-park": { sections: southParkLandingSections, faq: southParkLandingFaq },
  "jujutsu-kaisen-character": { sections: jujutsuKaisenLandingSections, faq: jujutsuKaisenLandingFaq },
  "amazing-digital-circus": { sections: digitalCircusLandingSections, faq: digitalCircusLandingFaq },
  "blue-lock": { sections: blueLockLandingSections, faq: blueLockLandingFaq },
  "anime-character-archetype-test": { sections: animeStoryRolesLandingSections, faq: animeStoryRolesLandingFaq },
  "space-marine-chapter": { sections: spaceMarineChaptersLandingSections, faq: spaceMarineChaptersLandingFaq },
  "hundred-acre-wood-friend-quiz": { sections: storybookFriendsLandingSections, faq: storybookFriendsLandingFaq },
  "apocalypse-survival-type-test": { sections: apocalypseLandingSections, faq: apocalypseLandingFaq },
  "next-life": { sections: nextLifeLandingSections, faq: nextLifeLandingFaq },
  "villain-era-archetype-test": { sections: villainEraLandingSections, faq: villainEraLandingFaq },
  "big-fish-energy-test": { sections: bigFishLandingSections, faq: bigFishLandingFaq },
  "decade-aesthetic-test": { sections: decadeLandingSections, faq: decadeLandingFaq },
  "bojack-horseman-character-quiz": null,
  "naruto-character": null,
  "death-note": null,
  "star-wars-character": null,
  "hello-kitty": null,
  "disney-princess": null,
  "jungian-archetype": null,
  "temperament": null,
  "leadership-style": null,
  "travel-personality-test": null,
  "aesthetic-core-test": null,
  "tsundere-dere-type": null,
  "hogwarts-house-quiz": null,
  "found-family-role-test": { sections: foundFamilyRoleLandingSections, faq: foundFamilyRoleLandingFaq },
  "chinese-zodiac": { sections: chineseZodiacLandingSections, faq: chineseZodiacLandingFaq },
  "zodiac-sign-quiz": { sections: zodiacStoryLandingSections, faq: zodiacStoryLandingFaq },
  "male-archetype-test": { sections: maleRoleLandingSections, faq: maleRoleLandingFaq },
  "wojak": { sections: wojakLandingSections, faq: wojakLandingFaq },
  "greek-god": null,
  "what-element-am-i": false,
  "past-life": false,
  "inner-child-personality-test": false,
  "dungeons-dragons-class": false,
  "socionics": false,
  "which-tarot-card-are-you": false,
  flower: false,
  "color-season": { sections: colorSeasonLandingSections, faq: colorSeasonLandingFaq, references: colorSeasonLandingReferences },
  "sake-type": { sections: sakeTypeLandingSections, faq: sakeTypeLandingFaq, references: sakeTypeLandingReferences },
  "stupidity-test": { sections: everydayMixupsLandingSections, faq: everydayMixupsLandingFaq, references: everydayMixupsLandingReferences },
  "aura-color": false,
  "moon-phase": null,
  "inkblot-personality-quiz": { sections: inkblotLandingSections, faq: inkblotLandingFaq },
  "intelligence-type-test": { sections: thinkingApproachLandingSections, faq: thinkingApproachLandingFaq },
  "ikigai": { sections: ikigaiLandingSections, faq: ikigaiLandingFaq },
  "moral-dilemma-test": { sections: moralDilemmaLandingSections, faq: moralDilemmaLandingFaq },
  "delulu-test": { sections: deluluLandingSections, faq: deluluLandingFaq },
  "cyberpunk-edgerunners": { sections: edgerunnersLandingSections, faq: edgerunnersLandingFaq },
  bleach: { sections: [], faq: bleachExperienceFaq },
  "philosopher-personality-test": { sections: philosopherLandingSections, faq: philosopherLandingFaq },
} as const;

export function hasFilmEditorial(slug: string): slug is keyof typeof editorials {
  return Object.hasOwn(editorials, slug);
}

function FilmCopy({ text, slug }: { text: string; slug: string }) {
  return text.split(/(\[\d+\])/g).map((part, index) => /^\[\d+\]$/.test(part)
    ? <sup key={index}><a className="underline" href={`#${slug}-reference-${part.slice(1, -1)}`}>{part}</a></sup>
    : part);
}

export function FilmQuestionnaireLanding({ quiz, overviewCopy }: { quiz: Questionnaire; overviewCopy?: (text: string) => string }) {
  if (!hasFilmEditorial(quiz.slug)) notFound();
  const { slug } = quiz;
  const editorial = editorials[slug];
  const sections = editorial ? [...quiz.guide, ...archetypeEditorial(slug, "sections", editorial.sections)] : quiz.guide;
  const references = editorial && "references" in editorial
    ? archetypeEditorial(slug, "references", editorial.references) : quiz.references;
  const faq = editorial ? [...quiz.faq, ...archetypeEditorial(slug, "faq", editorial.faq)] : quiz.faq;
  return <div className="mx-auto max-w-3xl space-y-8">
    <ExploreTestIntro slug={slug} locale="zh" readingLocale="zh-TW" readingLeadInHero>
      <h1 className="mt-3 text-4xl font-semibold leading-tight">{quiz.title.zh}</h1>
      <ArchiveLandingLead slug={slug} locale="zh-TW" className="mt-5 text-lg leading-8" original={quiz.description.zh} />
      <QuestionnaireTakeEntry quiz={quiz} locale="zh" displayLocale="zh-TW" />
      {slug === "moon-phase" && <nav aria-label="月相測驗內容" className="mt-2 flex flex-wrap gap-5 text-sm">
        <a href="#moon-phase-examples" className="inline-flex min-h-11 items-center underline">先看結果示例</a>
        <a href="#moon-phase-comparison" className="inline-flex min-h-11 items-center underline">比較八種月相意象</a>
      </nav>}
      {slug === "cyberpunk-edgerunners" && <nav aria-label="邊緣行者角色測驗內容" className="mt-2 flex flex-wrap gap-5 text-sm">
        <a href="#edgerunners-examples" className="inline-flex min-h-11 items-center underline">先看結果示例</a>
        <a href="#questionnaire-results" className="inline-flex min-h-11 items-center underline">瀏覽七種角色結果</a>
      </nav>}
      {slug === "bleach" && <nav aria-label="BLEACH 死神測驗內容" className="mt-2 flex flex-wrap gap-5 text-sm">
        <a href="#bleach-examples" className="inline-flex min-h-11 items-center underline">先看單一與並列結果示例</a>
        <a href="#questionnaire-results" className="inline-flex min-h-11 items-center underline">瀏覽七位角色的公開指南</a>
      </nav>}
      {slug === "philosopher-personality-test" && <nav aria-label="哲學家測驗內容" className="mt-2 flex flex-wrap gap-5 text-sm">
        <a href="#philosopher-examples" className="inline-flex min-h-11 items-center underline">先看閱讀結果示例</a>
        <a href="#questionnaire-results" className="inline-flex min-h-11 items-center underline">瀏覽九位哲學家的原典指南</a>
      </nav>}
      {slug === "aura-color" && <nav aria-label="光環顏色測驗內容" className="mt-2 flex flex-wrap gap-5 text-sm">
        <a href="#aura-examples" className="inline-flex min-h-11 items-center underline">先看結果示例</a>
        <a href="#questionnaire-results" className="inline-flex min-h-11 items-center underline">瀏覽七種光環顏色的含義</a>
      </nav>}
    </ExploreTestIntro>
    {slug === "bleach" && overviewCopy && <BleachExamples quiz={quiz} locale="zh" copy={overviewCopy} />}
    {slug === "philosopher-personality-test" && overviewCopy && <>
      <PhilosopherRoster locale="zh" displayLocale="zh-TW" copy={overviewCopy} />
      <PhilosopherResultExamples quiz={quiz} locale="zh" displayLocale="zh-TW" copy={overviewCopy} />
    </>}
    {slug === "aura-color" && <AuraColorResultExamples quiz={quiz} locale="zh" displayLocale="zh-TW" />}
    {slug === "cyberpunk-edgerunners" && overviewCopy && <EdgerunnersResultExamples quiz={quiz} locale="zh" displayLocale="zh-TW" copy={overviewCopy} />}
    {overviewCopy && (slug === "moon-phase" ? <>
      <MoonPhaseComparison locale="zh" traditionalCopy={overviewCopy} />
      <MoonPhaseExamples quiz={quiz} locale="zh" traditionalCopy={overviewCopy} />
    </> : <EightQuizOverview quiz={quiz} locale="zh" traditionalCopy={overviewCopy} />)}
    <p className="whitespace-pre-line leading-8"><FilmCopy text={quiz.introduction.zh} slug={slug} /></p>
    <section id="questionnaire-results" className="space-y-4">
      <h2 className="text-2xl font-semibold">{slug === "aura-color" ? "七種光環顏色的含義" : "完整結果指南"}</h2>
      {slug === "aura-color" && <p>七種顏色各代表一種日常表達方式。作答前即可免費閱讀每份指南。完成後，所有並列最高次數的顏色都能分別查看。</p>}
      <ul className="grid gap-4 sm:grid-cols-2">
        {quiz.profiles.map(profile => <li key={profile.id} className="rounded-lg border p-4">
          <Link href={questionnaireGuidePath("zh-TW", slug, profile.id)} className="inline-flex min-h-11 items-center gap-2 py-2 font-semibold underline">
            {slug === "aura-color" && <span aria-hidden="true" className="size-3 rounded-full ring-1 ring-slate-600" style={{ backgroundColor: auraColors[profile.id] }} />}
            {slug === "cyberpunk-edgerunners" && <EdgerunnersPortrait id={profile.id} className="size-12 shrink-0 rounded-lg" />}
            {slug === "bleach" && <Image unoptimized src={bleachPortraitPath(profile.id)} width={43} height={50} alt="" className="shrink-0 rounded-md" />}
            {profile.title.zh}
          </Link>
          <p className="leading-7">{editorial === null || slug === "bleach" ? archetypeLandingSummary(slug, profile.id) : profile.summary.zh}</p>
        </li>)}
      </ul>
    </section>
    <section className="space-y-5 leading-8">
      <h2 className="text-2xl font-semibold">測驗方法與結果讀法</h2>
      {sections.map(section => <section key={section.id} className="space-y-2">
        <h3 className="text-xl font-semibold">{section.title.zh}</h3>
        {section.paragraphs.map((paragraph, index) => <p key={index}><FilmCopy text={paragraph.zh} slug={slug} /></p>)}
      </section>)}
    </section>
    <NativeFAQ slug={quiz.slug} lang={"zh-TW"} name={quiz.title["zh"]}>
<section className="space-y-4 leading-8">
      <h2 className="text-2xl font-semibold">常見問題</h2>
      {faq.map((item, index) => <div key={index}>
        <h3 className="text-xl font-semibold">{item.question.zh}</h3>
        <p><FilmCopy text={slug === "flower" && item.question.en === "What happens with refreshing, saving and sharing?"
          ? archetypePrivacyAnswer(slug) : item.answer.zh} slug={slug} /></p>
      </div>)}
    </section>
</NativeFAQ>
    {references?.length ? <section className="space-y-3 leading-8">
      <h2 className="text-2xl font-semibold">來源與補充說明</h2>
      <ol>{references.map((item, index) => <li key={item.url} id={`${slug}-reference-${index + 1}`}>
        <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-block min-h-11 py-2 underline">{index + 1}. {item.title.zh}</a>
      </li>)}</ol>
    </section> : null}
  </div>;
}
