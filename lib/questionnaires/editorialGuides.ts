import { isLang } from "@/lib/sevenSinsLocal/registry";
import profiles from "./editorialGuides.json";

// Explicit public guide selection. Newly added profiles keep their original layout.
const selected = new Map<string, readonly string[]>(Object.entries(profiles));

export function usesEditorialGuide(locale: string, slug: string, profile: string) {
  if (!selected.get(slug)?.includes(profile)) return false;
  if (locale === "zh-TW" || locale === "zh" || locale === "en") return true;
  return slug === "seven-sins-virtues-test" && isLang(locale);
}
