import { isLang } from "@/lib/sevenSinsLocal/registry";
import profiles from "./editorialGuides.json";

// Explicit public guide selection. Newly added profiles keep their original layout.
const selected = new Map<string, readonly string[]>(Object.entries(profiles));

// These Traditional Chinese guides retain their dedicated illustrations and layouts.
const dedicatedTraditional = new Set([
  "aura-color", "bleach", "chiikawa", "color-season", "cyberpunk-edgerunners",
  "moon-phase", "philosopher-personality-test", "space-marine-chapter",
]);

export function usesEditorialGuide(locale: string, slug: string, profile: string) {
  if (!selected.get(slug)?.includes(profile)) return false;
  if (locale === "zh-TW") return !dedicatedTraditional.has(slug);
  if (locale === "zh" || locale === "en") return true;
  return slug === "seven-sins-virtues-test" && isLang(locale);
}
