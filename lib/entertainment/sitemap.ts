import { ALL_AI_SUITE_SLUGS, buildToolPath } from "@/lib/ai-suite/registry/tools";
import { isExcludedResult } from "@/lib/seo/resultSearchPolicy";
import { traditionalSearchEquivalent } from "@/lib/seo/traditionalSearchMetadata";
import { TRADITIONAL_PUBLIC_PATHS } from "@/lib/i18n/traditionalRoutes";
import { entertainmentSearchEntries, traditionalEntertainmentSearchCandidates } from "./searchEntries";
import { CANONICAL_SITE_URL } from "@/lib/site";
import type { PublicSitemapEntry } from "@/lib/seo/publicSitemap";

export function appendFunSitemapEntries(entries: PublicSitemapEntry[]): PublicSitemapEntry[] {
  const result = new Map(entries.map(entry => [entry.loc, entry]));
  for (const locale of ["en", "zh"] as const) {
    for (const slug of ALL_AI_SUITE_SLUGS) {
      const loc = CANONICAL_SITE_URL + buildToolPath(locale, slug);
      if (!result.has(loc)) result.set(loc, { loc });
    }
  }
  for (const { path, lastmod } of entertainmentSearchEntries()) {
    for (const locale of ["en", "zh"]) {
      if (isExcludedResult(`/${locale}${path}`)) continue;
      const loc = `${CANONICAL_SITE_URL}/${locale}${path}`;
      result.set(loc, { loc, lastmod });
    }
  }
  for (const path of TRADITIONAL_PUBLIC_PATHS) {
    const loc = `${CANONICAL_SITE_URL}/zh-TW${path}`;
    if (!path.startsWith("/tests/") || !result.has(loc)) result.set(loc, { loc });
  }
  return [...result.values()].sort((a, b) => a.loc.localeCompare(b.loc));
}


export function appendTraditionalEntertainmentSitemapEntries(entries: PublicSitemapEntry[]): PublicSitemapEntry[] {
  const result = new Map(entries.map(entry => [entry.loc, entry]));
  for (const { path, lastmod } of traditionalEntertainmentSearchCandidates) {
    const traditionalPath = traditionalSearchEquivalent(`/zh-TW${path}`);
    if (traditionalPath && !isExcludedResult(traditionalPath)) {
      const loc = `${CANONICAL_SITE_URL}${traditionalPath}`;
      result.set(loc, { loc, lastmod });
    }
  }
  return [...result.values()].sort((a, b) => a.loc.localeCompare(b.loc));
}
