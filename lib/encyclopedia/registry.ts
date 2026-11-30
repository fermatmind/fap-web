import manifest from "@/core-encyclopedia-kb/manifest.json";
import redirects from "@/core-encyclopedia-kb/redirects/jung-legacy-301-gate.json";

export const encyclopediaLocales = ["zh", "zh-TW", "en"] as const;
export type EncyclopediaLocale = (typeof encyclopediaLocales)[number];
export const isEncyclopediaLocale = (s: string): s is EncyclopediaLocale =>
  encyclopediaLocales.some(locale => locale === s);

export function encyclopediaEntry(locale: string, path: string) {
  if (!isEncyclopediaLocale(locale)) return;
  return manifest.entries.find(entry => entry.status === "published" && entry.canonicalPaths[locale] === path);
}

export function encyclopediaAlternates(entry: (typeof manifest.entries)[number]) {
  return {
    "zh-CN": entry.canonicalPaths.zh,
    "zh-TW": entry.canonicalPaths["zh-TW"],
    en: entry.canonicalPaths.en,
    "x-default": entry.canonicalPaths.en,
  };
}

export function jungLegacyRedirect(pathname: string) {
  return redirects.find(row => row.source === pathname.replace(/\/$/, ""));
}

export function publishedJungArchetypes() {
  return manifest.entries.filter(entry =>
    entry.family === "jung-archetypes" && entry.term === "term" && entry.status === "published",
  );
}

export function publishedCareerPlanningGuides() {
  return manifest.entries.filter(entry =>
    entry.family === "career-planning" && entry.status === "published",
  );
}
