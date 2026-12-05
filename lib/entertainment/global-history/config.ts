import type { DisplayLocale } from "@/lib/i18n/locales";
import type { Copy } from "../types";

export const GLOBAL_HISTORY_SLUG = "global-history-quiz";
export const GLOBAL_HISTORY_VERSION = "1.0.0";
export const HISTORY_DATASET_VERSION = "v1.0.0";
export const HISTORY_DATASET_DOI = "10.5281/zenodo.24574554";
export const HISTORY_DATASET_IDENTIFIER = `https://doi.org/${HISTORY_DATASET_DOI}`;
export const HISTORY_DATASET_LICENSE = "https://creativecommons.org/licenses/by/4.0/";
export const GLOBAL_HISTORY_UPDATED = "2026-11-06";
export const GLOBAL_HISTORY_PORTRAITS_UPDATED = "2026-11-22";
export const GLOBAL_HISTORY_MINUTES = 4;
export const GLOBAL_HISTORY_QUESTION_COUNT = 12;

export const globalHistoryEntryTitle = {
  en: "Which Historical Figure Are You? Free Personality Quiz",
  zh: "历史人物性格测试：你最像哪位历史人物？",
  "zh-TW": "歷史人物性格測驗：你最像哪個歷史人物？",
} satisfies Record<DisplayLocale, string>;

export const globalHistoryEntryDescription = {
  en: (count: number) => `Take a free 12-question historical figure personality quiz. Find your closest match among ${count} figures and save an illustrated portrait card. No sign-up.`,
  zh: (count: number) => `免费历史人物性格测试。做 12 道情境题，从 ${count} 位人物中找到最像你的历史原型，查看六种做事偏好并保存插画人物卡。无需注册。`,
  "zh-TW": (count: number) => `免費歷史人物性格測驗。做 12 道情境題，從 ${count} 位人物中找到做事最像你的那位，看看六種做事偏好，並儲存插畫圖卡。免註冊。`,
} satisfies Record<DisplayLocale, (count: number) => string>;

export const globalHistoryEntryAnchor = {
  en: "Historical Figure Personality Quiz",
  zh: "历史人物性格测试",
  "zh-TW": "歷史人物性格測驗",
} satisfies Record<DisplayLocale, string>;

export const globalHistoryEntryAction = {
  en: "Take the Historical Figure Personality Quiz",
  zh: "做一次历史人物性格测试",
  "zh-TW": "做一次歷史人物性格測驗",
} satisfies Record<DisplayLocale, string>;

export const globalHistoryTitle: Copy = {
  zh: "你的性格最像哪位历史人物？全球卷",
  en: "Which Historical Figure Are You Most Like? World Edition",
};
export const globalHistoryDescription: Copy = {
  zh: "一座历史展馆即将开门。做十二次情境选择，看看哪位历史人物的故事最贴近你的做事方式，带走一张原创插画人物卡。",
  en: "A history exhibition is about to open. Make twelve choices, meet the figure whose story is closest to how you approach them, and take home an illustrated portrait card.",
};
export const globalHistoryMethod: Copy = {
  zh: "十二次选择记录你在六个方面的做法。我们将它们与为每位人物单独编写的故事画像比较，选出整体最接近的一位。同分时优先选吻合维度更多的人物，再按固定编号决定。画像是对历史经历和作品的编辑演绎，结果仅供娱乐。",
  en: "Twelve choices describe your approach in six areas. We compare it with a story profile written for each figure and pick the closest overall. Ties favor more exact matches across the six areas, then a fixed identifier. Profiles are editorial interpretations of historical lives and work. The result is for fun.",
};

export const GLOBAL_HISTORY_PATH = `/tests/explore/${GLOBAL_HISTORY_SLUG}`;
export const globalHistoryPath = (locale: DisplayLocale) => `/${locale}${GLOBAL_HISTORY_PATH}`;
export const GLOBAL_HISTORY_ATLAS_SLUGS = ["personality-atlas", "cox-1926"] as const;
export const historyAtlasDownloads = {
  "cox-1926": "/datasets/cox-1926-tables-12a-12b",
  "personality-atlas": "/datasets/fermatmind-history-personality-atlas",
} as const;

export const globalHistoryAtlasPath = (locale: DisplayLocale, atlas: (typeof GLOBAL_HISTORY_ATLAS_SLUGS)[number]) =>
  `${globalHistoryPath(locale)}/${atlas}`;

export const globalHistoryResultPath = (locale: DisplayLocale, id: string) => `${globalHistoryPath(locale)}/results/${id}`;
export const globalHistoryPortraitPath = (id: string) => `/images/global-history/${id}.jpg`;
export const globalHistoryImagePath = (locale: DisplayLocale, id: string) =>
  `/og/fun/${GLOBAL_HISTORY_SLUG}?locale=${locale}&portrait=${id}&v=${GLOBAL_HISTORY_VERSION}`;
export const globalHistoryPosterPath = (locale: DisplayLocale, id: string) =>
  `/og/fun/${GLOBAL_HISTORY_SLUG}?locale=${locale}&portrait=${id}&v=3&format=poster`;
export const globalHistoryFilename = (locale: DisplayLocale, id: string) => `fermatmind-history-${id}-${locale}.png`;
