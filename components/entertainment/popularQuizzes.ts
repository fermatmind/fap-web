import { copy, language, type L } from "@/components/quickplay/copy";
import tools from "@/lib/entertainment/quickTools.json";

export const homeQuizzes = [
  "seven-sins-virtues-test",
  "tsundere-dere-type",
  "reaction-time-test",
  "cps-test",
  "would-you-rather",
  "friendship-quiz",
  "spirit-animal",
  "mental-age",
  "political-coordinates",
] as const;

import directory from "@/content/ai-suite/directory.json";
import { buildToolPath, isVisionToolSlug } from "@/lib/ai-suite/registry/tools";

export function photoCards(locale: L) {
  const t = language(locale);
  return directory[locale].entries.flatMap(([slug, title, description]) =>
    isVisionToolSlug(slug) ? [{
      slug, title, description, category: "everyday",
      href: buildToolPath(locale, slug),
      meta: t("1 photo · On device · Free", "1 张照片 · 本机分析 · 免费", "1 張照片 · 本機分析 · 免費"),
    }] : [],
  );
}

export const popularQuizzes = [
  ...homeQuizzes,
  "moral-alignment",
  "aura-color",
  "8-values-political",
] as const;

// Inline games live in ToolLinks, outside the questionnaire category counts.
export function quickCards(locale: L) {
  const c = copy(locale);
  const t = language(locale);
  const meta = [
    t("5 rounds · Free", "5 轮 · 免费", "5 回合 · 免費"),
    t("1–60 seconds · Free", "1–60 秒 · 免费", "1–60 秒 · 免費"),
    t("120 questions · Free", "120 题 · 免费", "120 題 · 免費"),
  ];
  return meta.map((label, i) => ({
    slug: tools[i],
    category: "everyday",
    title: c.title[i],
    description: c.description[i],
    href: `/${locale}/tests/explore/${tools[i]}`,
    meta: label,
  }));
}
