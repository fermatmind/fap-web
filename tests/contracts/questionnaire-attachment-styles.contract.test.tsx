import { expectGuideLanguages } from "../fixtures/questionnaires/guideLanguages";
import { isExcludedResult } from "@/lib/seo/resultSearchPolicy";
import { prepareQuestionnaireResultReadings } from "@/lib/questionnaires/result-content/readings";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { Questionnaire, QuestionnaireAnswers } from "@/lib/questionnaires/types";
import { isAttachmentConfigurationValid, scoreAttachmentQuestionnaire } from "@/lib/questionnaires/attachment";
import { readQuestionnaireDraft, scoreQuestionnaire } from "@/lib/questionnaires/scoring";
import { QuestionnaireAttachmentReport } from "@/components/questionnaires/QuestionnaireAttachmentReport";
import { appendFunSitemapEntries } from "@/lib/entertainment/sitemap";
import { isMissingFunRoute } from "@/lib/entertainment/routing";
import { MoreTests } from "@/components/entertainment/MoreTests";
vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
const quiz = JSON.parse(readFileSync("lib/questionnaires/data/attachment-styles.json", "utf8")) as Questionnaire;
const bytes = readFileSync("tests/fixtures/questionnaires/attachment-styles-reference.json");
const source = JSON.parse(bytes.toString()) as { questions: Questionnaire["questions"] };
const all = (value = "3"): QuestionnaireAnswers => Object.fromEntries(source.questions.map(q => [q.id, value]));
const keyed = (score: number): QuestionnaireAnswers => Object.fromEntries(source.questions.map(q => [q.id, String(q.reverse ? 6 - score : score)]));

