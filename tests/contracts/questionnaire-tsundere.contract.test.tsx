import { checkLandingAndRenderFallback } from "../fixtures/questionnaires/landingRollout";
import { dereProfile, ids } from "@/lib/questionnaires/dereProfiles";
import { prepareQuestionnaireResultReadings } from "@/lib/questionnaires/result-content/readings";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { Questionnaire, QuestionnaireAnswers } from "@/lib/questionnaires/types";
import { isArchetypeConfigurationValid, readQuestionnaireDraft, scoreArchetypeQuestionnaire } from "@/lib/questionnaires/scoring";
import { appendFunSitemapEntries } from "@/lib/entertainment/sitemap";
import { isMissingFunRoute } from "@/lib/entertainment/routing";
import { MoreTests } from "@/components/entertainment/MoreTests";
import { QuestionnaireArchetypeReport } from "@/components/questionnaires/QuestionnaireArchetypeReport";

vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
const quiz = JSON.parse(readFileSync("lib/questionnaires/data/tsundere-dere-type.json", "utf8")) as Questionnaire;
const bytes = readFileSync("tests/fixtures/questionnaires/tsundere-dere-type-reference.json");
const reference = JSON.parse(bytes.toString()) as { questions: Questionnaire["questions"] };
const allA = (): QuestionnaireAnswers => Object.fromEntries(reference.questions.map(q => [q.id, "A"]));
const oracle = (answers: QuestionnaireAnswers) => {
  const counts: Record<string, number> = Object.fromEntries(quiz.directions.map(d => [d.id, 0]));
  for (const question of reference.questions) {
    const option = question.options.find(o => o.id === answers[question.id]);
    if (!option) throw new Error("Reference witness must be complete");
    counts[option.directionId]++;
  }
  const max = Math.max(...Object.values(counts));
  return { counts, winners: Object.keys(counts).filter(id => counts[id] === max).sort() };
};

