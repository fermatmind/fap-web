import { isLang } from "@/lib/sevenSinsLocal/registry";
import profiles from "./editorialGuides.json";

// Explicit public guide selection. Newly added profiles keep their original layout.
const selected = new Map<string, readonly string[]>(Object.entries(profiles));

export function usesEditorialGuide(locale: string, slug: string, profile: string) {
  if (!selected.get(slug)?.includes(profile)) return false;
  if (locale === "zh-TW" || locale === "zh" || locale === "en") return true;
  return slug === "seven-sins-virtues-test" && isLang(locale);
}

// Public reading surfaces are opt-in. Keep all other profiles on their existing guide.
const readingFamilies: Record<string, { family: string; profiles: readonly string[] }> = {
  disc: { family: "disc", profiles: ["single-c", "single-d", "single-i", "single-s"] },
};

export function publicReadingFamily(slug: string, profile: string) {
  const config = readingFamilies[slug];
  return config?.profiles?.includes(profile) ? config.family : undefined;
}
