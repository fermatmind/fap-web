import { expectGuideLanguages } from "../fixtures/questionnaires/guideLanguages";
import { isExcludedResult } from "@/lib/seo/resultSearchPolicy";
import { prepareQuestionnaireResultReadings } from "@/lib/questionnaires/result-content/readings";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { Questionnaire, QuestionnaireAnswers } from "@/lib/questionnaires/types";
import { isLikertConfigurationValid, readQuestionnaireDraft, scoreQuestionnaire } from "@/lib/questionnaires/scoring";
import { QuestionnaireValuesReport } from "@/components/questionnaires/QuestionnaireValuesReport";
import { appendFunSitemapEntries } from "@/lib/entertainment/sitemap";
import { isMissingFunRoute } from "@/lib/entertainment/routing";
import { MoreTests } from "@/components/entertainment/MoreTests";
vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
const quiz = JSON.parse(readFileSync("lib/questionnaires/data/values.json", "utf8")) as Questionnaire;
const bytes = readFileSync("tests/fixtures/questionnaires/values-reference.json");
const source = JSON.parse(bytes.toString()) as { questions: Questionnaire["questions"] };
const all = (value = "3"): QuestionnaireAnswers => Object.fromEntries(source.questions.map(q => [q.id, value === "na" ? value : q.reverse ? String(6 - Number(value)) : value]));

