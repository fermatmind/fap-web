import type { Artwork, ContentPack } from "./assetModel";
import { pilot, formats, type Format } from "./modes";
import type { QuestionnaireColorSwatch } from "@/lib/questionnaires/types";
export type Link = { text: string; href?: string };
export type Copy = (string | Link)[];
type Chapter = { id: string; label: string; title: string };
type Card = { art?: Artwork; tag: string; title: string; text: string };
type Table = {
  headers: string[];
  rows: {
    id?: string;
    cells: {
      art?: Artwork;
      text: string;
      balance?: boolean;
      image?: string;
      note?: string;
      href?: string;
    }[];
  }[];
};
export type Entry = {
  kind: "likert" | "native" | Format;
  total: number;
  questions: {
    id: string;
    prompt: string;
    options: {
      code: string;
      text: string;
      colors?: QuestionnaireColorSwatch[];
    }[];
  }[];
  progress: string;
  previous: string;
  hint: string;
  failure: string;
  restart: string;
};
export type PageModel = {
  assets?: {
    answers?: ContentPack["answers"];
    closing?: Artwork;
    samples?: ContentPack["samples"];
    method?: Artwork;
  };
  native?: { engine: string; notesTitle: string; sampleLabel: string };
  slug: string;
  lang: string;
  start: string;
  version: string;
  hero: {
    title: string;
    balance?: boolean;
    prompt: [string, string, string];
    intro: [string, string, string];
    facts: string[];
    primary: string;
    secondary: Link;
  };
  entry: Entry;
  directory: string;
  benefits: Chapter & {
    lead: string;
    features: { art?: Artwork; title: string; text: string; image: string }[];
    link?: Link;
  };
  meaning: Chapter & { paragraphs: string[]; topics: Card[] };
  scoring: Chapter &
    (
      | {
          steps: string[];
          example: string;
          note: string;
          caption: string;
          link?: Link;
        }
      | {
          example: string;
          formula: string;
          value: number;
          min: number;
          max: number;
          marker: string;
          note: string;
          link?: Link;
          caption: string;
        }
    );
  atlas?: Chapter & Table & { intro?: string; link?: Link };
  extra?: Chapter;
  reading: Chapter & {
    notes?: [string, string][];
    intro: string;
    cards: Card[];
    note: string;
    guides?: (Card & { link: Link; id: string })[];
    more?: Link;
  };
  play?: Chapter & {
    lead: string;
    steps: string[];
    note: string;
    captions: string[];
  };
  compare?: Chapter & Table & { intro: Copy[] };
  faq: Chapter & {
    caption: string;
    items: [string, string][];
    heading: string;
  };
  finish: {
    title: string;
    intro: string;
    primary: string;
    facts: string[];
    short: string;
    resume: string;
    name: string;
  };
};
// Engineering capabilities are independent from locale copy. Missing data cannot
// silently disable a chapter or change the length of the answer handoff.
const templates = {
  "mental-age": {
    languages: ["zh", "zh-TW", "en"],
    kind: "likert",
    count: 30,
    inline: 3,
    play: true,
    guides: 0,
  },
  "seven-sins-virtues-test": {
    languages: [
      "ja",
      "ar",
      "es",
      "pt",
      "de",
      "fr",
      "it",
      "id",
      "tr",
      "pl",
      "ko",
      "th",
      "vi",
      "ru",
    ],
    kind: "likert",
    count: 28,
    inline: 1,
    play: false,
    guides: 7,
  },
};
export function registered(slug: string, lang: string) {
  if (!Object.prototype.hasOwnProperty.call(templates, slug)) return pilot(slug, lang);
  const spec = templates[slug as keyof typeof templates];
  return spec.languages.includes(lang) ? spec : undefined;
}
export function chapters(p: PageModel) {
  return [
    p.benefits,
    p.meaning,
    p.scoring,
    p.atlas,
    p.reading,
    p.play,
    p.compare,
    p.extra,
    p.faq,
  ].filter((c): c is NonNullable<typeof c> => !!c);
}
export function validate(p: PageModel) {
  function requireField(ok: unknown, field: string) {
    if (!ok) throw Error([p.slug, p.lang, field].join("/"));
  }
  const text = (x: string) => typeof x === "string" && x.trim().length > 0;
  const native = p.entry.kind === "native" && p.native;
  const config = native
    ? {
        kind: "native",
        inline: 0,
        count: p.entry.total,
        play: false,
        guides: 0,
      }
    : registered(p.slug, p.lang);
  requireField(
    p.start ===
      (config?.inline === 0
        ? "#ent-activity"
        : "/" + p.lang + "/tests/explore/" + p.slug + "/take") &&
      text(p.version),
    "entry.route",
  );
  requireField(
    p.hero.facts.length &&
      p.hero.facts.every(text) &&
      text(p.hero.title) &&
      text(p.hero.primary) &&
      text(p.hero.prompt[1]) &&
      text(p.hero.intro[0]),
    "hero",
  );
  const spec = config;
  if (!spec) throw Error(p.slug + "/" + p.lang + "/unregistered");
  const mode = pilot(p.slug, p.lang);
  requireField(
    (native
      ? "steps" in p.scoring
      : mode
        ? Boolean(p.atlas) ===
            !["reaction", "tapping", "party"].includes(mode.kind) &&
          "steps" in p.scoring
        : p.atlas && p.compare && !("steps" in p.scoring)) &&
      Boolean(p.play) === spec.play,
    "required chapters",
  );
  requireField(
    p.reading?.guides?.length === spec.guides ||
      (!spec.guides && !p.reading?.guides),
    "guides",
  );
  const e = p.entry;
  requireField(
    e?.questions.length === spec.inline &&
      e.total === spec.count &&
      e.kind === spec.kind &&
      e.total >= e.questions.length &&
      new Set(e.questions.map((q) => q.id)).size === e.questions.length,
    "entry.questions",
  );
  for (const q of e.questions)
    requireField(
      text(q.id) &&
        text(q.prompt) &&
        q.options.length >= 2 &&
        q.options.length ===
          (e.kind === "likert"
            ? 5
            : e.kind === "native"
              ? 0
              : formats[e.kind]) &&
        (!["numeric", "scale"].includes(e.kind) ||
          q.options[q.options.length - 1]?.code === "na") &&
        (e.kind !== "palette" ||
          q.options.every((o) => o.colors?.length === 3)) &&
        new Set(q.options.map((o) => o.code)).size === q.options.length &&
        q.options.every((o) => text(o.code) && text(o.text)),
      q.id + ".options",
    );
  const list = chapters(p);
  requireField(
    [p.benefits, p.meaning, p.scoring, p.reading, p.faq].every(Boolean) &&
      list.every((c) => text(c.id) && text(c.label) && text(c.title)) &&
      new Set(list.map((c) => c.id)).size === list.length,
    "chapters",
  );
  requireField(
    text(p.benefits.link?.text ?? "") &&
      !!p.benefits.link?.href &&
      text(p.benefits.lead) &&
      p.benefits.features.length === 3 &&
      p.benefits.features.every(
        (f) => text(f.title) && text(f.text) && text(f.image),
      ),
    "benefits.features",
  );
  requireField(
    Boolean(p.extra) ===
      ["party", "arena"].includes(native ? native.engine : e.kind) &&
      text(p.reading.intro) &&
      p.meaning.paragraphs.length &&
      p.meaning.paragraphs.every(text) &&
      p.meaning.topics.length === 4 &&
      p.reading.cards.length === 3 &&
      [...p.meaning.topics, ...p.reading.cards].every(
        (c) => text(c.title) && text(c.text),
      ),
    "interpretation",
  );
  if (p.play)
    requireField(
      p.play.captions.length === 2 &&
        p.play.steps.length === 3 &&
        [...p.play.steps, ...p.play.captions].every(text),
      "play",
    );
  if (p.reading.guides)
    requireField(
      p.reading.guides.every(
        (g) =>
          text(g.title) &&
          text(g.text) &&
          g.link.href?.startsWith("/" + p.lang + "/"),
      ),
      "guides.links",
    );
  requireField(
    [
      p.hero.primary,
      p.hero.secondary.text,
      p.directory,
      e.progress,
      e.previous,
      e.hint,
      e.failure,
      e.restart,
      p.finish.short,
      p.finish.resume,
    ].every(text),
    "actions",
  );
  const s = p.scoring;
  requireField(
    "steps" in s
      ? s.steps.length === 3 &&
          [...s.steps, s.example, s.note, s.caption].every(text)
      : s.min < s.max &&
          s.min <= s.value &&
          s.value <= s.max &&
          [s.example, s.formula, s.marker, s.caption, s.note].every(text),
    "scoring",
  );
  for (const t of [p.atlas, p.compare])
    if (t)
      requireField(
        t.rows.length &&
          t.headers.length &&
          t.headers.every(text) &&
          t.rows.every(
            (row) =>
              row.cells.length === t.headers.length &&
              row.cells.every((c) => text(c.text)),
          ),
        t.id + ".table",
      );
  requireField(
    p.faq.items.length && p.faq.items.every(([q, a]) => text(q) && text(a)),
    "faq",
  );
  requireField(
    p.finish.facts.length &&
      p.finish.facts.every(text) &&
      [p.finish.name, p.finish.intro, p.finish.title, p.finish.primary].every(
        text,
      ),
    "finish",
  );
}
