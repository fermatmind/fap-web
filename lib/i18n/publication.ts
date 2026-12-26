import { assessmentPaths, assessmentRoute } from "./assessmentPaths";
export { assessmentPaths } from "./assessmentPaths";
import { CANONICAL_SITE_URL } from "@/lib/site";
import { contentLocales, DISPLAY_LOCALES, type ContentLocale } from "./locales";

export type PageEdition = Readonly<{
  object: string;
  locale: ContentLocale;
  path: string;
  revision: string;
  source: string;
  published: boolean;
  index: boolean;
  recommend: boolean;
  equivalent?: boolean;
  lastModified?: string;
}>;

const original = (locale: ContentLocale) => DISPLAY_LOCALES.some(key => key === locale);
// A single request supplies one authority snapshot. An explicit withdrawal wins
// even if an earlier release is still present in the legacy reader.
export function resolvePublishedPage(
  object: string,
  locale: ContentLocale,
  editions: readonly PageEdition[],
  legacy: readonly PageEdition[] = [],
) {

  const rows = new Map<ContentLocale, PageEdition>();
  for (const row of legacy) {
    if (row.object === object && DISPLAY_LOCALES.some(key => key === row.locale)) rows.set(row.locale, row);
  }
  const seen = new Set<ContentLocale>();
  for (const row of editions) {
    if (row.object !== object) continue;
    if (seen.has(row.locale)) {
      // A collision cannot publish either revision or suppress other locales.
      rows.delete(row.locale);
      continue;
    }
    seen.add(row.locale);
    rows.set(row.locale, row);
  }
  const languages: Record<string, string> = {};
  const pages = new Map<ContentLocale, string>();
  for (const row of rows.values()) {
    if (row.published !== true || !row.revision?.trim() || !row.source?.trim()) continue;
    if (!original(row.locale)) {
      const route = assessmentRoute(row.path);
      if (!route || route.object !== object || route.stage === "take" || route.locale !== row.locale) continue;
    }
    if (!Object.prototype.hasOwnProperty.call(contentLocales, row.locale)) continue;
    if (Object.prototype.hasOwnProperty.call(assessmentPaths, object) &&
        row.path !== "/" + row.locale + assessmentPaths[object as keyof typeof assessmentPaths]) continue;
    const home = row.locale === "zh" ? "/" : "/" + row.locale;
    if (row.path !== home && !row.path.startsWith("/" + row.locale + "/")) continue;
    const url = new URL(row.path, CANONICAL_SITE_URL);
    if (url.origin !== CANONICAL_SITE_URL || url.pathname !== row.path || url.search || url.hash) continue;
    pages.set(row.locale, url.href);
  }
  const page = rows.get(locale);
  const canonical = pages.get(locale);
  if (!page || !canonical) return null;
  const home = (key: ContentLocale, url: string) => url === CANONICAL_SITE_URL + (key === "zh" ? "/" : "/" + key);
  if (page.index && page.equivalent !== false) {
    for (const [key, url] of pages) {
      if (rows.get(key)?.index && rows.get(key)?.equivalent !== false && home(key, url) === home(locale, canonical)) languages[contentLocales[key].tag] = url;
    }
    if (languages.en) languages["x-default"] = languages.en;
  }
  return { ...page, canonical, languages };
}

/** Only link to the exact public object in the current language. */
export function publishedAssessmentLinks(
  locale: ContentLocale,
  editions: readonly PageEdition[],
  legacy: readonly PageEdition[] = [],
) {
  const links = new Map<string, string>();
  for (const [object, path] of Object.entries(assessmentPaths)) {
    const page = resolvePublishedPage(object, locale, editions, legacy);
    if (page?.recommend && page.path === "/" + locale + path) links.set(path, page.path);
  }
  return links;
}
