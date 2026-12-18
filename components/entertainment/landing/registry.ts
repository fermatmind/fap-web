import {
  inline,
  mentalGuide,
  type SupportingPages,
  type ResultSeo,
} from "./product";
export const batch = "ENT110-20261218";
export const languages = {
  zh: { tag: "zh-CN", dir: "ltr" },
  "zh-TW": { tag: "zh-TW", dir: "ltr" },
  en: { tag: "en", dir: "ltr" },
} as const;
export type Language = keyof typeof languages;
export const themes = {
  midnight: ["#132448", "#ffdb6b", "#fffcf6"],
  garden: ["#113f38", "#ffdc91", "#fffcf6"],
  ocean: ["#222852", "#98eddb", "#f8f9ff"],
  plum: ["#482247", "#ffd290", "#fff7f2"],
  lunar: ["#182146", "#ffdc8d", "#f7f8ff"],
} as const;
export type Theme = keyof typeof themes;
export type EntryKind =
  | "quiz"
  | "challenge"
  | "calculator"
  | "game"
  | "choice"
  | "custom";
export type Definition = ResultSeo &
  SupportingPages & {
    entry: EntryKind;
    theme: keyof typeof themes;
    locales: readonly Language[];
    bundle: string;
  };
const ready = ["zh", "zh-TW", "en"] as const;
// This positive list alone selects local renderers. Inventory membership never publishes a page.
export const pilots = {
  "mental-age": {
    ...inline,
    legacyGuide: mentalGuide,
    entry: "quiz",
    theme: "midnight",
    bundle: "mental",
    locales: ready,
  },
  flower: {
    ...inline,
    entry: "quiz",
    theme: "garden",
    bundle: "flower",
    locales: ready,
  },
  "difficult-person-test": {
    ...inline,
    entry: "quiz",
    theme: "ocean",
    bundle: "difficult",
    locales: ready,
  },
  "friendship-quiz": {
    ...inline,
    entry: "challenge",
    auxiliary: ["questions", "how-to-play", "scores"],
    theme: "plum",
    bundle: "friend",
    locales: ready,
  },
  "moon-phase": {
    ...inline,
    entry: "calculator",
    theme: "lunar",
    bundle: "moon",
    locales: ready,
  },
} as const satisfies Record<string, Definition>;
export type Pilot = keyof typeof pilots;
export type Inventory = {
  slug: string;
  canonicalUrls: Record<string, string>;
}[];
export function register(inventory: Inventory) {
  const map = new Map(inventory.map((p) => [p.slug, p]));
  if (inventory.length !== 110 || map.size !== 110) throw Error(batch);
  const urls = new Set<string>();
  for (const { slug, canonicalUrls } of inventory) {
    for (const lang of ["zh", "zh-TW", "en"]) {
      const url = canonicalUrls[lang];
      if (
        url !== "https://fermatmind.com/" + lang + "/tests/explore/" + slug ||
        urls.has(url)
      )
        throw Error("Canonical drift: " + slug);
      urls.add(url);
    }
  }
  for (const slug of Object.keys(pilots))
    if (!map.has(slug)) throw Error("Unregistered " + slug);
  return map;
}
// Compile once, not during a page request. Only positive, verified destinations become links.
export function resolveGuide(
  locale: string,
  url: string,
  verified: ReadonlySet<string>,
  pruned: ReadonlySet<string>,
) {
  const target = new URL(url, "https://fermatmind.com");
  if (
    target.origin !== "https://fermatmind.com" ||
    !target.pathname.startsWith("/" + locale + "/") ||
    target.search ||
    target.hash
  )
    return;
  const key = target.origin + target.pathname.replace(/\/$/, "");
  if (pruned.has(key) || !verified.has(key)) return;
  return key;
}

export { collectionEntry, groups, expandedLanguages } from "./collection";
