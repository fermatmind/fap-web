import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { DiscChoice, DiscChoiceEn, DiscChoiceTw } from "@/components/tests/master/DiscChoice";
import { EqChoice, EqChoiceEn, EqChoiceTw } from "@/components/tests/master/EqChoice";
import { wave2ComparisonSpecs } from "@/lib/career/modularComparisons/wave2";
import { wave3Wave4ComparisonSpecs } from "@/lib/career/modularComparisons/wave3-wave4";
import { readEncyclopedia } from "@/lib/encyclopedia/content";

it.each([
  ["zh", DiscChoice, EqChoice],
  ["zh-TW", DiscChoiceTw, EqChoiceTw],
  ["en", DiscChoiceEn, EqChoiceEn],
] as const)("links each comparison chapter to its own %s guide", (locale, Disc, Eq) => {
  for (const [slug, Chapter] of [["disc", Disc], ["eq", Eq]] as const) {
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(<Chapter />), "text/html");
    const links = doc.querySelectorAll(`a[href="/${locale}/learn/${slug}"]`);
    expect(links).toHaveLength(1);
    expect(links[0].textContent?.trim().length).toBeGreaterThan(5);
  }
  const guide = readEncyclopedia(locale, `/${locale}/learn/career-planning/work-style-conditions-field-guide`);
  expect(guide?.page.intro).toBeTruthy();
  expect(JSON.stringify(guide?.page)).not.toContain("Career94");
});

it("keeps internal form names out of public comparison cards and respects each locale", () => {
  const seen = new Set<string>();
  const labels = {
    zh: "做职业规划与工作方式测试",
    "zh-TW": "做職涯規劃與工作方式測驗",
    en: "Take the career and work style test",
  };
  for (const spec of [...wave2ComparisonSpecs, ...wave3Wave4ComparisonSpecs]) {
    for (const card of spec.tools.cards) {
      if (!card.href.endsWith("/tests/career-planning-and-work-style-test")) continue;
      const key = spec.locale + "/" + spec.pairId;

      expect([card.badge, card.meta, card.title, card.description, card.purposeHint, card.ctaLabel].join(" "), key)
        .not.toContain("Career94");
      if (card.ctaLabel === labels[spec.locale]) {
        expect(card.href, key).toBe(`/${spec.locale}/tests/career-planning-and-work-style-test`);
        seen.add(key);
      }
    }
  }
  expect(seen.size).toBeGreaterThanOrEqual(88);
});
