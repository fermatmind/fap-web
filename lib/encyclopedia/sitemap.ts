import manifest from "@/core-encyclopedia-kb/manifest.json";
import { CANONICAL_SITE_URL } from "@/lib/site";
import { encyclopediaAlternates, encyclopediaLocales } from "./registry";

export function encyclopediaSitemapEntries() {
  return manifest.entries.filter(entry => entry.status === "published" && (
    entry.path.startsWith("/learn/") || entry.id === "sia" ||
    (entry.family === "riasec" && /^[riaec]$/.test(entry.id))
  )).flatMap(entry => {
    const alternates = Object.fromEntries(Object.entries(encyclopediaAlternates(entry)).map(([lang, path]) => [
      lang, CANONICAL_SITE_URL + path,
    ]));
    return encyclopediaLocales.map(locale => ({
      loc: CANONICAL_SITE_URL + entry.canonicalPaths[locale], lastmod: manifest.modified, alternates,
    }));
  });
}

export function learnSitemapEntries() {
  return encyclopediaSitemapEntries().filter(entry => new URL(entry.loc).pathname.includes("/learn/"))
    .sort((left, right) => left.loc.localeCompare(right.loc));
}
