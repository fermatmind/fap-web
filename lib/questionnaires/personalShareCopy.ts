import type { DisplayLocale } from "@/lib/i18n/locales";
import { questionnairePath } from "./paths";

const templates = {
  "gta-6-character-quiz": {
    en: (name: string) => `I got ${name}. Who would you be on my Vice City crew?`,
    zh: (name: string) => `我测出是${name}。来看看你在罪恶都市小队里负责什么。`,
    "zh-TW": (name: string) => `我測到${name}。你在罪惡城市的小隊裡會負責什麼？`,
  },
  "mental-age": {
    en: (age: string) => `My quiz age came out as ${age}. How old do you feel?`,
    zh: (age: string) => `我的趣味心理年龄是${age}岁，你测出来几岁？`,
    "zh-TW": (age: string) => `我的趣味心理年齡是${age}歲，你測出來幾歲？`,
  },
  chiikawa: {
    en: (name: string) => `I got ${name}! Which Chiikawa character are you?`,
    zh: (name: string) => `我测出${name}，你更像吉伊卡哇里的谁？`,
    "zh-TW": (name: string) => `我測到${name}，你最像吉伊卡哇裡的誰？`,
  },
  "cyberpunk-edgerunners": {
    en: (name: string) => `I got ${name}. Who would you be in our Night City crew?`,
    zh: (name: string) => `我测出是${name}，你是夜城小队里的谁？`,
    "zh-TW": (name: string) => `我測到${name}，你是夜城小隊裡的誰？`,
  },
  "moral-alignment": {
    en: (name: string) => `I got ${name}. Which square did you land in?`,
    zh: (name: string) => `我的阵营是${name}。你在九宫格哪一格？`,
    "zh-TW": (name: string) => `我的陣營是${name}。你在九宮格的哪一格？`,
  },
};

export function personalShareCopy(slug: string, locale: DisplayLocale, names: readonly string[], age?: number) {
  if (!Object.prototype.hasOwnProperty.call(templates, slug)) return;
  const result = slug === "mental-age" ? (age === undefined ? "" : String(age)) : names.join(locale === "en" ? " / " : "、");
  if (!result) return;
  return {
    text: templates[slug as keyof typeof templates][locale](result),
    url: `https://fermatmind.com${questionnairePath(locale, slug)}`,
  };
}
