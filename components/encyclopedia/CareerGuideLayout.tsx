import type { ReactNode } from "react";
import type { SeedPage } from "@/core-encyclopedia-kb/schemas/entities";
import { readEncyclopedia } from "@/lib/encyclopedia/content";
import { publishedCareerPlanningGuides, type EncyclopediaLocale } from "@/lib/encyclopedia/registry";
import { ResourceGuide } from "@/components/questionnaires/ResourceGuide";

export function careerGuideLayout({ locale, page, navigation, children }: {
  locale: EncyclopediaLocale; page: SeedPage; navigation: ReactNode; children: ReactNode;
}) {
  const [name, evidence, faq, sources] = {
    zh: ["职业指南", "对照与核对步骤", "常见问题", "来源与方法"],
    "zh-TW": ["職涯指南", "對照與核對步驟", "常見問題", "來源與方法"],
    en: ["Career guides", "Comparison and checks", "FAQ", "Sources and methods"],
  }[locale];
  const related = publishedCareerPlanningGuides().flatMap(seed => {
    const href = seed.canonicalPaths[locale];
    const title = readEncyclopedia(locale, href)?.page.title;
    return title && title !== page.title ? [{ href, title }] : [];
  });
  return <ResourceGuide locale={locale} title={page.title} entry={`/${locale}/career/guides`} name={name}
    navigation={navigation} related={related}
    sections={[
      ["evidence", evidence],
      ...page.blocks.map(block => [block.id, block.question] as const),
      ["seed-faq-title", faq], ["seed-sources-title", sources],
    ]}>
    {children}
  </ResourceGuide>;
}
