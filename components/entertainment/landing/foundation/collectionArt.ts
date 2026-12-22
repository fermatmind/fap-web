import { z } from "zod";
import { artSchema, type Artwork } from "./assetModel";
import type { PageModel } from "./plan";

const file = z.string().regex(/^[a-z0-9][a-z0-9_-]*\.(webp|avif)$/);
const source = z.strictObject({ file, mobile: file.optional() });
const image = z.strictObject({
  shared: z.union([source, z.literal("directory-cover")]).optional(),
  locales: z.record(
    z.string(),
    z.strictObject({
      alt: z.string().trim().min(1),
      caption: z.string().trim().min(1).optional(),
      source: source.optional(),
    }),
  ),
});
const slots = z.array(image.nullable());
export const gallerySchema = z
  .strictObject({
    samples: z.array(image).length(4).optional(),
    benefits: slots.length(3).optional(),
    meaning: slots.length(4).optional(),
    reading: slots.length(3).optional(),
    method: image.optional(),
    charts: z.record(z.string(), artSchema).optional(),
    atlas: slots.optional(),
    compare: slots.optional(),
    answers: slots.optional(),
    closing: image.optional(),
  })
  .refine((v) => !v.method || !v.charts, "Choose one method figure");

export function resolveImage(
  slug: string,
  lang: string,
  entry?: z.infer<typeof image> | null,
): Artwork | undefined {
  if (!entry || !Object.hasOwn(entry.locales, lang)) return;
  const { alt, caption, source: local } = entry.locales[lang];
  const src = local ?? entry.shared;
  if (!src) throw Error("Missing artwork source for " + slug + "/" + lang);
  if (src === "directory-cover")
    return artSchema.parse({
      type: "image",
      src: "/images/test-covers/" + slug + ".webp",
      alt,
      caption,
    });
  const root =
    "/images/entertainment/" + slug + "/" + (local ? lang : "shared") + "/";
  return artSchema.parse({
    type: "image",
    src: root + src.file,
    mobile: src.mobile && root + src.mobile,
    alt,
    caption,
  });
}

// Called only on the fresh localized landing model after links and portraits.
// Never import editorial fields, translated headings or admission from artwork.
export function attachGallery(
  page: PageModel,
  raw: unknown,
  samples: string[][],
) {
  if (raw === undefined) return;
  const g = gallerySchema.parse(raw);
  const pick = (v?: z.infer<typeof image> | null) =>
    resolveImage(page.slug, page.lang, v);
  const assets = (page.assets ??= {});
  const cards = g.samples?.map(pick);
  let items;
  if (cards?.every(Boolean)) {
    if (samples.length !== cards.length) throw Error("Sample count mismatch");
    items = samples.map(([label, title, text], i) => ({
      label,
      title,
      text,
      art: cards[i]!,
    }));
  }
  const fill = (
    rows: { art?: Artwork; image?: string }[],
    items?: z.infer<typeof slots>,
  ) => {
    if (!items) return;
    if (rows.length !== items.length)
      throw Error("Artwork count mismatch for " + page.slug);
    items.forEach((item, i) => {
      const art = pick(item);
      if (art) {
        rows[i].art = art;
      }
    });
  };
  fill(page.benefits.features, g.benefits);
  fill(page.meaning.topics, g.meaning);
  fill(page.reading.cards, g.reading);
  fill(page.atlas?.rows.map((r) => r.cells[0]) ?? [], g.atlas);
  fill(page.compare?.rows.map((r) => r.cells[0]) ?? [], g.compare);
  if (g.answers) {
    if (g.answers.length !== page.faq.items.length)
      throw Error("FAQ artwork count mismatch for " + page.slug);
    assets.answers = g.answers.map(
      (item, i) => pick(item) ?? assets.answers?.[i] ?? null,
    );
  }
  assets.closing = pick(g.closing) ?? assets.closing;
  const chart = g.charts?.[page.lang];
  if (chart && chart.type !== "bars")
    throw Error("Use localized image sources");
  assets.method = chart ?? pick(g.method) ?? assets.method;
  return items;
}
