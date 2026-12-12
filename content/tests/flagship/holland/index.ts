import { landing as en, chapterText as enText } from "./en";
import { landing as zh, chapterText as zhText } from "./zh";
import { landing as tw, chapterText as twText } from "./zh-TW";

export const hollandLandingContent = { en, zh, "zh-TW": tw } as const;
export const hollandChapterText = { en: enText, zh: zhText, "zh-TW": twText } as const;
