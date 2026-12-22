import { globalHistoryPortraitPath } from "@/lib/entertainment/global-history/config";
import { getMbtiResultPortrait } from "@/lib/mbti/resultPortrait";

// Keep the original asset resolvers. Names are already rendered next to
// these portraits, so their accessible description is intentionally empty.
export const landingPortraits = {
  history: { src: globalHistoryPortraitPath, alt: "" },
  mbti: { src: (code: string) => getMbtiResultPortrait(code)!, alt: "" },
};
