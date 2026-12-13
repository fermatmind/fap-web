import { career94Delivery } from "@/lib/tests/flagshipLinks";
import { career94SyntheticFirstQuestion as first } from "@/lib/career/career94SyntheticSample";
import { LocalizedAssessmentLanding } from "@/components/tests/LocalizedAssessmentLanding";
import { getLocalizedLanding } from "@/lib/tests/localized-landings";
import { ArchetypeFlagshipLanding } from "./flagship/ArchetypeFlagshipLanding";
import { archetypeContent } from "@/content/tests/flagship/jung-test";
import { trioProfiles } from "@/lib/tests/trioLanding";
import { Career94FlagshipLanding } from "./flagship/Career94FlagshipLanding";
import { JsonLd } from "@/components/seo/JsonLd";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { traditionalSearchMetadata } from "@/lib/seo/traditionalSearchMetadata";
import { buildBreadcrumbJsonLd, buildFAQPageJsonLd } from "@/lib/seo/generateSchema";
import { freeAssessmentCopy, jungLandingCopy } from "@/lib/tests/freeAssessmentLanding";
import { canonicalUrl } from "@/lib/site";
import { career94FlagshipContent } from "@/lib/tests/career94Flagship";

type Landing = "career" | "jung";

const jungSearch = {
  zh: trioProfiles.jung,
  "zh-TW": {
    h1: "榮格十二原型免費測驗（48 題）",
    seoTitle: "榮格十二原型免費測驗（48 題）｜查看十二原型分布",
    seoDescription: "約 10 分鐘完成 48 題自評，免費查看十二項原型分數。可依需要購買角色與動機的完整解讀。",
  },
  en: {
    h1: "Free Jungian 12 Archetypes Test (48 Questions)",
    seoTitle: "Free Jungian 12 Archetypes Test (48 Questions) | See Your Profile",
    seoDescription: "Complete 48 self-report items in about 10 minutes and see all twelve archetype scores free. A full interpretation of your roles and motives is available for purchase.",
  },
};
export function freeAssessmentMetadata(assessment: Landing, locale: DisplayLocale, indexable = true) {
  const copy = assessment === "jung" ? jungLandingCopy(locale) : freeAssessmentCopy("career", locale);
  const profile = assessment === "jung" ? jungSearch[locale] : locale === "zh" ? null : getLocalizedLanding(locale, assessment);
  const primary = locale === "zh-TW" ? "zh" : locale;
  const pathname = `/${locale}${copy.path}`;
  const flagship = assessment === "career" ? career94FlagshipContent[locale] : undefined;
  const metadata = buildPageMetadata({
    locale: primary,
    pathname,
    canonicalPathname: `/${primary}${copy.path}`,
    title: flagship?.title ?? profile?.seoTitle ?? copy.searchTitle,
    description: flagship?.description ?? profile?.seoDescription ?? copy.intro,
    noindex: !indexable,
    alternatesByLocale: { en: `/en${copy.path}`, zh: `/zh${copy.path}`, xDefault: `/en${copy.path}` },
  });
  if (locale !== "zh-TW") return flagship ? { ...metadata, title: { absolute: flagship.title } } : metadata;
  const localized = traditionalSearchMetadata(pathname, {
    ...metadata,
    alternates: { ...metadata.alternates, canonical: pathname },
    openGraph: { ...metadata.openGraph, url: canonicalUrl(pathname), locale: "zh_TW" },
  });
  return { ...localized, ...(flagship && { title: { absolute: flagship.title }, description: flagship.description }), robots: indexable ? localized.robots : metadata.robots };
}

export function FreeAssessmentLanding({ assessment, locale }: {
  assessment: Landing;
  locale: DisplayLocale;
}) {
  const flagship = assessment === "career" ? career94FlagshipContent[locale] : undefined;
  const delivery = career94Delivery(locale);
  if (flagship) {
    const { formLocale } = delivery;
    const question = { id: first.id, text: first.text[formLocale], anchors: flagship.first.anchors ?? first.anchors[formLocale], skip: first.skip[formLocale] };
    return <Career94FlagshipLanding copy={flagship} question={question} />;
  }
  if (assessment === "career" && locale !== "zh") {
    const english = locale === "en";
    const takeHref = delivery.start;
    const label = english ? "Start the free career test" : "免費開始職涯測驗";
    const entryNote = locale === "zh-TW" ? delivery.notice : undefined;
    return <main><LocalizedAssessmentLanding kind={assessment} locale={locale} entryNote={entryNote}
      entries={[{href: takeHref, label, testId: "free-assessment-start"}]}/>
    </main>;
  }

  const copy = jungLandingCopy(locale);
  const { jung } = archetypeContent[locale];
  const seo = jungSearch[locale];
  const breadcrumb = [
    { name: jung.hero.breadcrumb.home.label, path: locale === "zh" ? "/" : "/"+locale },
    { name: jung.hero.breadcrumb.tests.label, path: `/${locale}/tests` },
    { name: copy.title, path: `/${locale}${copy.path}` },
  ];

  return <main>
    <JsonLd id="free-assessment-page" data={{
      "@context":"https://schema.org", "@type":"WebPage", url:canonicalUrl(`/${locale}${copy.path}`),
      name:seo.h1 ?? copy.title, description:seo.seoDescription ?? copy.intro, inLanguage:locale === "zh" ? "zh-CN" : locale, isAccessibleForFree:true,
    }} />
    <JsonLd id="free-assessment-breadcrumb" data={buildBreadcrumbJsonLd(breadcrumb)} />
    <JsonLd id="free-assessment-faq" data={buildFAQPageJsonLd([...jung.faq])} />
    <ArchetypeFlagshipLanding locale={locale} />
  </main>;
}
