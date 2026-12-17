import {CognitiveReasons} from "@/components/tests/master/CognitiveReasons";
import matrixStyle from "@/components/tests/master/dimensions.module.css";
import enOpening from "@/content/tests/iq-master/opening.en.json";
import twOpening from "@/content/tests/iq-master/opening.zh-TW.json";
import openingStyle from "@/components/tests/master/opening.module.css";
import enNavigation from "@/content/tests/iq-master/cognitive-nav.en.json";
import twNavigation from "@/content/tests/iq-master/cognitive-nav.zh-TW.json";
import { CognitiveDecisionTw, CognitiveDecisionEn } from "@/components/tests/master/CognitiveDecision";
import { validateGuide } from "./validateGuide";
import sample from "./sample.json";
import { guide as english } from "@/content/tests/flagship/jung-cognitive-functions-test/en";
import { guide as chinese } from "@/content/tests/flagship/jung-cognitive-functions-test/zh";
import { guide as taiwan } from "@/content/tests/flagship/jung-cognitive-functions-test/zh-TW";
import { StructuredChapter } from "@/components/tests/flagship/sections/StructuredChapter";
import { FrequencyPreview } from "@/components/tests/flagship/sections/FrequencyPreview";
import { pick } from "./process";
import type { CognitiveGuide } from "@/content/tests/flagship/schema";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { canonicalUrl } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildFAQPageJsonLd,
} from "@/lib/seo/generateSchema";
import { defineFlagshipLanding } from "@/components/tests/flagship/FlagshipLandingShell";
import { FlagshipFirstQuestionCard } from "@/components/tests/flagship/FlagshipFirstQuestionCard";
import { FlagshipPrimaryLink } from "@/components/tests/flagship/FlagshipHero";
import { firstByLocale } from "@/lib/quiz/cognitiveFirst";
import base from "@/components/tests/holland-flagship.module.css";
import { CognitiveFirst } from "./First";

const slug = "jung-cognitive-functions-test";
const path = (l: DisplayLocale) => `/${l}/tests/${slug}`;
const name = (l: DisplayLocale) =>
  pick(l)("Jungian Cognitive Functions Test", "荣格八维测试", "榮格八維測驗");
const description = (l: DisplayLocale) =>
  pick(l)(
    "Take a 64-question Jungian functions test. Explore Ni, Ne, Si, Se, Ti, Te, Fi and Fe. See all eight cognitive function scores and your ranking free.",
    "用 64 道情境题做一次荣格认知功能测试，看看你习惯先找事实、联想可能性，还是先想判断标准。免注册，免费查看八项分数、排序和基础解读，完整报告与 PDF 可另购。",
    "這份榮格八維測驗用 64 道情境題，帶你看自己怎麼接收資訊、做決定。免註冊，免費查看八項認知功能分數、排序與圖表，完整報告與 PDF 可另購。",
  );
