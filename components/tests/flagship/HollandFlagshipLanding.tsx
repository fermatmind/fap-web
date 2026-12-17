import {HollandReasons} from "../master/HollandReasons";
import { hollandChapterText } from "@/content/tests/flagship/holland";
import matrixStyle from "../master/dimensions.module.css";
import enEntry from "@/content/tests/iq-master/opening.en.json";
import twEntry from "@/content/tests/iq-master/opening.zh-TW.json";
import openingStyle from "../master/opening.module.css";
import hollandEnNav from "@/content/tests/iq-master/holland-nav.en.json";
import hollandTwNav from "@/content/tests/iq-master/holland-nav.zh-TW.json";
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
  return {
    locale: copy.locale, brand: copy.brand, root: "div",
    attributes: { "data-holland-flagship": true },
    headContent: copy.locale === "zh" ? <link rel="preload" as="image" href="/brand/mark-20261013.png" /> : undefined,
    hero: english || copy.locale==="zh-TW" ? {...copy.hero,trustBadges:[english ? "Six free scores" : "免費看六型分數",...copy.hero.trustBadges]} : copy.hero,
    localized: english || copy.locale==="zh-TW" ? {
      labels:english ? hollandEnNav : hollandTwNav,
      finish:english?{
        intro:"Free results, answering questions and your Holland Code",
        links:[
          ["Preview the IAR sample report","/en/reports/samples/holland"],["See how the 60 questions work","#holland-flow"],
          ["Explore the six kinds of work","#holland-careers"],["Compare ties and close scores","#faq-riasec-code"],
          ["Try tasks from two occupations","#holland-evidence"]
        ]
      }:{
        intro:"免費結果、作答方式與何倫碼",
        links:[
          ["預覽 IAR 報告範例","/zh-TW/reports/samples/holland"],["查看 60 題作答流程","#holland-flow"],
          ["對照六類工作活動","#holland-careers"],["比較同分和分數接近的情況","#faq-riasec-code"],
          ["試做兩種職務的任務","#holland-evidence"]
        ]
      },
      sections:()=>({
        "faq-riasec-code":english?{title:"How do you read your Holland Code results?",question:"When interest scores are close",lead:"Complete the 60 questions to see all six interest scores, your three-letter Holland Code and a basic interpretation for free. Find the highest scores in the sample report, then compare third and fourth place. If the gap is small, try an activity from the fourth interest too.",body:variants.comparisonCards}:{title:"如何解讀霍蘭德測驗結果與何倫碼？",question:"六型興趣分數接近時，何倫碼怎麼看？",lead:"完成 60 題後，就能免費查看六型興趣分數、三字何倫碼和基本解讀。先從報告範例找出分數最高的幾型，再比較第三名和第四名。如果兩者只差一點，也可以試試第四名代表的活動。",body:variants.comparisonCards},
        "holland-evidence":english?{title:"Do career interests predict job performance and satisfaction?",question:"Interests, performance and persistence",lead:"Both show a relationship with career interests. People whose interests fit their work tend to report slightly higher job satisfaction. Fit also predicts performance better than interest scores alone. When choosing a major, try a typical assignment and see whether you’d want to do it again.",body:variants.actionPlan}:{title:"職業興趣能預測工作表現與滿意度嗎？",question:"興趣、表現與持續投入",lead:"職業興趣和工作表現、滿意度都有一定的關聯。除了了解一個人喜歡做什麼，再看工作環境是否常讓他做這些事，比單看興趣分數更有助於預測表現。選科系時，可以先試做一項具體任務，看看自己還想不想繼續。",body:variants.actionPlan},
        "holland-measurement-evidence":{
          title:english ? "How accurate is an online Holland Code test?" : "線上霍蘭德測驗準嗎？如何解讀信度、效度與分數差距",
          question:english ? "Score differences and retesting" : "興趣分數和重測結果",
          lead:english ? "A Holland Code test summarizes how much you enjoy six kinds of work. When two scores are close, changing one answer can switch the order of the letters. To judge how stable your results are, check which answers changed and what evidence the test has for people like you." : "霍蘭德職業興趣測驗能幫你整理對六類工作活動的喜好。兩項分數很接近時，改一個答案就可能讓何倫碼換順序。想知道結果有多穩定，可以先看自己改了哪些答案，再查這份測驗針對哪些人做過研究。",
          body:variants.evidenceBoundary,
        },
        "holland-flow": {...flow,lead:hollandChapterText[copy.locale].editorial.HollandTakingFlow.fermatmindS60QuestionHollandTest,body:variants.steps},
        "holland-method":{
          title:english ? "How is the 60-question Holland Code test scored?" : "霍蘭德 60 題怎麼計分？",question:english ? "From ratings to RIASEC scores" : "原始分數怎麼換算成六型興趣分數？",tone:"warm" as const,
          lead:english ? "The 60 questions cover six RIASEC interest areas. For each area, FermatMind adds up your 10 ratings and converts the total to a score from 0 to 100. The three highest scores give you your Holland Code." : "霍蘭德職業興趣測驗共 60 題，RIASEC 六型各有 10 題。把同一型的答案加起來，就能算出你對這類活動的興趣分數。",
          body:variants.scoring,
        },
        "holland-comparison":{
          title:english ? "Are the careers suggested by your Holland results a good fit?" : "霍蘭德測驗推薦的職業，真的適合你嗎？",
          question:english ? "Holland Code, career planning or MBTI?" : "霍蘭德、職涯測驗和 MBTI 怎麼選？",
          lead:english ? "Treat career suggestions as a shortlist. Check how much of a typical week you’d spend doing the activities you enjoy. If you already know what you like, use the tools below to check the pace of work, the skills you need and the requirements for entering the field." : "可以先把報告推薦的職業列入考慮。想判斷一份工作適不適合你，先查自己喜歡的活動在一週裡占多少時間。如果已經知道喜歡做什麼，卻不確定能不能配合工作步調、符不符合應徵資格，就換個工具查清楚。",
          body:variants.toolsCompare,
        },
        "holland-careers":{
          title:english?"What kinds of work go with the six RIASEC interests?":"RIASEC 六型興趣對應哪些工作任務？",question:english?"From scores to action":"從報告到行動",
          body:variants.dimensionSpectrum,className:matrixStyle.section,
        },
        "holland-history":{
          title:english ? "What is the Holland career interest test?" : "什麼是何倫碼測驗？",
          question:english ? "Why ask about work activities?" : "霍蘭德職業興趣測驗為什麼要問工作活動？",
          body:variants.structure,className:openingStyle.opening,
        },
        "holland-deliverables":{
          title:entry.title,question:entry.question,
          body:variants.resultShowcase,className:openingStyle.opening,
        },
        "reading-choice":{title:english ? "What if one letter in your Holland Code changes?" : "何倫碼只差一個字母，適合的工作會差很多嗎？",question:english ? "Choosing between IAS and IAC" : "IAS 和 IAC 怎麼選職缺？",body:<HollandCloseScores locale={copy.locale}/>},
        "holland-fit":{...copy.chapters.find(c=>c.id==="holland-fit")!,lead:english ? "FermatMind’s 60-question Holland Code test uses the RIASEC framework. Holland used the same six categories to describe personal interests and work environments. You can compare what you enjoy with what people do in a job. The hexagon shows which interests tend to occur together." : "霍蘭德職業興趣測驗以 RIASEC 理論為基礎，用同一套六型興趣描述個人偏好和工作環境。你可以把自己想做的事和職務上常做的事放在一起看。六邊形則呈現哪些興趣比較常一起出現。",body:variants.framework},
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
