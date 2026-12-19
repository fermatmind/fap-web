// Content never grants release. The owner opts in a reviewed locale/slug.
// The same build-time value must reach both the landing and the client runner.
const approved = new Set<string>([
  "zh/8-values-political",
  "zh/aesthetic-core-test",
  "zh/aphantasia-test",
  "zh/apology-language",
  "zh/autobattler-playstyle-quiz",
  "zh/caliper-style-assessment-test",
  "zh/changan-history-quiz",
  "zh/color-season",
  "zh/conservatism",
  "zh/cps-test",
  "zh/data-entry",
  "zh/dream-train",
  "zh/friendship-quiz",
  "zh/global-history-quiz",
  "zh/grammar-test",
  "zh/gta-6-character-quiz",
  "zh/inkblot-personality-quiz",
  "zh/life-path-number",
  "zh/love-personality",
  "zh/moon-phase",
  "zh/nakshatra-spica-reference",
  "zh/natal-chart",
  "zh/nine-star-ki",
  "zh/patronus-quiz",
  "zh/political-coordinates",
  "zh/reaction-time-test",
  "zh/rice-purity-test",
  "zh/sbti-test",
  "zh/soldier-poet-king-quiz",
  "zh/ten-key-test",
  "zh/typing-speed",
  "zh/weekend-pace",
  "zh/would-you-rather",
]);
export function admitted(slug: string, lang: string) {
  return process.env.NEXT_PUBLIC_ENT_ACTIVITY_PREVIEW === "1" ||
    approved.has(lang + "/" + slug);
}
