import type { DisplayLocale, Locale } from "@/lib/i18n/locales";

/** Resolve presentation independently of the question bank and analytics locale. */
export function questionnaireDisplayLocale(sourceLocale: Locale, traditional: boolean): DisplayLocale {
  return traditional && sourceLocale === "zh" ? "zh-TW" : sourceLocale;
}

export function questionnaireSourceLocale(displayLocale: DisplayLocale): Locale {
  return displayLocale === "zh-TW" ? "zh" : displayLocale;
}
