import {isConfiguredStagingSiteUrl} from "@/lib/site";
import { notFound } from "next/navigation";
import { isAddedLocale } from "@/lib/i18n/assessmentPaths";
import { publishedHome } from "@/lib/i18n/editions";
import { withOpenDatasetSameAs } from "@/lib/site/openDatasetArchives";
import type { Metadata } from "next";
import { HomePageExperience } from "@/components/marketing/HomePageExperience";
import { HomeMinimalShell } from "@/components/marketing/HomeMinimalShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { AnalyticsPageViewTracker } from "@/hooks/useAnalytics";
import { DEFAULT_SHARE_IMAGE_URL } from "@/lib/cms/media";
import { withHomeShareCard } from "@/lib/brand/homeShareCard";
import { resolveLocale } from "@/lib/i18n/getDict";
import { localizedPath, type Locale } from "@/lib/i18n/locales";
import { getHomePageContent } from "@/lib/marketing/homepageContent";
import { getHomepageRecommendedArticles } from "@/lib/marketing/homepageRecommendedArticles";
import { listVisibleTestsHubCards } from "@/lib/marketing/testsHubContent";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildItemListJsonLd,
  buildOrganizationJsonLd,
  buildWebPageJsonLd,
} from "@/lib/seo/generateSchema";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (isAddedLocale(localeParam)) {
    const edition = publishedHome(localeParam);
    if (!edition) notFound();
    const {page,copy} = edition;
    return { title: { absolute: copy.seo.title }, description: copy.seo.description,
      alternates: { canonical: page.canonical, languages: page.languages },
      robots: { index:page.index && !isConfiguredStagingSiteUrl(), follow:true } };
  }
  const locale = resolveLocale(localeParam);
  const isZh = locale === "zh";
  const pathname = isZh ? "/" : "/en";
  const copy = await getHomePageContent(locale).catch(() => null);

  if (!copy) {
    return withHomeShareCard(buildPageMetadata({
      locale,
      pathname: isZh ? "/zh" : pathname,
      canonicalPathname: pathname,
      title: "FermatMind — Free Personality Tests and Career Assessments",
      description: "Discover your personality type with free, scientifically-backed tests. MBTI, Big Five, Enneagram, IQ, and career assessments.",
      imagePath: DEFAULT_SHARE_IMAGE_URL,
      noindex: true,
      alternatesByLocale: {
        en: "/en",
        zh: "/",
        xDefault: "/",
      },
    }), locale);
  }

  return withHomeShareCard(buildPageMetadata({
    locale,
    pathname: isZh ? "/zh" : pathname,
    canonicalPathname: pathname,
    title: copy.seo.title,
    description: copy.seo.description,
    imagePath: DEFAULT_SHARE_IMAGE_URL,
    alternatesByLocale: {
      en: "/en",
      zh: "/",
      xDefault: "/",
    },
  }), locale);
}

function buildHomeJsonLd(locale: Locale, copy: Awaited<ReturnType<typeof getHomePageContent>>) {
  const path = locale === "zh" ? "/" : "/en";

  return {
    webPage: buildWebPageJsonLd({
      path,
      title: copy.seo.title,
      description: copy.seo.description,
      locale,
    }),
    quickStart: buildItemListJsonLd({
      path,
      idSuffix: "quickstart-itemlist",
      title: copy.seo.quickStartListTitle,
      description: copy.seo.quickStartListDescription,
      locale,
      items: copy.quickStart.items.map((item) => ({
        name: item.title,
        path: localizedPath(item.href, locale),
        description: item.description,
      })),
    }),
    families: buildItemListJsonLd({
      path,
      idSuffix: "family-itemlist",
      title: copy.seo.familyListTitle,
      description: copy.seo.familyListDescription,
      locale,
      items: copy.families.items.map((item) => ({
        name: item.title,
        path: localizedPath(item.exploreHref, locale),
        description: item.description,
      })),
    }),
    organization: withOpenDatasetSameAs(buildOrganizationJsonLd({
      path,
      locale,
      name: locale === "zh" ? "FermatMind / 费马测试" : "FermatMind",
      description: copy.seo.organizationDescription,
    })),
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (isAddedLocale(localeParam)) {
    const edition = publishedHome(localeParam);
    if (!edition) notFound();
    const {page,copy} = edition;
    return <main className="fm-homepage">
      <JsonLd id={`home-webpage-${localeParam}`} data={{
        "@context":"https://schema.org", "@type":"WebPage", url:page.canonical,
        name:copy.hero.title, description:copy.seo.description,
      }} />
      <HomePageExperience locale={localeParam} copy={copy} />
    </main>;
  }
  const locale = resolveLocale(localeParam);
  const copy = await getHomePageContent(locale).catch(() => null);

  if (!copy) {
    return <HomeMinimalShell locale={locale} />;
  }

  const jsonLd = buildHomeJsonLd(locale, copy);
  const [articles, supplementalTests] = await Promise.all([
    getHomepageRecommendedArticles(locale).catch(() => []),
    listVisibleTestsHubCards(locale).catch(() => []),
  ]);

  return (
    <main className="fm-homepage">
      <AnalyticsPageViewTracker eventName="view_landing" />
      <JsonLd id={`home-webpage-${locale}`} data={jsonLd.webPage} />
      <JsonLd id={`home-quickstart-${locale}`} data={jsonLd.quickStart} />
      <JsonLd id={`home-families-${locale}`} data={jsonLd.families} />
      <JsonLd id={`home-organization-${locale}`} data={jsonLd.organization} />
      <HomePageExperience locale={locale} copy={copy} articles={articles} supplementalTests={supplementalTests} />
    </main>
  );
}
