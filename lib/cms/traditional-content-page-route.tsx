import { traditionalContentPageAlternates } from "@/lib/cms/traditional-index-alternates";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { notFound } from "next/navigation";
import { ContentPageTemplate, stripContentPageReaderMetadata } from "@/components/content-pages/ContentPageTemplate";
import { buildContentPagePath, getContentPageWithLastKnownGood, isBigFivePolicySlug } from "@/lib/cms/content-pages";
import { buildCmsHelpFaqItems, buildVisibleHelpFaqJsonLd } from "@/lib/cms/visible-help-faq";
import { SITE_URL } from "@/lib/site";
import { getTrustHubDisclosure, TrustHubDisclosure, trustHubDisclosureSchema } from "@/components/content-pages/TrustHubDisclosure";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildWebPageJsonLd } from "@/lib/seo/generateSchema";

async function contentPage(slug: string) {
  const page = (await getContentPageWithLastKnownGood(slug, "zh-TW")).value;
  if (!page || page.locale !== "zh-TW" || page.slug !== slug) notFound();
  return page;
}

export async function generateTraditionalContentPageMetadata(slug: string): Promise<Metadata> {
  const page = await contentPage(slug);
  const canonicalPath = buildContentPagePath(slug, "zh-TW");
  const languages = page.isIndexable ? await traditionalContentPageAlternates(slug) : undefined;
  return {
    title: page.seoTitle || page.title,
    description: page.metaDescription || page.summary,
    alternates: { canonical: `${SITE_URL}${canonicalPath}`, languages },
    robots: page.isIndexable ? undefined : { index: false, follow: true },
    openGraph: {
      title: page.seoTitle || page.title,
      description: page.metaDescription || page.summary,
      url: `${SITE_URL}${canonicalPath}`, locale: "zh_TW", type: "website",
    },
  };
}

export async function renderTraditionalContentPage(slug: string) {
  const page = await contentPage(slug);
  const canonicalPath = buildContentPagePath(slug, "zh-TW");
  const disclosure = getTrustHubDisclosure(slug, "zh-TW");
  const faqItems = buildCmsHelpFaqItems(page);
  const isBigFivePolicy = isBigFivePolicySlug(slug);
  const originalPages = isBigFivePolicy ? await Promise.allSettled([
    getContentPageWithLastKnownGood(slug, "zh"),
    getContentPageWithLastKnownGood(slug, "en"),
  ]) : null;
  const hasOriginalPage = (index: number) => {
    const result = originalPages?.[index];
    return originalPages === null || (result?.status === "fulfilled" && result.value.value !== null);
  };
  return <>
    {(!isBigFivePolicy || page.schemaEnabled) && <JsonLd id={`content-page-webpage-${slug}`} data={{
      ...buildWebPageJsonLd({ path: canonicalPath, title: page.title, description: page.summary, locale: "zh-TW" }),
      ...trustHubDisclosureSchema(disclosure),
    }} />}
    {!isBigFivePolicy && <JsonLd id={`content-page-breadcrumb-${slug}`} data={buildBreadcrumbJsonLd([
      { name: "首頁", path: "/zh-TW" }, { name: page.title, path: canonicalPath },
    ])} />}
    {faqItems.length > 0 ? <JsonLd id={`help-faq-${slug}`} data={buildVisibleHelpFaqJsonLd(faqItems)} /> : null}
    <Container as="nav" aria-label="頁面語言" className="flex flex-wrap gap-5 pt-6 text-sm">
      <span aria-current="page" className="min-h-11 py-2">繁體中文（台灣）</span>
      {hasOriginalPage(0) && <Link href={buildContentPagePath(slug, "zh")} lang="zh-CN" className="min-h-11 py-2 underline">简体中文</Link>}
      {hasOriginalPage(1) && <Link href={buildContentPagePath(slug, "en")} lang="en" className="min-h-11 py-2 underline">English</Link>}
    </Container>
    <ContentPageTemplate page={stripContentPageReaderMetadata(page)} locale="zh-TW">
      {disclosure && <TrustHubDisclosure disclosure={disclosure} />}
    </ContentPageTemplate>
  </>;
}
