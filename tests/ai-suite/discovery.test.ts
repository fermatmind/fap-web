import { isMissingFunRoute } from "@/lib/entertainment/routing";
import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { packs } from "@/components/ai-suite/packs";
import {
  ALL_AI_SUITE_SLUGS,
  PRODUCTION_LOCALES,
  buildToolPath,
  buildProductionSeoMetadata,
} from "@/lib/ai-suite/registry/tools";
import { appendFunSitemapEntries } from "@/lib/entertainment/sitemap";
import { traditionalPath } from "@/lib/i18n/traditionalRoutes";
import directory from "@/content/ai-suite/directory.json";
describe("AI tool public entry contract", () => {
  const entries = appendFunSitemapEntries([]);
  for (const locale of PRODUCTION_LOCALES)
    for (const slug of ALL_AI_SUITE_SLUGS) {
      it(locale + " " + slug, () => {
        const path = buildToolPath(locale, slug);
        const data = packs[locale][slug];
        const copy = packs[locale].guide.pages[slug];
        expect(isMissingFunRoute(path)).toBe(false);
        expect(existsSync("app/(ai-tools)" + path + "/page.tsx")).toBe(true);
        expect(data.locale).toBe(locale);
        expect(data.slug).toBe(slug);
        expect(copy.faq).toHaveLength(6);
        expect(copy.example).toHaveLength(3);
        expect(copy.grid).toHaveLength(packs.en.guide.pages[slug].grid.length);
        expect(directory[locale].entries.map((e) => e[0])).toContain(slug);
        const tags = buildProductionSeoMetadata(
          locale,
          slug,
          data.seo.title,
          data.seo.description,
        );
        expect(tags.canonical).toBe("https://fermatmind.com" + path);
        expect(entries.filter((e) => e.loc === tags.canonical)).toHaveLength(1);
        expect(traditionalPath(path)).toBe(buildToolPath("zh-TW", slug));
        expect(
          existsSync("public/ai-suite/og/" + locale + "-" + slug + ".jpg"),
        ).toBe(true);
        expect(Object.keys(tags.alternates)).toEqual([
          "en",
          "zh-CN",
          "zh-TW",
          "x-default",
        ]);
      });
    }
});