export function cognitiveMetadata(l: DisplayLocale) {
  const url = canonicalUrl(path(l));
  return {
    title: {
      absolute: pick(l)(
        "Free Jung Cognitive Functions Test (64 Questions) | FermatMind",
        "免费荣格八维测试（64 题）｜八项认知功能排序 | 费马测试",
        "免費榮格八維測驗（64 題）｜認知功能測驗 | 費馬測試",
      ),
    },
    description: description(l),
    robots: { index: true, follow: true },
    alternates: {
      canonical: url,
      languages: {
        en: canonicalUrl(path("en")),
        "zh-CN": canonicalUrl(path("zh")),
        "zh-TW": canonicalUrl(path("zh-TW")),
        "x-default": canonicalUrl(path("en")),
      },
    },
    openGraph: { url, title: name(l), description: description(l) },
  };
}
export const CognitiveLanding = defineFlagshipLanding<{
  locale: DisplayLocale;
}>(({ locale: l }) => {
  const t = pick(l),
    guide: CognitiveGuide = { en: english, zh: chinese, "zh-TW": taiwan }[l],
    brand = name(l),
    intro = guide.intro,
    entry = path(l),
    url = canonicalUrl(entry);
  validateGuide(guide);
  const samplePath = `/${l}/reports/samples/cognitive`;

  const isEnglish = l==="en";
  const home = { href: "/" + l, label: t("Home", "首页", "首頁") },
    tests = { href: `/${l}/tests`, label: t("Tests", "测评", "測驗") };
  const primaryCta = {
    href: entry + "/take",
    label: t("Start the free test", "免费开始 64 题", "免費開始 64 題"),
    unavailableLabel: t("Unavailable", "暂不可用", "暫時無法使用"),
    testId: "cognitive-start",
    eventProperties: {
      test_slug: slug,
      landing_path: entry,
      entry_surface: "test_detail",
    },
  };
  const badges = [
    t("64 questions", "64 道题", "64 題"),
    t("About 13 minutes", "约 13 分钟", "約 13 分鐘"),
    t("No registration", "免注册", "免註冊"),
  ] as const;
  const { faq, chapters } = guide;
  return {
    attributes: { "data-profile-landing": "cognitive" },
    locale: l,
    brand,
    hero: {
      breadcrumb: { home, tests, label: t("Breadcrumb", "面包屑", "所在位置") },
      eyebrow: null,
      title: brand,
      subtitle: guide.subtitle,
      subtitlePlacement: "inside",
      primaryLabel: isEnglish ? "Start the free 64-question test" : undefined,
      intro,
      secondaryCta: {
        href: samplePath,
        label: t("View sample report", "报告样张", "查看報告範例"),
      },
      trustBadges: l==="zh" ? badges : [isEnglish ? "All eight scores free" : "八項分數免費",badges[1],badges[2]],
    },
    headContent: (
      <>
        <JsonLd
          id="cognitive-page"
          data={{
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: brand,
            url,
            description: intro,
            inLanguage: l === "zh" ? "zh-CN" : l,
          }}
        />
        <JsonLd
          id="cognitive-software"
          data={{
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: brand,
            url,
            description: intro,
            applicationCategory: "LifestyleApplication",
            operatingSystem: "Web",
            offers: {
              "@type": "Offer",
              name: primaryCta.label,
              price: 0,
              priceCurrency: "USD",
            },
          }}
        />
        <JsonLd
          id="cognitive-crumbs"
          data={buildBreadcrumbJsonLd([
            { name: home.label, path: home.href },
            { name: tests.label, path: tests.href },
            { name: brand, path: entry },
          ])}
        />
        <JsonLd id="cognitive-faq" data={buildFAQPageJsonLd([...faq])} />
      </>
    ),
    heroPreview: <FrequencyPreview locale={l} scores={sample.profile.scores} />,
    primaryCta,
    firstQuestion: (
      <FlagshipFirstQuestionCard
        interaction={CognitiveFirst}
        handoff={{
          locale: l,
          question: firstByLocale[l],
          cta: primaryCta,
          className: base.practice,
          resumeLink: (
            <FlagshipPrimaryLink
              cta={{
                ...primaryCta,
                label: t("Continue", "继续作答", "繼續作答"),
              }}
            />
          ),
        }}
      />
    ),
    toc: t("On this page", "本页导览", "本頁導覽"),
    sections: t("chapters", "个章节", "個章節"),
    chapters,
    localized: l!=="zh" ? {
      labels:isEnglish ? enNavigation : twNavigation,
      finish:isEnglish?{
        intro:"Answering questions, scores and type comparisons",links:[
          ["Preview the eight scores","/en/reports/samples/cognitive"],["Try a frequency question","#start"],
          ["Compare the three tests","#apply"],["Explore function order","#balance"],
          ["See a scoring example","#scoring"],["Compare all eight functions","#functions"],
          ["Explore changes between tests","#retest"],["Check the sample scores","#sample"]
        ]
      }:{
        intro:"作答方式、八維分數與參考類型",links:[
          ["預覽八維報告","/zh-TW/reports/samples/cognitive"],["試著選一次頻率","#start"],
          ["比較三種測驗","#apply"],["了解參考順序","#balance"],
          ["查看八維計分範例","#scoring"],["對照八種做法","#functions"],
          ["了解重測差異","#retest"],["對照公開範例的分數","#sample"]
        ]
      },
      sections:body=>({
        sample:isEnglish?{question:"Reading your cognitive function scores",title:"How to read your cognitive functions test results",lead:"After the 64 questions, use the free chart to see which approaches you use most often and which scores are close. Follow one fictional report from scores to everyday decisions. You’ll see why the third-highest score can differ from the third function in a type’s reference order.",body:body.sample}:{question:"如何解讀榮格八維報告？",title:"八維測驗結果怎麼看？先看三種分數關係",lead:"答完 64 道情境題，先從免費圖譜找出自己最常用的做法，再看哪些功能的分數接近。以下用同一份虛構報告，從八項分數回想具體的行為，也看看為什麼報告裡會出現兩種不同的排序。",body:body.sample},
        validity:{
          title:isEnglish ? "How accurate are Jungian cognitive function tests?" : "榮格八維測驗準嗎？差幾分需要留意？",
          question:isEnglish ? "Self-reports, score differences and retesting" : "自評頻率、分數差距與重測",
          lead:isEnglish ? "FermatMind uses 64 questions to summarize how often you say you used eight ways of gathering information and making decisions in the past three months. To see how well the scores fit, recall a specific decision. What did you do, and how did it turn out?" : "榮格八維測驗用 64 道情境題，整理你過去三個月蒐集資訊和做判斷時，使用八種認知功能的頻率。想知道結果有多貼近自己，可以回想一次實際經驗，把當時用了什麼方法和最後的成效分開看。",
          body:body.validity,
        },
        start:isEnglish ? {title:"How long does the 64-question test take?",question:"From daily habits to eight scores",lead:"Allow about 13 minutes for the 64 questions. You don’t need an account. Think back over the same three months for every question, so you can distinguish a one-off response from a habit.",body:body.start} : {title:"榮格八維 64 題要做多久？怎麼回答比較貼近自己？",question:"從日常經驗到八維圖表",lead:"榮格八維測驗有 64 道情境題，約需 13 分鐘，免註冊。回想近三個月，把偶爾做過的事和經常主動做的事分開來看。",body:body.start},
        scoring:{
          title:isEnglish ? "How are cognitive functions scored, and what does 50 mean?" : "榮格八維怎麼計分？50 分代表什麼？",question:isEnglish ? "How much does one step change your score?" : "頻率調高一級，相差幾分？",
          lead:isEnglish ? "The 64 questions measure how often you say you use each of eight cognitive functions. A score of 50 marks the midpoint of the scale. Changing one answer affects just one function." : "榮格八維測驗共 64 題，分別算出你使用八種認知功能的頻率。50 分是量尺的中點。把一題的回答調高一級，只會改變這題所屬的那一項分數。",
          body:body.scoring,
        },
        apply:{
          title:chapters[8].title,question:chapters[8].question,lead:chapters[8].lead,body:body.apply,
        },
        functions:{
          title:isEnglish?"What do Ni, Ne, Si, Se, Ti, Te, Fi and Fe mean in everyday decisions?":"Ni、Ne、Si、Se、Ti、Te、Fi、Fe 各代表什麼？",question:isEnglish?"Understanding your results":"讀懂結果",
          body:body.functions,className:matrixStyle.section,
        },
        compare:{
          title:isEnglish ? "What are Jung’s eight cognitive functions?" : "榮格八維是什麼？八種認知功能怎麼分？",
          question:isEnglish ? "Where do the eight functions come from?" : "八種認知功能是怎麼來的？",
          body:body.compare,className:openingStyle.opening,
        },
        benefits:{title:isEnglish ? enOpening.cognitive.title : twOpening.cognitive.title,
          question:isEnglish ? enOpening.cognitive.question : twOpening.cognitive.question,
          body:body.benefits,className:openingStyle.opening},
        "reading-choice":{
          title:isEnglish ? "Is your highest score your dominant function?" : "得分最高的就是主導功能嗎？",question:isEnglish ? "Function rankings" : "功能排序",
          body:isEnglish
            ? <CognitiveDecisionEn score={sample.profile.scores.Ni} model={chapters[3].cards[2].text}/>
            : <CognitiveDecisionTw score={sample.profile.scores.Ni} model={chapters[3].cards[2].text}/>,
        },
        balance:isEnglish ? {question:"The theory behind function order",title:"How do function pairs and the 16 types fit together?",lead:"A Jung typology test may describe a type through a function stack, a proposed order of functions. Your eight scores rank the habits you report. A pair compares two functions, while each of the three balances compares two averages. See how your results fit the proposed order.",body:body.balance} : {question:"功能順序的理論依據",title:"功能軸和 16 型的功能順序怎麼看？",lead:"讀榮格八維報告時，先看八項自評頻率，再比較功能軸兩端的做法。三組平衡用平均分數呈現兩邊的差距。16 型的參考順序則來自類型動力學，讓你用實際經驗核對自己做決定的過程。",body:body.balance},
        limits:isEnglish?{question:"Eight ways to approach a handoff",title:"How can I use my cognitive function scores at work and in relationships?",lead:"Pick a situation in your report that comes up often. Change one action and check the outcome together. At a handoff, ask a colleague to explain the next step in their own words. You’ll hear what’s clear and where they still have doubts.",body:body.limits}:{question:"從八項分數看一次工作交接",title:"怎麼把榮格八維測驗結果用在工作和溝通上？",lead:"從報告挑一個常遇到的情境，先改一個動作，讓雙方都能檢查效果。例如工作交接時，請接手的同事複述下一步，就能聽出哪些事已經說清楚，哪些地方還拿不準。",body:body.limits},
        "reading-fermat":!isEnglish?{
          title:"為什麼選擇費馬榮格八維測驗？",question:"從八項分數回看一次決定",tone:"warm",
          lead:"費馬用 64 道情境題，幫你回顧近三個月常用的思考方式。免註冊，答完免費查看八項分數、排序、圖譜、三組平衡，以及前兩項和同分項目的基本解讀。分數差異足夠時，還能查看參考類型。",
          body:<CognitiveReasons locale="zh-TW"/>
        }:{
          title:"Why choose the FermatMind cognitive functions test?",question:"Eight perspectives on one decision",tone:"warm",
          lead:"Think back over the past three months as you answer 64 questions. Without signing up, you can see all eight scores, rankings, a chart and three balance comparisons for free. The report explains your top two scores and any ties, and offers a type comparison when the scores are distinct enough.",
          body:<CognitiveReasons locale="en"/>
        },
      }),
    } : undefined,
    faq,
    closing: { title: guide.end, subtitle: guide.endnote, trustBadges: l==="zh"?badges:[badges[0],isEnglish?"Free basic results":"基本結果免費",badges[2]] },
    renderChapters: (closing) =>
      Object.fromEntries(
        chapters.map((chapter) => [
          chapter.id,
          chapter.id === "faq" ? (
            closing
          ) : (
            <StructuredChapter
              cognitive={guide}
              chapter={chapter}
              primaryCta={primaryCta}
            />
          ),
        ]),
      ),
  };
});
