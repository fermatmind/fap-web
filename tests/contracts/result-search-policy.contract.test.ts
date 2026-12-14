import { expect, it } from "vitest";
import catalog from "@/lib/questionnaires/catalog.json";
import { buildCompletePublicSitemapEntries, buildPublicSitemapEntries } from "@/lib/seo/publicSitemap";
import { isExcludedResult, resultSearchMetadata } from "@/lib/seo/resultSearchPolicy";

it("removes only the 228 approved results, including backend duplicates, with three single-language exceptions", () => {
  const keep = new Set([
    "/en/tests/explore/love-personality/results/expression-response-space-tie",
    "/zh/tests/explore/adult-age-preferences/results/older-younger-tie",
    "/zh-TW/tests/explore/relationship-values/results/four-values-tied",
  ]);
  const paths = catalog.flatMap(({slug, resultSlugs}) => resultSlugs.flatMap(id =>
    ["en", "zh", "zh-TW"].map(locale => `/${locale}/tests/explore/${slug}/results/${id}`)));
  const excluded = paths.filter(isExcludedResult);
  expect(excluded).toHaveLength(228);
  const items = [...excluded, ...keep].map(path => ({loc: "https://fermatmind.com" + path}));
  const entries = buildCompletePublicSitemapEntries(buildPublicSitemapEntries({items}));
  const urls = new Set(entries.flatMap(e => [e.loc, ...Object.values(e.alternates ?? {})]).map(url => new URL(url).pathname));
  for (const path of [...excluded, ...keep]) {
    const canonical = "https://fermatmind.com" + path;
    const metadata = resultSearchMetadata(path, {
      robots: { index: true, follow: true }, alternates: { canonical, languages: { en: canonical } },
    });
    expect(metadata.robots).toEqual({index: keep.has(path), follow: true});
    expect(metadata.alternates?.canonical).toBe(canonical);
    expect(metadata.alternates?.languages).toBeUndefined();
    expect(urls.has(path)).toBe(keep.has(path));
    expect(isExcludedResult(path.split("/results/")[0])).toBe(false);
  }
});
