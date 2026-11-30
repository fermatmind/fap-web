import { z } from "zod";

export const locales = ["zh", "zh-TW", "en"] as const;
export const markets = ["us", "tw", "cn"] as const;
export const localeSchema = z.enum(locales);
export type EncyclopediaLocale = z.infer<typeof localeSchema>;
export type Market = (typeof markets)[number];
export const familySchema = z.enum(["riasec", "career-planning", "jung-archetypes", "enneagram"]);
export const seedSchema = z.object({
  id: z.string().min(1),
  family: familySchema,
  slug: z.string().min(1),
  path: z.string().regex(/^\/[a-z0-9/-]+$/),
  status: z.enum(["published", "draft"]),
  term: z.enum(["term", "set", "none"]),
  jobs: z.array(z.string()).max(3),
  comparison: z.string().optional(),
  motive: z.enum(["stability", "discovery", "change", "belonging"]).optional(),
  citations: z.array(z.string()).min(1),
});
export const pageSchema = z.object({
  title: z.string().min(1),
  intro: z.string().min(1),
  testDisplayName: z.string().min(1).optional(),
  cues: z.array(z.string()).min(3).max(4),
  blocks: z.array(z.object({
    id: z.string().regex(/^CB-(?:[RJE][1-5]|C(?:[1-9]|10))$/),
    question: z.string().min(1),
    text: z.string().min(1),
    steps: z.array(z.string()).min(3).max(5),
    source: z.string().min(1).optional(),
    supportingSources: z.array(z.string()).max(3).optional(),
    editorialExample: z.boolean().optional(),
  })).min(3).max(5),
  tables: z.array(z.object({
    caption: z.string().min(1),
    note: z.string().min(1).optional(),
    columns: z.array(z.string()).min(2).max(5),
    rows: z.array(z.array(z.string())).min(3),
    destinations: z.record(z.string(), z.string()).optional(),
  })).min(1),
  faq: z.array(z.object({ question: z.string().min(1), answer: z.string().min(1) })).length(4),
  reflection: z.array(z.string()).length(3).optional(),
});
export type Seed = z.infer<typeof seedSchema>;
export type SeedPage = z.infer<typeof pageSchema>;

export const projectionSchema = z.object({
  jobSlug: z.string().regex(/^[a-z0-9-]+$/),
  canonicalJobPath: z.string().regex(/^\/(?:zh|zh-TW|en)\/career\/jobs\/[a-z0-9-]+$/),
  title: z.string().min(1),
  riasecCode: z.string().regex(/^(?:[RIASEC]{1,3}|Unknown)$/),
  jobZone: z.number().int().min(1).max(5).nullable(),
  coreTasks: z.tuple([z.string().min(1), z.string().min(1)]),
  marketFact: z.object({
    market: z.enum(markets),
    valueText: z.string().min(1),
    statPeriod: z.string().min(1),
    source: z.string().min(1).optional(),
    scope: z.string().min(1).optional(),
  }),
  verificationAction: z.string().min(1),
});
export type Projection = z.infer<typeof projectionSchema>;
