import type { DisplayLocale } from "@/lib/i18n/locales";
import type { ProfileLandingContent } from "../schema";
import { enneagramZh } from "./zh";
import { enneagramTw } from "./zh-TW";
import { enneagramEn } from "./en";

export const enneagramLanding = {
  zh: enneagramZh,
  "zh-TW": enneagramTw,
  en: enneagramEn,
} satisfies Record<DisplayLocale, ProfileLandingContent>;
