import { BILINGUAL_INTEREST_DIRECTORY_CODES, traditionalCombinationCodes } from "./interestDirectoryRoutes";
import { encyclopediaEntry } from "@/lib/encyclopedia/registry";

// The original Traditional reader has these localized release identities. Keep the list
// independent of the full career projection so the HTTP boundary inherits no large payload.
export const traditionalInterestReleaseCodes = [
  "r", "i", "a", "s", "e", "c", "ari", "rc", "rci", "ric", "irc", "ecs", "ce", "ac", "si", ...traditionalCombinationCodes,
] as const;

export function hasReleasedCareerInterestCode(locale: string, code: string) {
  if (!/^[a-z]{1,3}$/.test(code)) return false;
  if (encyclopediaEntry(locale, "/" + locale + "/career/interests/" + code)) return true;
  if (locale === "zh-TW") return traditionalInterestReleaseCodes.some(value => value === code);
  return (locale === "zh" || locale === "en") &&
    [...traditionalInterestReleaseCodes, ...BILINGUAL_INTEREST_DIRECTORY_CODES].some(value => value === code);
}
