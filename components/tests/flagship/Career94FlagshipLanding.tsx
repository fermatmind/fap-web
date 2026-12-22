import { entry as localizedCopy } from "@/content/tests/iq-master/entries/career";
import {CareerScience} from "../master/CareerScience";
import {CareerReasons} from "../master/CareerReasons";
import { careerChoiceEn, careerChoiceTw } from "../master/CareerChoice";
import {CareerMatrix} from "../master/CareerMatrix";
import matrixStyle from "../master/dimensions.module.css";
import enEntry from "@/content/tests/iq-master/opening.en.json";
import twEntry from "@/content/tests/iq-master/opening.zh-TW.json";
import openingStyle from "../master/opening.module.css";
import { Career94Blocks } from "./sections/Career94Blocks";
import { defineFlagshipLanding } from "./FlagshipLandingShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import type { Career94FirstQuestion } from "@/lib/career/career94FirstQuestion";
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd } from "@/lib/seo/generateSchema";
import { canonicalUrl } from "@/lib/site";
import { FOOTER_SOCIAL_ITEMS } from "@/lib/ui/footerSocialIcons";
import type { Career94FlagshipContent, ChapterHeading, FlagshipPrimaryCta } from "@/content/tests/flagship/schema";
import { Career94Sample } from "../Career94Sample";
import { Career94FirstAnswer } from "../Career94FirstAnswer";
import { FlagshipFirstQuestionCard } from "./FlagshipFirstQuestionCard";
import { FlagshipFaqSchema } from "./FlagshipFaqSection";
import { StructuredChapter } from "./sections/StructuredChapter";
import legacySample from "../career94-landing.module.css";
import {catalog} from "@/components/tests/master/catalog";
import local from "../career94-rebuild.module.css";
import { validateCareer94 } from "@/lib/tests/flagshipValidation";

function CareerSchema({ copy }: { copy: Career94FlagshipContent }) {
  const path = `/${copy.locale}${CAREER_ASSESSMENT_LANDING_PATH}`;
  const publisher = buildOrganizationJsonLd({ path: "/", ...copy.publisher, locale: copy.locale === "en" ? "en" : "zh" });
  const sameAs = FOOTER_SOCIAL_ITEMS.flatMap(({ key, href }) => {
    if (!href || !["x", "yt", "ig"].includes(key)) return [];
    const { origin, pathname } = new URL(href);
    return [origin + pathname];
  });
  return <>
    <JsonLd id="free-assessment-page" data={{
      "@context": "https://schema.org", "@type": "WebPage", url: canonicalUrl(path),
      name: copy.hero.subtitlePlacement === "inside" ? copy.hero.title + (copy.locale === "en" ? " " : "") + copy.hero.subtitle : copy.hero.title,
      description: copy.description,
      inLanguage: copy.language, isAccessibleForFree: true, publisher: { "@id": publisher["@id"] },
    }} />
    <JsonLd id="free-assessment-breadcrumb" data={buildBreadcrumbJsonLd([
      ...[copy.hero.breadcrumb.home, copy.hero.breadcrumb.tests].map(item => ({ name: item.label, path: item.href })),
      { name: copy.brand, path },
    ])} />
    <JsonLd id="career94-organization" data={{ ...publisher, alternateName: copy.brand, sameAs }} />
    <FlagshipFaqSchema id="free-assessment-faq" faq={copy.locale==="zh"?catalog.zh.products.career.faq:copy.faq} />
  </>;
}

