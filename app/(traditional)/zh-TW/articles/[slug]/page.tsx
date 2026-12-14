import { withSinsArt } from "@/components/articles/SinsArticle";
import { liveArticles } from "@/lib/sevenSinsLocal/article";
import { languageLinks, peers } from "@/lib/sevenSinsLocal/alternates";
import { article as sinsArticle, slug as sinsSlug } from "@/lib/sevenSinsLocal/registry";
import { AttributedCmsLinkHydrator } from "@/components/content/AttributedCmsLinkHydrator";
import { Career94EntryLink } from "@/components/cta/SeoTrackedCtaLink";
import { career94PublicEntryHref, cleanCareer94AnchorsInSanitizedHtml } from "@/lib/career/entryAttribution";
import { TraditionalHollandEntryLink } from "@/components/analytics/TraditionalHollandEntryLink";
import { ArticleEditorialLayout } from "@/components/articles/ArticleEditorialLayout";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ArticleAcademicFooter } from "@/components/articles/ArticleAcademicFooter";
import { ArticleClosing } from "@/components/articles/ArticleClosing";
import { ArticleLanguageNavigation } from "@/components/articles/ArticleLanguageNavigation";
import { ArticleFragmentNavigation } from "@/components/articles/ArticleFragmentNavigation";
import { ArticleResponsiveImage } from "@/components/content/ArticleResponsiveImage";
import { JsonLd } from "@/components/seo/JsonLd";
import { prepareArticleHtml } from "@/lib/cms/sanitizeCmsRichText";
import { buildArticleFrontendUrl, getCmsArticle, getCmsArticleSeo, normalizeArticleSlug } from "@/lib/cms/articles";
import { excludeFaqCopiesInMarkdown, getArticleEditorialFeatures, getSimpleMarkdownHeadings, renderSimpleMarkdown } from "@/lib/content/renderSimpleMarkdown";
import { loadArticleRelated } from "@/lib/content/articleRelated";
import { resolveCanonicalSlug } from "@/lib/assessmentSlugMap";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import { hasTraditionalAssessmentSearchPath } from "@/lib/i18n/traditionalRoutes";
import { DISC_LANDING_PATH } from "@/lib/questionnaires/discRoutes";
import { JUNG_TEST_PATH, jungAssessmentForSlug } from "@/lib/tests/freeAssessmentLanding";
import { isPublicTestEntryVisible } from "@/lib/tests/publicTestEntryVisibility";
import { TRADITIONAL_HOLLAND_LANDING } from "@/lib/riasec/entryAttribution";
import { ATTRIBUTION_QUERY_KEYS, extractAttributionParamsFromSearchParams } from "@/lib/tracking/attribution";
import { buildSeoCtaTrackingPayload, publicRiasecLandingPath, SEO_CTA_CONTEXT_QUERY_KEYS } from "@/lib/tracking/seoCtaAttribution";
import { buildFAQPageJsonLd } from "@/lib/seo/generateSchema";
import { canonicalUrl, isConfiguredStagingSiteUrl } from "@/lib/site";
import { resolveArticleHreflangGate, resolveArticleSchemaGate } from "@/lib/seo/articlePersonalityAuthority";

export const dynamic = "force-dynamic";

const locale = "zh-TW";
type RouteProps = { params: Promise<{ slug: string }> };

const loadArticle = cache(async (slug: string) => {
  if (normalizeArticleSlug(slug) !== slug) notFound();
  const article = await getCmsArticle(slug, locale);
  if (!article || (!article.contentMd.trim() && !article.contentHtml.trim())) notFound();
  return article;
});

const loadSeo = cache(async (slug: string) => {
  const article = await loadArticle(slug);
  const seo = await getCmsArticleSeo(slug, locale);
  const canonical = canonicalUrl(buildArticleFrontendUrl(locale, slug));
  const directives = new Set(seo?.meta.robots.toLowerCase().split(",").map((directive) => directive.trim()));
  const staging = isConfiguredStagingSiteUrl();
  const index = Boolean(seo && article.isIndexable && !staging && !directives.has("noindex") && !directives.has("none"));
  const authority = seo?.authority ?? null;
  const alternates = authority?.alternateEligibility.alternates;
  const gate = resolveArticleHreflangGate({ noindex: !index, article, projectedAuthority: authority });
  const englishAlternate = alternates?.en?.trim() || "";
  const cluster = slug === sinsSlug && article.isIndexable && !directives.has("noindex") && !directives.has("none") && authority?.alternateEligibility.currentLocale === locale
    ? peers(sinsArticle, await liveArticles()) : undefined;
  const languages = cluster ?? (gate.canRenderHreflang && authority?.alternateEligibility.currentLocale === locale
    && alternates?.[locale] === canonical ? {
      [locale]: canonical,
      ...(englishAlternate ? { en: englishAlternate, "x-default": englishAlternate } : {}),
      ...(alternates["zh-CN"] ? { "zh-CN": alternates["zh-CN"] } : {}),
    } : null);

  return { article, seo, canonical, directives, staging, index, languages };
});

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const { article, seo, canonical, directives, staging, index, languages } = await loadSeo(slug);
  return {
    title: seo?.meta.title || article.title,
    description: seo?.meta.description || article.excerpt,
    alternates: { canonical, ...(languages ? { languages } : {}) },
    robots: {
      index,
      follow: !staging && !directives.has("nofollow") && !directives.has("none"),
    },
    openGraph: {
      type: "article",
      locale: "zh_TW",
      title: seo?.meta.og.title || article.title,
      description: seo?.meta.og.description || article.excerpt,
      url: canonical,
      images: seo?.meta.og.image ?? article.coverImageUrl ?? undefined,
    },
  };
}

