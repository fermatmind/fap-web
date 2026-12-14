import type { ReactNode } from "react";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { GuideLayout, GuideLinks } from "./EditorialGuide";

type Props = {
  locale: DisplayLocale;
  title: string;
  summary?: string;
  entry: string;
  name: string;
  category?: string;
  sections: readonly (readonly [string, string])[];
  related?: { href: string; title: string }[];
  navigation?: ReactNode;
  children: ReactNode;
};

export function ResourceGuide({ locale, title, summary, entry, name, category, sections, related, navigation, children }: Props) {
  const labels = {
    en: ["Guide details", "Topic", "Reading time", "Sections", "Guide", "Related guides"],
    zh: ["指南信息", "主题", "阅读", "章节", "分类", "相关指南"],
    "zh-TW": ["指南資訊", "主題", "閱讀", "章節", "分類", "相關指南"],
  }[locale];
  return <GuideLayout
    locale={locale} title={title} summary={summary} entry={entry} quizTitle={name}
    guideLabel={category} labels={labels} navigation={navigation}
    headings={sections.map(([id, text]) => ({ id, text, level: 2 }))}
    related={related && <GuideLinks heading={labels[5]} items={related} />}>
    {children}
  </GuideLayout>;
}
