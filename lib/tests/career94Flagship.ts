import { career94EnFlagship } from "@/content/tests/flagship/career94/en";
import { career94ZhFlagship } from "@/content/tests/flagship/career94/zh";
import { career94TwFlagship } from "@/content/tests/flagship/career94/zh-TW";
import type { Career94FlagshipContent } from "@/content/tests/flagship/schema";
import type { DisplayLocale } from "@/lib/i18n/locales";

export const career94FlagshipContent: Record<DisplayLocale, Career94FlagshipContent> = {
  en: career94EnFlagship,
  zh: career94ZhFlagship,
  "zh-TW": career94TwFlagship,
};
