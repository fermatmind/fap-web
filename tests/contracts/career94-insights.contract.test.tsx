import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { loadArchetypePreview, loadPreviewPreset } from "@/app/(localized)/[locale]/career/assessment/preview-v2/previewData";
import { CareerResultPreview } from "@/components/career/result-v2/CareerResultPreview";
import { selectInsights } from "@/components/career/result-v2/selectInsights";
import { InsightsChapter } from "@/components/career/result-v2/ReadingChapters";
import { getLocalizedContextInsight, getLocalizedProfileInsights, hasLocalizedInsightProfile, insightChapterTitle } from "@/content/career94/insightCopy";
import { getReportReference } from "@/content/career94/reportReferences";
import registry from "@/content/career94/archetypes-registry.json";
import profileCards from "@/content/career94/insight-profile-cards.zh-CN.json";
import type { DeepReportData } from "@/components/career/result-v2/model";
import { career94Insights, getProfileInsights } from "@/content/career94/insights.zh-CN";

const normalize = (text: string) => text.normalize("NFKC").replace(/[^\p{L}\p{N}]/gu, "");
const markup = (html: string) => new DOMParser().parseFromString(html, "text/html");

describe("Career94 chapter 07 research-backed insights", () => {
  it("keeps the exact editorial quotas, readable copy and traceable references", async () => {
    expect(career94Insights).toHaveLength(24);
    const quota = { A: 4, B: 5, C: 5, D: 6, E: 4 } as const;
    for (const [group, count] of Object.entries(quota)) {
      expect(career94Insights.filter(card => card.group === group)).toHaveLength(count);
    }
    expect(new Set(career94Insights.map(card => card.id)).size).toBe(24);
    const report = await loadPreviewPreset(0, true);
    if (report.kind !== "deep") throw new Error("Expected a regular report");
    const page = markup(renderToStaticMarkup(<CareerResultPreview preset={report} />));
    const citations = new Map([...page.querySelectorAll("#chapter-8 ul a")].map(link => [link.textContent?.trim(), link.getAttribute("href")]));
    const unique = new Set<string>();
    for (const card of career94Insights) {
      expect(Object.keys(card).sort()).toEqual(["body", "evidence_label", "group", "id", "match_rules", "title"]);
      expect(card.id).toMatch(/^[a-z0-9-]+$/u);
      expect(normalize(card.title).length, card.id).toBeGreaterThanOrEqual(10);
      expect(normalize(card.title).length, card.id).toBeLessThanOrEqual(24);
      expect(card.body).toHaveLength(2);
      const body = card.body.join("");
      expect(normalize(body).length, card.id).toBeGreaterThanOrEqual(90);
      expect(body.length, card.id).toBeLessThanOrEqual(185);
      const sentences = body.match(/[^。！？]+[。！？]/gu) ?? [];
      expect(sentences.join(""), card.id).toBe(body);
      expect(card.title + body, card.id).not.toMatch(/[％%]|百分之|\d+(?:\.\d+)?\s*倍|[一二两三四五六七八九十百千]+倍|抗\s*AI|保证录用|必然高薪/u);
      for (const key of [card.title, ...sentences].map(normalize)) {
        expect(unique.has(key), card.id).toBe(false);
        unique.add(key);
      }
      expect(citations.get(card.evidence_label), card.id).toMatch(/^https:\/\//u);
      expect(card.match_rules.signals.length, card.id).toBeGreaterThan(0);

      const reference = getReportReference(card.evidence_label);
      for (const locale of ["en", "zh-TW"] as const) {
        const copy = getLocalizedContextInsight(locale, card);
        expect(copy.title, card.id).not.toBe(card.title);
        expect(copy.body, card.id).toHaveLength(2);
        expect(reference[locale], card.id).toBeTruthy();
        if (locale === "en") expect([copy.title, ...copy.body].join(" "), card.id).not.toMatch(/\p{Script=Han}/u);
      }

    }
  });

  it("changes the card topic when a score or constraint changes within the same stage", async () => {
    const report = await loadPreviewPreset(0, true);
    if (report.kind !== "deep") throw new Error("Expected regular transition preview");
    const neutral: DeepReportData = { ...report, directions: [], answers: { ...report.answers,
      style: { coordination: 50, method_discretion: 50, task_switching: 50, external_contact: 50, physical_activity: 50 },
      interest: { R: 35, I: 78, A: 55, S: 50, E: 52, C: 48 },
      value: { predictable_hours: 50, learning_support: 50, visible_benefit: 50, stable_income: 50, advancement_path: 50, flexible_location: 50 },
      context: { ...report.answers.context, training_budget: "over_12m", exploration_goal: "first_direction", night_shifts: null, travel: "accept" },
    } };
    const choose = (candidate: DeepReportData, group: "A" | "B") => selectInsights(candidate).find(card => card.group === group)?.id;
    expect(choose(neutral, "A")).toBe("low-score-filter");
    const interrupted = { ...neutral, answers: { ...neutral.answers, style: { ...neutral.answers.style, task_switching: 35 } } };
    expect(choose(interrupted, "A")).toBe("interest-and-interruptions");
    expect(choose(neutral, "B")).not.toBe("hard-limits-first");
    const constraint = { ...neutral, answers: { ...neutral.answers, context: { ...neutral.answers.context, night_shifts: "cannot" as const } } };
    expect(choose(constraint, "B")).toBe("hard-limits-first");
  });

  it("selects distinct sets for the three real trajectories and prioritizes flat and high-condition profiles", async () => {
    const signatures = new Set<string>();
    for (const [index, stage] of ["transition", "employed", "student"].entries()) {
      const report = await loadPreviewPreset(index, true);
      if (report.kind !== "deep") throw new Error(`Expected regular preview ${stage}`);
      const cards = selectInsights(report);
      expect(cards).toHaveLength(4);
      expect(new Set(cards.map(card => card.group)).size).toBe(4);
      expect(cards[0].group).toBe("D");
      expect(cards[0].match_rules.stages).toContain(stage);
      signatures.add(cards.map(card => card.id).sort().join(","));
      expect(selectInsights(report)).toEqual(cards);
      const page = markup(renderToStaticMarkup(<CareerResultPreview preset={report} />));
      const contextCard = cards.find(card => card.id === "many-priorities") ?? cards[0];
      expect(page.querySelector("#chapter-7 [data-insight]")?.getAttribute("data-insight")).toBe(contextCard.id);
      expect(page.querySelectorAll("#chapter-7 [data-insight], #chapter-7 [data-profile-insight]")).toHaveLength(4);
      expect(page.querySelector("#chapter-7 h2")?.textContent).toBe("容易看错的职业信号");
      for (const node of page.querySelectorAll("#chapter-7 [data-insight]")) {
        expect([...node.querySelectorAll("p")].map(paragraph => paragraph.textContent)).toEqual(contextCard.body);
        expect(node.querySelector("button, details, [hidden]")).toBeNull();
      }
      for (const node of page.querySelectorAll("#chapter-7 [data-insight] a")) {
        const matching = [...page.querySelectorAll("#chapter-8 ul a")].find(link => link.textContent === node.textContent);
        expect(matching?.getAttribute("href")).toBe(node.getAttribute("href"));
      }
      if (stage === "student") {
        expect(cards[1].id).toBe("flat-use-rhythm");
        const entry = { ...report, answers: { ...report.answers, context: { ...report.answers.context, career_stage: "entry" as const } } };
        expect(selectInsights(entry)[0].match_rules.stages).toContain("entry");
        const nonFlat = { ...report, shape: { ...report.shape, flat: false } };
        expect(selectInsights(nonFlat)[1].id).toBe("many-priorities");
      }
    }
    expect(signatures.size).toBe(3);

    const low = await loadPreviewPreset(5, true);
    if (low.kind !== "deep") throw new Error("Expected a complete low-score preview");
    const lowPage = markup(renderToStaticMarkup(<CareerResultPreview preset={low} />));
    expect(lowPage.querySelectorAll("#chapter-7 [data-insight], #chapter-7 [data-profile-insight]")).toHaveLength(4);
  });

  it("renders three distinct situations and checks for each complete profile", async () => {
    const ids = registry.entries.map(({ id }) => id).filter(id => id !== "protected");
    expect(ids).toHaveLength(74);
    expect(Object.keys(profileCards)).toEqual(ids);
    const unique = new Set<string>();
    const localizedUnique = { en: new Set<string>(), "zh-TW": new Set<string>() };
    for (const id of ids) {
      const report = await loadArchetypePreview(id);
      if (report?.kind !== "deep") throw new Error(`Expected complete report for ${id}`);
      const doc = markup(renderToStaticMarkup(<InsightsChapter report={report} />));
      const cards = [...doc.querySelectorAll("#chapter-7 [data-profile-insight]")];
      const copy = getProfileInsights(id);
      expect(cards, id).toHaveLength(3);
      expect(copy, id).toHaveLength(3);
      expect(doc.querySelectorAll("#chapter-7 [data-insight]"), id).toHaveLength(1);
      for (const [index, card] of cards.entries()) {
        const { title, body } = copy[index];
        expect(card.querySelector("h3")?.textContent, id).toBe(title);
        expect([...card.querySelectorAll("p")].map(p => p.textContent), id).toEqual(body);
        expect(body, id).toHaveLength(2);
        expect(card.querySelector("button, details, [hidden]"), id).toBeNull();
        for (const text of [title, ...body].map(normalize)) {
          expect(unique.has(text), id).toBe(false);
          unique.add(text);
        }
      }

      for (const locale of ["en", "zh-TW"] as const) {
        expect(hasLocalizedInsightProfile(locale, id), id).toBe(true);
        const chapter = markup(renderToStaticMarkup(<InsightsChapter report={report} locale={locale} />)).querySelector("#chapter-7");
        expect(chapter?.querySelector("h2")?.textContent, id).toBe(insightChapterTitle[locale]);
        const cards = [...(chapter?.querySelectorAll("[data-profile-insight]") ?? [])];
        expect(cards, id).toHaveLength(3);
        for (const [index, expected] of getLocalizedProfileInsights(locale, id).entries()) {
          expect(cards[index]?.querySelector("h3")?.textContent, id).toBe(expected.title);
          expect([...cards[index].querySelectorAll("p")].map(p => p.textContent), id).toEqual(expected.body);
          for (const text of [expected.title, ...expected.body].map(normalize)) {
            expect(localizedUnique[locale].has(text), `${id}: ${text}`).toBe(false);
            localizedUnique[locale].add(text);
          }
        }
        const context = chapter?.querySelector("[data-insight]");
        const sourceContext = doc.querySelector("[data-insight]");
        expect(context?.getAttribute("data-insight"), id).toBe(sourceContext?.getAttribute("data-insight"));
        expect(context?.getAttribute("data-insight-group"), id).toBe(sourceContext?.getAttribute("data-insight-group"));
        expect(context?.querySelector("a")?.getAttribute("href"), id).toBe(sourceContext?.querySelector("a")?.getAttribute("href"));
        if (locale === "en") expect(chapter?.textContent, id).not.toMatch(/\p{Script=Han}/u);
      }
    }
    expect(unique.size).toBe(666);
    expect(localizedUnique.en.size).toBe(666);
    expect(localizedUnique["zh-TW"].size).toBe(666);
    expect(await loadArchetypePreview("protected")).toMatchObject({ kind: "protected" });
    expect(Object.hasOwn(profileCards, "protected")).toBe(false);
  }, 30_000);
});
