import type { AnswerSurfaceViewModel } from "@/lib/answer/answerSurface";
import type { CmsArticle } from "@/lib/cms/articles";
import type { DisplayLocale } from "@/lib/i18n/locales";

export const YEAR_END_BONUS_ARTICLE_SLUG = "year-end-bonus-vs-job-hopping";

function plainText(value: string) {
  return value
    .replace(/<[^>]+>/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/https?:\/\/[^\s)]+/g, " ")
    .replace(/&(?:#\w+|\w+);/g, " ");
}

export function editorialReadingMinutes(body: string, locale: DisplayLocale) {
  const prose = plainText(body.replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm, "")
    .replace(/^:::[^\n]*|^\s*(?:tag|tone|title|body|bad_label|good_label|bad|good):\s*/gm, ""));
  const units = locale === "en"
    ? prose.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)
    : prose.match(/\p{Script=Han}/gu);
  return Math.max(1, Math.ceil((units?.length ?? 0) / (locale === "en" ? 220 : 450)));
}

export function editorialDeck(value: string, locale: DisplayLocale) {
  const text = plainText(value).replace(/\s+/g, " ").trim();
  return new Intl.Segmenter(locale, { granularity: "sentence" }).segment(text)[Symbol.iterator]().next().value?.segment.trim() ?? "";
}

export function editorialScope(markdown: string) {
  for (const paragraph of markdown.split(/\n\s*\n/).slice(0, 10)) {
    const line = paragraph.trim().replace(/^>\s*/, "").replaceAll("**", "");
    const labeled = line.match(/^(?:Scope|适用范围|適用範圍)\s*[:：]\s*([^\n。]+?)(?:[。]|\.(?=\s|$)|$)/iu);
    if (labeled) return labeled[1].trim();
    const mainlandExample = line.match(/^(?:以下[适適]用|本文[适適]用)([^。\n]{2,80})/u);
    if (mainlandExample) return mainlandExample[1].trim();
    if (/^本文以.{2,24}為情境，引用[^。\n]{2,65}(?:法|稅|規範)/u.test(line)) return line.split("。")[0];
  }
  return undefined;
}

export function editorialRelated(
  article: Pick<CmsArticle, "slug" | "category" | "tags" | "relatedTestSlug" | "testEdges" | "contentMd" | "contentHtml">,
  items: CmsArticle[],
  locale: DisplayLocale,
  now = Date.now(),
) {
  const articleLocale = locale === "zh" ? "zh-CN" : locale;
  const seen = new Set([article.slug]);
  const tags = new Set(article.tags.map(({ slug }) => slug).filter(Boolean));
  const testsFor = (item: Pick<CmsArticle, "relatedTestSlug" | "testEdges">) => new Set([
    item.relatedTestSlug,
    ...item.testEdges?.filter((edge) => edge.visibility === "public"
      && (!edge.locale || edge.locale === articleLocale || edge.locale === locale)).map((edge) => edge.testSlug) ?? [],
  ].filter(Boolean));
  const tests = testsFor(article);
  const relatedSlugs = new Set<string>();
  const markdown = article.contentMd.replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm, "");
  const linkPattern = /(?:\]\(\s*|\bhref\s*=\s*["'])(?:https:\/\/fermatmind\.com)?\/(en|zh|zh-TW)\/articles\/([a-z0-9-]+)(?=[/?#\s)"'])/gi;
  for (const [, language, slug] of (markdown + "\n" + article.contentHtml).matchAll(linkPattern)) {
    if (language === locale) relatedSlugs.add(slug);
  }

  const ranked = [];
  for (const item of items) {
    if (seen.has(item.slug) || item.locale !== articleLocale || item.status !== "published" || !item.isPublic
      || !item.publishedRevisionId || ![item.publishedAt, item.scheduledAt].every((date) => date === null || Date.parse(date) <= now)) continue;
    seen.add(item.slug);
    const sharedTags = new Set(item.tags.map(({ slug }) => slug).filter((slug) => tags.has(slug))).size;
    const topic = Number(relatedSlugs.has(item.slug));
    const samePrimaryTest = Number(Boolean(article.relatedTestSlug && article.relatedTestSlug === item.relatedTestSlug));
    const sameTest = Number([...testsFor(item)].some((test) => tests.has(test)));
    const sameCategory = Number(Boolean(article.category?.slug && article.category.slug === item.category?.slug));
    if (sameTest || topic || sharedTags) ranked.push({ item, samePrimaryTest, sameTest, topic, sharedTags, sameCategory });
  }

  return ranked.sort((left, right) => right.topic - left.topic || right.samePrimaryTest - left.samePrimaryTest
    || right.sameTest - left.sameTest || right.sharedTags - left.sharedTags || right.sameCategory - left.sameCategory)
    .slice(0, 3).map(({ item }) => item);
}

export function withoutEditorialBoilerplate(surface: AnswerSurfaceViewModel, markdown: string, locale: DisplayLocale) {
  // Generated metadata is already represented in the article layout and taxonomy.
  const compareBlocks = surface.compareBlocks.filter(({ key, href }) => href || (key !== "article_category" && key !== "article_tags"));
  const prose = markdown.replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm, "");
  const nextStepBlocks = surface.nextStepBlocks.filter(({ key, href }) => {
    if (key === "articles_index" && href === `/${locale}/articles`) return false;
    if (key === "topic_hub" && href === `/${locale}/topics`) return false;
    // A tailored action stays visible when the editorial body doesn't offer the same destination.
    if (key === "start_test" && href && (prose.includes(`](${href})`) || prose.includes(`](https://fermatmind.com${href})`))) return false;
    return true;
  });
  return { ...surface, compareBlocks, nextStepBlocks };
}
