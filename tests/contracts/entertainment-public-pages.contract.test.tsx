import { checkLandingAndRenderFallback } from "../fixtures/questionnaires/landingRollout";
import { isArchivedEntertainmentPath } from "@/lib/seo/discoverabilityExposurePolicy";
import { additionalStoryEditorials } from "@/components/entertainment/AdditionalStoryEditorials";
import { introvertExtrovertCurrentEntryCopy } from "@/components/questionnaires/IntrovertExtrovertLandingEditorial";
import { loveLanguagesCurrentEntryCopy } from "@/components/questionnaires/LoveLanguagesLandingEditorial";
import { attachmentCurrentEntryCopy } from "@/components/questionnaires/AttachmentLandingEditorial";
import { communicationCurrentEntryCopy } from "@/components/questionnaires/CommunicationLandingEditorial";
import { humorCurrentEntryCopy } from "@/components/questionnaires/HumorLandingEditorial";
import { aestheticCurrentEntryCopy } from "@/components/questionnaires/AestheticLandingEditorial";
import { peoplePleaserCurrentEntryCopy } from "@/components/questionnaires/PeoplePleaserLandingEditorial";
import { likableCurrentEntryCopy } from "@/components/questionnaires/LikableLandingEditorial";
import { learningCurrentEntryCopy } from "@/components/questionnaires/LearningLandingEditorial";
import { dereCurrentEntryCopy } from "@/components/questionnaires/DereLandingEditorial";
import { hogwartsCurrentEntryCopy } from "@/components/questionnaires/HogwartsLandingEditorial";
import { strengthsCurrentEntryCopy } from "@/components/questionnaires/StrengthsLandingEditorial";
import { procrastinationCurrentEntryCopy } from "@/components/questionnaires/ProcrastinationLandingEditorial";
import { frictionCurrentEntryCopy } from "@/components/questionnaires/FrictionLandingEditorial";
import { musicCurrentEntryCopy } from "@/components/questionnaires/MusicLandingEditorial";
import { travelCurrentEntryCopy } from "@/components/questionnaires/TravelLandingEditorial";
import { leadershipCurrentEntryCopy } from "@/components/questionnaires/LeadershipLandingEditorial";
import { temperamentCurrentEntryCopy } from "@/components/questionnaires/TemperamentLandingEditorial";
import { jungianArchetypeCurrentEntryCopy } from "@/components/questionnaires/JungianArchetypeLandingEditorial";
import { moralAlignmentCurrentEntryCopy } from "@/components/questionnaires/MoralAlignmentLandingEditorial";
import { responseColorCurrentEntryCopy } from "@/components/questionnaires/ResponseColorLandingEditorial";
import { describe, expect, it, vi } from "vitest";
import FunQuizPage, { generateMetadata } from "@/app/(localized)/[locale]/tests/play/[slug]/page";
import { loadFunQuiz } from "@/lib/entertainment/loaders";
import nativeCatalog from "@/lib/questionnaires/catalog.json";
import { loadQuestionnaire } from "@/lib/questionnaires/loaders";
import catalog from "@/lib/entertainment/catalog.json";

vi.mock("next/headers", () => ({ headers: async () => new Headers() }));

