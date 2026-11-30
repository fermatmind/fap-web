import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { loadArchetypePreview } from "@/app/(localized)/[locale]/career/assessment/preview-v2/previewData";
import { readingHistory } from "@/components/career/result-v2/readingData";
import { HistoryChapter } from "@/components/career/result-v2/ReadingChapters";
import recommendations from "@/content/career94/recommendation-profiles.zh-CN.json";
import pool from "@/content/career94/career-pool-434.zh-CN.json";
import figures from "@/content/career94/historical-figures-map.json";
import type { Career94Figure, Career94Occupation } from "@/content/career94/schema";
import { globalHistoryResultPath } from "@/lib/entertainment/global-history/config";
import { displayHistoryPerson } from "@/lib/entertainment/global-history/traditional-roster";
import historyEnglish from "@/content/career94/history-case-reading.en.json";
import historyTraditional from "@/content/career94/history-case-reading.zh-TW.json";
import traditionalTrials from "@/content/career94/history-profile-cases.zh-TW.json";
import { historyFlagships } from "@/lib/entertainment/global-history/flagship-profiles";
import { findHistoryPerson, historyPeople } from "@/lib/entertainment/global-history/people";
import { historyStandards } from "@/lib/entertainment/global-history/standard-profiles";
import profiles from "@/content/career94/history-profile-cases.zh-CN.json";
import registry from "@/content/career94/archetypes-registry.json";

const jobs = new Map((pool.entries as Career94Occupation[]).map(job => [job.canonical_slug, job]));
const entries = figures.entries as (Career94Figure & { portrait_evidence?: string })[];
const mapped = entries.filter(entry => entry.matches.length > 0);