describe("T053 original classic ten-value importance reflection", () => {
  it("binds30original bilingual importance items to ten three-item parts and ten full9section guides", () => {
    expect(quiz.questions).toEqual(source.questions); expect(quiz.questions).toHaveLength(30); expect(isLikertConfigurationValid(quiz)).toBe(true);
    expect(quiz.source.itemBankSha256).toBe(createHash("sha256").update(bytes).digest("hex")); expect(quiz.source.psychometricValidationCompleted).toBe(false);
    expect(quiz.directions.map(d => d.id)).toEqual(["self-direction", "stimulation", "hedonism", "achievement", "power", "security", "conformity", "tradition", "benevolence", "universalism"]);
    expect(quiz.questions.filter(q => q.reverse)).toHaveLength(0); expect(quiz.minimumRatedItems).toBe(3);
    for (const d of quiz.directions) expect(quiz.questions.filter(q => q.options[0].directionId === d.id)).toHaveLength(3);
    for (const p of quiz.profiles) {
      expect(p.directionIds).toEqual([p.id]); expect(p.sections).toHaveLength(9);
      expect(p.sections.slice(0, 8).flatMap(s => s.paragraphs.map(p => p.en)).join(" ").split(/\s+/).length).toBeGreaterThan(400);
      expect(p.seo?.title.en).toBeTruthy(); expect(p.seo?.description.zh).toBeTruthy();
    }
    const text = (v: unknown): void => {
      if (!v || typeof v !== "object") return;
      const o = v as Record<string, unknown>;
      if ("en" in o || "zh" in o) { expect(o.en).not.toMatch(/\p{Script=Han}|\bTODO\b|lorem ipsum|placeholder/u); expect(o.zh).toMatch(/\p{Script=Han}/u); }
      else Object.values(o).forEach(text);
    };
    text(quiz);
    for (const bank of ["disc", "response-color", "social-battery-test", "spirit-animal", "flower", "what-dog-breed-am-i", "mythical-creature", "superpower-test", "moral-alignment", "jungian-archetype", "introvert-extrovert", "temperament", "love-languages", "attachment-styles", "communication-style", "leadership-style", "humor-style-test", "travel-personality-test", "aesthetic-core-test", "music-taste-test", "people-pleaser", "difficult-person-test", "likable-person-test", "procrastinator-type-test", "learning-style", "character-strengths", "tsundere-dere-type", "hogwarts-house-quiz", "greek-god", "which-tarot-card-are-you", "what-element-am-i", "aura-color", "past-life", "moon-phase", "bojack-horseman-character-quiz", "chiikawa", "disney-princess", "naruto-character", "death-note", "bleach", "star-wars-character", "hello-kitty", "dungeons-dragons-class", "type-ab", "sdt-motivation", "socionics", "optimism-pessimism"]) {
      const other = JSON.parse(readFileSync(`lib/questionnaires/data/${bank}.json`, "utf8")) as Questionnaire;
      const prompts = new Set(other.questions.flatMap(q => [q.prompt.en, q.prompt.zh]));
      for (const question of quiz.questions) expect(prompts.has(question.prompt.en) || prompts.has(question.prompt.zh)).toBe(false);
    }
    expect(new Set(quiz.questions.map(q => q.prompt.en)).size).toBe(30); expect(new Set(quiz.profiles.map(p => p.seo!.title.en)).size).toBe(10);
  });
  it("matches280source-DP individual-part states, preserving importance means with all3ratings required", () => {
    let tested = 0;
    for (const direction of quiz.directions) {
      const qs = source.questions.filter(q => q.options[0].directionId === direction.id);
      let states = new Map<string, string[]>([["0,0", []]]);
      for (const question of qs) {
        const next = new Map<string, string[]>();
        for (const [key, witness] of states) {
          const [rated, sum] = key.split(",").map(Number);
          for (const o of question.options) {
            const value = o.score === null ? null : question.reverse ? 6 - o.score! : o.score!;
            next.set(`${rated + (typeof value === "number" ? 1 : 0)},${sum + (value ?? 0)}`, [...witness, o.id]);
          }
        }
        states = next;
      }
      expect(states.size).toBe(28);
      for (const [key, witness] of states) {
        const [rated, sum] = key.split(",").map(Number), answers = all(); qs.forEach((q, i) => { answers[q.id] = witness[i]; });
        const result = scoreQuestionnaire(quiz, answers);
        if (result.status !== "complete" || !("facets" in result)) throw new Error("Full source witness rejected");
        expect(result.facets[direction.id]).toEqual({ sum, rated, total: 3, mean: rated >= 3 ? Math.round(sum / rated * 10) / 10 : null });
        for (const other of quiz.directions.filter(d => d.id !== direction.id)) expect(result.facets[other.id].mean).toBe(3);
        expect(result).not.toHaveProperty("leaders"); expect(result).not.toHaveProperty("total"); tested++;
      }
    }
    expect(tested).toBe(280);
    console.info("280individual-part source-DP witnesses covering28rated/sum states each with0reverseitems; not6^30individual answers, Cartesian coverage or psychometric validation.");
  });
  it("distinguishes not-important from NA, rejects incomplete/malformed input and invalid configurations, and restores current drafts", () => {
    for (const value of ["1", "5", "na"]) {
      const result = scoreQuestionnaire(quiz, all(value)); if (result.status !== "complete" || !("facets" in result)) throw new Error("Rejected input");
      for (const facet of Object.values(result.facets)) expect(facet.mean).toBe(value === "na" ? null : Number(value));
    }
    const partial = all(); delete partial[quiz.questions.at(-1)!.id]; expect(scoreQuestionnaire(quiz, partial)).toEqual({ status: "incomplete", answered: 29 });
    for (const bad of [null, [], "3", Object.create({ inherited: "3" }), { ...all(), unknown: "3" }, { ...all(), [quiz.questions[0].id]: "0" }, { ...all(), [quiz.questions[0].id]: 3 }]) expect(scoreQuestionnaire(quiz, bad).status).toBe("invalid");
    for (const mutate of [(q: Questionnaire) => { q.minimumRatedItems = 5; }, (q: Questionnaire) => { q.questions[0].options[0].directionId = "unknown"; }, (q: Questionnaire) => { q.profiles[0].directionIds = ["stimulation"]; }, (q: Questionnaire) => { q.questions[0].id = q.questions[1].id; }, (q: Questionnaire) => { q.questions[0].options[5].score = 0; }]) {
      const broken = structuredClone(quiz); mutate(broken); expect(scoreQuestionnaire(broken, all()).status).toBe("unavailable");
    }
    const now = 1000000000, draft = (version = quiz.version, savedAt = now) => JSON.stringify({ version, savedAt, answers: all() });
    expect(readQuestionnaireDraft(quiz, draft(), now)).toEqual(all()); expect(readQuestionnaireDraft(quiz, draft("other"), now)).toBeNull(); expect(readQuestionnaireDraft(quiz, draft(quiz.version, now - 86400000), now)).toBeNull();
  });
  it("uses its own10part report, all90unique full sections, explicit NA and no social-battery interpretation", () => {
    for (const locale of ["en", "zh"] as const) for (const value of ["5", "na"]) {
      const result = scoreQuestionnaire(quiz, all(value)); if (result.status !== "complete" || !("facets" in result)) throw new Error("Rejected input");
      const dom = document.createElement("div"); dom.innerHTML = renderToStaticMarkup(<QuestionnaireValuesReport quiz={prepareQuestionnaireResultReadings(quiz)} result={result} locale={locale} />);
      expect(dom.querySelectorAll("[data-values-facet]")).toHaveLength(10); expect(dom.querySelectorAll("h4")).toHaveLength(110); expect(dom.querySelectorAll("[data-values-profile]")).toHaveLength(10);
      expect(dom.querySelectorAll("[data-values-insufficient]")).toHaveLength(value === "na" ? 1 : 0);
      const ids = Array.from(dom.querySelectorAll("[id]"), x => x.id); expect(new Set(ids).size).toBe(ids.length);
      expect(dom.textContent).not.toMatch(/battery|quiet recovery|coordination load|社交电量|安静恢复|learning effectiveness|format preferences|学习效果|PPS item/);
      if (value === "na") for (const mean of dom.querySelectorAll("[data-values-mean]")) expect(mean.textContent).not.toMatch(/0|3\.0/);
    }
  });
  it("checks joint relative-score witnesses, identical ratings, unrounded arithmetic and missing baseline", () => {
    const render = (answers: QuestionnaireAnswers) => {
      const result = scoreQuestionnaire(quiz, answers); if (result.status !== "complete" || !("facets" in result)) throw new Error("Rejected joint witness");
      const dom = document.createElement("div"); dom.innerHTML = renderToStaticMarkup(<QuestionnaireValuesReport quiz={prepareQuestionnaireResultReadings(quiz)} result={result} locale="en" />); return dom;
    };
    for (const value of ["1", "3", "5"]) {
      const dom = render(all(value)); expect(dom.querySelector("[data-values-baseline]")?.textContent).toBe(`${value}.00`);
      for (const e of dom.querySelectorAll("[data-values-relative]")) expect(e.textContent).toBe("0.00");
    }
    for (const direction of quiz.directions) for (const high of [true, false]) {
      const answers = all(high ? "1" : "5");
      for (const q of source.questions.filter(q => q.options[0].directionId === direction.id)) answers[q.id] = high ? "5" : "1";
      const dom = render(answers); expect(dom.querySelector("[data-values-baseline]")?.textContent).toBe(high ? "1.40" : "4.60");
      for (const d of quiz.directions) expect(dom.querySelector(`[data-values-facet="${d.id}"] [data-values-relative]`)?.textContent).toBe(d.id === direction.id ? (high ? "+3.60" : "-3.60") : (high ? "-0.40" : "+0.40"));
    }
    const answers = all("2"), qs = source.questions.filter(q => q.options[0].directionId === "self-direction"); qs.forEach((q, i) => { answers[q.id] = i === 0 ? "1" : "2"; });
    let dom = render(answers); expect(dom.querySelector('[data-values-facet="self-direction"] [data-values-mean]')?.textContent).toBe("1.67 / 5");
    expect(dom.querySelector("[data-values-baseline]")?.textContent).toBe("1.97"); expect(dom.querySelector('[data-values-facet="self-direction"] [data-values-relative]')?.textContent).toBe("-0.30");
    answers[qs[0].id] = "na"; dom = render(answers); expect(dom.querySelector("[data-values-baseline]")?.textContent).toBe("Insufficient information");
    for (const e of dom.querySelectorAll("[data-values-relative]")) expect(e.textContent).toBe("Insufficient information");
    expect(dom.querySelector('[data-values-facet="self-direction"] [data-values-mean]')?.textContent).toBe("Insufficient information");
    expect(dom.querySelector('[data-values-facet="stimulation"] [data-values-mean]')?.textContent).toBe("2.00 / 5"); expect(dom.querySelectorAll("h4")).toHaveLength(110);
  });
  it("publishes twenty-two native bilingual entry/guideURLs with complete bodies and individual SEO", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://fermatmind.com"); vi.resetModules();
    const entry = await import("@/app/(localized)/[locale]/tests/explore/[slug]/page"), guide = await import("@/app/(localized)/[locale]/tests/explore/[slug]/results/[profile]/page"), maps = appendFunSitemapEntries([]);
    try {
      for (const locale of ["en", "zh"] as const) {
        const path = `/${locale}/tests/explore/values`, props = { params: Promise.resolve({ locale, slug: quiz.slug }) };
        const html = renderToStaticMarkup(await entry.default(props)), metadata = await entry.generateMetadata(props);
        expect(metadata.title).toBe(quiz.seoTitle[locale]); expect(metadata.alternates?.canonical).toBe(`https://fermatmind.com${path}`);
        const entryDom = document.createElement("div"); entryDom.innerHTML = html;
        for (const section of quiz.guide.slice(0, 3)) expect(entryDom.textContent).toContain(section.paragraphs[0][locale]);
        expect(renderToStaticMarkup(<MoreTests locale={locale} />)).toContain(`href="${path}"`);
        for (const profile of quiz.profiles) {
          const publicPath = `${path}/results/${profile.id}`, props = { params: Promise.resolve({ locale, slug: quiz.slug, profile: profile.id }) };
          const rendered = renderToStaticMarkup(await guide.default(props)), meta = await guide.generateMetadata(props), dom = document.createElement("div"); dom.innerHTML = rendered;
          expect(dom.querySelector("h1")?.textContent).toBe(profile.title[locale]); for (const section of profile.sections) for (const paragraph of section.paragraphs) expect(dom.textContent).toContain(paragraph[locale]);
          expect(meta.title).toBe(profile.seo!.title[locale]); expect(meta.description).toBe(profile.seo!.description[locale]); expect(meta.alternates?.canonical).toBe(`https://fermatmind.com${publicPath}`);
          expectGuideLanguages(meta, { en: `https://fermatmind.com/en/tests/explore/values/results/${profile.id}`, "zh-CN": `https://fermatmind.com/zh/tests/explore/values/results/${profile.id}` });
          expect(maps.some(e => e.loc === `https://fermatmind.com${publicPath}`)).toBe(!isExcludedResult(publicPath)); expect(isMissingFunRoute(publicPath)).toBe(false);
          expect(rendered).not.toContain("data-values-facet"); if (locale === "en") expect(dom.textContent).not.toMatch(/\p{Script=Han}/u);
        }
      }
    } finally { vi.unstubAllEnvs(); vi.resetModules(); }
  });
});