describe("complete bilingual entertainment entry rendering", () => {
  it("renders every catalog identity and its real public content, with aligned metadata and no pre-result MBTI gate", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://fermatmind.com");
    try {
      for (const quiz of catalog) for (const locale of ["en", "zh"] as const) {
        const index = !isArchivedEntertainmentPath(`/${locale}/tests/explore/${quiz.slug}`);
        const props = { params: Promise.resolve({ slug: quiz.slug, locale }) };
        const metadata = await generateMetadata(props);
        const html = await checkLandingAndRenderFallback(locale, () => FunQuizPage(props), quiz.slug);
        const dom = document.createElement("div"); dom.innerHTML = html;
        if (nativeCatalog.some(native => native.slug === quiz.slug && native.collection === "play")) {
          const authored = (await loadQuestionnaire(quiz.slug))!;
          expect(dom.querySelector("h1")?.textContent).toBe(authored.title[locale]);
          expect(dom.querySelectorAll("main")).toHaveLength(1);
          expect(metadata.title).toBe(authored.seoTitle[locale]);
          expect(metadata.description).toBe(authored.description[locale]);
          expect(metadata.openGraph?.images).toEqual([`https://fermatmind.com/og/fun/${quiz.slug}?locale=${locale}&v=${authored.version}`]);
          expect(metadata.alternates?.canonical).toBe(`https://fermatmind.com/${locale}/tests/explore/${quiz.slug}`);
          if (index) expect(metadata.alternates?.languages).toMatchObject({ en: `https://fermatmind.com/en/tests/explore/${quiz.slug}`, "zh-CN": `https://fermatmind.com/zh/tests/explore/${quiz.slug}` });
          else expect(metadata.alternates?.languages).toBeUndefined();
          expect(metadata.robots).toMatchObject({ index, follow: true });
          const schemas = [...dom.querySelectorAll('script[type="application/ld+json"]')].filter(node => !node.closest("#ent-quick"));
          const atlas=dom.querySelector("#ent-quick");
          if(atlas){
            const lists=atlas.querySelectorAll('script[type="application/ld+json"]');
            expect(lists).toHaveLength(1);
            const list=JSON.parse(lists[0].textContent!);
            expect(list["@type"]).toBe("ItemList");
            expect(list.itemListElement.map((i:{url:string})=>i.url)).toEqual([...atlas.querySelectorAll("tbody tr")].map(row=>"#"+row.id));
          }
          const flagship = dom.querySelector(`main[data-flagship-entry="${quiz.slug}"]`);
          if (flagship) {
            expect(schemas).toHaveLength(1);
            const graph = JSON.parse(schemas[0].textContent!)["@graph"];
            const faq = graph.find((item: Record<string, unknown>) => item["@type"] === "FAQPage");
            const visibleFaq = [...dom.querySelectorAll("[data-ent-faq]")].map((node) => ({
              "@type": "Question",
              name: node.querySelector("summary")?.textContent,
              acceptedAnswer: { "@type": "Answer", text: node.querySelector("[data-ent-faq-answer]")?.textContent },
            }));
            expect(visibleFaq).toHaveLength(flagship.hasAttribute("data-ent-family") ? 8 : 6);
            expect(faq?.mainEntity).toEqual(visibleFaq);
          } else {
            expect(schemas).toHaveLength(2);
          }
          for (const faq of flagship ? [] : authored.faq) {
            expect(dom.textContent).toContain(quiz.slug === "music-taste-test" ? musicCurrentEntryCopy(faq.question[locale], locale) : quiz.slug === "people-pleaser" ? peoplePleaserCurrentEntryCopy(faq.question[locale], locale) : quiz.slug === "difficult-person-test" ? frictionCurrentEntryCopy(faq.question[locale], locale) : faq.question[locale]);
            const answer = quiz.slug === "response-color" ? responseColorCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "moral-alignment" ? moralAlignmentCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "jungian-archetype" ? jungianArchetypeCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "introvert-extrovert" ? introvertExtrovertCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "temperament" ? temperamentCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "love-languages" ? loveLanguagesCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "attachment-styles" ? attachmentCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "communication-style" ? communicationCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "leadership-style" ? leadershipCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "humor-style-test" ? humorCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "travel-personality-test" ? travelCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "aesthetic-core-test" ? aestheticCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "music-taste-test" ? musicCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "people-pleaser" ? peoplePleaserCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "difficult-person-test" ? frictionCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "likable-person-test" ? likableCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "procrastinator-type-test" ? procrastinationCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "learning-style" ? learningCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "character-strengths" ? strengthsCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "tsundere-dere-type" ? dereCurrentEntryCopy(faq.answer[locale], locale)
              : quiz.slug === "hogwarts-house-quiz" ? hogwartsCurrentEntryCopy(faq.answer[locale], locale) : faq.answer[locale];
            expect(dom.textContent).toContain(answer);
          }
          for (const profile of authored.profiles) {
            expect(dom.querySelector(`a[href="/${locale}/tests/explore/${quiz.slug}/results/${profile.id}"]`)).not.toBeNull();
            // Bespoke entries may author a new guide-card synopsis. Full source
            // reports are verified on their public result route, not as entry copy.
          }
          expect(dom.querySelector("#take-test")?.textContent).toContain(locale === "zh" ? "开始测试" : "Start test");
          expect(dom.querySelector("#take-test a[href*='mbti']")).toBeNull();
          continue;
        }
        expect(dom.querySelector("h1")?.textContent).toBe(quiz.title[locale]);
        expect(dom.querySelectorAll("main")).toHaveLength(1);
        const authored = (await loadFunQuiz(quiz.slug))!;
        expect(metadata.description).toBe(authored.seo.description[locale]);
        expect(metadata.title).toBe(authored.seo.title[locale]);
        expect(metadata.openGraph?.images).toEqual([`https://fermatmind.com/og/fun/${quiz.slug}?locale=${locale}&v=${authored.version}`]);
        expect(dom.textContent).toContain(authored.seo.faq.question[locale]);
        expect(dom.textContent).toContain(authored.seo.faq.answer[locale]);
        const publicPortraits = dom.querySelector("#possible-results")!.parentElement!;
        expect([...publicPortraits.querySelectorAll("article h3")].map(node => node.textContent)).toEqual(authored.results.map(result => result.title[locale]));
        for (const result of authored.results) expect(publicPortraits.textContent).toContain(result.summary[locale]);
        if (["beachcomber", "birdwatching-companion", "board-game-table", "borrowed-book", "browser-tabs", "camera-roll", "campfire-storyteller", "celebrating-a-friend", "celebration-planner", "choosing-together", "city-wanderer", "cloud-drift", "coffee-break", "comfort-offer", "community-fair", "date-plan-detour", "desert-oasis", "desk-reset", "dinner-host", "dragon-housemate", "dream-train", "enchanted-library", "escape-room-role", "fantasy-party-role", "festival-companion", "fictional-cafe", "firefly-evening", "floating-house", "festival-mask", "forest-soundtrack", "friendship-invitation", "game-night-reset", "garden-season", "gift-note", "group-chat-role", "harbor-light", "creative-spark", "cozy-object", "compliment-style"].includes(quiz.slug)) {
          expect(dom.querySelectorAll('[aria-labelledby="quiz-faq"] h3')).toHaveLength(12);
          expect(dom.querySelector("[data-explore-start]")).not.toBeNull();
          expect(dom.querySelector("nav[aria-label=Breadcrumb]")).toBeNull();
        } else if (additionalStoryEditorials[quiz.slug]) {
          expect(dom.querySelectorAll('[aria-labelledby="quiz-faq"] h3')).toHaveLength(1 + additionalStoryEditorials[quiz.slug]!.faq.length);
          expect(dom.querySelector("[data-explore-start]")).not.toBeNull();
        } else expect(dom.textContent).toContain(quiz.version);
        expect(dom.querySelector("#play")?.textContent).toContain(locale === "zh" ? "开始测试" : "Start quiz");
        expect(dom.querySelector("#play a[href*='mbti']")).toBeNull();
        expect(dom.querySelectorAll('#play input:not([type="hidden"])')).toHaveLength(0);expect(dom.querySelector("#play form")?.getAttribute("action")).toBe(`/${locale}/tests/explore/${quiz.slug}/take`);expect([...dom.querySelectorAll<HTMLInputElement>('#play input[type="hidden"]')].map(input => [input.name, input.value])).toEqual([["start", "1"]]);
        expect(dom.querySelectorAll('script[type="application/ld+json"]')).toHaveLength(2);
        expect(metadata.alternates?.canonical).toBe(`https://fermatmind.com/${locale}/tests/explore/${quiz.slug}`);
        if (index) expect(metadata.alternates?.languages).toMatchObject({ en: `https://fermatmind.com/en/tests/explore/${quiz.slug}`, "zh-CN": `https://fermatmind.com/zh/tests/explore/${quiz.slug}` });
        else expect(metadata.alternates?.languages).toBeUndefined();
        expect(metadata.robots).toMatchObject({ index, follow: true });
      }
    } finally { vi.unstubAllEnvs(); }
  });
});
