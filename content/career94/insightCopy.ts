import english from "./insight-profile-cards.en.json";
import traditional from "./insight-profile-cards.zh-TW.json";
import contextualCopy from "./insight-context-cards.localized.json";
import { getProfileInsights, type Career94Insight } from "./insights.zh-CN";
import type { Career94ReportLocale } from "./report-copy";

type InsightCopy = { title: string; body: readonly string[] };
const localizedProfiles: Record<"en" | "zh-TW", Partial<Record<string, readonly InsightCopy[]>>> = { en: english, "zh-TW": traditional };
const localizedContext: Record<"en" | "zh-TW", Partial<Record<string, InsightCopy>>> = contextualCopy;

export const insightChapterTitle = {
  zh: "容易看错的职业信号",
  "zh-TW": "容易看錯的職涯訊號",
  en: "Career Signals That Are Easy to Misread",
} as const;

export function hasLocalizedInsightProfile(locale: Career94ReportLocale, id: string) {
  return locale === "zh" || Object.prototype.hasOwnProperty.call(localizedProfiles[locale], id);
}

export function getLocalizedProfileInsights(locale: Career94ReportLocale, id: string): readonly InsightCopy[] {
  const cards = locale === "zh" ? getProfileInsights(id) : localizedProfiles[locale][id];
  if (!cards || cards.length !== 3) throw new Error(`Missing Career94 insight profile: ${locale}/${id}`);
  return cards;
}

export function getLocalizedContextInsight(locale: Career94ReportLocale, source: Career94Insight): InsightCopy {
  const card = locale === "zh" ? source : localizedContext[locale][source.id];
  if (!card) throw new Error(`Missing Career94 contextual insight: ${locale}/${source.id}`);
  return card;
}
