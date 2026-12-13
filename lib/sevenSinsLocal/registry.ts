export const test = "/tests/explore/seven-sins-virtues-test";
export const slug = "seven-deadly-sins-and-seven-virtues";
export const article = "/articles/" + slug;
export const origin = "https://fermatmind.com";
export const labels = {
  en: "English",
  zh: "简体中文",
  "zh-TW": "繁體中文",
  es: "Español",
  pt: "Português",
  de: "Deutsch",
  fr: "Français",
  it: "Italiano",
  id: "Bahasa Indonesia",
  tr: "Türkçe",
  pl: "Polski",
};
export const languages = [
  "es",
  "pt",
  "de",
  "fr",
  "it",
  "id",
  "tr",
  "pl",
] as const;
export type Lang = (typeof languages)[number];
export const isLang = (l: string): l is Lang => languages.some((v) => v === l);
export const guides = [
  "recognition-reading",
  "resources-reading",
  "desire-boundaries-reading",
  "comparison-reading",
  "rewards-reading",
  "anger-reading",
  "starting-rest-reading",
].map((id) => test + "/results/" + id);
export const objects = [test, ...guides, article];
// A language enters the production list only after its exact CMS revision is verified.
export const reviewedBodies: Record<Lang, string> = {
  es: "20e4f134cff8d188911dfa65697e66e87772f1b52024057d7e92c9eeb918945e",
  pt: "1432a59dfbd3a19a3761b1f53cd5973e70489e7042318308cb7c15ce463174ae",
  de: "e90c2463084a1f7a4938bec117c97fa7fae2ba0f8d0c820fed7d5aae9906335e",
  fr: "7094e37d6792d78f02104e922fb28ce5a1d933726323f2e254762da35d40079a",
  it: "e645122c464f1be57d9e32ad7b1a0660079901e1cbfacfa58053c5197ab91190",
  id: "f7ffb236d01d8ef3059c958a84ff95ee0e87fbe61914e32340854a444e82472e",
  tr: "4cbb52506183a70dae42c600751a8e3b2d29ab4a67edac8764eb4c909f0042e3",
  pl: "77a1d964abc4c380943b6db03340120873d18594a86739b628c6c0dc47a8aace",
};
// Compile-time site identity, never a request header.
type Pins = Partial<Record<Lang, readonly [number, number]>>;
const staging: Pins = {
  es: [417, 974],
  pt: [418, 975],
  de: [419, 976],
  fr: [420, 977],
  it: [421, 978],
  id: [422, 979],
  tr: [423, 980],
  pl: [424, 981],
};
const production: Pins = {
  es: [890, 2674],
  pt: [891, 2675],
  de: [892, 2676],
  fr: [893, 2677],
  it: [894, 2678],
  id: [895, 2679],
  tr: [896, 2680],
  pl: [897, 2681],
};
export function environmentPins(site?: string, api?: string): Pins {
  if (
    site === "https://staging.fermatmind.com" &&
    api === "https://staging-api.fermatmind.com"
  )
    return staging;
  if (site === origin && api === "https://api.fermatmind.com")
    return production;
  return {};
}
export const receipts = environmentPins(
  process.env.NEXT_PUBLIC_SITE_URL,
  process.env.NEXT_PUBLIC_API_URL,
);
export const releasedRevisions: Partial<Record<Lang, number>> =
  Object.fromEntries(
    Object.entries(receipts).map(([lang, pair]) => [lang, pair[1]]),
  );
const released = languages.filter((l) => Number(releasedRevisions[l]) > 0);
export function active(): readonly Lang[] {
  return process.env.NODE_ENV === "development" &&
    process.env.SINS_LOCAL_PREVIEW === "1"
    ? languages
    : released;
}
export function match(path: string, enabled: readonly Lang[] = active()) {
  if (!path.startsWith("/")) return null;
  const lang = path.split("/")[1];
  const suffix = path.slice(lang.length + 1);
  if (
    !isLang(lang) ||
    !enabled.includes(lang) ||
    (!objects.includes(suffix) && suffix !== test + "/take")
  )
    return null;
  return { lang, suffix };
}
export function locations(enabled: readonly Lang[] = active()) {
  return enabled.flatMap((l) => objects.map((s) => "/" + l + s));
}
