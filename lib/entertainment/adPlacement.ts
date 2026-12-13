import { inlineAdTool } from "./quickToolAds";
import { entertainmentReaderPath } from "./playRoutes.mjs";
import legacy from "./catalog.json";
import native from "@/lib/questionnaires/catalog.json";
import { GLOBAL_HISTORY_ATLAS_SLUGS, GLOBAL_HISTORY_SLUG } from "./global-history/config";
import { ANALYTICS_DISABLED_QUESTIONNAIRE_PATHS } from "@/lib/tracking/privacy";

export const AD_PLACEMENT_SEGMENT = "/ad-placement/";
export const AD_PLACEMENT_HEADER = "x-fermat-entertainment-ad";

const campaignQueryKeys = new Set([
  "utm_source", "utm_medium", "utm_campaign", "utm_id", "utm_content", "utm_term",
  "utm_source_platform", "utm_creative_format", "utm_marketing_tactic",
]);

const privatePaths = new Set<string>(ANALYTICS_DISABLED_QUESTIONNAIRE_PATHS);
const storySlugs = new Set([...legacy.map(({ slug }) => slug), "global-history-quiz", "friendship-quiz"]);
const questionnairePaths = new Set(native
  .filter(({ questionCount }) => questionCount > 0)
  .map(({ slug, collection }) => `/tests/${collection}/${slug}`));
const friendshipPublicResources = ["how-to-play", "questions", "scores"] as const;
const publicResources: Readonly<Record<string, readonly string[]>> = {
  "friendship-quiz": friendshipPublicResources,
  [GLOBAL_HISTORY_SLUG]: GLOBAL_HISTORY_ATLAS_SLUGS,
};
// These take documents collect sensitive answers, demographics, or create a private challenge.
const privateTakeSlugs = new Set(["8-values-political", "friendship-quiz", "mental-age", "political-coordinates"]);

export function entertainmentAdPlacement(pathname: string, query: URLSearchParams) {
  const consentPreview = query.size === 2 && query.get("fc") === "alwaysshow"
    && ["gdpr", "ccpa"].includes(query.get("fctype") ?? "");
  const nonCampaign = [...query.keys()].filter(key => !campaignQueryKeys.has(key));
  if (/^\/zh-TW\/tests\/explore\/?$/.test(pathname) && (!nonCampaign.length || consentPreview)) {
    return { take: false, consentPreview };
  }

  const match = /^\/(?:en|zh|zh-TW)(\/tests\/(play|explore)\/([a-z0-9-]+))(\/[a-z0-9-]+|\/results\/[a-z0-9-]+)?\/?$/.exec(entertainmentReaderPath(pathname));
  if (!match) return null;
  const [, testPath, collection, slug, suffix] = match;
  const take = suffix === "/take";
  const result = suffix?.startsWith("/results/");
  if (suffix && !take && !result && !publicResources[slug]?.includes(suffix.slice(1))) return null;
  if (slug === "friendship-quiz" && result) return null;
  const inline = inlineAdTool(slug) !== undefined;
  if (inline && (suffix || collection !== "play" || !pathname.includes("/tests/explore/"))) return null;
  const isEntertainment = inline || questionnairePaths.has(testPath)
    || (collection === "play" && storySlugs.has(slug))
    || testPath === "/tests/explore/gta-6-character-quiz";
  if (!isEntertainment || slug === "disc" || privatePaths.has(testPath) || (take && privateTakeSlugs.has(slug))) return null;

  const startsQuiz = take && nonCampaign.length === 1 && query.get("start") === "1";
  if (nonCampaign.length > 0 && !startsQuiz && !consentPreview) return null;
  return { take, consentPreview };
}
