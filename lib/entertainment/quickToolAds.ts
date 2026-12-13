// A new inline game needs its own placement review before it can serve ads.
// Keep this independent of directory membership and never infer a /take URL.
export function inlineAdTool(slug: string) {
  switch (slug) {
    case "reaction-time-test": return 0;
    case "cps-test": return 1;
    case "would-you-rather": return 2;
    case "autobattler-playstyle-quiz": return "autobattler";
    default: return undefined;
  }
}
