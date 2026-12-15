import { z } from "zod";
const text = z.string().min(1);
const card = z.object({
  title: text,
  role: text,
  score: z.number(),
  start: text,
  signals: z.array(text).length(4),
  practice: z.array(text).length(4),
  scene: text,
  risk: text,
  pressureCase: text.optional(),
  benefit: text,
  check: text,
});
const application = z.object({
  title: text,
  items: z.record(text, text),
  keep: z.array(text).length(3),
  grow: z.array(text).length(4),
});
export const documentSchema = z.object({
  version: z.literal("jcf.report.2"),
  locale: text,
  sample: z.boolean(),
  profile: z.object({
    pair: text,
    state: text,
    label: text,
    intro: text,
    scores: text,
  }),
  dimensions: z.object({
    limit: text,
    pairs: z
      .array(z.object({ left: text, right: text, difference: z.number() }))
      .length(4),
  }),
  reading: z.object({ cards: z.record(text, card), shadow: text }),
  careers: z
    .array(
      z.object({
        name: text,
        slug: z.string().regex(/^[a-z0-9-]+$/),
        keys: z.array(text),
        task: text,
        trial: text,
        why: text,
        evidence: text.optional(),
        interview: text.optional(),
      }),
    )
    .length(5),
  work: application,
  relationships: application,
  actions: z.array(z.array(text).length(4)).length(5),
  method: z.record(text, text),
  ai: text,
});
export type ReportDocument = z.infer<typeof documentSchema>;