export const Career94FlagshipLanding = defineFlagshipLanding(function configure({copy, question}: {
  copy: Career94FlagshipContent;
  question?: Career94FirstQuestion;
}) {
  validateCareer94(copy);
  const primaryCta: FlagshipPrimaryCta = {
    ...copy.start, testId: "free-assessment-start", unavailableLabel: copy.start.label, eventProperties: {},
  };
  const slot = (chapter: Career94FlagshipContent["chapters"][number], index: number): ChapterHeading => ({
    id: chapter.id, title: chapter.title, question: chapter.label, tone: chapter.tone, number: String(index + 1).padStart(2, "0"),
  });
  const [result, structure, dimensions, framework, reading, jobs, scoring, scenarios, tools, steps, evidence, action, faq] = copy.chapters;
  const english = copy.locale === "en";
  const edition = english ? localizedCopy.en : localizedCopy["zh-TW"];
  return {
    locale: copy.locale, brand: copy.brand, className: local.landing,
    attributes: { "data-career94-landing": true },
    headContent: <CareerSchema copy={copy} />,
    hero: copy.hero,
    heroPreview: <div className={`${legacySample.page} ${local.productionReport}`}>
      <Career94Sample data={copy.heroSample} headingLevel={3} />
    </div>,
    heroOptions: { headerAttributes: { "data-career-hero": true } },
    primaryCta,
    firstQuestion: question ? <FlagshipFirstQuestionCard interaction={Career94FirstAnswer} handoff={{
      question, href: copy.start.href, resume: copy.resume, progress: copy.first.progress, hint: copy.first.hint,
      questionLanguage: copy.locale === "zh-TW" ? "zh-TW" : undefined,
    }} /> : undefined,
    toc: copy.toc, sections: copy.sections,
    localized: english || copy.locale === "zh-TW" ? {
      labels: edition.navigation,
      finish:edition.guide,
      sections: () => {
        const entry = english ? enEntry.career : twEntry.career;
        const section = (chapter: Career94FlagshipContent["chapters"][number]) => ({
          title: chapter.title, question: chapter.label, tone: chapter.tone,
          body: <StructuredChapter careerLanding chapter={chapter} copy={copy} primaryCta={primaryCta}
            blockIds={chapter.variant==="toolsCompare"
              ? chapter.blocks.map(block=>`${tools.id}-${tools.blocks.indexOf(block)}`)
              : undefined}/>,
        });
        // Keep job examples separate from the tool comparison.
        return {
          [result.id]: {
            title:entry.title,question:entry.question,tone:result.tone,className:openingStyle.opening,
            body:result.blocks.filter(b=>b.type==="sample").map(block=>
              <Career94Blocks overview={entry} key={block.type} block={block} copy={copy} />),
          },
          [dimensions.id]: {
            title:dimensions.title,question:dimensions.label,tone:dimensions.tone,className:matrixStyle.section,
            body:<CareerMatrix locale={english?"en":"zh-TW"} lead={dimensions.lead} blocks={dimensions.blocks}/>,
          },
          [structure.id]: {...section({...structure, blocks:structure.blocks.filter(b=>b.type!=="cards")}),className:openingStyle.opening},
          "reading-fermat": english ? {title:edition.sections["reading-fermat"].title,question:edition.sections["reading-fermat"].question,tone:"warm",lead:edition.sections["reading-fermat"].lead,body:<CareerReasons locale="en"/>} : {title:edition.sections["reading-fermat"].title,question:edition.sections["reading-fermat"].question,tone:"warm",lead:edition.sections["reading-fermat"].lead,body:<CareerReasons locale="zh-TW"/>},
          [action.id]:english?{...section(action),question:edition.sections["action"].question,lead:edition.sections["action"].lead}:{...section(action),question:edition.sections["action"].question,title:"興趣和工作越契合，工作滿意度就越高嗎？",lead:edition.sections["action"].lead},
          [framework.id]: english ? {question:edition.sections["framework"].question,title:edition.sections["framework"].title,lead:edition.sections["framework"].lead,body:<CareerScience locale="en"/>} : {question:edition.sections["framework"].question,title:edition.sections["framework"].title,lead:edition.sections["framework"].lead,body:<CareerScience locale="zh-TW"/>},
          [tools.id]: section({...tools, title:english ? "How do I know if a job my career test suggests will suit me?" : "職涯測驗推薦的工作，怎麼判斷適不適合我？",
            lead:english ? "Treat your results as a shortlist. Pick one or two jobs, try a typical task, then check the pace of work and the qualifications you need. You might love analyzing data but find constant interruptions exhausting." : "先從推薦清單挑一兩個職缺，試做最常見的任務，再比較工作節奏和入行條件。你可能很喜歡分析資料，卻很難接受一天到晚被叫去處理突發狀況。",
            blocks:tools.blocks.filter(b=>b.type!=="table" && b.type!=="links")}),
          [reading.id]:english?{...section(reading),title:edition.sections["reading"].title,question:edition.sections["reading"].question,lead:edition.sections["reading"].lead}:{...section(reading),title:edition.sections["reading"].title,question:edition.sections["reading"].question,lead:edition.sections["reading"].lead},
          [scoring.id]: {...section(scoring),lead:scoring.lead},
          [evidence.id]:{...section(evidence),question:english ? "Score gaps, reliability and retesting" : "分數差距、信效度與重測",
            lead:english ? "A career test can help you choose tasks to try and questions to ask an employer. FermatMind uses your interests to suggest occupations, then looks separately at how you like to work and what you need from a job. Check those preferences against the daily routine of a specific role." : "職涯測驗能幫你挑出值得試做的任務，也能提醒你先問清楚哪些工作條件。費馬 94 題先依興趣找出可能的職業方向，再分開看工作方式和條件。職缺適不適合你，還要對照實際的工作內容。"},
          [steps.id]: {...section(steps), lead:steps.lead},
          "reading-choice": english ? careerChoiceEn : careerChoiceTw,
        };
      },
    } : undefined,
    chapters: [
      slot(result, 0), slot(structure, 1), slot(dimensions, 2), slot(framework, 3), slot(reading, 4), slot(jobs, 5),
      slot(scoring, 6), slot(scenarios, 7), slot(tools, 8), slot(steps, 9), slot(evidence, 10), slot(action, 11), slot(faq, 12),
    ],
    renderChapters: closing => Object.fromEntries(copy.chapters.map(chapter => [chapter.id, chapter.variant === "faq"
      ? <div className={local.chapter}><p className={local.lead}>{chapter.lead}</p>{closing}</div>
      : <StructuredChapter careerLanding chapter={chapter} copy={copy} primaryCta={primaryCta} />])),
    faq: copy.locale==="zh"?catalog.zh.products.career.faq:copy.faq, faqAnchorPrefix: "career-faq", closing: copy.closing, closingCtaTestId: "free-assessment-start-closing",
  };
});
