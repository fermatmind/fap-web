import { describe, expect, it } from "vitest";
import { publicReadingFamily, usesEditorialGuide } from "@/lib/questionnaires/editorialGuides";
import profiles from "@/lib/questionnaires/editorialGuides.json";
import { languages } from "@/lib/sevenSinsLocal/registry";
import catalog from "@/lib/questionnaires/catalog.json";

describe("public guide editorial layout", () => {
  it("limits the layout to the selected public profiles in the approved languages", () => {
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
        for (const locale of ["zh-TW", ...languages]) {
          if (usesEditorialGuide(locale, slug, id)) pages.add(`/${locale}/tests/explore/${slug}/results/${id}`);
        }
      }
    }
    expect(Object.keys(profiles)).toHaveLength(123);
    expect(pages.size).toBe(2639);
    expect([...pages].filter(path => path.startsWith("/zh-TW/"))).toHaveLength(847);
    expect([...pages].filter(path => path.includes("/seven-sins-virtues-test/"))).toHaveLength(119);
  });

  it("keeps new profiles, other locales and special layouts outside the selection", () => {
    expect(usesEditorialGuide("en", "disc", "future-profile")).toBe(false);
    expect(usesEditorialGuide("xx", "seven-sins-virtues-test", "recognition-reading")).toBe(false);
    expect(usesEditorialGuide("zh-TW", "moon-phase", "first-quarter")).toBe(true);
    expect(usesEditorialGuide("en", "global-history-quiz", "ada-lovelace")).toBe(false);
  });
});

describe("public reading family scope", () => {
  it("only opts in the four single leader profiles in the three editorial locales", () => {
    const surfaces = [];
    for (const [slug, ids] of Object.entries(profiles)) {
      for (const id of ids) {
        for (const locale of new Set(["zh", "zh-TW", "en", ...languages])) {
          if (usesEditorialGuide(locale, slug, id) && publicReadingFamily(slug, id)) {
            surfaces.push([slug, id, locale]);
          }
        }
      }
    }
    expect(surfaces).toHaveLength(12);
    for (const [slug, id, locale] of surfaces) {
      expect(slug).toBe("disc");
      expect(id).toMatch(/^single-[disc]$/);
      expect(["en", "zh", "zh-TW"]).toContain(locale);
    }
    expect(publicReadingFamily("disc", "future-profile")).toBeUndefined();
  });
});
