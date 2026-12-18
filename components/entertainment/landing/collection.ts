import { inline } from "./product";
import type { Theme } from "./registry";

// Membership is explicit. A new catalog or translated entry cannot opt itself in.
export const groups = {
  portrait: [
    "aesthetic-core-test",
    "amazing-digital-circus",
    "aura-color",
    "barbie-character",
    "blue-lock",
    "connection-ideals",
    "dexter",
    "dungeons-dragons-class",
    "game-of-thrones",
    "gilmore-girls",
    "greek-god",
    "harry-potter-character",
    "hazbin-hotel-character-quiz",
    "hogwarts-house-quiz",
    "inkblot-personality-quiz",
    "inner-child-personality-test",
    "jujutsu-kaisen-character",
    "male-archetype-test",
    "moral-dilemma-test",
    "my-hero-academia-character-quiz",
    "my-little-pony-character-quiz",
    "mythical-creature",
    "past-life",
    "philosopher-personality-test",
    "spirit-animal",
    "stranger-things",
    "superpower-test",
    "temperament",
    "twilight-character",
    "what-dog-breed-am-i",
    "what-element-am-i",
    "which-tarot-card-are-you",
    "wojak",
  ],
  scale: [
    "adult-age-preferences",
    "apology-language",
    "character-strengths",
    "communication-style",
    "conflict-styles",
    "freudian-personality",
    "friendship-compatibility",
    "hexaco",
    "humor-style-test",
    "intimacy-values",
    "introvert-extrovert",
    "likable-person-test",
    "love-fight-style",
    "love-personality",
    "morality-6",
    "music-taste-test",
    "optimism-pessimism",
    "people-pleaser",
    "relationship-commitment",
    "relationship-values",
    "response-color",
    "rizz-test",
    "social-battery-test",
    "values",
    "wholesome-partner",
  ],
  practice: [
    "abstract-reasoning",
    "aptitude-test",
    "computer-literacy",
    "english-proficiency",
    "german-proficiency",
    "logical-reasoning",
    "number-series",
    "numerical-reasoning",
    "problem-solving-critical-thinking",
    "situational-judgement",
    "word-skills",
  ],
  dimensions: [
    "attachment-styles",
    "conservatism",
    "love-languages",
    "love-type-16",
    "moral-alignment",
    "parenting-style",
    "relationship-preferences",
  ],
  typing: ["data-entry"],
  character: [
    "anime-character-archetype-test",
    "bleach",
    "chiikawa",
    "cyberpunk-edgerunners",
    "south-park",
    "space-marine-chapter",
  ],
  archetype: [
    "socionics",
    "stupidity-test",
    "color-season",
    "avengers-character",
    "nana-character",
    "bojack-horseman-character-quiz",
    "death-note",
    "hello-kitty",
  ],
  questionnaire: [
    "grammar-test",
    "aphantasia-test",
    "sales-aptitude",
    "maturity-test",
    "egen-teto",
  ],
  calculator: ["natal-chart", "life-path-number"],
  politics: ["8-values-political", "political-coordinates"],
  interactive: ["autobattler-playstyle-quiz", "gta-6-character-quiz"],
} as const;
export type Family = keyof typeof groups;
export type CollectionSlug =
  | (typeof groups)[Family][number]
  | "seven-sins-virtues-test";
const bySlug = new Map<string, Family>();
for (const family of Object.keys(groups) as Family[]) {
  for (const slug of groups[family]) {
    if (bySlug.has(slug))
      throw Error("Duplicate landing registration: " + slug);
    bySlug.set(slug, family);
  }
}
const palette: Record<Family, Theme> = {
  portrait: "plum",
  scale: "garden",
  practice: "midnight",
  dimensions: "ocean",
  typing: "midnight",
  character: "plum",
  archetype: "plum",
  questionnaire: "garden",
  calculator: "lunar",
  politics: "midnight",
  interactive: "ocean",
};
export const expandedLanguages = [
  "es",
  "pt",
  "de",
  "fr",
  "it",
  "id",
  "tr",
  "pl",
  "ja",
  "ko",
  "th",
  "vi",
  "ru",
  "ar",
] as const;
export const baseLanguages = ["zh", "zh-TW", "en"] as const;
export function collectionEntry(slug: string, lang: string) {
  if (slug === "seven-sins-virtues-test") {
    if (!expandedLanguages.some((l) => l === lang)) return;
    return {
      ...inline,
      slug,
      lang,
      theme: "midnight" as const,
      family: "virtues" as const,
    };
  }
  const family = bySlug.get(slug);
  if (!family || !baseLanguages.some((l) => l === lang)) return;
  return { ...inline, slug, lang, theme: palette[family], family };
}
export type Entry = NonNullable<ReturnType<typeof collectionEntry>>;
