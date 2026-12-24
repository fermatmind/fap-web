import { interestPaths } from "@/lib/career/interestDirectoryRoutes";
import { cognitiveIds, cognitiveSlug } from "@/lib/tests/cognitiveRoutes";
import { publishedJungArchetypes } from "./registry";
import entries from "./atlas.json";
import { CANONICAL_SITE_URL as host } from "@/lib/site";
export const atlas: Record<
  string,
  { group: string; titles: string[]; entry: boolean; format?: string }
> = entries;
export function addresses(path: string) {
  return {
    "zh-CN": host + "/zh" + path,
    "zh-TW": host + "/zh-TW" + path,
    en: host + "/en" + path,
    "x-default": host + "/en" + path,
  };
}

export { interestPaths };
export const jungDetails = new Set([
  ...cognitiveIds.map((id) => "/tests/" + cognitiveSlug + "/results/" + id),
  ...publishedJungArchetypes().map(
    ({ slug }) => "/learn/jung-archetypes/" + slug,
  ),
]);
export function editionFormat(path: string) {
  if (jungDetails.has(path)) return "cognitive";
  if (interestPaths.has(path))
    return path === "/learn/riasec" ? "interests" : "occupation";
  return atlas[path]?.format;
}
