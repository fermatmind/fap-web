import questionnaires from "@/lib/questionnaires/catalog.json";
import stories from "@/lib/entertainment/catalog.json";
import games from "@/lib/entertainment/quickTools.json";
import { languages } from "@/lib/sevenSinsLocal/registry";
const native = new Set(questionnaires.map((q) => q.slug));
const story = new Set(stories.map((q) => q.slug));
export function resolveSource(slug: string, lang: string) {
  if (slug === "seven-sins-virtues-test")
    return languages.some((l) => l === lang) ? "localized" : undefined;
  if (
    !["zh", "zh-TW", "en"].includes(lang) ||
    ["career-match", "disc"].includes(slug)
  )
    return;
  if (slug === "mental-age") return "classic";
  if (slug === "8-values-political") return "values";
  if (native.has(slug)) return "questionnaire";
  if (story.has(slug)) return "story";
  if (games.includes(slug)) return "game";
  if (
    ["friendship-quiz", "global-history-quiz", "gta-6-character-quiz"].includes(
      slug,
    )
  )
    return "special";
}
