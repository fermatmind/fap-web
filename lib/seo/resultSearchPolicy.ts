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

export function isExcludedResult(path: string): boolean {
  return resultPaths.has(path) && !retained.has(path);
}

export function resultSearchMetadata(path: string, metadata: Metadata): Metadata {
  if (!resultPaths.has(path)) return metadata;
  // The three retained pages have no other indexed language peer.
  return {
    ...metadata,
    ...(isExcludedResult(path) ? { robots: { index: false, follow: true } } : {}),
    alternates: { ...metadata.alternates, languages: undefined },
  };
}
