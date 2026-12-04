import { cache } from "react";
import { getCmsArticles, type CmsArticle } from "@/lib/cms/articles";
import { editorialRelated } from "@/lib/content/articleEditorial";
import type { DisplayLocale } from "@/lib/i18n/locales";

const listCandidates = cache(async (locale: DisplayLocale) => {
  const loadPage = (page: number) => getCmsArticles({ locale, page, perPage: 100, allowLocalFallback: false, usePublicCache: true });
  const first = await loadPage(1);
  const candidates = [...first.items];
  for (let page = 2; page <= first.pagination.lastPage; page += 3) {
    const pages = await Promise.allSettled(Array.from(
      { length: Math.min(3, first.pagination.lastPage - page + 1) },
      (_, index) => loadPage(page + index),
    ));
    for (const result of pages) {
      if (result.status === "fulfilled") candidates.push(...result.value.items);
    }
  }
  return candidates;
});

const loadTraditionalCandidates = cache(async (categorySlug?: string, relatedTestSlug?: string) => {
  const filters = [
    ...(relatedTestSlug ? [{ relatedTestSlug }] : []),
    ...(categorySlug ? [{ categorySlug }] : []),
  ];
  const results = await Promise.allSettled(
    (filters.length ? filters : [{}]).map((filter) => getCmsArticles({
      ...filter,
      locale: "zh-TW",
      page: 1,
      perPage: 20,
      allowLocalFallback: false,
    })),
  );
  return results.flatMap((result) => result.status === "fulfilled" ? result.value.items : []);
});

export async function loadArticleRelated(article: CmsArticle, locale: DisplayLocale) {
  try {
    // Traditional Chinese catalog reads are uncached. Bound the amount of
    // public inventory a single request has to fetch and normalize.
    const candidates = locale === "zh-TW"
      ? await loadTraditionalCandidates(article.category?.slug, article.relatedTestSlug ?? undefined)
      : await listCandidates(locale);
    return editorialRelated(article, candidates, locale);
  } catch {
    return [];
  }
}
