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
    "Explore Ni, Ne, Ti, Te, Fi, Fe, Si and Se in 64 questions. See all eight scores and your leading patterns free. No sign-up required.",
    "64 道日常情境题，免注册查看八项认知功能分数、排序与基础解读。完整报告和 PDF 可选购。",
    "用 64 道生活情境題看看你怎麼接收資訊、做決定。免註冊就能看八項分數、排序與基本解讀，另可選購完整報告和 PDF。",
  );
export function cognitiveMetadata(l: DisplayLocale) {
  const url = canonicalUrl(path(l));
  return {
    title: { absolute: name(l) + " | FermatMind" },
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

  const archetype = `/${l}/tests/jung-test`;
  const home = { href: "/" + l, label: t("Home", "首页", "首頁") },
    tests = { href: `/${l}/tests`, label: t("Tests", "测评", "測驗") };
  const primaryCta = {
    href: entry + "/take",
    label: t("Start the free test", "免费开始 64 题", "免費開始 64 題"),
    unavailableLabel: t("Unavailable", "暂不可用", "暫時無法使用"),
    testId: "cognitive-start",
    switchLink: {
      href: archetype,
      label: t(
        "Looking for a story role? Explore the 12 archetypes →",
        "想了解自己的角色动机？去测荣格十二原型 →",
        "想知道自己常扮演的角色？試試榮格十二原型 →",
      ),
    },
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
      eyebrow: "FERMATMIND   /   JCF 64",
      title: brand,
      subtitle: guide.subtitle,
      subtitlePlacement: "outside",
      intro,
      secondaryCta: {
        href: samplePath,
        label: t("Sample report", "报告样张", "報告範例"),
      },
      trustBadges: badges,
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
    faq,
    closing: { title: guide.end, subtitle: guide.endnote, trustBadges: badges },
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
