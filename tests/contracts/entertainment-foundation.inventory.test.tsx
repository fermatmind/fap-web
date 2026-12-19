import { it, expect } from "vitest";
import { existsSync } from "node:fs";
import { resolveSource } from "@/components/entertainment/landing/foundation/sources";
import {
  packSchema,
  applyContent,
} from "@/components/entertainment/landing/foundation/assetModel";
import type { PageModel } from "@/components/entertainment/landing/foundation/plan";
import { collectionEntry } from "@/components/entertainment/landing/collection";
import { entertainmentActivityDefinitions } from "@/lib/entertainment/activityDefinitions";
import { languages } from "@/lib/sevenSinsLocal/registry";
import tools from "@/lib/entertainment/quickTools.json";
import assets from "@/components/entertainment/landing/foundation/copy/assets.json";
import { ALL_AI_SUITE_SLUGS } from "@/lib/ai-suite/registry/tools";
import representatives from "../../scripts/preview/entertainment/representatives.json";
it("covers the independent inventory without enabling frozen or separate products", () => {
  const ids = new Set([
    ...entertainmentActivityDefinitions.map((x) => x.slug),
    ...tools,
    "gta-6-character-quiz",
    ...ALL_AI_SUITE_SLUGS,
  ]);
  let admitted = 0,
    collection = 0;
  for (const slug of ids)
    for (const lang of [
      "zh",
      "zh-TW",
      "en",
      ...(slug === "seven-sins-virtues-test" ? languages : []),
    ]) {
      const source = resolveSource(slug, lang);
      if (collectionEntry(slug, lang)) {
        expect(source, lang + "/" + slug).toBeTruthy();
        collection++;
      }
      if (
        ["disc", "career-match", ...ALL_AI_SUITE_SLUGS].includes(slug) ||
        (slug === "seven-sins-virtues-test" &&
          ["zh", "zh-TW", "en"].includes(lang))
      )
        expect(source).toBeUndefined();
      else {
        expect(source, lang + "/" + slug).toBeTruthy();
        admitted++;
      }
    }
  expect(collection).toBe(320);
  expect(admitted).toBe(1184);
  expect(resolveSource("__proto__", "zh")).toBeUndefined();
  for (const { path } of representatives) {
    const [, lang, , , slug] = path.split("/");
    expect(resolveSource(slug, lang), path).toBeTruthy();
  }
});
it("restricts editorial assets and verifies files in every locale", () => {
  for (const [key, pack] of Object.entries(assets)) {
    const [lang, slug] = key.split("/");
    expect(resolveSource(slug, lang)).toBeTruthy();
    expect(key).toEqual(lang + "/" + slug);
    const check = (v: unknown) => {
      if (!v || typeof v !== "object") return;
      for (const [k, x] of Object.entries(v))
        if (k === "src" || k === "mobile")
          expect(existsSync("public" + x), key + " " + x).toBe(true);
        else check(x);
    };
    check(packSchema.parse(pack));
  }
  for (const invalid of [
    { engine: "foo" },
    { style: { color: "red" } },
    { hero: { title: "<b>unsafe</b>" } },
    { reading: { cards: [] } },
    {
      scoring: {
        art: { type: "image", src: "/images/../private.png", alt: "x" },
      },
    },
    {
      scoring: { art: { type: "bars", alt: "x", max: 10, rows: [["x", 11]] } },
    },
    { hero: { secondary: { text: "unsafe", href: "javascript:void(0)" } } },
  ])
    expect(packSchema.safeParse(invalid).success).toBe(false);
});
it("replaces only public copy and media on a second product without changing the answer session", () => {
  const base = {
    slug: "adult-age-preferences",
    lang: "zh",
    entry: { total: 12, questions: [] },
    hero: { title: "before" },
    scoring: { steps: ["a", "b", "c"] },
    finish: {},
  } as unknown as PageModel;
  const page = applyContent(base, {
    hero: { title: "after" },
    scoring: { art: { type: "bars", alt: "sample", max: 5, rows: [["a", 2]] } },
  });
  expect(page.hero.title).toBe("after");
  expect(page.assets?.method?.type).toBe("bars");
  expect(page.entry).toEqual(base.entry);
  expect(base.hero.title).toBe("before");
});
