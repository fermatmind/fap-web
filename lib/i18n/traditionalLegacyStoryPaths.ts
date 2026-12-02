import { entertainmentReaderPath } from "@/lib/entertainment/playRoutes.mjs";
import { CHANGAN_PORTRAITS, CHANGAN_SLUG } from "@/lib/entertainment/changan";
import members from "./zh-TW/legacy-story-members.generated.json";
import bespokeMembers from "./zh-TW/bespoke-story-members.generated.json";

export const traditionalLegacyStorySlugs = Object.keys(members);
export const traditionalBespokeStorySlugs = Object.keys(bespokeMembers);

const results: Readonly<Record<string, readonly string[]>> = members;
const bespokeResults: Readonly<Record<string, readonly string[]>> = bespokeMembers;

export function hasTraditionalLegacyStory(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(results, slug);
}

export function hasTraditionalBespokeStory(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(bespokeResults, slug);
}

export function traditionalLegacyStoryPath(path: string): boolean {
  if (path === "/tests/play" || path === "/tests/explore") return true;
  const match = /^\/tests\/play\/([a-z0-9-]+)(?:\/(take)|\/results\/([a-z0-9-]+))?$/u.exec(entertainmentReaderPath(path));
  if (match?.[1] === CHANGAN_SLUG) return !match[3] || CHANGAN_PORTRAITS.some(id => id === match[3]);
  if (match && hasTraditionalBespokeStory(match[1])) return !match[3] || bespokeResults[match[1]].includes(match[3]);
  if (!match || !hasTraditionalLegacyStory(match[1])) return false;
  return !match[3] || results[match[1]].includes(match[3]);
}
