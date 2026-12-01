import { traditionalContentPageAlternates } from "@/lib/cms/traditional-index-alternates";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPageTemplate, stripContentPageReaderMetadata } from "@/components/content-pages/ContentPageTemplate";
import { getTrustHubDisclosure, TrustHubDisclosure, trustHubDisclosureSchema } from "@/components/content-pages/TrustHubDisclosure";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildContentPagePath, getContentPageWithLastKnownGood } from "@/lib/cms/content-pages";
import { resolveLocale } from "@/lib/i18n/getDict";
import { localizedPath, type Locale } from "@/lib/i18n/locales";
import { buildBreadcrumbJsonLd, buildWebPageJsonLd } from "@/lib/seo/generateSchema";
import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateContentPageMetadata({
  params,
  slug,
}: {
  params: Promise<{ locale: string }>;
  slug: string;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = resolveLocale(localeParam);
  const page = (await getContentPageWithLastKnownGood(slug, locale)).value;

  if (!page) {
    return {
      title: "Page Not Found",
      robots: { index: false, follow: false },
    };
  }

  const metadata = buildPageMetadata({
    locale,
    pathname: buildContentPagePath(page.slug, locale),
    title: page.seoTitle || page.title,
    description: page.metaDescription || page.summary,
    noindex: !page.isIndexable,
    alternatesByLocale: {
      en: buildContentPagePath(page.slug, "en"),
      zh: buildContentPagePath(page.slug, "zh"),
      xDefault: buildContentPagePath(page.slug, "zh"),
    },
  });
  const languages = await traditionalContentPageAlternates(page.slug);
  if (languages) metadata.alternates = { ...metadata.alternates, languages: { ...metadata.alternates?.languages, ...languages } };
  return metadata;
}

export async function renderContentPage({
  params,
  slug,
}: {
  params: Promise<{ locale: string }>;
  slug: string;
}) {
  const { locale: localeParam } = await params;
  const locale = resolveLocale(localeParam);
  const page = (await getContentPageWithLastKnownGood(slug, locale)).value;

  if (!page) {
    notFound();
  }

  const canonicalPath = buildContentPagePath(page.slug, locale);
  const disclosure = getTrustHubDisclosure(slug, locale);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: locale === "zh" ? "首页" : "Home", path: localizedPath("/", locale) },
    {
      name: page.kind === "policy" ? (locale === "zh" ? "条款与政策" : "Terms & policies") : locale === "zh" ? "公司" : "Company",
      path: page.kind === "policy" ? buildContentPagePath("policies", locale) : buildContentPagePath("about", locale),
    },
    { name: page.title, path: canonicalPath },
  ]);
  const webPageJsonLd = buildWebPageJsonLd({
    path: canonicalPath,
    title: page.title,
    description: page.summary,
    locale: locale as Locale,
  });

  return (
    <>
      <JsonLd id={`content-page-webpage-${page.slug}`} data={{ ...webPageJsonLd, ...trustHubDisclosureSchema(disclosure) }} />
      <JsonLd id={`content-page-breadcrumb-${page.slug}`} data={breadcrumbJsonLd} />
      <ContentPageTemplate page={stripContentPageReaderMetadata(page)} locale={locale}>
        {disclosure && <TrustHubDisclosure disclosure={disclosure} />}
      </ContentPageTemplate>
    </>
  );
}
