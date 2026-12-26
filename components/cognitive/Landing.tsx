import { entry as localizedCopy } from "@/content/iq-master/entries/cognitive";
import {CognitiveReasons} from "@/components/tests/master/CognitiveReasons";
import matrixStyle from "@/components/tests/master/dimensions.module.css";
import enOpening from "@/content/tests/iq-master/opening.en.json";
import twOpening from "@/content/tests/iq-master/opening.zh-TW.json";
import openingStyle from "@/components/tests/master/opening.module.css";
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
  const home = { href: l === "zh" ? "/" : "/" + l, label: t("Home", "首页", "首頁") },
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
  const edition = isEnglish ? localizedCopy.en : localizedCopy["zh-TW"];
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
      labels: edition.navigation,
      finish:edition.guide,
      sections:body=>({
        sample:isEnglish?{question:edition.sections["sample"].question,title:edition.sections["sample"].title,lead:edition.sections["sample"].lead,body:body.sample}:{question:edition.sections["sample"].question,title:edition.sections["sample"].title,lead:edition.sections["sample"].lead,body:body.sample},
        validity:{
          title:edition.sections["validity"].title,
          question:edition.sections["validity"].question,
          lead:edition.sections["validity"].lead,
          body:body.validity,
        },
        start:isEnglish ? {title:edition.sections["start"].title,question:edition.sections["start"].question,lead:edition.sections["start"].lead,body:body.start} : {title:edition.sections["start"].title,question:edition.sections["start"].question,lead:edition.sections["start"].lead,body:body.start},
        scoring:{
          title:edition.sections["scoring"].title,question:edition.sections["scoring"].question,
          lead:edition.sections["scoring"].lead,
          body:body.scoring,
        },
        apply:{
          title:chapters[8].title,question:chapters[8].question,lead:chapters[8].lead,body:body.apply,
        },
        functions:{
          title:edition.sections["functions"].title,question:edition.sections["functions"].question,
          body:body.functions,className:matrixStyle.section,
        },
        compare:{
          title:edition.sections["compare"].title,
          question:edition.sections["compare"].question,
          body:body.compare,className:openingStyle.opening,
        },
        benefits:{title:isEnglish ? enOpening.cognitive.title : twOpening.cognitive.title,
          question:isEnglish ? enOpening.cognitive.question : twOpening.cognitive.question,
          body:body.benefits,className:openingStyle.opening},
        "reading-choice":{
          title:edition.sections["reading-choice"].title,question:edition.sections["reading-choice"].question,
          body:isEnglish
            ? <CognitiveDecisionEn score={sample.profile.scores.Ni} model={chapters[3].cards[2].text}/>
            : <CognitiveDecisionTw score={sample.profile.scores.Ni} model={chapters[3].cards[2].text}/>,
        },
        balance:isEnglish ? {question:edition.sections["balance"].question,title:edition.sections["balance"].title,lead:edition.sections["balance"].lead,body:body.balance} : {question:edition.sections["balance"].question,title:edition.sections["balance"].title,lead:edition.sections["balance"].lead,body:body.balance},
        limits:isEnglish?{question:edition.sections["limits"].question,title:edition.sections["limits"].title,lead:edition.sections["limits"].lead,body:body.limits}:{question:edition.sections["limits"].question,title:edition.sections["limits"].title,lead:edition.sections["limits"].lead,body:body.limits},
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
