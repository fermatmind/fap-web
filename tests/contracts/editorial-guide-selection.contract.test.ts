import { describe, expect, it } from "vitest";
import { usesEditorialGuide } from "@/lib/questionnaires/editorialGuides";
import profiles from "@/lib/questionnaires/editorialGuides.json";
import catalog from "@/lib/questionnaires/catalog.json";

describe("public guide editorial layout", () => {
  it("limits the layout to the selected public profiles in English and simplified Chinese", () => {
    const pages = new Set<string>();
    for (const [slug, ids] of Object.entries(profiles)) {
      const quiz = catalog.find(item => item.slug === slug);
      expect(quiz, slug).toBeDefined();
      for (const id of ids) {
        expect(quiz?.resultSlugs, slug).toContain(id);
        for (const locale of ["en", "zh"]) {
          expect(usesEditorialGuide(locale, slug, id)).toBe(true);
          pages.add(`/${locale}/tests/explore/${slug}/results/${id}`);
        }
        expect(usesEditorialGuide("zh-TW", slug, id)).toBe(false);
      }
    }
    expect(Object.keys(profiles)).toHaveLength(118);
    expect(pages.size).toBe(1574);
  });

  it("keeps new profiles, other locales and special layouts outside the selection", () => {
    expect(usesEditorialGuide("en", "disc", "future-profile")).toBe(false);
    expect(usesEditorialGuide("ar", "seven-sins-virtues-test", "recognition-reading")).toBe(false);
    expect(usesEditorialGuide("zh-TW", "moon-phase", "first-quarter")).toBe(false);
    expect(usesEditorialGuide("en", "global-history-quiz", "ada-lovelace")).toBe(false);
  });
});
