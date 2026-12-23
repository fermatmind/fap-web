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
        const link = guide?.related?.href ?? "";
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
