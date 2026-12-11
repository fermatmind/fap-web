import { career94ZhFlagship } from "@/content/tests/flagship/career94/zh";
import type { Career94FlagshipContent } from "@/content/tests/flagship/schema";
import type { DisplayLocale } from "@/lib/i18n/locales";

export const career94FlagshipContent: Partial<Record<DisplayLocale, Career94FlagshipContent>> = { zh: career94ZhFlagship };
