"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n/locales";
import { contentModule } from "@/components/ui/ContentModule";

export const DeferredCookieBanner = contentModule<{ locale: Locale; traditional?: boolean }>(
  () => import("./CookieBanner").then(module => ({ default: module.CookieBanner }))
);

export function TraditionalHomepageCookieBanner() {
  const pathname = usePathname();
  return pathname === "/zh-TW" || pathname === "/zh-TW/"
    ? <DeferredCookieBanner locale="zh" traditional />
    : null;
}
