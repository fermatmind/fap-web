import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import {
  attachGallery,
  gallerySchema,
  resolveImage,
} from "@/components/entertainment/landing/foundation/collectionArt";
import { Media } from "@/components/entertainment/landing/foundation/Artwork";
import galleries from "@/components/entertainment/landing/foundation/copy/collectionArt.json";
import collection from "@/components/entertainment/landing/foundation/copy/collection.zh.json";
import type { PageModel } from "@/components/entertainment/landing/foundation/plan";

const slug = "spirit-animal";
const shared = { file: "sample-1.webp" };
const locales = {
  zh: { alt: "两只狼过河" },
  "zh-TW": { alt: "兩隻狼過河" },
  en: { alt: "Wolves crossing a stream" },
};
it("requires local descriptions and never borrows a different locale's files", () => {
  for (const [lang, { alt }] of Object.entries(locales)) {
    const art = resolveImage(slug, lang, { shared, locales })!;
    const html = renderToStaticMarkup(<Media art={art} />);
    expect(html).toContain(
      "/images/entertainment/spirit-animal/shared/sample-1.webp",
    );
    expect(html).toContain(alt);
  }
  expect(resolveImage(slug, "fr", { shared, locales })).toBeUndefined();
  const art = resolveImage(slug, "en", {
    shared,
    locales: {
      ...locales,
      en: {
        ...locales.en,
        caption: "On the river",
        source: { file: "river.webp", mobile: "tight.webp" },
      },
    },
  })!;
  const html = renderToStaticMarkup(<Media art={art} />);
  expect(html).toContain("/en/river.webp");
  expect(html).toContain("/en/tight.webp");
  expect(html).toContain("On the river");
  expect(html).not.toContain("/shared/");
  expect(() =>
    gallerySchema.parse({
      closing: { shared: { file: "../zh/test.webp" }, locales },
    }),
  ).toThrow();
  expect(() =>
    gallerySchema.parse({ hero: { intro: "Unexpected" } }),
  ).toThrow();
});
it("merges art only, retaining localized strings, ids, links and unconfigured fallbacks", () => {
  const slot = { shared, locales };
  const card = { title: "Title", text: "Body" };
  const cell = { text: "Guide", href: "/guide" };
  const page = {
    lang: "en",
    slug,
    benefits: { features: [{ ...card }, { ...card }, { ...card }] },
    meaning: { topics: [{ ...card }, { ...card }, { ...card }, { ...card }] },
    reading: { cards: [{ ...card }, { ...card }, { ...card }] },
    atlas: { rows: [{ id: "id", cells: [{ ...cell }] }] },
    compare: { rows: [{ cells: [{ ...cell }] }] },
    faq: { items: [["Question", "Answer"]] },
  } as unknown as PageModel;
  const base = structuredClone(page);
  expect(attachGallery(page, undefined, [])).toBeUndefined();
  expect(page).toEqual(base);
  const samples = Array.from({ length: 4 }, (_, i) => [
    String(i),
    "Title",
    "Body",
  ]);
  const items = attachGallery(
    page,
    {
      samples: samples.map(() => slot),
      benefits: [slot, null, null],
      meaning: [null, slot, null, null],
      reading: [slot, null, null],
      atlas: [slot],
      compare: [slot],
      answers: [slot],
      closing: slot,
      method: slot,
    },
    samples,
  );
  expect(items?.map((x) => [x.label, x.title, x.text])).toEqual(samples);
  expect(page).toMatchObject(base);
  expect(page.benefits.features[1].art).toBeUndefined();
  for (const art of [
    page.benefits.features[0].art,
    page.meaning.topics[1].art,
    page.reading.cards[0].art,
    page.atlas?.rows[0].cells[0].art,
    page.compare?.rows[0].cells[0].art,
    page.assets?.answers?.[0],
    page.assets?.closing,
    page.assets?.method,
  ])
    expect(art?.alt).toBe(locales.en.alt);
  expect(() => attachGallery(page, { answers: [] }, [])).toThrow(/FAQ/);
});
it.each(Object.entries(galleries))(
  "checks actual art files and FAQ alignment for %s",
  (key, raw) => {
    const g = gallerySchema.parse(raw);
    expect(Object.hasOwn(collection, key)).toBe(true);
    if (g.answers)
      expect(g.answers).toHaveLength(
        collection[key as keyof typeof collection].faq.length,
      );
    const slots = [
      g.method,
      g.closing,
      ...[
        g.samples,
        g.benefits,
        g.meaning,
        g.reading,
        g.atlas,
        g.compare,
        g.answers,
      ].flat(),
    ];
    for (const slot of slots)
      if (slot) {
        for (const lang of Object.keys(slot.locales)) {
          const art = resolveImage(key, lang, slot);
          if (art?.type !== "image") throw Error(key);
          for (const file of [art.src, art.mobile])
            if (file) {
              const data = readFileSync("public" + file);
              expect(
                data.toString("ascii", file.endsWith(".webp") ? 8 : 4, 12),
              ).toMatch(/WEBP|ftypavif/);
            }
        }
      }
    if (g.samples)
      expect(
        new Set(
          g.samples
            .map((x) => resolveImage(key, "zh", x))
            .map((a) => a?.type === "image" && a.src),
        ).size,
      ).toBe(4);
  },
);
