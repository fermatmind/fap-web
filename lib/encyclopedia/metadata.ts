import { withEnneagramVisibleAuthorityJsonLd, type PersonalityPublicContentAsset } from "@/lib/cms/personality-public-content-assets";
import type { Metadata } from "next";
import { ENNEAGRAM_PUBLIC_ROUTE_ENTRIES, enneagramTypeLabel } from "@/lib/personality/enneagramPublicRoutes";
import { CANONICAL_SITE_URL, isConfiguredStagingSiteUrl } from "@/lib/site";
import { readEncyclopedia, sourceList, editorialDate, archetypeTerms, riasecTerms } from "./content";
import type { EncyclopediaLocale } from "./registry";

export type EncyclopediaPageData = NonNullable<ReturnType<typeof readEncyclopedia>>;
export type Crumb = { text: string; path: string };
const lang = { zh: "zh-CN", "zh-TW": "zh-TW", en: "en" } as const;
const origin = CANONICAL_SITE_URL;

export function seedMetadata(data: EncyclopediaPageData, locale: EncyclopediaLocale): Metadata {
  const canonical = origin + "/" + locale + data.seed.path;
  const languages = Object.fromEntries(Object.entries(data.alternates).map(([key, path]) => [key, origin + path]));
  const enabled = !isConfiguredStagingSiteUrl();
  return {
    title: { absolute: data.page.title + " | " + (locale === "en" ? "FermatMind" : locale === "zh-TW" ? "費馬測試" : "费马测试") },
    description: data.page.intro,
    robots: { index: enabled, follow: enabled },
    alternates: { canonical, languages },
    openGraph: { title: data.page.title, description: data.page.intro, url: canonical, type: "article" },
  };
}

export function seedGraph(data: EncyclopediaPageData, locale: EncyclopediaLocale, crumbs: Crumb[], faq = data.page.faq, asset?: PersonalityPublicContentAsset) {
  const { seed, page } = data;
  const title = asset?.title ?? page.title;
  const authority = asset ? withEnneagramVisibleAuthorityJsonLd({}, asset) as {
    citation?: string[];
    datePublished?: string;
    dateModified?: string;
  } : undefined;
  const canonical = origin + "/" + locale + seed.path;
  const org = origin + "/#organization";
  const website = origin + "/#website";
  const crumbId = canonical + "#breadcrumb";
  const articleId = canonical + "#article";
  const faqId = canonical + "#faq";
  const termId = canonical + (seed.term === "set" ? "#termset" : "#entity");
  const pageId = canonical + "#webpage";
  const graph: Record<string, unknown>[] = [
    { "@type": "Organization", "@id": org, name: "FermatMind", url: origin, logo: origin + "/brand/mark-20261013.png" },
    { "@type": "WebSite", "@id": website, name: "FermatMind", url: origin, publisher: { "@id": org } },
    {
      "@type": "WebPage", "@id": pageId, url: canonical, name: title, description: asset?.seo.description || page.intro,
      inLanguage: lang[locale], isPartOf: { "@id": website }, breadcrumb: { "@id": crumbId },
      mainEntity: { "@id": termId }, hasPart: [{ "@id": articleId }, { "@id": faqId }],
    },
    {
      "@type": "BreadcrumbList", "@id": crumbId,
      itemListElement: crumbs.map((crumb, i) => ({
        "@type": "ListItem", position: i + 1, name: crumb.text, item: origin + crumb.path,
      })),
    },
    {
      "@type": "Article", "@id": articleId, headline: title, mainEntityOfPage: { "@id": pageId },
      dateModified: authority?.dateModified ?? editorialDate,
      ...(authority?.datePublished ? { datePublished: authority.datePublished } :
        seed.path.startsWith("/learn/") ? { datePublished: editorialDate } : {}),
      publisher: { "@id": org }, author: { "@type": "Organization", name: locale === "zh" ? "费马测试编辑部" : locale === "zh-TW" ? "費馬測試編輯部" : "FermatMind Editorial" },
      citation: [...new Set([...seed.citations.map(id => sourceList[id].url), ...(authority?.citation ?? [])])], inLanguage: lang[locale],
    },
    {
      "@type": "FAQPage", "@id": faqId, isPartOf: { "@id": pageId },
      mainEntity: faq.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ];
  if (seed.term === "set") {
    const terms = seed.family === "enneagram"
      ? ENNEAGRAM_PUBLIC_ROUTE_ENTRIES.filter(entry => entry.entityType === "core_type").map(({ code, pathSuffix }) => ({
          "@type": "DefinedTerm",
          name: enneagramTypeLabel(locale, code.slice("type-".length)),
          termCode: code,
          url: canonical + pathSuffix,
        }))
      : Object.entries(seed.family === "riasec" ? riasecTerms : archetypeTerms).map(([termCode, names]) => ({
          "@type": "DefinedTerm", name: names[locale], termCode,
        }));
    graph.push({ "@type": "DefinedTermSet", "@id": termId, name: page.title, hasDefinedTerm: terms });
  } else {
    graph.push({
      "@type": "DefinedTerm", "@id": termId, name: page.title, termCode: seed.slug,
      ...(seed.family === "jung-archetypes" ? {
        inDefinedTermSet: origin + "/" + locale + "/learn/jung-archetypes#termset",
      } : seed.family === "enneagram" && seed.slug.startsWith("type-") && seed.id !== "type4" ? {
        inDefinedTermSet: origin + "/" + locale + "/personality/enneagram#termset",
      } : seed.family === "riasec" && seed.id.length === 1 && seed.id !== "s" ? {
        inDefinedTermSet: origin + "/" + locale + "/learn/riasec#termset",
      } : {}),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
