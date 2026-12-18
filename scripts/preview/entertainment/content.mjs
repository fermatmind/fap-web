import { json } from "./compile.mjs";
export function questionnaire(slug, lang, canonical) {
  const path = "lib/questionnaires/data/" + slug + ".json";
  const q = json(path);
  const tw =
    lang === "zh-TW"
      ? json("lib/i18n/zh-TW/" + q.kind + "-questionnaires.generated.json")
          .units
      : null;
  function get(key, source) {
    const text = tw ? tw[path + "/" + key]?.text : source[lang];
    if (!text) throw Error(slug + "/" + lang + "/" + key);
    return text;
  }
  const copy =
    slug === "moon-phase"
      ? null
      : json("lib/entertainment/flagship/" + slug + ".json")[lang];
  const questions = q.questions.map(({ prompt, options, ...question }, i) => ({
    ...question,
    prompt: get("questions/" + i + "/prompt", prompt),
    options: options.map(({ label, ...o }, j) => ({
      ...o,
      text: get("questions/" + i + "/options/" + j + "/label", label),
    })),
  }));
  const rows = q.profiles.map((p, i) => ({
    id: p.id,
    name: get("profiles/" + i + "/title", p.title),
    detail: copy
      ? copy.profiles[p.id][1]
      : get("profiles/" + i + "/summary", p.summary),
  }));
  const ui = json("components/entertainment/landing/locales/" + lang + ".json");
  const data = {
    slug,
    lang,
    canonical,
    ui,
    version: q.version,
    minutes: q.minutes,
    questions,
    rows,
    title: get("title", q.title),
    intro: copy?.intro ?? get("description", q.description),
    facts: copy?.facts ?? get("introduction", q.introduction),
    formula: copy?.formula ?? get("instructions", q.instructions),
    faq:
      copy?.faq ??
      q.faq.map((x, i) => [
        get("faq/" + i + "/question", x.question),
        get("faq/" + i + "/answer", x.answer),
      ]),
    scoring: {
      kind: q.kind,
      instructions: get("instructions", q.instructions),
      minimumRatedItems: q.minimumRatedItems,
      directions: q.directions.map(({ id, itemCount, comparisons }) => ({
        id,
        itemCount,
        comparisons,
      })),
      profiles: q.profiles.map(({ id, directionIds }) => ({
        id,
        directionIds,
      })),
    },
  };
  return {
    data,
    metaTitle: copy ? get("seoTitle", q.seoTitle) : ui.lunar,
    description: copy ? get("description", q.description) : ui.moonIntro,
  };
}
export function friendship(t, lang, canonical) {
  const c = t.friendshipLandingCopy[lang],
    ui = json("components/entertainment/landing/locales/" + lang + ".json");
  const raw = json(process.env.ENT_PACK);
  const tw =
    lang === "zh-TW" ? json("lib/friendship/traditional-questions.json") : null;
  const bank = raw.questions.map((q) => {
    const local = tw ? tw[q.id].text : q[lang];
    return {
      id: q.id,
      category: q.category,
      prompt: local.prompt,
      options: local.options.map((text, i) => ({ id: String(i), text })),
    };
  });
  const bands = ["90–100%", "73–89%", "50–72%", "27–49%", "0–26%"];
  const data = {
    slug: "friendship-quiz",
    lang,
    canonical,
    version: raw.version,
    ui,
    title: c.hero[1],
    intro: c.hero[2],
    facts: ui.local,
    formula: c.method[1],
    faq: [
      [c.method[2], c.method[3]],
      [c.summary[0], ui.local],
    ],
    questions: [],
    minutes: 0,
    rows: c.bandNotes.map((detail, i) => ({
      id: String(i),
      name: bands[i],
      detail,
    })),
    sample: c.sample,
    lengths: t.LENGTHS,
  };
  return {
    data,
    bank: { questions: bank, categories: raw.categories },
    metaTitle: c.hero[1],
    description: c.hero[2],
  };
}
