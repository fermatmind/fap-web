import { z } from "zod";
import type { PageModel } from "./plan";
const text = z
  .string()
  .trim()
  .min(1)
  .max(4096)
  .refine((s) => !/<\/?[a-z][^>]*>/i.test(s), "Plain text only");
const file = z
  .string()
  .regex(
    /^\/(?:images|ent-foundation)\/(?:[\w-]+\/)*[\w.-]+\.(?:webp|png|jpe?g|avif)$/i,
  );
const href = z
  .string()
  .regex(/^\/(?:[a-zA-Z0-9-]+\/)*[a-zA-Z0-9-]+(?:#[\w-]+)?$/);
const link = z.strictObject({ text, href });
export const artSchema = z
  .discriminatedUnion("type", [
    z.strictObject({
      type: z.literal("image"),
      src: file,
      mobile: file.optional(),
      alt: text,
      caption: text.optional(),
    }),
    z.strictObject({
      type: z.literal("bars"),
      alt: text,
      unit: z.string().max(12).optional(),
      max: z.number().positive(),
      rows: z
        .array(z.tuple([text, z.number().nonnegative()]))
        .min(1)
        .max(6),
    }),
  ])
  .refine(
    (a) => a.type === "image" || a.rows.every(([, value]) => value <= a.max),
    "Chart value exceeds axis",
  );
const art = artSchema;
const card = z.strictObject({ title: text, text, art: art.optional() });
const pair = z.tuple([text, text]);
const table = z
  .strictObject({
    title: text,
    label: text,
    headers: z.array(text).min(2).max(4),
    rows: z
      .array(
        z.array(
          z.strictObject({
            text,
            href: href.optional(),
            note: text.optional(),
            art: art.optional(),
          }),
        ),
      )
      .min(1),
  })
  .refine(
    (t) => t.rows.every((r) => r.length === t.headers.length),
    "Table column mismatch",
  );
const section = {
  title: text.optional(),
  label: text.optional(),
  lead: text.optional(),
};
export const packSchema = z.strictObject({
  hero: z
    .strictObject({
      title: text.optional(),
      prompt: z.tuple([z.string(), text, z.string()]).optional(),
      intro: text.optional(),
      primary: text.optional(),
      secondary: link.optional(),
      facts: z.array(text).min(1).optional(),
    })
    .optional(),
  samples: z
    .array(card.extend({ label: text, art }))
    .min(2)
    .max(4)
    .refine((rows) => new Set(rows.map((r) => r.label)).size === rows.length)
    .optional(),
  benefits: z
    .strictObject({
      ...section,
      items: z.array(card).length(3).optional(),
      link: link.optional(),
    })
    .optional(),
  meaning: z
    .strictObject({ ...section, topics: z.array(card).length(4).optional() })
    .optional(),
  scoring: z
    .strictObject({
      title: text.optional(),
      label: text.optional(),
      example: text.optional(),
      note: text.optional(),
      caption: text.optional(),
      art: art.optional(),
      steps: z.array(text).length(3).optional(),
      link: link.optional(),
    })
    .optional(),
  reading: z
    .strictObject({
      ...section,
      cards: z.array(card).length(3).optional(),
      note: text.optional(),
      more: link.optional(),
      notes: z.array(pair).optional(),
    })
    .optional(),
  atlas: table.optional(),
  compare: table.optional(),
  answers: z.array(art.nullable()).optional(),
  closing: art.optional(),
  faq: z.array(pair).min(2).optional(),
  finish: z
    .strictObject({
      title: text.optional(),
      intro: text.optional(),
      primary: text.optional(),
      short: text.optional(),
      facts: z.array(text).min(1).optional(),
    })
    .optional(),
});
export type Artwork = z.infer<typeof art>;
export type ContentPack = z.infer<typeof packSchema>;
export function applyContent(base: PageModel, raw: unknown): PageModel {
  if (raw === undefined) return base;
  const result = packSchema.safeParse(raw);
  if (!result.success)
    throw Error(base.lang + "/" + base.slug + " " + result.error.message);
  const x = result.data,
    p = structuredClone(base);
  if (x.hero) {
    const { intro, ...rest } = x.hero;
    Object.assign(p.hero, rest);
    if (intro) p.hero.intro = [intro, "", ""];
  }
  if (x.benefits) {
    const { items, ...rest } = x.benefits;
    Object.assign(p.benefits, rest);
    if (items)
      p.benefits.features = items.map((v, i) => ({
        ...p.benefits.features[i],
        ...v,
      }));
  }
  const cards = (a: z.infer<typeof card>[]) =>
    a.map((v, i) => ({ ...v, tag: String(i + 1).padStart(2, "0") }));
  if (x.meaning) {
    const { lead, topics, ...rest } = x.meaning;
    Object.assign(p.meaning, rest);
    if (lead) p.meaning.paragraphs = [lead];
    if (topics) p.meaning.topics = cards(topics);
  }
  if (x.scoring) {
    if (x.scoring.steps && !("steps" in p.scoring))
      throw Error("Cannot replace engine formula");
    Object.assign(p.scoring, x.scoring);
  }
  if (x.reading) {
    const { lead, cards: items, ...rest } = x.reading;
    Object.assign(p.reading, rest);
    if (lead) p.reading.intro = lead;
    if (items) p.reading.cards = cards(items);
  }
  if (x.atlas)
    p.atlas = {
      ...x.atlas,
      id: p.atlas?.id || "bands",
      rows: x.atlas.rows.map((cells, i) => ({
        cells,
        id: p.atlas?.rows[i]?.id,
      })),
    };
  if (x.compare)
    p.compare = {
      ...x.compare,
      id: "alternatives",
      intro: [],
      rows: x.compare.rows.map((cells) => ({ cells })),
    };
  if (x.faq) p.faq.items = x.faq;
  Object.assign(p.finish, x.finish);
  if (x.answers && x.answers.length !== p.faq.items.length)
    throw Error("FAQ artwork count mismatch");
  p.assets = {
    answers: x.answers,
    closing: x.closing,
    samples: x.samples,
    method: x.scoring?.art,
  };
  return p;
}
