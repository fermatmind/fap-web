import { artSchema } from "./assetModel";
import { z } from "zod";
import { attachGallery } from "./collectionArt";
import { archiveLandingEnabled } from "./archiveScope";
import type { PageModel } from "./plan";
import galleries from "./copy/archiveArt.json";

// File names are local to the product. A catalogue cover is always the
// current product's own cover, never an arbitrary URL or another locale.
const text = z.string().trim().min(1);
const labels = z.strictObject({ zh: text, "zh-TW": text, en: text });
const optionalSlot = text.nullable();
const bars = artSchema.refine((a) => a.type === "bars");
const gallery = z.strictObject({
  images: z.record(text, labels),
  samples: z.array(text).length(4).optional(),
  benefits: z.array(optionalSlot).length(3).optional(),
  atlas: z.record(text, text).optional(),
  method: text.optional(),
  charts: z.strictObject({ zh: bars, "zh-TW": bars, en: bars }).optional(),
});

export function attachArchiveArt(
  page: PageModel,
  samples: string[][],
  ids: string[],
  raw: unknown = Object.hasOwn(galleries, page.slug)
    ? galleries[page.slug as keyof typeof galleries]
    : undefined,
) {
  if (raw === undefined || !archiveLandingEnabled(page.slug, page.lang)) return;
  const config = gallery.parse(raw);
  const used = new Set<string>();
  function image(key: string | null) {
    if (key === null) return null;
    if (!Object.hasOwn(config.images, key))
      throw Error("Unknown archive image: " + key);
    used.add(key);
    const alt = config.images[key];
    return {
      shared: key === "directory-cover" ? key : { file: key },
      locales: {
        zh: { alt: alt.zh },
        "zh-TW": { alt: alt["zh-TW"] },
        en: { alt: alt.en },
      },
    };
  }
  if (config.samples && new Set(config.samples).size !== 4)
    throw Error("Expected four different samples");
  if (config.atlas && Object.keys(config.atlas).some((id) => !ids.includes(id)))
    throw Error("Unknown archive result ID");
  const atlas = config.atlas;
  const data = {
    samples: config.samples?.map(image),
    benefits: config.benefits?.map(image),
    atlas:
      atlas &&
      ids.map((id) => image(Object.hasOwn(atlas, id) ? atlas[id] : null)),
    method: config.method ? image(config.method) : undefined,
    charts: config.charts,
  };
  if (Object.keys(config.images).length !== used.size)
    throw Error("Unused archive image");
  return attachGallery(page, data, samples);
}
