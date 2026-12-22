import { entry as localizedCopy } from "@/content/tests/iq-master/entries/holland";
import {HollandReasons} from "../master/HollandReasons";
import { hollandChapterText } from "@/content/tests/flagship/holland";
import matrixStyle from "../master/dimensions.module.css";
import enEntry from "@/content/tests/iq-master/opening.en.json";
import twEntry from "@/content/tests/iq-master/opening.zh-TW.json";
import openingStyle from "../master/opening.module.css";
import { defineFlagshipLanding } from "./FlagshipLandingShell";
import type { FlagshipPrimaryCta, HollandFlagshipContent } from "@/content/tests/flagship/schema";
import { HollandHeroReport } from "../HollandReportPreview";
import { HollandInlineStart } from "../HollandFlagshipInteraction";
import { FlagshipFirstQuestionCard } from "./FlagshipFirstQuestionCard";
import { HollandCloseScores, hollandSections } from "./sections/HollandVariants";

type StartChoice = Pick<FlagshipPrimaryCta, "href" | "testId"> & {
  eventProperties?: FlagshipPrimaryCta["eventProperties"];
};

export const HollandFlagshipLanding = defineFlagshipLanding(function configure({ copy, start }: {
  copy: HollandFlagshipContent;
  start?: StartChoice;
}) {
  const primaryCta: FlagshipPrimaryCta = {
    href: start?.href ?? null, label: copy.primaryLabel, unavailableLabel: copy.unavailableLabel,
    testId: start?.testId, eventProperties: start?.eventProperties ?? {}, prefetch: false,
  };
  const english = copy.locale === "en";
  const flow = copy.chapters.find(c=>c.id==="holland-flow")!;
  const entry = english ? enEntry.holland : twEntry.holland;
  const variants = hollandSections({
    locale: copy.locale, brand: copy.brand, primaryCta: { ...primaryCta, testId: undefined },
  });
  const edition = english ? localizedCopy.en : localizedCopy["zh-TW"];
  return {
    locale: copy.locale, brand: copy.brand, root: "div",
    attributes: { "data-holland-flagship": true },
    headContent: copy.locale === "zh" ? <link rel="preload" as="image" href="/brand/mark-20261013.png" /> : undefined,
    hero: english || copy.locale==="zh-TW" ? {...copy.hero,trustBadges:[english ? "Six free scores" : "免費看六型分數",...copy.hero.trustBadges]} : copy.hero,
    localized: english || copy.locale==="zh-TW" ? {
      labels: edition.navigation,
      finish:edition.guide,
      sections:()=>({
        "faq-riasec-code":english?{title:edition.sections["faq-riasec-code"].title,question:edition.sections["faq-riasec-code"].question,lead:edition.sections["faq-riasec-code"].lead,body:variants.comparisonCards}:{title:edition.sections["faq-riasec-code"].title,question:edition.sections["faq-riasec-code"].question,lead:edition.sections["faq-riasec-code"].lead,body:variants.comparisonCards},
        "holland-evidence":english?{title:edition.sections["holland-evidence"].title,question:edition.sections["holland-evidence"].question,lead:edition.sections["holland-evidence"].lead,body:variants.actionPlan}:{title:edition.sections["holland-evidence"].title,question:edition.sections["holland-evidence"].question,lead:edition.sections["holland-evidence"].lead,body:variants.actionPlan},
        "holland-measurement-evidence":{
          title:edition.sections["holland-measurement-evidence"].title,
          question:edition.sections["holland-measurement-evidence"].question,
          lead:edition.sections["holland-measurement-evidence"].lead,
          body:variants.evidenceBoundary,
        },
        "holland-flow": {...flow,lead:hollandChapterText[copy.locale].editorial.HollandTakingFlow.fermatmindS60QuestionHollandTest,body:variants.steps},
        "holland-method":{
          title:edition.sections["holland-method"].title,question:edition.sections["holland-method"].question,tone:"warm" as const,
          lead:edition.sections["holland-method"].lead,
          body:variants.scoring,
        },
        "holland-comparison":{
          title:edition.sections["holland-comparison"].title,
          question:edition.sections["holland-comparison"].question,
          lead:edition.sections["holland-comparison"].lead,
          body:variants.toolsCompare,
        },
        "holland-careers":{
          title:edition.sections["holland-careers"].title,question:edition.sections["holland-careers"].question,
          body:variants.dimensionSpectrum,className:matrixStyle.section,
        },
        "holland-history":{
          title:edition.sections["holland-history"].title,
          question:edition.sections["holland-history"].question,
          body:variants.structure,className:openingStyle.opening,
        },
        "holland-deliverables":{
          title:entry.title,question:entry.question,
          body:variants.resultShowcase,className:openingStyle.opening,
        },
        "reading-choice":{title:edition.sections["reading-choice"].title,question:edition.sections["reading-choice"].question,body:<HollandCloseScores locale={copy.locale}/>},
        "holland-fit":{...copy.chapters.find(c=>c.id==="holland-fit")!,lead:edition.sections["holland-fit"].lead,body:variants.framework},
        "reading-fermat":!english ? {title:"為什麼選擇費馬霍蘭德職業興趣測驗？",question:"從六型興趣到實際試做",tone:"warm",lead:"依照喜歡的程度為 60 項活動評分，免註冊就能免費查看 RIASEC 六型分數、三字何倫碼和基本解讀。報告會保留六項分數，方便你比較並列的興趣，也能找出沒排進前三名、卻想試試看的活動。",body:<HollandReasons locale="zh-TW"/>} : {title:"Why choose the FermatMind Holland Code test?",question:"From six interests to one activity",tone:"warm",lead:"Rate 60 activities by how much you’d enjoy them. Get all six RIASEC scores, your three-letter Holland Code and a basic interpretation for free without signing up. The full set of scores lets you spot ties and find activities that interest you beyond your top three.",body:<HollandReasons locale="en"/>},
      }),
    } : undefined,
    heroPreview: <HollandHeroReport locale={copy.locale} />,
    heroOptions: { prefetchBreadcrumb: true },
    primaryCta,
    firstQuestion: primaryCta.href ? <FlagshipFirstQuestionCard interaction={HollandInlineStart}
      handoff={{ locale: copy.locale, name: copy.brand, href: primaryCta.href }} /> : undefined,
    toc: copy.toc, sections: copy.sections, chapters: copy.chapters,
    renderChapters: closing => Object.fromEntries(copy.chapters.map(chapter =>
      [chapter.id, chapter.variant === "faq" ? closing : variants[chapter.variant]])),
    faq: copy.faq, closing: copy.closing, closingId: "holland-start",
  };
});