describe("T017 original adult relationship frequency reflection", () => {
  it("binds24original items, two12-item axes/eight reverse keys and four full bilingual concept guides", () => {
    expect(quiz.questions).toEqual(source.questions); expect(quiz.questions).toHaveLength(24);
    expect(quiz.source.itemBankSha256).toBe(createHash("sha256").update(bytes).digest("hex"));
    expect(isAttachmentConfigurationValid(quiz)).toBe(true); expect(quiz.source.psychometricValidationCompleted).toBe(false);
    for (const d of quiz.directions) {
      const qs = quiz.questions.filter(q => q.options[0].directionId === d.id); expect(qs).toHaveLength(12); expect(qs.filter(q => q.reverse)).toHaveLength(4);
    }
    for (const p of quiz.profiles) {
      expect(p.directionIds).toEqual(["anxiety", "avoidance"]); expect(p.sections).toHaveLength(9);
      expect(p.sections.slice(0, 8).flatMap(s => s.paragraphs.map(p => p.en)).join(" ").split(/\s+/).length).toBeGreaterThan(450);
      expect(p.sections.at(-1)?.paragraphs[0].en).toContain("not the ECR"); expect(p.seo?.title.en).toBeTruthy(); expect(p.seo?.description.zh).toBeTruthy();
    }
    const text = (v: unknown): void => {
      if (!v || typeof v !== "object") return;
      const o = v as Record<string, unknown>;
      if ("en" in o || "zh" in o) { expect(o.en).not.toMatch(/\p{Script=Han}|\bTODO\b|lorem ipsum|placeholder/u); expect(o.zh).toMatch(/\p{Script=Han}/u); }
      else Object.values(o).forEach(text);
    };
    text(quiz); expect(new Set(quiz.questions.map(q => q.prompt.en)).size).toBe(24);
    expect(new Set(quiz.profiles.map(p => p.seo!.title.en)).size).toBe(4);
  });
  it("matches650source-DP individual-axis states, including reverse keys, NA, valid-count boundaries and rounding", () => {
    let tested = 0;
    for (const direction of quiz.directions) {
      const qs = source.questions.filter(q => q.options[0].directionId === direction.id);
      let states = new Map<string, string[]>([["0,0", []]]);
      for (const question of qs) {
        const next = new Map<string, string[]>();
        for (const [key, witness] of states) {
          const [rated, sum] = key.split(",").map(Number);
          for (const o of question.options) {
            const score = typeof o.score === "number" ? question.reverse ? 6 - o.score : o.score : null;
            next.set(`${rated + (score === null ? 0 : 1)},${sum + (score ?? 0)}`, [...witness, o.id]);
          }
        }
        states = next;
      }
      expect(states.size).toBe(325);
      for (const [key, witness] of states) {
        const [rated, sum] = key.split(",").map(Number), answers = all(); qs.forEach((q, i) => { answers[q.id] = witness[i]; });
        const result = scoreQuestionnaire(quiz, answers);
        if (result.status !== "complete" || !("attachmentAxes" in result)) throw new Error("Full source witness rejected");
        expect(result.attachmentAxes[direction.id]).toEqual({ sum, rated, total: 12, mean: rated >= 8 ? Math.round(sum / rated * 10) / 10 : null });
        expect(result.attachmentAxes[direction.id === "anxiety" ? "avoidance" : "anxiety"].mean).toBe(3);
        expect(result).not.toHaveProperty("profileIds"); expect(result).not.toHaveProperty("total"); tested++;
      }
    }
    expect(tested).toBe(650);
    console.info("650individual-axis source-DP witnesses covering325rated/sum states per axis; not6^24individual answers, joint Cartesian coverage or psychometric validation.");
  });
  it("keeps independent continuous means, no classifications, and distinct missing/invalid/unavailable states", () => {
    for (const value of [1, 3, 5]) {
      const result = scoreAttachmentQuestionnaire(quiz, keyed(value)); if (result.status !== "complete") throw new Error("Rejected keyed input");
      for (const axis of Object.values(result.attachmentAxes)) expect(axis.mean).toBe(value);
      expect(result).not.toHaveProperty("leaders"); expect(result).not.toHaveProperty("type");
    }
    const absent = scoreAttachmentQuestionnaire(quiz, all("na")); if (absent.status !== "complete") throw new Error("Rejected NA input");
    for (const axis of Object.values(absent.attachmentAxes)) expect(axis).toEqual({ sum: 0, rated: 0, total: 12, mean: null });
    const partial = all(); delete partial[quiz.questions.at(-1)!.id]; expect(scoreAttachmentQuestionnaire(quiz, partial)).toEqual({ status: "incomplete", answered: 23 });
    for (const bad of [null, [], "3", Object.create({ inherited: "3" }), { ...all(), unknown: "3" }, { ...all(), [quiz.questions[0].id]: "0" }, { ...all(), [quiz.questions[0].id]: 3 }]) expect(scoreAttachmentQuestionnaire(quiz, bad).status).toBe("invalid");
    for (const mutate of [(q: Questionnaire) => { q.minimumRatedItems = 1; }, (q: Questionnaire) => { q.questions[0].reverse = true; }, (q: Questionnaire) => { q.questions[0].options[0].directionId = "avoidance"; }, (q: Questionnaire) => { q.profiles[0].directionIds.reverse(); }, (q: Questionnaire) => { q.questions[0].id = q.questions[1].id; }, (q: Questionnaire) => { q.questions[0].options[5].score = 0; }]) {
      const broken = structuredClone(quiz); mutate(broken); expect(scoreAttachmentQuestionnaire(broken, all()).status).toBe("unavailable");
    }
  });
  it("restores only current complete or partial24hour drafts", () => {
    const now = 1000000000, draft = (version = quiz.version, savedAt = now) => JSON.stringify({ version, savedAt, answers: all() });
    expect(readQuestionnaireDraft(quiz, draft(), now)).toEqual(all()); expect(readQuestionnaireDraft(quiz, draft("other"), now)).toBeNull();
    expect(readQuestionnaireDraft(quiz, draft(quiz.version, now - 86400000), now)).toBeNull();
    expect(readQuestionnaireDraft(quiz, JSON.stringify({ version: quiz.version, savedAt: now, answers: { bad: "3" } }), now)).toBeNull();
  });
  it("renders four full36section guides and only draws a continuous point when both means exist", () => {
    for (const locale of ["en", "zh"] as const) for (const value of ["3", "na"]) {
      const result = scoreAttachmentQuestionnaire(quiz, all(value)); if (result.status !== "complete") throw new Error("Rejected input");
      const dom = document.createElement("div"); dom.innerHTML = renderToStaticMarkup(<QuestionnaireAttachmentReport quiz={prepareQuestionnaireResultReadings(quiz)} result={result} locale={locale} />);
      expect(dom.querySelectorAll("[data-attachment-axis]")).toHaveLength(2); expect(dom.querySelectorAll("h4")).toHaveLength(48); expect(dom.querySelectorAll("[data-attachment-profile]")).toHaveLength(4);
      const guideLinks = dom.querySelectorAll<HTMLAnchorElement>('[data-attachment-profile] > a[href*="/results/"]');
      expect(guideLinks).toHaveLength(4);
      for (const guide of guideLinks) {
        expect(guide.target).toBe("_blank");
        expect(guide.rel).toContain("noopener");
        expect(guide.textContent).toContain(locale === "zh" ? "（新标签页）" : " (new tab)");
      }
      expect(dom.querySelectorAll("[data-attachment-insufficient]")).toHaveLength(value === "na" ? 1 : 0);
      expect(dom.querySelectorAll("[data-attachment-map]")).toHaveLength(value === "na" ? 0 : 1);
      const ids = Array.from(dom.querySelectorAll("[id]"), x => x.id); expect(new Set(ids).size).toBe(ids.length);
      if (value === "na") for (const mean of dom.querySelectorAll("[data-attachment-mean]")) expect(mean.textContent).not.toMatch(/0|3\.0/);
      else expect(dom.querySelector('svg[role="img"]')?.getAttribute("aria-label")).toContain("3.0");
    }
    const mixed = all("na"); for (const q of source.questions.filter(q => q.options[0].directionId === "anxiety")) mixed[q.id] = "3";
    const result = scoreAttachmentQuestionnaire(quiz, mixed); if (result.status !== "complete") throw new Error("Rejected mixed input");
    expect(renderToStaticMarkup(<QuestionnaireAttachmentReport quiz={prepareQuestionnaireResultReadings(quiz)} result={result} locale="en" />)).not.toContain("data-attachment-map");
  });
  it("publishes ten native bilingual entry/guideURLs with complete bodies, individual SEO and safe navigation", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://fermatmind.com"); vi.resetModules();
    const entry = await import("@/app/(localized)/[locale]/tests/explore/[slug]/page"), guide = await import("@/app/(localized)/[locale]/tests/explore/[slug]/results/[profile]/page"), maps = appendFunSitemapEntries([]);
    try {
      for (const locale of ["en", "zh"] as const) {
        const path = `/${locale}/tests/explore/attachment-styles`, props = { params: Promise.resolve({ locale, slug: quiz.slug }) };
        const html = renderToStaticMarkup(await entry.default(props)), metadata = await entry.generateMetadata(props);
        expect(metadata.title).toBe(quiz.seoTitle[locale]); expect(metadata.alternates?.canonical).toBe(`https://fermatmind.com${path}`);
        const entryDom = document.createElement("div"); entryDom.innerHTML = html;
        const normalize = (text: string) => text.replace(/\[\d+\]/g, "").replace(/\s+/g, " ").trim();
        expect(entryDom.textContent).toContain(locale === "zh" ? "这份测试不保存答题进度" : "This quiz does not save your progress");
        expect(entryDom.textContent).not.toContain(locale === "zh" ? "24小时" : "24 hours");
        for (const section of quiz.guide.slice(0, 3)) expect(normalize(entryDom.textContent ?? "")).toContain(normalize(section.paragraphs[0][locale]));
        expect(renderToStaticMarkup(<MoreTests locale={locale} />)).toContain(`href="${path}"`);
        for (const profile of quiz.profiles) {
          const publicPath = `${path}/results/${profile.id}`, props = { params: Promise.resolve({ locale, slug: quiz.slug, profile: profile.id }) };
          const rendered = renderToStaticMarkup(await guide.default(props)), meta = await guide.generateMetadata(props), dom = document.createElement("div"); dom.innerHTML = rendered;
          expect(dom.querySelector("h1")?.textContent).toBe(profile.title[locale]);
          for (const section of profile.sections) for (const paragraph of section.paragraphs) expect(dom.textContent).toContain(paragraph[locale]);
          expect(meta.title).toBe(profile.seo!.title[locale]); expect(meta.description).toBe(profile.seo!.description[locale]);
          expect(meta.alternates?.canonical).toBe(`https://fermatmind.com${publicPath}`); expectGuideLanguages(meta, { en: `https://fermatmind.com/en/tests/explore/attachment-styles/results/${profile.id}`, "zh-CN": `https://fermatmind.com/zh/tests/explore/attachment-styles/results/${profile.id}` });
          expect(maps.some(e => e.loc === `https://fermatmind.com${publicPath}`)).toBe(!isExcludedResult(publicPath)); expect(isMissingFunRoute(publicPath)).toBe(false);
          expect(rendered).not.toContain("data-attachment-axis"); if (locale === "en") expect(dom.textContent).not.toMatch(/\p{Script=Han}/u);
        }
      }
    } finally { vi.unstubAllEnvs(); vi.resetModules(); }
  });
});
