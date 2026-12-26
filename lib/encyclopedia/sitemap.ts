import { atlas, addresses } from "./atlas";
import manifest from "@/core-encyclopedia-kb/manifest.json";
import { CANONICAL_SITE_URL } from "@/lib/site";
import { encyclopediaAlternates, encyclopediaLocales } from "./registry";

// The atlas was published independently of the older KB manifest (a1f2b3a9a).
const atlasPublished = "2026-12-21";
// The shared edition reader and its content shipped with #2432/#2433.
const editionPublished = "2026-12-25";

function absoluteAlternates(entry: (typeof manifest.entries)[number]) {
  return Object.fromEntries(Object.entries(encyclopediaAlternates(entry)).map(([lang, path]) => [
    lang, CANONICAL_SITE_URL + path,
  ]));
}

export function enneagramEncyclopediaSitemapAlternates() {
  return manifest.entries.filter(entry => entry.family === "enneagram" && entry.status === "published" &&
    entry.wave !== "phase-0").map(absoluteAlternates);
}

export function encyclopediaSitemapEntries(upstreamDates?: ReadonlyMap<string, string | undefined>) {
  return manifest.entries.filter(entry => entry.status === "published" && (
    entry.path.startsWith("/learn/") || entry.id === "sia" ||
    (entry.family === "riasec" && /^[riaec]$/.test(entry.id))
  )).flatMap(entry => {
    const alternates = absoluteAlternates(entry);
    return encyclopediaLocales.map(locale => ({
      loc: CANONICAL_SITE_URL + entry.canonicalPaths[locale], lastmod: manifest.modified, alternates,
    }));
  }).concat(Object.keys(atlas).flatMap(path => encyclopediaLocales.map(locale => {
    const loc = CANONICAL_SITE_URL + "/" + locale + path;
    const published = atlas[path].format ? editionPublished : atlasPublished;
    const upstream = upstreamDates?.get(loc);
    const lastmod = upstream && Date.parse(upstream) > Date.parse(published) ? upstream : published;
    return { loc, lastmod, alternates: addresses(path) };
  })));
}

export function learnSitemapEntries() {
  return encyclopediaSitemapEntries().filter(entry => new URL(entry.loc).pathname.includes("/learn/"))
    .sort((left, right) => left.loc.localeCompare(right.loc));
}
