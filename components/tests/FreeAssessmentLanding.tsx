import { career94Delivery } from "@/lib/tests/flagshipLinks";
import { career94SyntheticFirstQuestion as first } from "@/lib/career/career94SyntheticSample";
import { LocalizedAssessmentLanding } from "@/components/tests/LocalizedAssessmentLanding";
import { getLocalizedLanding } from "@/lib/tests/localized-landings";
import { TrioLanding } from "@/components/tests/trio/TrioLanding";
import { trioProfiles } from "@/lib/tests/trioLanding";
import { Career94FlagshipLanding } from "./flagship/Career94FlagshipLanding";
import { JsonLd } from "@/components/seo/JsonLd";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { traditionalSearchMetadata } from "@/lib/seo/traditionalSearchMetadata";
import { buildBreadcrumbJsonLd, buildFAQPageJsonLd } from "@/lib/seo/generateSchema";
import { JUNG_FORMS, freeAssessmentCopy, jungLandingCopy } from "@/lib/tests/freeAssessmentLanding";
import { canonicalUrl } from "@/lib/site";
import { career94FlagshipContent } from "@/lib/tests/career94Flagship";

type Landing = "career" | "jung";

export function freeAssessmentMetadata(assessment: Landing, locale: DisplayLocale, indexable = true) {
  const copy = assessment === "jung" ? jungLandingCopy(locale) : freeAssessmentCopy("career", locale);
  const profile = locale === "zh" ? (assessment === "jung" ? trioProfiles.jung : null) : getLocalizedLanding(locale, assessment);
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
  const takeLocale = locale === "zh-TW" ? "zh" : locale;
  if (locale !== "zh") {
    const english = locale === "en";
    const career = assessment === "career";
    const takeHref = career ? delivery.start : `/${takeLocale}${freeAssessmentCopy("archetypes", locale).path}/take`;
    const label = career
      ? (english ? "Start the free career test" : "免費開始職涯測驗")
      : (english ? "Start the 48-question test" : "開始 48 題原型測驗");
    const entryNote = locale === "zh-TW" ? (career
      ? delivery.notice
      : "目前作答頁使用簡體中文，本站提供繁體中文報告範例。") : undefined;
    return <main><LocalizedAssessmentLanding kind={assessment} locale={locale} entryNote={entryNote}
      entries={[{href: takeHref, label, testId: career ? "free-assessment-start" : "free-assessment-start-archetypes"}]}/>
    </main>;
  }

  const copy = jungLandingCopy(locale);
  const choices = JUNG_FORMS.map(key => ({
    label: "开始十二原型测试 · 48 题",
    href: `/${locale}${freeAssessmentCopy(key, locale).path}/take`,
    testId: `free-assessment-start-${key}`,
  }));
  const breadcrumb = [
    { name: "首页", path: "/" },
    { name: "测试", path: "/zh/tests" },
    { name: copy.title, path: `/zh${copy.path}` },
  ];
  const jungFaq = trioProfiles.jung.faq.map(([q,a]) => ({q,a}));
  return <main>
    <JsonLd id="free-assessment-page" data={{
      "@context":"https://schema.org", "@type":"WebPage", url:canonicalUrl(`/zh${copy.path}`),
      name:trioProfiles.jung.h1 ?? copy.title, description:trioProfiles.jung.seoDescription ?? copy.intro, inLanguage:"zh-CN", isAccessibleForFree:true,
    }} />
    <JsonLd id="free-assessment-breadcrumb" data={buildBreadcrumbJsonLd(breadcrumb)} />
    <JsonLd id="free-assessment-faq" data={buildFAQPageJsonLd(jungFaq.map(({q,a})=>({question:q,answer:a})))} />
    <TrioLanding kind="jung" title="荣格十二原型测试" entries={choices} faq={jungFaq} />
  </main>;
}
