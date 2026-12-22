import { readFileSync, readdirSync } from "node:fs";
import { expect, it } from "vitest";
import { nativeRoute } from "@/components/entertainment/landing/foundation/Native";
import { attachArchiveArt } from "@/components/entertainment/landing/foundation/archiveArt";
import galleries from "@/components/entertainment/landing/foundation/copy/archiveArt.json";
import prompts from "@/components/entertainment/landing/foundation/copy/archivePrompts.json";
import { archiveLandingEnabled } from "@/components/entertainment/landing/foundation/archiveScope";

it.each(Object.entries(galleries))(
  "binds %s artwork to shared files and localized cards",
  async (slug, config) => {
    const ids = Object.keys(config.atlas);
    expect(Object.hasOwn(prompts, slug)).toBe(true);
    const dir = "public/images/entertainment/" + slug + "/shared/";
    expect(readdirSync(dir).sort()).toEqual(
      Object.keys(config.images)
        .filter((k) => k !== "directory-cover")
        .sort(),
    );
    for (const lang of ["zh", "zh-TW", "en"] as const) {
      const { page, deck } = (await nativeRoute(slug, lang))!.props;
      expect(page.assets?.answers).toBeUndefined();
      expect(page.assets?.closing).toBeUndefined();
      const paths = new Set<string>();
      function check(
        art: { type: string; src: string; alt: string },
        key: string,
      ) {
        const file =
          key === "directory-cover"
            ? "/images/test-covers/" + slug + ".webp"
            : dir.slice(6) + key;
        expect(art).toMatchObject({
          type: "image",
          src: file,
          alt: (config.images as Record<string, Record<string, string>>)[key][
            lang
          ],
        });
        expect(readFileSync("public" + file).toString("ascii", 8, 12)).toBe(
          "WEBP",
        );
        paths.add(file);
      }
      expect(deck.props.illustrated).toBe(true);
      expect(deck.props.items).toHaveLength(4);
      for (let i = 0; i < 4; i++) {
        const item = deck.props.items[i];
        expect([item.label, item.title, item.text]).toEqual(
          deck.props.samples[i],
        );
        check(item.art, config.samples[i]);
      }
      expect(paths.size).toBe(4);
      for (let i = 0; i < 3; i++)
        check(page.benefits.features[i].art, config.benefits[i]);
      expect(page.atlas.rows).toHaveLength(ids.length);
      for (const { cells } of page.atlas.rows) {
        const id = cells.at(-1).href.split("/").pop();
        check(cells[0].art, (config.atlas as Record<string, string>)[id]);
      }
      if ("charts" in config) {
        const bar = page.assets.method;
        expect(bar).toEqual(config.charts[lang]);
        const counts = bar.rows.map((row: [string, number]) => row[1]);
        expect(counts.reduce((a: number, b: number) => a + b, 0)).toBe(
          slug === "leadership-style" ? 24 : 16,
        );
        expect(bar.max).toBe(slug === "leadership-style" ? 24 : 5);
      }
    }
  },
  60000,
);
it("rejects missing, unrelated or ambiguous assets and preserves unconfigured pages", async () => {
  const { page, deck } = (await nativeRoute("self-esteem", "zh"))!.props;
  const before = JSON.stringify(page);
  const raw = galleries.beachcomber;
  for (const override of [
    { answers: [] },
    { closing: true },
    { samples: Array(4).fill("sample-1.webp") },
    { atlas: { wrong: "sample-1.webp" } },
    { images: {} },
    { images: { "sample-1.webp": { zh: "a" } } },
  ]) {
    expect(() =>
      attachArchiveArt(page, deck.props.samples, [], { ...raw, ...override }),
    ).toThrow();
  }
  expect(attachArchiveArt(page, deck.props.samples, [])).toBeUndefined();
  for (const [slug, lang] of [
    ["self-esteem", "ja"],
    ["spirit-animal", "zh"],
    ["seven-sins-virtues-test", "en"],
    ["mental-age", "zh-TW"],
  ]) {
    expect(archiveLandingEnabled(slug, lang)).toBe(false);
    expect(
      attachArchiveArt({ ...page, slug, lang }, [], [], raw),
    ).toBeUndefined();
  }
  expect(JSON.stringify(page)).toBe(before);
});
it("can bind a shared benefit on every archive route without changing its text", async () => {
  expect(Object.keys(prompts)).toHaveLength(250);
  for (const slug of Object.keys(prompts)) {
    for (const lang of ["zh", "zh-TW", "en"] as const) {
      const { page, deck } = (await nativeRoute(slug, lang))!.props;
      const labels = { zh: "封面", "zh-TW": "封面", en: "Cover" };
      const before = { ...page.benefits.features[0] };
      attachArchiveArt(page, deck.props.samples, [], {
        images: { "directory-cover": labels },
        benefits: ["directory-cover", null, null],
      });
      expect(page.benefits.features[0]).toEqual({
        ...before,
        art: {
          type: "image",
          src: "/images/test-covers/" + slug + ".webp",
          alt: labels[lang],
        },
      });
    }
  }
}, 120000);
