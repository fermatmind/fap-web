import examples from "@/lib/personality/mbtiGuideExamples.json";
import localesBySlug from "@/lib/personality/mbtiGuideLocales.json";
import gallery from "@/lib/personality/mbtiGalleryCopy.json";

import { describe, expect, it } from "vitest";
import { readingGuide } from "@/lib/personality/mbtiReadingGuide";
import slugs from "./mbti-reader-slugs.json";

describe.each(["zh", "zh-TW", "en"] as const)(
  "MBTI reading guide (%s)",
  (locale) => {
    it("uses a published one-letter comparison for each base type", () => {
      const bases = slugs.filter((slug) => slug.length === 4);
      expect(bases).toHaveLength(16);
      for (const slug of bases) {
        const guide = readingGuide([slug.toUpperCase()], locale);
        expect(guide?.action).toContain(slug.toUpperCase());
        if (!guide?.related) throw new Error(`Missing comparison for ${locale}/${slug}`);
        const link = guide.related.href;
        expect(link).toMatch(new RegExp("^/" + locale + "/personality/"));
        const target = link.split("/").pop()!;
        expect(slugs).toContain(target);
        const pair = target.split("-vs-");
        expect(pair).toContain(slug);
        expect([...pair[0]].filter((c, i) => c !== pair[1][i])).toHaveLength(1);
      }
    });

    it("keeps suffix meanings separate from preferences and shows exactly the differing axes", () => {
      const variants = slugs.filter((slug) => slug.length > 4);
      expect(variants).toHaveLength(168);
      for (const slug of variants) {
        const codes = slug.toUpperCase().split("-VS-");
        const guide = readingGuide(codes, locale);
        expect(guide?.scene).toBeTruthy();
        expect(guide?.scene).not.toContain("undefined");
        expect(guide?.related).toBeUndefined();
        if (codes.length === 1) expect(guide?.action).toContain(codes[0]);
        const expected =
          codes.length === 2
            ? ["E/I", "S/N", "T/F", "J/P"].filter(
                (_, i) => codes[0][i] !== codes[1][i],
              )
            : [];
        expect(guide?.action.match(/[A-Z]\/[A-Z]/g) ?? []).toEqual(expected);
        if (expected.length)
          for (const code of codes) expect(guide?.scene).toContain(code);
      }
    });
  },
);

describe("localized MBTI reading intents", () => {
  it("uses canonical routes and the selected locale only", () => {
    const scopes: Record<string, string[]> = localesBySlug;
    for (const [slug, locales] of Object.entries(scopes)) {
      expect(slugs).toContain(slug);
      expect(new Set(locales).size).toBe(locales.length);
      for (const locale of locales)
        expect(["en", "zh", "zh-TW"]).toContain(locale);
    }
    for (const locale of ["zh", "zh-TW", "en"] as const) {
      const added = Object.keys(examples[locale]);
      expect(added).toHaveLength({ zh: 113, "zh-TW": 78, en: 17 }[locale]);
      for (const slug of added) expect(slugs).toContain(slug);
      const counts = { base: 0, suffix: 0, same: 0, cross: 0 };
      expect(gallery[locale].intro).toContain("MBTI");
      for (const slug of slugs) {
        const codes = slug.toUpperCase().split("-VS-");
        const [first, second] = codes;
        const guide = readingGuide(codes, locale)!;
        const direct = !!scopes[slug]?.includes(locale);
        const extra: Record<string, string> = examples[locale];
        const active = direct || !!extra[slug];
        if (extra[slug]) {
          expect(direct).toBe(false);
          expect(guide.scene).toBe(extra[slug]);
          expect(guide.scene).not.toMatch(/undefined|<|>/);
        }
        const family = second
          ? first.includes("-")
            ? "same"
            : "cross"
          : first.includes("-")
            ? "suffix"
            : "base";
        if (direct) counts[family]++;
        if (family === "base") {
          expect(guide.action).toMatch(
            active ? /四个字母|四個字母|stand for/ : /什么人格|什麼人格|mean/,
          );
          if (!guide.related) throw new Error(`Missing comparison for ${locale}/${first}`);
          for (const part of guide.related.href.split("/")
            .pop()!
            .split("-vs-"))
            expect(guide.related.label).toContain(part.toUpperCase());
        } else if (family === "suffix") {
          expect(guide.action.endsWith(locale === "en" ? "?" : "？")).toBe(
            active,
          );
          if (direct && first.endsWith("-T"))
            expect(guide.scene).toMatch(/思考|Thinking/);
        } else {
          expect(/[?？]/.test(guide.scene!)).toBe(active);
          if (active)
            for (const code of codes) expect(guide.scene).toContain(code);
        }
      }
      expect(counts).toEqual(
        {
          zh: { base: 9, suffix: 26, same: 13, cross: 12 },
          "zh-TW": { base: 9, suffix: 30, same: 13, cross: 41 },
          en: { base: 15, suffix: 26, same: 13, cross: 102 },
        }[locale],
      );
    }
  });
});
