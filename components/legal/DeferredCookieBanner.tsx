"use client";

import { usePathname } from "next/navigation";
import { GLOBAL_HISTORY_SLUG } from "@/lib/entertainment/global-history/config";
import type { Locale } from "@/lib/i18n/locales";
import { contentModule } from "@/components/ui/ContentModule";

export const DeferredCookieBanner = contentModule<{ locale: Locale; traditional?: boolean }>(
  () => import("./CookieBanner").then(module => ({ default: module.CookieBanner }))
);

export function TraditionalAssessmentCookieBanner() {
  const pathname = usePathname() ?? "";
  const entry = /^\/zh-TW\/tests\/(?:explore|play)\/([^/]+)(?:\/|$)/.exec(pathname);
  // Preserve the existing consent and attribution surface of the active history cohort.
  if (!entry || entry[1] === GLOBAL_HISTORY_SLUG) return null;
  return <DeferredCookieBanner locale="zh" traditional />;
}
