import { entry as localizedCopy } from "@/content/tests/iq-master/entries/disc";
import {DiscReasons} from "../master/DiscReasons";
import { DiscChoiceEn, DiscChoiceTw } from "../master/DiscChoice";
import dimensionStyle from "../master/dimensions.module.css";
import { FlagshipPrimaryLink } from "./FlagshipHero";
import { DiscDefinition } from "../master/DiscDefinition";
import { Value } from "../master/Opening";
import enEntry from "@/content/tests/iq-master/opening.en.json";
import twEntry from "@/content/tests/iq-master/opening.zh-TW.json";
import openingStyle from "../master/opening.module.css";
import opening from "@/content/tests/iq-master/opening.zh.json";
import { DiscBlocks } from "./sections/DiscBlocks";
import { DiscEvidence } from "./sections/DiscEvidence";
import { DiscDecisionTw, DiscDecisionEn } from "../master/DiscDecision";
import { DiscGaps } from "./sections/DiscGaps";
import { DiscTakingFlow } from "./sections/DiscTakingFlow";
import { DiscApplication } from "./sections/DiscApplication";
import { DiscRetest } from "./sections/DiscRetest";
import { DiscScoring } from "./sections/DiscScoring";
import { DiscStories } from "./sections/DiscStories";
import { DiscProfileCases } from "./sections/DiscProfileCases";
import { DiscMeasurement } from "./sections/DiscMeasurement";
import { defineFlagshipLanding } from "./FlagshipLandingShell";
import { DiscFirstQuestion } from "@/components/disc60/DiscTake";
import { DiscPreview } from "./sections/DiscPreview";
import { FlagshipFaqSchema } from "./FlagshipFaqSection";
import { StructuredChapter } from "./sections/StructuredChapter";
import type { ChapterHeading, DiscFlagshipContent, Thirteen } from "@/content/tests/flagship/schema";
import { DISC_LANDING_PATH } from "@/lib/questionnaires/discRoutes";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/generateSchema";
import { canonicalUrl } from "@/lib/site";
import iq from "../trio/iq-an-landing.module.css";
import local from "../career94-rebuild.module.css";
import disc from "./disc-landing.module.css";

const requiredBlocks = [
  "profilePreview", "timeline", "discDimensions", "funnel", "profileCases", "portraits", "transformScore",
  "contextComparison", "table", "start", "stepRuler", "evidenceScope",
] as const;

export function validateDiscLanding({ chapters, faq, locale, hero }: DiscFlagshipContent) {
  if (chapters.length !== 13 || new Set(chapters.map(c => c.id)).size !== 13 ||
    chapters[12].variant !== "faq" || !faq.length || faq.some(x => !x.question.trim() || !x.answer.trim()) ||
    hero.secondaryCta.href !== `/${locale}/reports/samples/disc?version=2`) throw new Error("DISC landing identity");
  for (const [index, type] of requiredBlocks.entries()) {
    const chapter = chapters[index];
    const b = chapter.blocks.find(item => item.type === type);
    if (!b || chapter.variant === "faq" || !chapter.title.trim() || !chapter.lead.trim() ||
      ("items" in b && !b.items.length) ||
      (b.type === "discDimensions" && (b.items.map(item => item.axis).join("") !== "DISC" ||
        b.examples.length !== 2 || b.contexts.length !== 5 || b.contexts.some(row => row.pairs.length !== 4))) ||
      (b.type === "timeline" && (b.counts.length !== 4 || b.counts.some(count => count !== 15) || b.nodes.length !== 6 || !b.reading)) ||
      (b.type === "evidenceScope" && (b.items.length !== 2 || new Set(b.items.map(item => item.source.href)).size !== 2)) ||
      (b.type === "contextComparison" && new Set(b.items.map(item => item.sample)).size !== 2) ||
      (b.type === "profileCases" && b.items.map(item => item.sample).join() !== "single-d,tied-d-i,tied-d-i-s-c")) {
      throw new Error(`DISC chapter ${index+1} requires ${type}`);
    }
  }
}

