import { archiveLandingEnabled } from "@/components/entertainment/landing/foundation/archiveScope";
import { readFileSync } from "node:fs";
import { afterEach, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Mental122 } from "@/components/questionnaires/mental122/Mental122";
import { mentalPlan } from "@/components/questionnaires/mental122/landingData";
import { Landing } from "@/components/sevenSinsLocal/Landing";
import { localizedPlan,japanesePlan } from "@/components/sevenSinsLocal/jaLanding";
import { content } from "@/lib/sevenSinsLocal/content";
import { languages, test as path } from "@/lib/sevenSinsLocal/registry";
import { validate } from "@/components/entertainment/landing/foundation/plan";
import {
  saveChoice,
  takeChoice,
  canResumeChoice,
} from "@/components/entertainment/landing/firstChoice";
import source from "@/lib/questionnaires/data/seven-sins-virtues-test.json";
import { scoreMiniVirtuesQuestionnaire } from "@/lib/questionnaires/miniVirtues";
vi.mock("next/navigation", () => ({ useRouter: () => ({}) }));

afterEach(() => { vi.unstubAllEnvs(); });
function check(root: HTMLElement, ids: string[]) {
  const one = (selector: string) => {
    const nodes = root.querySelectorAll(selector);
    if (nodes.length !== 1) throw Error(selector);
    return nodes[0];
  };
  const ordered = [
    "[data-visual-hero]",
    ".taste",
    ".jumpLinks",
    ...ids.map((id) => "#" + id),
    ".closing",
  ].map(one);
  for (let i = 1; i < ordered.length; i++)
    if (!(ordered[i - 1].compareDocumentPosition(ordered[i]) & 4))
      throw Error("order");
  expect(one("h1")).toBeTruthy();
  expect(
    [...root.querySelectorAll(".jumpLinks a")].map((a) =>
      a.getAttribute("href"),
    ),
  ).toEqual(ids.map((id) => "#" + id));
  expect(root.querySelectorAll(".taste [role=radio]")).toHaveLength(5);
  expect(root.querySelectorAll(".features article img")).toHaveLength(3);
  expect(root.querySelectorAll(".questions details[open]")).toHaveLength(3);
  expect(one(".demoScore figure").childElementCount).toBeGreaterThan(1);
  expect(one(".heroLinks .go").getAttribute("href")).toEqual(
    one(".closing .go").getAttribute("href"),
  );
}
const mental = [
  "benefits",
  "meaning",
  "scoring",
  "bands",
  "gapread",
  "guess",
  "alternatives",
  "questions",
];
const ja = [
  "benefits",
  "meaning",
  "scoring",
  "signals",
  "guides",
  "alternatives",
  "sins-faq",
];
function render(locale: string) {
  const root = document.createElement("div");
  root.innerHTML = renderToStaticMarkup(
    <Mental122 locale={locale} tracking={{ version: "preview" }} />,
  );
  return root;
}
it.each(["zh", "zh-TW", "en"])(
  "preserves the eight mental-age chapters in %s",
  (locale) => {
    const root = render(locale);
    check(root, mental);
    expect(root.querySelector(".weighted strong")?.textContent).toBe(
      "(24 × 33 + 36 × 28) ÷ 30 = 60",
    );
  },
);
it("renders the Japanese adapter through the same contract and verifies scores with the runner", async () => {
  vi.stubEnv("NEXT_PUBLIC_ENT_ACTIVITY_PREVIEW","1");
  const data = await content("ja"),
    root = document.createElement("div");
  root.innerHTML = renderToStaticMarkup(
    <Landing {...data} hasArticle path={"/ja" + path} />,
  );
  check(root, ja);
  const answers = Object.fromEntries(
    source.questions.map(({ id }, i) => [
      id,
      i === 0 ? "5" : i === 2 ? "4" : "3",
    ]),
  );
  const result = scoreMiniVirtuesQuestionnaire(source, answers);
  if (result.status !== "complete" || result.model !== "dual")
    throw Error("scoring");
  expect(result.miniVirtues[0].sin).toBe(87.5);
  expect(root.querySelector(".weighted strong")?.textContent).toBe(
    "(5 + 4 − 2) × 12.5 = 87.5",
  );
  expect(root.querySelectorAll("[data-ent-guide]")).toHaveLength(7);
  const model = japanesePlan(data, "/ja" + path, true, 87.5);
  model.benefits.features[0].image = "";
  expect(() => validate(model)).toThrow(/features/);
});
it("fails on missing entry, reordered directory and absent data", () => {
  const root = render("zh");
  root.querySelector(".taste")!.before(root.querySelector(".jumpLinks")!);
  expect(() => check(root, mental)).toThrow("order");
  root.querySelector(".taste")!.remove();
  expect(() => check(root, mental)).toThrow(".taste");
  const p = mentalPlan(
    0,
    (x: string) => x.split("|")[0],
    { version: "test" },
    "/zh/tests/explore/mental-age/take",
    true,
  );
  p.entry.questions = [];
  expect(() => validate(p)).toThrow("entry.questions");
});
it("keeps UI dependencies out of content adapters", () => {
  for (const file of [
    "questionnaires/mental122/landingData.js",
    "sevenSinsLocal/jaLanding.ts",
  ]) {
    const text = readFileSync("components/" + file, "utf8");
    expect(text).not.toMatch(
      /from ["'](?:react|next\/|.*\.css)|<\w+[\s>]|dangerouslySetInnerHTML/,
    );
  }
});
it("consumes a real Japanese answer once and excludes the frozen languages", () => {
  vi.stubEnv("NEXT_PUBLIC_ENT_ACTIVITY_PREVIEW","1");
  const q = source.questions[0],
    url = "/ja" + path + "/take";
  for (const l of ["zh", "zh-TW", "en", "xx"])
    expect(canResumeChoice(source.slug, l)).toBe(false);
  try {
    saveChoice(url, source.version, q, "5");
    history.replaceState(null, "", url + "#continue");
    expect(takeChoice(source.slug, source.version, q)).toBe("5");
    history.replaceState(null, "", url + "#continue");
    expect(takeChoice(source.slug, source.version, q)).toBeUndefined();
  } finally {
    history.replaceState(null, "", "/");
  }
});

it("rejects mismatched locales and incomplete chapter sets", async () => {
  const data = await content("ja"),
    model = japanesePlan(data, "/ja" + path, true, 87.5);
  expect(() =>
    validate({ ...model, lang: "en", start: "/en" + path + "/take" }),
  ).toThrow("unregistered");
  expect(() => validate({ ...model, atlas: undefined })).toThrow(
    "required chapters",
  );
  expect(() =>
    validate({ ...model, reading: { ...model.reading, guides: [] } }),
  ).toThrow("guides");
  expect(() =>
    validate({ ...model, faq: { ...model.faq, id: "signals" } }),
  ).toThrow("chapters");
});
it("discards an outdated mental-age draft, even on the same route", async () => {
  const { rememberInline, consumeInlineAnswers } = await import(
    "@/components/questionnaires/mental122/InlineStart"
  );
  const url = "/zh/tests/explore/mental-age/take";
  try {
    rememberInline(url, ["4"], "previous");
    history.replaceState(null, "", url + "#continue");
    expect(consumeInlineAnswers("current")).toEqual([]);
    expect(location.hash).toBe("");
  } finally {
    history.replaceState(null, "", "/");
  }
});

it("validates each extended language and its native answer path",async()=>{
 vi.stubEnv("NEXT_PUBLIC_ENT_ACTIVITY_PREVIEW","1");
 for(const lang of languages){
 const model=localizedPlan(await content(lang),"/"+lang+path,true,87.5)
 validate(model)
 expect(canResumeChoice(source.slug,lang)).toBe(true)
 expect(model.start).toBe("/"+lang+path+"/take")
 expect(model.reading.guides?.every(g=>g.link.href?.startsWith("/"+lang+"/"))).toBe(true)
 }
})
it("keeps unapproved pages on the original landing even when sample assets exist", async () => {
  const { foundationEnabled } = await import("@/components/entertainment/landing/foundation/rollout");
  const { resolveSource } = await import("@/components/entertainment/landing/foundation/sources");
  const { entertainmentActivityDefinitions } = await import("@/lib/entertainment/activityDefinitions");
  vi.stubEnv("NEXT_PUBLIC_ENT_ACTIVITY_PREVIEW", undefined);
  expect(canResumeChoice("flower","zh")).toBe(true);
  expect(canResumeChoice("inkblot-personality-quiz","zh")).toBe(true);
  expect(canResumeChoice("inkblot-personality-quiz","en")).toBe(false);
  expect(canResumeChoice(source.slug,"ja")).toBe(false);
  const url="/ja"+path+"/take";
  history.replaceState(null,"",url+"#continue");
  try {
    saveChoice(url,source.version,source.questions[0],"5");
    expect(takeChoice(source.slug,source.version,source.questions[0])).toBeUndefined();
    expect(location.hash).toBe("#continue");
  } finally { history.replaceState(null,"","/");sessionStorage.clear(); }
  const released = new Set([
    "abstract-reasoning",
    "adult-age-preferences",
    "amazing-digital-circus",
    "anime-character-archetype-test",
    "annoying-person-test",
    "aptitude-test",
    "attachment-styles",
    "attention-to-detail",
    "avengers-character",
    "barbie-character",
    "bleach",
    "blue-lock",
    "bojack-horseman-character-quiz",
    "chakra",
    "character-strengths",
    "chinese-zodiac",
    "communication-adaptability",
    "communication-style",
    "computer-literacy",
    "conflict-styles",
    "connection-ideals",
    "cultural-dimensions",
    "death-note",
    "dexter",
    "difficult-person-test",
    "disney-princess",
    "dungeons-dragons-class",
    "egen-teto",
    "english-proficiency",
    "financial-accounting",
    "flower",
    "food-choice",
    "freudian-personality",
    "friendship-compatibility",
    "game-of-thrones",
    "german-proficiency",
    "gilmore-girls",
    "gossip-girl",
    "greek-god",
    "harry-potter-character",
    "hazbin-hotel-character-quiz",
    "hello-kitty",
    "hexaco",
    "hogwarts-house-quiz",
    "humor-style-test",
    "ikigai",
    "inner-child-personality-test",
    "intimacy-values",
    "introvert-extrovert",
    "jujutsu-kaisen-character",
    "likable-person-test",
    "logical-reasoning",
    "love-fight-style",
    "love-languages",
    "love-type-16",
    "male-archetype-test",
    "maturity-test",
    "moral-dilemma-test",
    "morality-6",
    "music-taste-test",
    "my-hero-academia-character-quiz",
    "my-little-pony-character-quiz",
    "mythical-creature",
    "nana-character",
    "naruto-character",
    "number-series",
    "numerical-reasoning",
    "optimism-pessimism",
    "overthinking-screener",
    "parenting-style",
    "past-life",
    "people-pleaser",
    "philosopher-personality-test",
    "problem-solving-critical-thinking",
    "relationship-commitment",
    "relationship-preferences",
    "relationship-values",
    "response-color",
    "rizz-test",
    "sales-aptitude",
    "sensory-processing-test",
    "situational-judgement",
    "social-battery-test",
    "socionics",
    "south-park",
    "space-marine-chapter",
    "stranger-things",
    "stupidity-test",
    "superpower-test",
    "synesthesia-test",
    "temperament",
    "twilight-character",
    "values",
    "what-dog-breed-am-i",
    "what-element-am-i",
    "which-tarot-card-are-you",
    "wholesome-partner",
    "wojak",
    "word-skills",
    "zodiac-sign-quiz",

    "aesthetic-core-test",
    "aphantasia-test",
    "apology-language",
    "autobattler-playstyle-quiz",
    "caliper-style-assessment-test",
    "changan-history-quiz",
    "color-season",
    "conservatism",
    "data-entry",
    "dream-train",
    "grammar-test",
    "inkblot-personality-quiz",
    "life-path-number",
    "love-personality",
    "moon-phase",
    "nakshatra-spica-reference",
    "natal-chart",
    "nine-star-ki",
    "patronus-quiz",
    "rice-purity-test",
    "sbti-test",
    "soldier-poet-king-quiz",
    "ten-key-test",
    "typing-speed",
    "weekend-pace",
  ]);
  for (const slug of released) expect(foundationEnabled(slug, "zh")).toBe(true);
  for (const {slug} of entertainmentActivityDefinitions)
    for (const lang of ["zh","en","zh-TW"])
      expect(foundationEnabled(slug,lang)).toBe(
        resolveSource(slug,lang)==="classic" || released.has(slug) || archiveLandingEnabled(slug, lang),
      );
  for (const lang of languages) expect(foundationEnabled("seven-sins-virtues-test",lang)).toBe(false);
  const data = await content("ja");
  expect(renderToStaticMarkup(<Landing {...data} hasArticle path={"/ja"+path} />)).not.toContain("data-ent-foundation");
  vi.stubEnv("NEXT_PUBLIC_ENT_ACTIVITY_PREVIEW","1");
  expect(foundationEnabled("flower","en")).toBe(true);
  expect(foundationEnabled("seven-sins-virtues-test","zh")).toBe(false);
});

it("preserves the owner-frozen historical entries even in bulk preview", async () => {
  const { admitted, usesCollectionCopy } = await import("@/components/entertainment/landing/foundation/admission");
  const { foundationEnabled } = await import("@/components/entertainment/landing/foundation/rollout");
  const protectedSlugs = [
    "8-values-political",
    "aura-color",
    "chiikawa",
    "cps-test",
    "cyberpunk-edgerunners",
    "friendship-quiz",
    "global-history-quiz",
    "gta-6-character-quiz",
    "moral-alignment",
    "political-coordinates",
    "reaction-time-test",
    "spirit-animal",
    "tsundere-dere-type",
    "would-you-rather",
  ];
  for (const preview of [undefined, "1"]) {
    vi.stubEnv("NEXT_PUBLIC_ENT_ACTIVITY_PREVIEW", preview);
    for (const slug of protectedSlugs) {
      for (const lang of ["zh", "zh-TW", "en"]) {
        expect(admitted(slug, lang), slug).toBe(false);
        expect(usesCollectionCopy(slug, lang), slug).toBe(false);
        expect(foundationEnabled(slug, lang), slug).toBe(false);
      }
    }
  }
});