const markdownOptions = {
  locale: "zh",
  minimumHeadingLevel: 2,
  headingIdPrefix: "article-body",
  scrollableTables: true,
  scrollableTableLabel: "可橫向捲動的表格",
  wrapPlainTextFences: true,
  linkDestination: (href: string) => publicRiasecLandingPath(href, locale) ?? career94PublicEntryHref(href, locale) ?? href,
} as const;

const assessmentAttributionKeys = new Set<string>([...ATTRIBUTION_QUERY_KEYS, ...SEO_CTA_CONTEXT_QUERY_KEYS]);

function relatedAssessmentHref(href: string): string | null {
  if (career94PublicEntryHref(href, locale)) return href;
  const match = /^\/(en|zh|zh-TW)\/tests\/([a-z0-9]+(?:-[a-z0-9]+)*)(\?[^#]+)?$/u.exec(href);
  if (!match) return null;

  const [, sourceLocale, slug, query = ""] = match;
  for (const key of new URLSearchParams(query).keys()) {
    if (!assessmentAttributionKeys.has(key)) return null;
  }

  const canonicalSlug = resolveCanonicalSlug(slug);
  if (!isPublicTestEntryVisible({ slug: canonicalSlug })) return null;

  const path = jungAssessmentForSlug(canonicalSlug) ? JUNG_TEST_PATH : `/tests/${canonicalSlug}`;
  if (hasTraditionalAssessmentSearchPath(path) || path === CAREER_ASSESSMENT_LANDING_PATH || path === DISC_LANDING_PATH) {
    return `/${locale}${path}${query}`;
  }
  return sourceLocale === locale ? null : href;
}

export default async function TraditionalArticlePage({ params }: RouteProps) {
  const { slug } = await params;
  const { article, seo, canonical, index, languages } = await loadSeo(slug);
  const related = await loadArticleRelated(article, locale);
  const authority = seo?.authority ?? null;
  const schemaGate = resolveArticleSchemaGate({
    noindex: !index,
    cmsArticleSeoJsonLd: seo?.jsonld ?? null,
    article,
    projectedAuthority: authority,
  });
  const fragments = authority?.structuredDataFragments;
  const editorial = !article.contentHtml.trim() ? getArticleEditorialFeatures(article.contentMd) : { enabled: false, sources: false };
  const options = { ...markdownOptions, editorial: editorial.enabled ? { locale, slug, part: "body" } as const : undefined, highlightEditorialConclusions: true, articleTableLocale: locale } as const;
  const preparedHtml = article.contentHtml.trim() ? prepareArticleHtml(article.contentHtml, locale) : null;
  const headings = preparedHtml?.headings ?? getSimpleMarkdownHeadings(article.contentMd, options);
  const faqItems = article.answerSurface?.faqBlocks ?? [];
  const standaloneFaq = preparedHtml ? faqItems : excludeFaqCopiesInMarkdown(faqItems, article.contentMd, {
    locale: "zh", matchLeadingAnswerParagraphs: true,
  });
  const sourcePath = `/${locale}/articles/${slug}`;
  const bodySource = preparedHtml?.html ?? article.contentMd;
  const career94InBody = bodySource.includes(CAREER_ASSESSMENT_LANDING_PATH)
    || /\/career\/assessment(?=[?#"'\s)]|$)/u.test(bodySource);
  const body = preparedHtml
    ? <div dangerouslySetInnerHTML={{ __html: career94InBody ? cleanCareer94AnchorsInSanitizedHtml(preparedHtml.html, locale) : preparedHtml.html }}
        className="fm-article-body-flow" />
    : withSinsArt(renderSimpleMarkdown(article.contentMd, options), slug, locale);
  const assessmentLinks = (article.landingSurface?.ctaBundle ?? []).flatMap((item) => {
    const href = item.kind === "start_test" ? relatedAssessmentHref(item.href) : null;
    return href ? [{ ...item, href }] : [];
  });

  return (
    <><ArticleEditorialLayout locale={locale} article={article} related={related} headings={headings}
      editorial={editorial.enabled} sourceChecked={editorial.sources && article.publicReview?.reviewState === "approved"}
      schema={<>
      {schemaGate.canRenderArticleJsonLd && fragments?.article
        ? <JsonLd id={`article-jsonld-${slug}`} data={fragments.article} /> : null}
      {schemaGate.canRenderBreadcrumbJsonLd && fragments?.breadcrumbList
        ? <JsonLd id={`article-breadcrumb-${slug}`} data={fragments.breadcrumbList} /> : null}
      {schemaGate.canRenderFAQPageJsonLd && faqItems.length > 0
        ? <JsonLd id={`article-faq-${slug}`} data={buildFAQPageJsonLd(faqItems)} /> : null}
      </>}
      navigation={<>
      {slug === sinsSlug ? null : article.readerLanguageSlugs ? <ArticleLanguageNavigation article={article} /> : languages ? <nav aria-label="頁面語言" className="flex flex-wrap gap-5 text-sm">
        {languages["zh-CN"] ? <Link href={new URL(languages["zh-CN"]).pathname} lang="zh-CN" className="min-h-11 py-2 underline">简体中文</Link> : null}
        {languages.en ? <Link href={new URL(languages.en).pathname} lang="en" className="min-h-11 py-2 underline">English</Link> : null}
      </nav> : null}
      </>}>
      <ArticleFragmentNavigation className="w-full min-w-0 [&_h2]:scroll-mt-24 [&_h3]:scroll-mt-24 [&_h4]:scroll-mt-24">
        <article data-testid="article-detail-content" className="fm-article-prose">
          {career94InBody ? (
            <AttributedCmsLinkHydrator career94Only className="contents" locale={locale} sourceRouteFamily="article_detail"
              sourcePath={sourcePath} sourceSlug={slug} contentId={article.id}>
              {body}
            </AttributedCmsLinkHydrator>
          ) : body}
          {article.bodyVisual?.imageUrl ? (
            <ArticleResponsiveImage
              src={article.bodyVisual.imageUrl}
              alt={article.bodyVisual.imageUrl === article.coverImageUrl
                ? (article.coverImageAlt ?? article.title)
                : article.title}
              mode="hero"
              className="aspect-[16/9] rounded-lg"
            />
          ) : null}
        </article>
      </ArticleFragmentNavigation>
      {assessmentLinks.length > 0 ? (
        <nav aria-label="相關測驗" className="flex flex-wrap gap-4">
          {assessmentLinks.map((item) => {
            const className = "min-h-11 py-2 font-medium underline";
            if (career94PublicEntryHref(item.href, locale)) {
              return <Career94EntryLink key={item.key} href={item.href} className={className} locale={locale}
                sourceRouteFamily="article_detail" sourceSlug={slug} sourcePath={sourcePath}
                contentId={article.id} ctaId={item.key} translationGroupId={article.translationGroupId}>{item.label}</Career94EntryLink>;
            }
            const [pathname, query] = item.href.split("?", 2);
            if (pathname !== TRADITIONAL_HOLLAND_LANDING) {
              return <Link key={item.key} href={item.href} className={className}>{item.label}</Link>;
            }
            const entryParams = new URLSearchParams(query);
            const tracking = buildSeoCtaTrackingPayload({
              locale: "zh",
              sourceRouteFamily: "article_detail",
              sourceSlug: slug,
              sourcePath,
              contentId: article.id,
              href: pathname,
              ctaId: item.key,
              targetTestSlug: "holland-career-interest-test-riasec",
              attributionPayload: extractAttributionParamsFromSearchParams(entryParams),
            });
            if (query) {
              entryParams.set("landing_path", entryParams.get("landing_path") || sourcePath);
            }
            return <TraditionalHollandEntryLink key={item.key} href={pathname} className={className}
              eventName="article_to_test_click" eventProperties={{ ...tracking, destination_path: pathname }}
              entryQuery={query ? entryParams.toString() : ""}>{item.label}</TraditionalHollandEntryLink>;
          })}
        </nav>
      ) : null}
      {standaloneFaq.length > 0 ? (
        <section aria-labelledby="article-faq">
          <h2 id="article-faq" className="text-xl font-semibold">常見問題</h2>
          {standaloneFaq.map((item) => (
            <details key={item.key} className="border-b py-3">
              <summary className="font-medium">{item.question}</summary>
              <div className="fm-content-page-prose">{renderSimpleMarkdown(item.answer, markdownOptions)}</div>
            </details>
          ))}
        </section>
      ) : null}
      <ArticleAcademicFooter title={article.title} authorName={article.authorName} publishedAt={article.publishedAt} canonicalUrl={canonical}
        locale={locale} slug={slug} sources={editorial.enabled ? renderSimpleMarkdown(article.contentMd, { ...options, editorial: { locale, part: "academic" } }) : null} />
      <ArticleClosing key={canonical} locale={locale} url={canonical} />
    </ArticleEditorialLayout>
    {slug === sinsSlug && languageLinks(locale, sinsArticle, await liveArticles())}</>
  );
}
