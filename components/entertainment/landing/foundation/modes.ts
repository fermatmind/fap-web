// Only these locale / product pairs opt in. The answers and scores belong to the original engine.
export const formats = {
  choice: 4,
  pair: 2,
  image: 4,
  palette: 4,
  practice: 4,
  scale: 6,
  imagery: 0,
  numeric: 12,
  date: 0,
  chart: 0,
  transcription: 0,
  arena: 0,
  reaction: 0,
  tapping: 0,
  party: 0,
  challenge: 0,
  weighted: 0,
} as const;
export type Format = keyof typeof formats;
export const pilots = {
  "aesthetic-core-test": ["choice", 18],
  "love-personality": ["pair", 24],
  "inkblot-personality-quiz": ["image", 10],
  "color-season": ["palette", 16],
  "grammar-test": ["practice", 24],
  "apology-language": ["scale", 20],
  "aphantasia-test": ["imagery", 12],
  conservatism: ["numeric", 12],
  "life-path-number": ["date", 0],
  "natal-chart": ["chart", 0],
  "data-entry": ["transcription", 0],
  "autobattler-playstyle-quiz": ["arena", 18],
  "reaction-time-test": ["reaction", 0],
  "cps-test": ["tapping", 0],
  "8-values-political": ["weighted", 70],
  "gta-6-character-quiz": ["challenge", 12],
  "would-you-rather": ["party", 0],
} as const satisfies Record<string, readonly [Format, number]>;
export function pilot(slug: string, lang: string) {
  if (lang !== "zh" || !Object.prototype.hasOwnProperty.call(pilots, slug)) return;
  const [kind, count] = pilots[slug as keyof typeof pilots];
  return { kind, count, inline: formats[kind] ? 1 : 0, play: false, guides: 0 };
}
