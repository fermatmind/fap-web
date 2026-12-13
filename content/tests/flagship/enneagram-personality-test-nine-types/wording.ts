import type { DisplayLocale } from "@/lib/i18n/locales";

export function wording(locale: DisplayLocale) {
  return (zh: string, tw: string, en: string) => locale === "en" ? en : locale === "zh-TW" ? tw : zh;
}