describe("T031 original four-cultural-expression reflection", () => {
  it("preserves16original situations,16balanced exposures and4complete bilingual reports with explicit framework scope", () => {
    expect(quiz.questions).toEqual(reference.questions); expect(quiz.questions).toHaveLength(16);
    expect(quiz.source.itemBankSha256).toBe(createHash("sha256").update(bytes).digest("hex"));
    expect(new Set(quiz.profiles.map(p => p.seo?.title.en)).size).toBe(4);
    expect(new Set(quiz.profiles.map(p => p.seo?.description.zh)).size).toBe(4);
    expect(isArchetypeConfigurationValid(quiz)).toBe(true); expect(quiz.profiles).toHaveLength(4);
    expect(quiz.source.psychometricValidationCompleted).toBe(false);
    expect(quiz.references?.map(r => r.url)).toContain("https://ucatv.co.jp/ebook/yougosyu/");
    expect(quiz.title).toEqual({ zh: "傲娇类型测试", en: "Dere Type Quiz" });
    for (const direction of quiz.directions) {
      expect(direction.comparisons).toBe(16);
      for (const position of [0, 1, 2, 3]) expect(quiz.questions.filter(q => q.options[position].directionId === direction.id)).toHaveLength(4);
    }
    for (const profile of quiz.profiles) {
      expect(profile.sections).toHaveLength(9);
      expect(profile.seo?.title.en).toContain("Type Result");
      expect(profile.seo?.title.zh).toContain("傲娇");
      expect(new Set(profile.sections.map(s => s.id)).size).toBe(9);
      expect(profile.sections.at(-1)?.paragraphs[0].en).toContain("not a unified, complete or validated psychological classification");
      expect(profile.sections.reduce((n, s) => n + s.paragraphs.map(p => p.en).join(" ").split(/\s+/).length, 0)).toBeGreaterThan(300);
    }
    const check = (value: unknown): void => {
      if (!value || typeof value !== "object") return;
      const v = value as Record<string, unknown>;
      if ("en" in v || "zh" in v) {
        expect(String(v.en)).not.toMatch(/\p{Script=Han}|\bTODO\b|lorem ipsum|placeholder/u);
        expect(String(v.en).length).toBeGreaterThan(0); expect(String(v.zh)).toMatch(/\p{Script=Han}/u);
      } else Object.values(v).forEach(check);
    };
    check(quiz);
    for (const bank of ["disc", "response-color", "social-battery-test", "spirit-animal", "flower", "what-dog-breed-am-i", "mythical-creature", "superpower-test", "moral-alignment", "jungian-archetype", "introvert-extrovert", "temperament", "love-languages", "attachment-styles", "communication-style", "leadership-style", "character-strengths", "learning-style", "procrastinator-type-test", "difficult-person-test", "people-pleaser", "music-taste-test", "aesthetic-core-test", "travel-personality-test", "humor-style-test", "likable-person-test"]) {
      const other = JSON.parse(readFileSync(`lib/questionnaires/data/${bank}.json`, "utf8")) as Questionnaire;
      const prompts = new Set(other.questions.flatMap(q => [q.prompt.en, q.prompt.zh]));
      const options = new Set(other.questions.flatMap(q => q.options.flatMap(o => [o.label.en, o.label.zh])));
      for (const question of quiz.questions) {
        expect(prompts.has(question.prompt.en) || prompts.has(question.prompt.zh)).toBe(false);
        for (const option of question.options) expect(options.has(option.label.en) || options.has(option.label.zh)).toBe(false);
      }
    }
  });

  it("matches independent source addition across all969reachable four-count states and every15highest-match set", () => {
    let states = new Map<string, { counts: Record<string, number>; answers: QuestionnaireAnswers }>([["0|0|0|0", { counts: Object.fromEntries(quiz.directions.map(d => [d.id, 0])), answers: {} }]]);
    for (const question of reference.questions) {
      const next = new Map<string, { counts: Record<string, number>; answers: QuestionnaireAnswers }>();
      for (const state of states.values()) for (const option of question.options) {
        const counts = { ...state.counts, [option.directionId]: state.counts[option.directionId] + 1 };
        next.set(quiz.directions.map(d => counts[d.id]).join("|"), { counts, answers: { ...state.answers, [question.id]: option.id } });
      }
      states = next;
    }
    expect(states.size).toBe(969);
    const keys = new Set<string>(), scenes = new Set<string>();
    const locales = ["en", "zh", "zh-TW"] as const;
    const titles = locales.map(() => new Set<string>());
    const quotes = locales.map(() => new Set<string>());
    const matchSets = new Set<string>();
    for (const { counts, answers } of states.values()) {
      const expected = oracle(answers), actual = scoreArchetypeQuestionnaire(quiz, answers);
      if (actual.status !== "complete") throw new Error("Complete source witness rejected");
      expect(actual.counts).toEqual(counts); expect(actual.counts).toEqual(expected.counts);
      expect([...actual.profileIds].sort()).toEqual(expected.winners);
      expect(Object.values(actual.counts).reduce((sum, count) => sum + count, 0)).toBe(16);
      expect(actual).not.toHaveProperty("secondary"); expect(actual).not.toHaveProperty("matchPercentage");
      const [first, second, third] = Object.values(counts).sort((a,b) => b-a);
      locales.forEach((locale, i) => {
        const persona = dereProfile(actual, locale);
        expect(persona.top.map(j => ids[j]).sort()).toEqual(expected.winners);
        expect(persona.close).toBe(first > second && first-second <= 2 && second >= 4 && second > third);
        if (persona.close) expect(persona.cast.map(j => counts[ids[j]])).toEqual([first, second]);
        expect(persona.title && persona.quote).toBeTruthy();
        titles[i].add(persona.title);
        quotes[i].add(persona.quote);
        keys.add(persona.key);
        scenes.add(persona.scene);
      });
      matchSets.add([...actual.profileIds].sort().join("|"));
    }
    for (const group of [keys, ...titles, ...quotes]) expect(group.size).toBe(27);
    expect(scenes.size).toBe(15);
    expect(matchSets.size).toBe(15);
    console.info("Dere expression tropes: all969reachable four-count states and15highest-match sets; not4^16individual answer executions or psychometric validation.");
  });

  it("keeps all four highest ties, withholds partial results and rejects malformed input or configuration", () => {
    const tie = scoreArchetypeQuestionnaire(quiz, allA());
    if (tie.status !== "complete") throw new Error("Balanced archetype witness rejected");
    expect(Object.values(tie.counts)).toEqual(Array(4).fill(4)); expect(new Set(tie.profileIds)).toEqual(new Set(quiz.profiles.map(p => p.id)));
    const reordered = structuredClone(quiz); reordered.profiles.reverse();
    const same = scoreArchetypeQuestionnaire(reordered, allA());
    if (same.status !== "complete") throw new Error("Reordered source rejected");
    expect(new Set(same.profileIds)).toEqual(new Set(tie.profileIds));
    const partial = allA(); delete partial.DERE_16;
    expect(scoreArchetypeQuestionnaire(quiz, partial)).toEqual({ status: "incomplete", answered: 15 });
    for (const invalid of [null, [], new Date(), { unknown: "A" }, { DERE_01: "na" }, { DERE_01: 1 }]) expect(scoreArchetypeQuestionnaire(quiz, invalid).status).toBe("invalid");
    const bad = structuredClone(quiz); bad.questions[0].options[0].score = 1;
    expect(scoreArchetypeQuestionnaire(bad, {})).toEqual({ status: "unavailable", answered: 0 });
    const draft = { version: quiz.version, savedAt: 123456, answers: { DERE_01: "B" } };
    expect(readQuestionnaireDraft(quiz, JSON.stringify(draft), 123457)).toEqual(draft.answers);
    expect(readQuestionnaireDraft(quiz, JSON.stringify(draft), 123456 + 86400000)).toBeNull();
    const dom = document.createElement("div"); dom.innerHTML = renderToStaticMarkup(<QuestionnaireArchetypeReport quiz={prepareQuestionnaireResultReadings(quiz)} result={tie} locale="en" />);
    expect(dom.querySelectorAll("[data-archetype-match]")).toHaveLength(4); expect(dom.querySelectorAll("h4")).toHaveLength(48);
    const ids = Array.from(dom.querySelectorAll("[id]"), e => e.id); expect(new Set(ids).size).toBe(ids.length);
  });

  it("publishes one bilingual primary entry and all8substantive public guides with native SEO and safe navigation", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://fermatmind.com"); vi.resetModules();
    const entry = await import("@/app/(localized)/[locale]/tests/explore/[slug]/page");
    const guide = await import("@/app/(localized)/[locale]/tests/explore/[slug]/results/[profile]/page");
    const maps = appendFunSitemapEntries([]);
    try {
      for (const locale of ["en", "zh"] as const) {
        const props = { params: Promise.resolve({ locale, slug: quiz.slug }) }, path = `/${locale}/tests/explore/tsundere-dere-type`;
        const html = await checkLandingAndRenderFallback(locale, () => entry.default(props), quiz.slug), metadata = await entry.generateMetadata(props);
        expect(metadata.alternates?.canonical).toBe(`https://fermatmind.com${path}`);
        if (locale === "en") {
          expect(metadata.title).toEqual({ absolute: "Free Dere Type Test: Tsundere, Kuudere, Dandere or Deredere?" });
          expect(metadata.description).toBe("Free 16-question Dere Type Quiz: see how tsundere, kuudere, dandere & deredere combine into 27 profiles with a radar chart & 3 PNG share cards. No sign-up.");
          const dom = document.createElement("div");
          dom.innerHTML = html;
          for (const id of ["dere-scene-preview", "dere-result-preview"]) {
            expect(dom.querySelector(`a[href="#${id}"]`)).not.toBeNull();
            expect(dom.querySelectorAll(`#${id}`)).toHaveLength(1);
          }
        } else {
          expect(metadata.title).toBe(quiz.seoTitle[locale]);
          expect(metadata.description).toBe(quiz.description[locale]);
          expect(html).not.toContain("dere-scene-preview");
          expect(html).not.toContain("dere-result-preview");
        }
        expect(html).toContain(quiz.instructions![locale]);
        expect(html).toContain(locale === "zh" ? "原创象征测验" : "Original symbolic quiz");
        expect(quiz.resultHeading?.[locale]).toBeTruthy();
        for (const section of quiz.guide.slice(0, 3)) expect(html).toContain(section.paragraphs[0][locale]);
        const hub = renderToStaticMarkup(<MoreTests locale={locale} />); expect(hub).toContain(`href="${path}"`); expect(hub).not.toContain("/tests/play/tsundere-dere-type");
        for (const profile of quiz.profiles) {
          const publicPath = `${path}/results/${profile.id}`, props = { params: Promise.resolve({ locale, slug: quiz.slug, profile: profile.id }) };
          const rendered = renderToStaticMarkup(await guide.default(props)), meta = await guide.generateMetadata(props), dom = document.createElement("div"); dom.innerHTML = rendered;
          expect(dom.querySelector("h1")?.textContent).toBe(profile.title[locale]);
          for (const section of profile.sections) {
            expect(dom.querySelector(`#report-${section.id} h2`)?.textContent).toBe(section.title[locale]);
            for (const paragraph of section.paragraphs) expect(dom.textContent).toContain(paragraph[locale]);
          }
          expect(meta.title).toBe(profile.seo!.title[locale]);
          expect(meta.description).toBe(profile.seo!.description[locale]);
          expect(meta.alternates?.canonical).toBe(`https://fermatmind.com${publicPath}`);
          expect(meta.alternates?.languages).toMatchObject({ en: `https://fermatmind.com/en/tests/explore/tsundere-dere-type/results/${profile.id}`, "zh-CN": `https://fermatmind.com/zh/tests/explore/tsundere-dere-type/results/${profile.id}` });
          expect(maps.some(e => e.loc === `https://fermatmind.com${publicPath}`)).toBe(true); expect(isMissingFunRoute(publicPath)).toBe(false);
          expect(rendered).not.toContain("data-archetype-count"); if (locale === "en") expect(dom.textContent).not.toMatch(/\p{Script=Han}/u);
        }
      }
    } finally { vi.unstubAllEnvs(); vi.resetModules(); }
  });
});
