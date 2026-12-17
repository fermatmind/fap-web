import {CareerScience} from "../master/CareerScience";
import {CareerReasons} from "../master/CareerReasons";
import { careerChoiceEn, careerChoiceTw } from "../master/CareerChoice";
import {CareerMatrix} from "../master/CareerMatrix";
import matrixStyle from "../master/dimensions.module.css";
import enEntry from "@/content/tests/iq-master/opening.en.json";
import twEntry from "@/content/tests/iq-master/opening.zh-TW.json";
import openingStyle from "../master/opening.module.css";
import { Career94Blocks } from "./sections/Career94Blocks";
import careerEnNav from "@/content/tests/iq-master/career-nav.en.json";
import careerTwNav from "@/content/tests/iq-master/career-nav.zh-TW.json";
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
      labels: english ? careerEnNav : careerTwNav,
      finish:english?{
        intro:"Cost, career choices and saving your report",
        links:[
          ["Preview the career report","/en/reports/samples/career94"],["Try a task from each role","#career-seven-days"],
          ["See what the four sections measure","#career-definition"],["Explore an example of choosing a major","#career-scenario-title"],
          ["See how the shortlist works","#career-scoring"],["Compare tied scores in the sample","#career-results-title"],
          ["Compare career exploration tools","#reading-choice"],["See how to take the test","#career-start"]
        ]
      }:{
        intro:"費用、職務選擇與報告保存",anchorOrder:[1,3,2,4,6,5,7,8],
        links:[
          ["預覽完整職涯報告","/zh-TW/reports/samples/career94"],["試做一項工作任務","#career-seven-days"],
          ["了解四個部分各測什麼","#career-definition"],["看看選系的例子","#career-scenario-title"],
          ["了解初步篩選方式","#career-scoring"],["對照範例中的同分結果","#career-results-title"],
          ["比較職涯探索工具","#reading-choice"],["查看作答流程","#career-start"]
        ]
      },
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
          "reading-fermat": english ? {title:"Why choose the FermatMind career test?",question:"From interests to a job shortlist",tone:"warm",lead:"The 94 questions separate what you enjoy, how you work and what you need from a job. Start without signing up and get a full interest report and initial career suggestions for free. A one-time purchase adds your work style profile, six working conditions and a seven-day plan to explore your options.",body:<CareerReasons locale="en"/>} : {title:"為什麼選擇費馬職涯測驗？",question:"從職業興趣到篩選職缺",tone:"warm",lead:"費馬職涯測驗用 94 題，分別了解你喜歡的任務、習慣的工作方式和現實條件。免註冊，交卷後可免費查看完整興趣報告和初步職涯建議。單次加購的深度報告還包括工作方式、六項工作條件和七天驗證計畫。",body:<CareerReasons locale="zh-TW"/>},
          [action.id]:english?{...section(action),question:"Interest fit and a seven-day trial",lead:"People whose interests fit their work tend to report slightly higher job satisfaction. Before applying, enrolling or switching careers, spend a week checking two things. Would you enjoy doing the tasks repeatedly? Could you live with the team’s pace and working conditions?"}:{...section(action),question:"從興趣契合到七天試做",title:"興趣和工作越契合，工作滿意度就越高嗎？",lead:"興趣和工作環境越契合，整體工作滿意度平均略高。想知道自己願不願意長期做這份工作，可以用七天確認兩件事。你喜歡反覆做這些任務嗎？團隊的步調和工作條件能接受嗎？"},
          [framework.id]: english ? {question:"Research behind the career test",title:"How do interests, work style and job conditions fit together?",lead:"Start with what you enjoy, how you prefer to work and what you need from a job. Compare each with the tasks, skills and rewards in a real job posting. That can help you pinpoint why a promising role still gives you pause.",body:<CareerScience locale="en"/>} : {question:"職涯測驗有哪些研究依據？",title:"職涯測驗怎麼區分興趣、工作方式和工作條件？",lead:"比較職缺時，先列出你喜歡的任務、習慣的工作方式和在意的條件，再對照職缺的日常工作、技能要求和待遇。逐項比對，就比較容易看出自己為什麼對一份工作有顧慮。",body:<CareerScience locale="zh-TW"/>},
          [tools.id]: section({...tools, title:english ? "How do I know if a job my career test suggests will suit me?" : "職涯測驗推薦的工作，怎麼判斷適不適合我？",
            lead:english ? "Treat your results as a shortlist. Pick one or two jobs, try a typical task, then check the pace of work and the qualifications you need. You might love analyzing data but find constant interruptions exhausting." : "先從推薦清單挑一兩個職缺，試做最常見的任務，再比較工作節奏和入行條件。你可能很喜歡分析資料，卻很難接受一天到晚被叫去處理突發狀況。",
            blocks:tools.blocks.filter(b=>b.type!=="table" && b.type!=="links")}),
          [reading.id]:english?{...section(reading),title:"How to read career test scores and trade-offs",question:"What does my career report tell me?",lead:"Answer all 94 questions to see your full interest report and initial career suggestions for free. The optional report adds work styles and six working conditions for a one-time fee. Follow one analyst’s results to see why a promising job might still be hard to accept."}:{...section(reading),title:"職涯測驗結果怎麼看？同分、條件衝突和分數接近時怎麼選？",question:"如何讀懂職涯測驗報告？",lead:"完成 94 題後，可以免費查看完整的興趣報告和初步職涯建議。單次選購進階報告，還能對照工作方式和六項工作條件。用同一份報告範例，看看為什麼喜歡工作內容，卻可能不想接受這份工作。"},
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
