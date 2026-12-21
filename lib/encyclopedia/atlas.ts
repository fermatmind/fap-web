import entries from "./atlas.json";
import { CANONICAL_SITE_URL as host } from "@/lib/site";
export const atlas: Record<
  string,
  { group: string; titles: string[]; entry: boolean }
> = entries;
export function addresses(path: string) {
  return {
    "zh-CN": host + "/zh" + path,
    "zh-TW": host + "/zh-TW" + path,
    en: host + "/en" + path,
    "x-default": host + "/en" + path,
  };
}
