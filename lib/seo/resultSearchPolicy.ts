import lowExposureResults from "./lowExposureResults.json";
import type { Metadata } from "next";

// Reviewed result IDs only. A new profile or locale must not inherit this decision.
const profiles: Record<string, readonly string[]> = {
  "adult-age-preferences": [
    "all-three-tied",
    "older-similar-tie",
    "older-younger-tie",
    "similar-younger-tie"
  ],
  "disc": [
    "tied-d-c",
    "tied-d-i",
    "tied-d-i-c",
    "tied-d-i-s",
    "tied-d-i-s-c",
    "tied-d-s",
    "tied-d-s-c",
    "tied-i-c",
    "tied-i-s",
    "tied-i-s-c",
    "tied-s-c"
  ],
  "egen-teto": [
    "tie"
  ],
  "likable-person-test": [
    "all-five-tied",
    "curiosity-boundaries",
    "follow-through-boundaries",
    "follow-through-curiosity",
    "follow-through-curiosity-boundaries",
    "follow-through-lightness",
    "follow-through-lightness-boundaries",
    "follow-through-lightness-curiosity",
    "follow-through-lightness-curiosity-boundaries",
    "lightness-boundaries",
    "lightness-curiosity",
    "lightness-curiosity-boundaries",
    "warmth-boundaries",
    "warmth-curiosity",
    "warmth-curiosity-boundaries",
    "warmth-follow-through",
    "warmth-follow-through-boundaries",
    "warmth-follow-through-curiosity",
    "warmth-follow-through-curiosity-boundaries",
    "warmth-follow-through-lightness",
    "warmth-follow-through-lightness-boundaries",
    "warmth-follow-through-lightness-curiosity",
    "warmth-lightness",
    "warmth-lightness-boundaries",
    "warmth-lightness-curiosity",
    "warmth-lightness-curiosity-boundaries"
  ],
  "love-personality": [
    "expression-repair-tie",
    "expression-response-repair-tie",
    "expression-response-space-tie",
    "expression-response-tie",
    "expression-space-repair-tie",
    "expression-space-tie",
    "four-directions-tied",
    "response-repair-tie",
    "response-space-repair-tie",
    "response-space-tie",
    "space-repair-tie"
  ],
  "relationship-preferences": [
    "certainty-flexibility-tie",
    "contact-space-tie"
  ],
  "relationship-values": [
    "companionship-autonomy-tie",
    "cooperation-autonomy-tie",
    "cooperation-companionship-autonomy-tie",
    "cooperation-companionship-tie",
    "four-values-tied",
    "rituals-autonomy-tie",
    "rituals-companionship-autonomy-tie",
    "rituals-companionship-tie",
    "rituals-cooperation-autonomy-tie",
    "rituals-cooperation-companionship-tie",
    "rituals-cooperation-tie"
  ],
  "response-color": [
    "tied-blue-green",
    "tied-red-blue",
    "tied-red-blue-green",
    "tied-red-green",
    "tied-red-yellow",
    "tied-red-yellow-blue",
    "tied-red-yellow-blue-green",
    "tied-red-yellow-green",
    "tied-yellow-blue",
    "tied-yellow-blue-green",
    "tied-yellow-green"
  ]
};

const retained = new Set([
  "/en/tests/explore/love-personality/results/expression-response-space-tie",
  "/zh-TW/tests/explore/relationship-values/results/four-values-tied",
  "/zh/tests/explore/adult-age-preferences/results/older-younger-tie"
]);
const resultPaths = new Set<string>();
for (const [slug, ids] of Object.entries(profiles)) {
  for (const id of ids) {
    for (const locale of ["en", "zh", "zh-TW"]) {
      resultPaths.add(`/${locale}/tests/explore/${slug}/results/${id}`);
    }
  }
}

// Frozen 2026-12-14 review. Never infer exclusions from missing data or slug patterns.
const excluded = new Set([...resultPaths].filter(path => !retained.has(path)));
const affectedGroups = new Set<string>();
for (const [slug, locales] of Object.entries(lowExposureResults)) {
  for (const [locale, ids] of Object.entries(locales)) {
    for (const id of ids) {
      const suffix = `/tests/explore/${slug}/results/${id}`;
      excluded.add(`/${locale}${suffix}`);
      affectedGroups.add(suffix);
    }
  }
}

export function isExcludedResult(path: string): boolean {
  return excluded.has(path);
}

export function resultSearchMetadata(path: string, metadata: Metadata): Metadata {
  if (excluded.has(path) || retained.has(path)) {
    return {
      ...metadata,
      ...(excluded.has(path) ? { robots: { index: false, follow: true } } : {}),
      alternates: { ...metadata.alternates, languages: undefined },
    };
  }

  const suffix = path.replace(/^\/(en|zh|zh-TW)(?=\/)/, "");
  if (!affectedGroups.has(suffix) || path === suffix) return metadata;
  // Retain reciprocal links only between surviving translations. Never
  // advertise an excluded English page as the x-default destination.
  const languages = { ...metadata.alternates?.languages };
  if (excluded.has(`/en${suffix}`)) {
    delete languages.en;
    delete languages["x-default"];
  }
  if (excluded.has(`/zh${suffix}`)) delete languages["zh-CN"];
  if (excluded.has(`/zh-TW${suffix}`)) delete languages["zh-TW"];
  const multilingual = Object.keys(languages).filter(key => key !== "x-default").length > 1;
  return {
    ...metadata,
    alternates: { ...metadata.alternates, languages: multilingual ? languages : undefined },
  };
}