export const DiscFlagshipLanding = defineFlagshipLanding(function configure({ copy }: { copy: DiscFlagshipContent }) {
  validateDiscLanding(copy);
  const { locale, hero, chapters, faq, closing, brand, toc, sections } = copy;
  const path = `/${locale}${DISC_LANDING_PATH}`;
  const cases = chapters[4].blocks.find(b => b.type === "profileCases");
  if (!cases || cases.items.length !== 3) throw new Error("DISC requires three report examples");
  const primaryCta = {
    href: `/${locale}/tests/explore/disc/take?start=1`, label: copy.start, testId: "disc-entry",
    unavailableLabel: copy.start, eventProperties: { slug: "disc", entry_surface: "questionnaire", test_type: "self_report", page_type: "test_detail", scale_code: "DISC_BEHAVIOR", form_code: "disc_likert_60", locale },
  };
  const slots = chapters.map(({ id, title, label, tone }, index) => ({
    id, title, question: label, tone, number: String(index + 1).padStart(2, "0"),
  })) as unknown as Thirteen<ChapterHeading>;
  const entry = locale === "en" ? enEntry.disc : twEntry.disc;
  const edition = locale==="en" ? localizedCopy.en : localizedCopy["zh-TW"];
  return {
    locale, brand, toc, sections, hero, primaryCta, className: `${local.landing} ${disc.landing}`, attributes: { "data-disc-landing": "2", "data-profile-landing": "disc" },
    localized:locale!=="zh" ? {
      labels: edition.navigation,
      finish:edition.guide,
      sections:body=>({
        "disc-examples":{...slots.find(h=>h.id==="disc-examples")!,lead:edition.sections["disc-examples"].lead,body:body["disc-examples"]},
        "disc-evidence":{...slots[11],question:edition.sections["disc-evidence"].question,
          lead:edition.sections["disc-evidence"].lead,body:body["disc-evidence"]},
        "disc-steps":{...slots[9],lead:edition.sections["disc-steps"].lead,body:body["disc-steps"]},
        "questionnaire-method":{
          title:edition.sections["questionnaire-method"].title,question:edition.sections["questionnaire-method"].question,
          lead:edition.sections["questionnaire-method"].lead,
          body:body["questionnaire-method"],
        },
        "disc-directions":{
          title:chapters[2].title,question:chapters[2].label,body:body["disc-directions"],className:dimensionStyle.section,
        },
        "questionnaire-purpose":{title:chapters[1].title,question:chapters[1].label,body:body["questionnaire-purpose"],className:openingStyle.opening},
        "questionnaire-results":{title:entry.title,question:entry.question,body:body["questionnaire-results"],className:openingStyle.opening},
        ...(locale==="en" ? {
        "reading-choice":{
          title:"Which workplace personality test fits your team’s needs?",question:"Choosing a test for better communication",tone:"warm",
          lead:"A project slips by a day. You announce the new date while a teammate asks how the delay affects the client. Use DISC to discuss who should tell the client and how to coordinate. An EQ test can help you explore why you interrupt under pressure. The Big Five can show how consistently you plan ahead across settings.",
          body:<DiscChoiceEn/>,
        },
        "disc-cooperation":{title:"How can you use DISC in a team conversation?",question:"From four scores to a team plan",lead:"Use your DISC scores to pick one communication habit to adjust. If Drive (D) stands out and you tend to open meetings with a proposal, pause for a minute to ask about concerns. Afterward, look for a suggestion that changed your plan.",body:body["disc-cooperation"]},
        "disc-framework":{
          title:"What model does the DISC test use?",question:"How do four scores yield 15 combinations?",
          lead:"DISC describes four dimensions of behavior when you work with others. FermatMind asks how often you move a decision forward, draw people into a discussion, support teammates and check details. Your report keeps all four scores and interprets those closest to the highest score together.",
          body:body["disc-framework"],
        },
        "reading-fermat":{
          title:"Why choose the FermatMind DISC test?",question:"Four ways to open a project update",tone:"warm",
          lead:"Answer 60 questions about working with others over the past three months. No sign-up is required. See your four scores, style combination and basic interpretation for free. The optional in-depth report includes communication exercises and is available for a one-time payment.",
          body:<DiscReasons locale="en"/>,
        },
      } : {
        "reading-choice":{
          title:"DISC、情商和五大人格測驗怎麼選？",question:"想改善團隊溝通，該先做哪種測驗？",tone:"warm",
          lead:"專案要延後一天，有人先報新日期，有人先問客戶會受到什麼影響。想討論誰來通知、怎麼分工，可以從 DISC 開始。想了解自己為什麼一聽到質疑就急著打斷別人，可以做情商自評。想看不同場合下的做事習慣，再看五大人格。",
          body:<DiscChoiceTw/>,
        },
        "disc-cooperation":{title:"團隊溝通卡住時，怎麼用 DISC？",question:"從四項分數看會議分工",lead:"用自己的 DISC 分數，挑一個可以調整的溝通習慣。比如，你在推進處理（D）上得分較高，習慣一開會就提案。下次提完建議，留一分鐘問同事還有什麼顧慮。會後看看，哪一則回饋真的改變了原本的提案？",body:body["disc-cooperation"]},
        "disc-framework":{
          title:"DISC 測驗採用什麼模型？",question:"四個分數和 15 種組合有什麼關係？",
          lead:"DISC 用四個向度描述合作時的行為。費馬版分別記錄你多常推動決定、帶動討論、支持夥伴和核對細節。報告保留四項分數，並把接近最高分的向度放在一起解讀，讓你看見自己常用的幾種做法。",
          body:body["disc-framework"],
        },
        "reading-fermat":{
          title:"為什麼選擇費馬 DISC 測驗？",question:"從四種行為看一次工作簡報",tone:"warm",
          lead:"費馬 DISC 測驗用 60 題回顧你近三個月與人合作的習慣。免註冊，答完就能免費查看四項分數、行為風格組合和基本解讀。想把結果用在日常合作中，也可以單次選購附有溝通練習的深度報告。",
          body:<DiscReasons locale="zh-TW"/>,
        },
      }),
      }),
    }:undefined,
    headContent: <>
      <JsonLd id="questionnaire-page" data={{
        "@context": "https://schema.org", "@type": "WebPage", url: canonicalUrl(path),
        name: hero.title, description: copy.description, inLanguage: locale === "zh" ? "zh-CN" : locale, isAccessibleForFree: true,
      }}/>
      <JsonLd id="questionnaire-breadcrumb" data={buildBreadcrumbJsonLd([
        ...[hero.breadcrumb.home, hero.breadcrumb.tests].map(i => ({ name: i.label, path: i.href })),
        { name: hero.title, path },
      ])} />
      <FlagshipFaqSchema id="questionnaire-faq" faq={faq}/>
    </>,
    heroPreview: <DiscPreview locale={locale} preview={copy.preview} items={cases.items} />,
    firstQuestion: <div id="take-test" className={iq.wrap}><DiscFirstQuestion locale={locale} /></div>,
    chapters: slots,
    renderChapters: footer => Object.fromEntries(chapters.map(chapter => [chapter.id, chapter.variant === "faq"
      ? <><div className={local.chapter}><p className={`${local.lead} ${disc.intro}`}>{chapter.lead}</p></div>{footer}</>
      : chapter.id === "questionnaire-results" && chapter.blocks[0]?.type === "profilePreview"
        ? <Value copy={locale==="zh" ? opening.disc : entry}>
            <DiscBlocks block={chapter.blocks[0]} locale={locale} sample={hero.secondaryCta}/>
          </Value>
      : chapter.id === "questionnaire-purpose" ? <DiscDefinition chapter={chapter} locale={locale}/>
      : chapter.id === "disc-framework" ? <DiscMeasurement chapter={chapter} locale={locale}/>
      : chapter.id === "disc-examples" ? <DiscProfileCases chapter={chapter} copy={copy}/>
      : chapter.id === "disc-stories" ? <DiscStories chapter={chapter} locale={locale}/>
      : chapter.id === "questionnaire-method" ? <DiscScoring chapter={chapter} locale={locale}/>
      : chapter.id === "disc-context" ? <DiscRetest chapter={chapter} locale={locale}/>
      : chapter.id === "disc-cooperation" ? <DiscApplication chapter={chapter} locale={locale}/>
      : locale !== "zh" && chapter.id === "disc-steps" ? <DiscTakingFlow locale={locale} chapter={chapter} sample={hero.secondaryCta} cta={primaryCta}/>
      : chapter.id === "questionnaire-reading-scope" && locale==="zh-TW" ? <DiscDecisionTw chapter={chapter}/>
      : chapter.id === "questionnaire-reading-scope" && locale==="en" ? <DiscDecisionEn chapter={chapter}/>
      : chapter.id === "questionnaire-reading-scope" ? <DiscGaps chapter={chapter} locale={locale}/>
      : chapter.id === "disc-evidence" ? <DiscEvidence chapter={chapter} copy={copy} action={<FlagshipPrimaryLink cta={{...primaryCta,testId:"disc-accuracy-start"}}/>}/>
      : <StructuredChapter chapter={chapter} copy={copy} primaryCta={primaryCta}/>])),
    faq, faqAnchorPrefix: "disc-faq", closing, closingCtaTestId: "disc-entry-closing",
  };
});
