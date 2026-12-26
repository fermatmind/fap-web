export const SUPPORTED_LOCALES = ["en", "zh"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "zh";

export function isSupportedLocale(value: string | null | undefined): value is Locale {
  return Boolean(value && SUPPORTED_LOCALES.includes(value as Locale));
}

export function getLocaleFromPathname(pathname: string): Locale {
  const segment = pathname.split("/").filter(Boolean)[0];
  return isSupportedLocale(segment) ? segment : DEFAULT_LOCALE;
}

export function normalizeLocale(value: string | null | undefined): Locale {
  if (!value) return DEFAULT_LOCALE;
  const normalized = value.trim().toLowerCase();
  if (normalized.startsWith("zh")) return "zh";
  return "en";
}

export function stripLocalePrefix(pathname: string): string {
  const segment = pathname.split("/").filter(Boolean)[0];
  if (!isSupportedLocale(segment)) return pathname;

  const stripped = pathname.replace(new RegExp(`^/${segment}`), "");
  return stripped.length ? stripped : "/";
}

export function localizedPath(path: string, locale: Locale): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === "zh" && normalized === "/") return "/";
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

export function toggleLocalePath(pathname: string, targetLocale: Locale): string {
  return localizedPath(stripLocalePrefix(pathname), targetLocale);
}

export function toApiLocale(value: string | null | undefined): "en" | "zh-CN" {
  return normalizeLocale(value) === "zh" ? "zh-CN" : "en";
}

/** Display coverage is broader than the backend-owned assessment/CMS locale set. */
export const DISPLAY_LOCALES = ["en", "zh", "zh-TW"] as const;
export type DisplayLocale = (typeof DISPLAY_LOCALES)[number];
// Keep language names in their own language, independent of the current page.
export const LANGUAGE_MENU_LABELS = {
  zh: "简体中文",
  en: "English",
  "zh-TW": "繁體中文",
} satisfies Record<DisplayLocale, string>;

export const LANGUAGE_MENU_ORDER = ["zh", "en", "zh-TW"] as const;

export function normalizeDisplayLocale(value: string | null | undefined): DisplayLocale | null {
  const normalized = value?.trim().toLowerCase();
  if (normalized === "zh-tw") return "zh-TW";
  if (normalized === "zh" || normalized === "zh-cn") return "zh";
  if (normalized === "en") return "en";
  return null;
}

/** A partial display locale must never silently acquire a backend form/report locale. */
export function apiLocaleForDisplay(value: DisplayLocale): "en" | "zh-CN" | null {
  return value === "zh-TW" ? null : value === "zh" ? "zh-CN" : "en";
}

// Registration describes content. Only a published page can enable a route.
export const contentLocales = {
  zh: { tag: "zh-CN", name: LANGUAGE_MENU_LABELS.zh, script: "Hans" },
  "zh-TW": { tag: "zh-TW", name: LANGUAGE_MENU_LABELS["zh-TW"], script: "Hant" },
  en: { tag: "en", name: LANGUAGE_MENU_LABELS.en, script: "Latn" },
  es: { tag: "es", name: "Español", script: "Latn" },
  pt: { tag: "pt-BR", name: "Português do Brasil", script: "Latn" },
  fr: { tag: "fr", name: "Français", script: "Latn" },
  de: { tag: "de", name: "Deutsch", script: "Latn" },
  ja: { tag: "ja", name: "日本語", script: "Jpan" },
  ko: { tag: "ko", name: "한국어", script: "Kore" },
  it: { tag: "it", name: "Italiano", script: "Latn" },
  nl: { tag: "nl", name: "Nederlands", script: "Latn" },
  pl: { tag: "pl", name: "Polski", script: "Latn" },
  tr: { tag: "tr", name: "Türkçe", script: "Latn" },
  id: { tag: "id", name: "Bahasa Indonesia", script: "Latn" },
  ar: { tag: "ar", name: "العربية", script: "Arab" },
  fa: { tag: "fa", name: "فارسی", script: "Arab" },
  ur: { tag: "ur", name: "اردو", script: "Arab" },
  hi: { tag: "hi", name: "हिन्दी", script: "Deva" },
  bn: { tag: "bn", name: "বাংলা", script: "Beng" },
  mr: { tag: "mr", name: "मराठी", script: "Deva" },
  ta: { tag: "ta", name: "தமிழ்", script: "Taml" },
  ru: { tag: "ru", name: "Русский", script: "Cyrl" },
  vi: { tag: "vi", name: "Tiếng Việt", script: "Latn" },
  th: { tag: "th", name: "ไทย", script: "Thai" },
  tl: { tag: "tl", name: "Tagalog", script: "Latn" },
} as const;

export type ContentLocale = keyof typeof contentLocales;

export function contentLocale(value: string): ContentLocale | null {
  const normalized = value.trim().replaceAll("_", "-").toLowerCase();
  if (/^(?:fil|tl)(?:-ph)?$/.test(normalized)) return "tl";
  if (/^zh-(hant(-[a-z]{2})?|hk|mo)$/.test(normalized)) return "zh-TW";
  if (/^zh-(hans(-[a-z]{2})?|sg)$/.test(normalized)) return "zh";
  for (const key of Object.keys(contentLocales) as ContentLocale[]) {
    if (key.toLowerCase() === normalized || contentLocales[key].tag.toLowerCase() === normalized) return key;
  }
  return null;
}
