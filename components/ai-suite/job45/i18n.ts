import copy from "./copy.json";
export type Language = "zh" | "en" | "zh-TW";
const translations: Record<string, string[]> = copy;
export const translator = (locale: Language) => (text: string) =>
  locale === "zh"
    ? text
    : (translations[text]?.[locale === "en" ? 0 : 1] ?? text);
