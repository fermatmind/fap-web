import { writeBrowserCookie } from "@/lib/browser/storage";
import type { Locale } from "@/lib/i18n/locales";
import { LOCALE_COOKIE_NAME } from "@/lib/i18n/localeNegotiation";

export function persistLocalePreferenceCookie(locale: Locale) {
  const oneYear = 60 * 60 * 24 * 365;
  writeBrowserCookie(`${LOCALE_COOKIE_NAME}=${locale}; Path=/; Max-Age=${oneYear}; SameSite=Lax`);
}