describe("Career94 historical career cases", () => {
  it("binds the roster, actual result routes, portrait evidence and primary career slugs", () => {
    expect(entries).toHaveLength(488);
    expect(new Set(entries.map(entry => entry.id))).toEqual(new Set(historyPeople.map(person => person.id)));
    expect(mapped).toHaveLength(167);
    const validRecommendationSlugs = new Set(Object.keys(recommendations.entries));

    const copy = new Set<string>();
    const verifySentence = (sentence: string | undefined, label: string) => {
      const normalized = sentence?.normalize("NFKC").replace(/[^\p{L}\p{N}]/gu, "") ?? "";
      expect(normalized.length, label).toBeGreaterThan(8);
      expect(sentence?.match(/[。！？]/gu), label).toHaveLength(1);
      expect(copy.has(normalized), label).toBe(false);
      copy.add(normalized);
    };

    for (const { id, href, name_zh, field_zh, work, context, matches, portrait_evidence } of entries) {
      const person = findHistoryPerson(id);
      expect(person, id).toBeDefined();
      expect(name_zh, id).toBe(person?.name.zh);
      expect(field_zh, id).toBe(person?.field.zh);
      expect(href, id).toBe(globalHistoryResultPath("zh", id));
      if (!matches.length) continue;

      verifySentence(work, `${id}/work`);
      verifySentence(context, `${id}/context`);
      if (portrait_evidence) {
        const sources = [
          person?.bio.zh,
          historyStandards[id]?.narrative.zh,
          ...(historyFlagships[id]?.episodes.map(episode => episode.paragraphs.zh) ?? []),
        ];
        expect(sources.some(source => source?.includes(portrait_evidence)), id).toBe(true);
      }
      expect(new Set(matches.map(match => match.canonical_slug)).size, id).toBe(matches.length);
      for (const { canonical_slug, scene_cluster, basis } of matches) {
        const job = jobs.get(canonical_slug);
        expect(job, canonical_slug).toBeDefined();
        expect(job?.recommend_alias_of, canonical_slug).toBeUndefined();
        expect(validRecommendationSlugs.has(canonical_slug), canonical_slug).toBe(true);
        expect(scene_cluster, canonical_slug).toBeTruthy();
        expect(scene_cluster, canonical_slug).toBe(job?.scene_cluster);
        verifySentence(basis, `${id}/${canonical_slug}/basis`);
      }
    }
    expect(mapped.filter(entry => entry.portrait_evidence).length).toBeGreaterThanOrEqual(70);
  });

  it("uses one evidence-linked case and one original exercise per complete profile", async () => {
    const ids = registry.entries.map(({ id }) => id).filter(id => id !== "protected");
    expect(Object.keys(profiles)).toEqual(ids);
    expect(Object.keys(historyEnglish)).toEqual(ids);
    expect(Object.keys(historyTraditional)).toEqual(ids);
    expect(Object.keys(traditionalTrials)).toEqual(ids);
    expect(ids).toHaveLength(74);
    const selectedPeople = new Set<string>();
    const exercises = new Set<string>();
    for (const id of ids) {
      const report = await loadArchetypePreview(id);
      if (report?.kind !== "deep") throw new Error(`Expected full preview for ${id}`);
      const { person, trial } = profiles[id as keyof typeof profiles];
      const figure = mapped.find(entry => entry.id === person);
      expect(figure?.portrait_evidence, id).toBeTruthy();
      expect(selectedPeople.has(person), id).toBe(false);
      selectedPeople.add(person);
      const normalized = trial.normalize("NFKC").replace(/[^\p{L}\p{N}]/gu, "");
      expect(normalized.length, id).toBeGreaterThan(20);
      expect(exercises.has(normalized), id).toBe(false);
      exercises.add(normalized);
      expect(report.historyCase, id).toMatchObject({ id: person, work: figure?.work, context: figure?.context, trial });
      const doc = new DOMParser().parseFromString(renderToStaticMarkup(<HistoryChapter report={report} />), "text/html");
      const chapter = doc.querySelector("#chapter-6");
      expect(chapter?.querySelectorAll("[data-reading-person]"), id).toHaveLength(1);
      expect(chapter?.querySelector("h3")?.textContent, id).toBe(figure?.name_zh);
      expect(chapter?.querySelector("[data-history-work]")?.textContent, id).toBe(figure?.work);
      expect(chapter?.querySelector("[data-history-context]")?.textContent, id).toBe(figure?.context);
      expect(chapter?.querySelector("[data-history-trial]")?.textContent, id).toBe(trial);
      expect(chapter?.querySelector("a")?.getAttribute("href"), id).toBe(globalHistoryResultPath("zh", person));

      const canonical = findHistoryPerson(person);
      if (!canonical) throw new Error(`No figure for ${id}`);
      expect(traditionalTrials[id as keyof typeof profiles].person, id).toBe(person);
      for (const locale of ["en", "zh-TW"] as const) {
        const markup = renderToStaticMarkup(<HistoryChapter report={report} locale={locale} />);
        const localized = new DOMParser().parseFromString(markup, "text/html").querySelector("#chapter-6");
        const source = locale === "en" ? canonical : displayHistoryPerson(canonical, locale);
        const key = locale === "en" ? "en" : "zh";
        expect(localized?.querySelector("[data-reading-person]")?.getAttribute("data-reading-person"), id).toBe(person);
        expect(localized?.querySelector("h3")?.textContent, id).toBe(source.name[key]);
        expect(localized?.querySelector("article > div > p")?.textContent, id).toBe(source.field[key]);
        expect(localized?.querySelector("a")?.getAttribute("href"), id).toBe(globalHistoryResultPath(locale, person));
        const copy = locale === "en" ? historyEnglish[id as keyof typeof profiles] : historyTraditional[id as keyof typeof profiles];
        const exactTrial = locale === "en" ? historyEnglish[id as keyof typeof profiles].trial : traditionalTrials[id as keyof typeof profiles].trial;
        expect(localized?.querySelector("[data-history-work]")?.textContent, id).toBe(copy.work);
        expect(localized?.querySelector("[data-history-context]")?.textContent, id).toBe(copy.context);
        expect(localized?.querySelector("[data-history-trial]")?.textContent, id).toBe(exactTrial);
        expect(exactTrial.length, id).toBeGreaterThan(20);
        if (locale === "en") expect(localized?.textContent, id).not.toMatch(/\p{Script=Han}/u);
      }

    }
    expect(await loadArchetypePreview("protected")).not.toHaveProperty("historyCase");
    expect(() => readingHistory("protected")).toThrow("Missing Career94 history profile");
  }, 30_000);
});
