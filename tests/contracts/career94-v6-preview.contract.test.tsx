import { readFileSync } from "node:fs";
import questionContract from "./fixtures/career94-question-contract.json";
import { fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it } from "vitest";
import { buildPreviewReport, careerAssets, loadArchetypePreview, loadPreviewPreset, previewFixtures, samples } from "@/app/(localized)/[locale]/career/assessment/preview-v2/previewData";
import { sceneLabelsZh } from "@/components/career/result-v2/sceneLabelsZh";
import { FreeReport } from "@/components/career/result-v2/FreeReport";
import { PreviewSession } from "@/components/career/result-v2/session";
import { CareerResultPreview } from "@/components/career/result-v2/CareerResultPreview";
import { InterestsChapter } from "@/components/career/result-v2/ReadingChapters";
import { bindCareer94Catalog, career94Archetype, classifyInterest, conflictsFor, deepSelection, freeSelection, sameScene } from "@/components/career/result-v2/engine";
import registry from "@/content/career94/archetypes-registry.json";
import { getArchetypeCopy } from "@/content/career94/archetypeCopy";
import { interestReadings, missingInterest } from "@/content/career94/interest-readings.zh-CN";
import type { Career94Recommendation } from "@/content/career94/schema";
import figures from "@/content/career94/historical-figures-map.json";
import pool from "@/content/career94/career-pool-434.zh-CN.json";
import { band, conditions, contextOptions, readingRoles, RIASEC_DIMENSIONS, styles, type BaseReport, type Context } from "@/components/career/result-v2/model";

const forbidden = new RegExp([...conditions.map(item => item.name), ...styles.map(item => item.name), "夜班", "出差",
  "training_budget", "night_shifts", "external_contact", "experience_areas"].join("|"));
const testView = async (index: number, deep = false) => {
  const preset = await loadPreviewPreset(index, deep);
  if (preset.kind === "deep") return <CareerResultPreview preset={preset} />;
  if (preset.kind !== "free") throw new Error("Incomplete answers have no result page");
  return <PreviewSession preset={preset.id}><FreeReport preset={preset} unlock="#report" /></PreviewSession>;
};

describe("Career94 final local result", () => {
  beforeEach(() => sessionStorage.clear());

  it("matches all 94 signed questionnaire items, reverse keys, real axes and context enums", () => {
    const file = process.env.CAREER94_QUESTION_BANK_PATH;
    const source = (file ? JSON.parse(readFileSync(file, "utf8")) : questionContract) as { items: { id: string; axis: string; section: string; reverse?: boolean; options?: Record<string, { "zh-CN": string }> }[] };
    expect(source.items.map(({ section }) => section)).toEqual([...Array(42).fill("interest"), ...Array(20).fill("style"), ...Array(24).fill("value"), ...Array(8).fill("context")]);
    expect(source.items.slice(42, 62).filter(item => item.reverse).map(item => Number(item.id.slice(-3)))).toEqual([53, 54, 56, 57, 58, 59, 60, 61, 62]);
    for (const sample of samples) {
      for (const section of ["interest", "style", "value"] as const) {
        const axes = source.items.filter(item => item.section === section).map(item => item.axis);
        expect(Object.keys(sample[section]).sort()).toEqual([...new Set(axes)].sort());
      }
      for (const item of source.items.slice(-8)) {
        const key = item.axis as keyof Context;
        const options = Object.fromEntries(Object.entries(item.options ?? {}).map(([value, labels]) => [value, labels["zh-CN"]]));
        expect(options).toEqual(contextOptions[key]);
        expect(sample.context[key] === null || Object.hasOwn(options, sample.context[key]!)).toBe(true);
      }
    }
    for (const { answers, profile } of previewFixtures) {
      expect(Object.keys(answers)).toEqual(source.items.map(item => item.id));
      expect(profile).toMatchObject({ form_version: "career_v1", model_version: "career_profile_v1" });
      for (const item of source.items) {
        const raw = answers[item.id];
        if (item.section === "context") {
          expect(raw === null || Object.hasOwn(item.options ?? {}, String(raw))).toBe(true);
          expect(profile.context[item.axis as keyof Context]).toBe(raw);
        } else {
          expect(raw === null || (Number.isInteger(raw) && Number(raw) >= 1 && Number(raw) <= 5)).toBe(true);
        }
      }
    }
    expect(JSON.stringify(samples)).not.toContain('"depends"');
  });

  it.each([0, 1, 2])("projects only safe interest and aggregate data for free preset %s", async index => {
    const preset = await loadPreviewPreset(index, false);
    expect(preset.kind).toBe("free");
    expect(JSON.stringify(preset)).not.toMatch(forbidden);
    expect(preset).toHaveProperty("signals", [{ styles: 3, priorities: 4, limits: 1 }, { styles: 5, priorities: 4, limits: 1 }, { styles: 1, priorities: 6, limits: 2 }][index]);
    const view = await testView(index);
    expect(renderToStaticMarkup(view)).not.toMatch(forbidden);
    const { container } = render(view);
    expect(container.textContent).not.toMatch(forbidden);
    expect(container.querySelectorAll("[data-free-job]")).toHaveLength(2);
    expect(container.querySelectorAll("#f4 section details")).toHaveLength(4);
  });

  it("uses population SD and handles decimal boundaries without missing-to-zero coercion", () => {
    const shape = (scores: (number | null)[]) => classifyInterest(Object.fromEntries("RIASEC".split("").map((axis, i) => [axis, scores[i]])) as BaseReport["interest"]);
    expect(shape([40, 60, 40, 60, 40, 60])).toMatchObject({ sd: 10, mean: 50, flat: false });
    expect(shape([37, 37, 37, 37, 31, 31])).toMatchObject({ mean: 35, flat: true, protected: false, purchase_eligible: true });
    expect(shape([36, 36, 36, 36, 36, 36])).toMatchObject({ mean: 36, flat: true, purchase_eligible: true });
    expect(shape([76.1234, 81.1234, 44, 40, 30, 29]).label).toBe("首位近分并列");
    expect(shape([28, 34, 30, 24, 22, null])).toMatchObject({ mean: 27.6, missing: true, protected: true });
    expect([35, 35.0001, 64.9999, 65].map(band)).toEqual(["low", "neutral", "neutral", "high"]);
  });

  it("provides distinct readings and workplace questions across all 18 interest bands", () => {
    expect(Object.keys(interestReadings)).toEqual([...RIASEC_DIMENSIONS]);
    const sentences: string[] = [];
    const collect = (text: string, minSentences: number, maxSentences = minSentences) => {
      const parts = text.trim().match(/[^。！？]+[。！？]/gu) ?? [];
      expect(parts.length).toBeGreaterThanOrEqual(minSentences);
      expect(parts.length).toBeLessThanOrEqual(maxSentences);
      expect(parts.join("")).toBe(text.trim());
      sentences.push(...parts.map(sentence => sentence.normalize("NFKC").replace(/[^\p{L}\p{N}]/gu, "")));
      expect(text).not.toMatch(/不适合|缺乏能力|百分之|\d+%|保证录用|已经具备|已经掌握|你能胜任/u);
    };
    for (const readings of Object.values(interestReadings)) {
      expect(Object.keys(readings).sort()).toEqual(["high", "low", "neutral"]);
      for (const { meaning, check, contributions, watchouts } of Object.values(readings)) {
        collect(meaning, 2);
        expect(meaning).not.toMatch(/答卷|你的兴趣|有一定兴趣|这次测评/u);
        collect(check, 2, 3);
        expect(contributions).toHaveLength(4);
        expect(watchouts).toHaveLength(4);
        [...contributions, ...watchouts].forEach(text => collect(text, 1));
      }
    }
    expect(missingInterest.label).toBe("有效作答不足 · 未计分");
    collect(missingInterest.observation, 1);
    expect(new Set(sentences).size).toBe(sentences.length);
  });

  it("uses exact score bands, shows rounded display values and distinguishes an actual zero from missing", async () => {
    const report = await loadPreviewPreset(0, true);
    if (report.kind !== "deep") throw new Error("Expected a full report");
    const { container } = render(<InterestsChapter report={{ ...report,
      interest: { R: 65, I: 64.9, A: 35.1, S: 35, E: 0, C: null },
    }} />);
    const expectations = [
      ["R", "当前意愿较高 · 65 分"], ["I", "当前意愿居中 · 65 分"], ["A", "当前意愿居中 · 35 分"],
      ["S", "当前意愿较低 · 35 分"], ["E", "当前意愿较低 · 0 分"], ["C", missingInterest.label],
    ];
    expect(container.querySelectorAll("[data-interest-reading]")).toHaveLength(6);
    expect(container.querySelector("#chapter-2 > div:first-child p")).toBeNull();
    for (const [axis, label] of expectations) {
      const card = container.querySelector(`[data-interest-reading="${axis}"]`);
      expect(card).toHaveTextContent(label);
      expect([...card!.querySelectorAll("ul")].map(list => list.children.length))
        .toEqual(axis === "C" ? [] : [2, 4, 4]);
      expect(card).not.toHaveTextContent("用一个小任务验证");
    }
    expect(container.querySelector('[data-interest-reading="E"] [style="width: 0%;"]')).not.toBeNull();
    expect(container.querySelector('[data-interest-reading="C"] [style]')).toBeNull();
    const unscored = container.querySelector('[data-reading-overview] li[data-dimension="C"]');
    expect(unscored).toHaveTextContent("未计分");
    expect(unscored?.querySelector("[style]")).toBeNull();
    expect(container.querySelector("[data-interest-code]")).toBeNull();
    expect(container.querySelector('[data-interest-reading="C"]')).toHaveTextContent(missingInterest.observation);
    expect(container.querySelector('[data-interest-reading="C"] [data-interest-profile-context]')).toBeNull();
  });

  it("keeps an exact tie at the third position visible without assigning a single code", async () => {
    const report = await loadPreviewPreset(0, true);
    if (report.kind !== "deep") throw new Error("Expected full report");
    const interest = { ...report.interest, C: report.interest.A };
    const { container } = render(<InterestsChapter report={{ ...report, interest }} />);
    const summary = container.querySelector("[data-reading-overview] aside");
    expect(summary).toHaveTextContent("高位兴趣有并列");
    expect(summary).toHaveTextContent(/研究型.*现实型.*艺术型.*常规型/);
    expect(summary?.querySelector("[data-interest-code]")).toBeNull();
  });

  it("keeps a missing axis unscored and renders the same eight chapters for a complete low-score result", async () => {
    const incomplete = await loadPreviewPreset(3, true);
    expect(incomplete).toMatchObject({ kind: "protected", shape: { missing: true }, interest: { C: null } });
    await expect(testView(3, true)).rejects.toThrow("Incomplete answers have no result page");

    const { container } = render(await testView(5, true));
    const ids = Array.from({ length: 8 }, (_, index) => `chapter-${index + 1}`);
    expect([...container.querySelectorAll("[data-reading-report] > section")].map(chapter => chapter.id)).toEqual(ids);
    expect(screen.queryByRole("navigation", { name: "报告目录" })).toBeNull();
    expect(container.querySelectorAll('#chapter-2 ul[aria-label="六维兴趣分数"] > li')).toHaveLength(6);
    expect(container.querySelector("#chapter-2 [data-interest-code]")).toBeNull();
    expect(container.querySelector("#chapter-2 [data-reading-overview] aside")).toHaveTextContent("六维整体接近");
    expect(container.querySelectorAll('[data-reading-job]').length).toBeGreaterThan(0);
    expect(container.querySelector("[data-protected-report]")).toBeNull();
  });

  it("only discloses the flat offer after the preview user acknowledges the parallel route", async () => {
    render(await testView(2));
    expect(screen.getByText(/深度报告不提供唯一兴趣排名/)).toBeVisible();
    expect(screen.getByRole("button", { name: "先确认上方说明" })).toBeDisabled();
    fireEvent.click(screen.getByRole("checkbox", { name: "我已了解深度报告采用并列验证" }));
    expect(screen.getByRole("link", { name: "确认并预览解锁结果" })).toBeVisible();
  });

  it.each([0, 1, 2])("derives real roles and preserves both free directions in preset %s", async index => {
    const free = await loadPreviewPreset(index, false);
    if (free.kind !== "free") throw new Error("Expected free");
    const report = await loadPreviewPreset(index, true);
    if (report.kind !== "deep") throw new Error("Expected deep");
    const jobs = report.directions;
    expect(jobs).toHaveLength(index === 2 ? 6 : 11);
    expect(new Set(jobs.map(job => job.slug)).size).toBe(jobs.length);
    expect(jobs.filter(job => job.freeSample).map(job => job.slug).sort()).toEqual(free.directions.map(job => job.slug).sort());
    for (const job of jobs) {
      const source = careerAssets.entries.find(item => item.slug === job.slug)!;
      expect(job.categories).toEqual(source.major_categories);
      expect(job.scene).toBe(source.scene_cluster);
      expect(job.tasks).toHaveLength(3);
      expect(job.recommendation?.activities.length).toBeGreaterThan(0);
      expect(job.siblings).toEqual(sameScene(source, careerAssets.entries).siblings);
      if (!/工程|机电/.test(job.name)) expect(job.trial.instruction).not.toMatch(/机电工程联调/);
    }
  });

  it("consumes real entry and low profiles and separates new fields from past experience", async () => {
    expect(await loadPreviewPreset(4, true)).toMatchObject({ kind: "deep", track: "S", answers: { context: { career_stage: "entry" } } });
    expect(await loadPreviewPreset(5, true)).toMatchObject({ kind: "deep", shape: { protected: false, missing: false } });
    const { profile } = previewFixtures[6];
    const result = await buildPreviewReport("new_field", profile, true);
    expect(result.kind).toBe("deep");
    if (result.kind !== "deep") throw new Error("Expected deep");
    const primary = (answers: typeof result.answers) => deepSelection(answers, careerAssets).filter(item => item.lane === "A").map(item => item.job.slug);
    expect(primary(result.answers)).toEqual(primary({ ...result.answers, context: { ...result.answers.context, experience_areas: "operations" } }));
    const making = { ...result.answers, context: { ...result.answers.context, experience_areas: "making" as const } };
    expect(primary(result.answers)).toEqual(primary(making));
    expect(primary(making)).not.toEqual(primary({ ...making, context: { ...making.context, exploration_goal: "adjacent_move" } }));
    const firstRole = result.directions.find(job => job.lane === "A")!;
    const { container } = render(<CareerResultPreview preset={{ ...result,
      directions: result.directions.map(job => job.slug === firstRole.slug ? { ...job, reading: undefined, recommendation: undefined } : job),
    }} />);
    const fallback = container.querySelector(`[data-reading-job="${firstRole.slug}"]`);
    expect(fallback?.querySelector("[data-role-trial]")).toHaveTextContent(firstRole.trial.instruction);
    expect(fallback?.querySelector("a")).toHaveAttribute("href", `/zh/career/jobs/${firstRole.slug}`);
    expect(fallback).not.toHaveTextContent("如果你手上已有");
  });

  it("keeps the golden sample short-entry and shows displaced specialist routes as references", async () => {
    const report = await loadPreviewPreset(0, true);
    if (report.kind !== "deep") throw new Error("Expected the full golden report");
    const { primary, secondary } = readingRoles(report.directions);
    expect(primary).toHaveLength(3);
    expect(primary.every(job => job.recommendation?.entry === "open" && !job.warnings.length)).toBe(true);
    expect(secondary).toHaveLength(4);
    const longPreparation = ["environmental-engineers", "food-scientists-and-technologists"];
    expect(primary.some(job => longPreparation.includes(job.slug))).toBe(false);
    const originalOptions = new Set([...primary.map(job => job.slug), ...longPreparation]);
    const scoped = { entries: careerAssets.entries.filter(job => originalOptions.has(job.slug)) };
    expect(deepSelection(report.answers, scoped).filter(item => item.lane === "B").map(item => item.job.slug))
      .toEqual(expect.arrayContaining(longPreparation));
    const html = renderToStaticMarkup(<CareerResultPreview preset={report} />);
    expect(html).toContain(getArchetypeCopy("IR_focus").tension_note);
  });

  it("uses the student lens for major-bound occupations and defers conflicts behind compatible roles", () => {
    const [major, alternative] = ["environmental-engineers", "computer-systems-analysts"].map(slug =>
      careerAssets.entries.find(job => job.slug === slug)!);
    const scoped = { entries: [major, alternative] };
    const answers = samples[0];
    const forStudent = deepSelection(answers, scoped, "S").filter(item => item.lane === "A");
    expect(forStudent.map(item => item.job.slug)).toEqual([alternative.slug, major.slug]);
    for (const track of ["T", "G"] as const) {
      const selected = deepSelection(answers, scoped, track);
      expect(selected.map(({ job, lane }) => [job.slug, lane])).toEqual([[alternative.slug, "A"], [major.slug, "B"]]);
    }
  });

  it("prefers a broad free sample without an advanced gate", () => {
    const [oldLead] = freeSelection(samples[0].interest, careerAssets);
    const selection = freeSelection(samples[0].interest, { entries: careerAssets.entries.map(job =>
      job.slug === oldLead.slug && job.recommendation ? { ...job, recommendation: { ...job.recommendation, entry: "advanced" } } : job) });
    expect(selection[0].slug).not.toBe(oldLead.slug);
    expect(selection[0].exposure_tier).toBe("broad_mainstream");
  });

  it("binds the independent pool, figure roster and archetype IDs", () => {
    expect(new Set(pool.entries.map(job => job.canonical_slug)).size).toBe(434);
    expect(pool.entries.every(job => !("interest_vector" in job) && !("primary_riasec" in job))).toBe(true);
    const available = careerAssets.entries.filter(job => job.recommendation);
    expect(available).toHaveLength(429);
    expect(available.every(job => job.recommendation?.basis.trim() && job.recommendation.tier === job.exposure_tier)).toBe(true);
    const aliases = careerAssets.entries.filter(job => job.recommend_alias_of);
    expect(aliases).toHaveLength(5);
    expect(careerAssets.entries.every(job => job.comparison_facets.tasks.length || job.tasks_status === "missing_in_current")).toBe(true);
    expect(careerAssets.entries.filter(job => job.slug !== "actors").every(job =>
      [job.comparison_facets.tasks, job.comparison_facets.work_style, job.comparison_facets.work_conditions]
        .flat().every(facet => !facet.basis?.current_item_id?.startsWith("actors.")))).toBe(true);
    const withoutProfiles = { entries: careerAssets.entries.map(job => ({ ...job, recommendation: undefined, exposure_tier: "broad_mainstream" as const })) };
    expect(freeSelection(samples[0].interest, withoutProfiles)).toEqual([]);
    expect(deepSelection(samples[2], withoutProfiles)).toEqual([]);
    expect(new Set(figures.entries.map(figure => figure.href)).size).toBe(488);
    const slugs = new Set(pool.entries.map(job => job.canonical_slug));
    for (const figure of figures.entries) for (const match of figure.matches) {
      expect(slugs.has(match.canonical_slug)).toBe(true);
    }
    expect(new Set(registry.entries.map(entry => entry.id)).size).toBe(75);
    expect(registry.entries.every(entry => entry.illustration === `public/images/career94/archetypes/${entry.id}.webp`)).toBe(true);
    expect(registry.entries.filter(entry => entry.illustration_status === "ready").map(entry => entry.id)).toEqual(["IR_focus"]);
    expect(registry.entries.filter(entry => entry.interest_core?.includes("E")).every(entry =>
      entry.name_en.includes("Enterprise") && !entry.name_en.includes(" and "))).toBe(true);
    expect(career94Archetype(samples[0]).id).toBe("IR_focus");
    expect(career94Archetype(samples[2]).id).toBe("flat_mid");
    expect(career94Archetype(samples[3]).id).toBe("protected");

    const answers = { ...samples[0], interest: { R: 88, I: 76, A: 54, S: 34, E: 28, C: 20 } };
    const even = { coordination: 50, task_switching: null, external_contact: 50 };
    expect(career94Archetype({ ...answers, style: { ...answers.style, ...even } }).id).toBe("RI_collab");
    expect(career94Archetype({ ...answers, interest: { ...answers.interest, I: 75.9999 } }).id).toBe("R_focus");
  });

  it("ranks a 1,046-career catalog regardless of order and without a fixed shortlist", () => {
    const baseline = careerAssets.entries[0];
    const rows = Array.from({ length: 1046 }, (_, index) => ({
      ...baseline, canonical_slug: `career-${index}`, scene_cluster: `scene-${index}`,
      ...(index === 0 ? { recommend_alias_of: "career-1044" } : {}),
    }));
    const profiles = Object.fromEntries(rows.slice(0, -1).map(({ canonical_slug }, index) => [canonical_slug, {
      activities: index === 0 ? ["I", "R", "A"] : index === 1044 ? ["I", "R", "E"] : index === 1043 ? ["I", "R", "S"] : ["C"],
      basis: "模拟职责任务，用于验证排序容量。",
      work: [], experience: [], tier: "broad_mainstream", entry: "open",
    } satisfies Career94Recommendation]));
    const assets = bindCareer94Catalog(rows, profiles);
    const reverse = bindCareer94Catalog([...rows].reverse(), profiles);
    const select = (input: typeof assets) => deepSelection(samples[0], input).map(({ job }) => job.slug);
    expect(assets.entries).toHaveLength(1046);
    const withFraction = { ...samples[0], interest: { ...samples[0].interest, E: 40.0001, S: 40 } };
    const ordered = deepSelection(withFraction, assets).map(({ job }) => job.slug);
    expect(ordered[0]).toBe("career-1044");
    expect(ordered.indexOf("career-1043")).toBeGreaterThan(0);
    expect(ordered).not.toContain("career-0");
    expect(select(assets)).toEqual(select(reverse));
    expect(select(assets)).not.toContain("career-1045");
    expect(freeSelection(samples[2].interest, assets)).toHaveLength(2);
    expect(deepSelection(samples[3], assets)).toEqual([]);
    expect(() => bindCareer94Catalog([...rows, rows[0]], profiles)).toThrow(/duplicate/);
    expect(() => bindCareer94Catalog(rows.slice(1, 3), profiles)).toThrow(/Unknown/);
    expect(() => bindCareer94Catalog(rows.slice(0, 3), {})).toThrow(/recommendation alias/);
  });

  it("uses context and micro-profile completeness only after both interest scores tie", () => {
    const baseline = careerAssets.entries[0];
    const rows = ["a-conflict", "b-incomplete", "z-complete", "zz-transfer"].map(slug => ({
      ...baseline, canonical_slug: slug, scene_cluster: slug,
    }));
    const core = { activities: ["I", "R"], basis: "模拟任务", tier: "broad_mainstream", work: [], experience: [], entry: "open" } satisfies Career94Recommendation;
    const assets = bindCareer94Catalog(rows, {
      "a-conflict": { ...core, work: ["equipment"], microProfileCompleteness: 7 },
      "b-incomplete": { ...core, microProfileCompleteness: 4 },
      "z-complete": { ...core, microProfileCompleteness: 7 },
      "zz-transfer": { ...core, experience: ["analysis"] },
    });
    const sample = samples[0];
    const order = (goal: "adjacent_move" | "new_field") => deepSelection({
      ...sample,
      style: { ...sample.style, physical_activity: 31 },
      context: { ...sample.context, experience_areas: "analysis", exploration_goal: goal },
    }, assets).map(({ job }) => job.slug);
    expect(order("new_field")).toEqual(["z-complete", "b-incomplete", "zz-transfer", "a-conflict"]);
    expect(order("adjacent_move")[0]).toBe("zz-transfer");
  });

  it("covers all curated scene IDs with Chinese display labels", () => {
    const sceneIds = [...new Set(careerAssets.entries.map(job => job.scene_cluster))].sort();
    expect(Object.keys(sceneLabelsZh).every(id => sceneIds.includes(id))).toBe(true);
    expect(Object.values(sceneLabelsZh).every(label => /[\p{Script=Han}]/u.test(label ?? ""))).toBe(true);
  });

  it("flags the three work-style checks only on their own paired thresholds", () => {
    const defaults = samples[0].style;
    expect(conflictsFor({ ...defaults, physical_activity: 35, external_contact: null }, ["equipment"])).toHaveLength(1);
    expect(conflictsFor({ ...defaults, physical_activity: 65, external_contact: 35 }, ["desk", "external"])).toHaveLength(2);
    expect(conflictsFor({ ...defaults, physical_activity: 35.1, external_contact: null }, ["equipment", "external"])).toEqual([]);
  });

  it.each([0, 1, 2, 5])("opens outbound report tools in new tabs for preset %s", async index => {
    for (const deep of [false, true]) {
      const { container, unmount } = render(await testView(index, deep));
      const external = [...container.querySelectorAll<HTMLAnchorElement>('a[href^="/zh/"]')]
        .filter(link => !link.getAttribute("href")?.startsWith("/zh/career/assessment/preview-v2?"));
      expect(external.length).toBeGreaterThan(0);
      for (const link of external) expect([link.target, link.rel]).toEqual(["_blank", "noopener noreferrer"]);
      unmount();
    }
  });

  it("flags a priority card whose catalog tasks do not cover the leading interest", async () => {
    const report = await loadArchetypePreview("S_focus");
    if (report?.kind !== "deep") throw new Error("Expected a full preview");
    const { container } = render(<CareerResultPreview preset={report} />);
    const card = container.querySelector('[data-reading-job="computer-programmers"]');
    expect(card?.querySelector("[data-role-badge]")).toHaveTextContent("先核对主要兴趣");
    expect(card?.querySelector("[data-role-interest-gap]")).toHaveTextContent("辅导助人");
    expect(card?.querySelector("[data-priority]")).toBeNull();
  });

  it.each([0, 1, 2])("renders reading chapters and one historical exercise in preset %s", async index => {
    const { container } = render(await testView(index, true));
    const report = container.querySelector("[data-reading-report]")!;
    const chapters = [...report.querySelectorAll(":scope > section")];
    const expectedChapters = Array.from({ length: 8 }, (_, index) => `chapter-${index + 1}`);
    const history = report.querySelector("#chapter-6");
    expect(history?.querySelector("h2")).toHaveTextContent("从历史人物看职业实践");
    expect(history?.firstElementChild?.querySelector("p")).toBeNull();
    expect(chapters.map(chapter => chapter.id)).toEqual(expectedChapters);
    expect(chapters[2].querySelector("h2")).toHaveTextContent("职业地图与入行路径");
    expect(chapters[2].firstElementChild?.querySelector("p")).toBeNull();
    expect(chapters[2]).not.toHaveTextContent("职业推荐一览");
    expect(chapters[2].querySelector("#interest-routes-title")).toBeNull();
    expect(chapters[2].querySelector("h3")).toHaveTextContent(index === 2 ? "并列试做方向" : "可试做的岗位");
    expect([...chapters[2].querySelectorAll("[data-role-badge]")].map(badge => badge.textContent))
      .toEqual(index === 2 ? Array(6).fill("探索方向") : ["优先可试", "优先可试", "先核实排班", ...Array(4).fill("延伸参考")]);
    expect(chapters[3].querySelector("h2")).toHaveTextContent("工作方式与环境偏好");
    expect(chapters[3].firstElementChild?.querySelector("p")).toBeNull();
    expect(report.querySelectorAll("input,select,textarea")).toHaveLength(0);
    expect(container).not.toHaveTextContent(/仅本地设计预览控制条|清空本页本地记录|免费结果页|免费页样本|¥2\.99/);
    expect(report.querySelectorAll('[data-reading-axis]')).toHaveLength(5);
    expect(report.querySelectorAll('#chapter-2 ul[aria-label="六维兴趣分数"] > li')).toHaveLength(6);
    expect(report.querySelectorAll('[data-reading-job]')).toHaveLength(index === 2 ? 6 : 7);
    expect(screen.queryByRole("navigation", { name: "报告目录" })).toBeNull();
    expect(report.querySelector("#chapter-1 + #chapter-2")).toBeInTheDocument();
    expect(history?.querySelectorAll("[data-reading-person]")).toHaveLength(1);
    expect(history?.querySelector("[data-history-trial]")).toHaveTextContent(/。$/u);
    if (index === 0) expect(history?.querySelector("[data-reading-person=katherine-johnson]")).toBeInTheDocument();
    const background = chapters[3].querySelector("[data-reading-context]");
    const schedule = chapters[3].querySelector("[data-reading-schedule]");
    expect(background?.querySelectorAll("dt")).toHaveLength(5);
    expect(schedule?.parentElement?.querySelector("h3")).toHaveTextContent("工作条件");
    expect(schedule).toHaveTextContent("不接受定期夜班");
    expect(chapters[3].querySelector("[data-work-scenario]")?.compareDocumentPosition(background!))
      .toBe(Node.DOCUMENT_POSITION_PRECEDING);
    expect(chapters[4].querySelector("[data-choice-limits]")).toHaveTextContent(/不接受定期夜班.*确认岗位有这些要求时，移出候选/u);
    expect(chapters[2].querySelector("details, summary, button")).toBeNull();
    expect(chapters[2].querySelectorAll('[data-reading-job] a[href^="/zh/career/jobs/"]')).toHaveLength(index === 2 ? 6 : 7);
    expect(chapters[2].querySelectorAll("[data-reading-job] > header > p")).toHaveLength(0);
    if (index === 0) {
      expect(report.querySelector("#chapter-1 h1")).toHaveTextContent("研究思考与动手实操");
      expect(report.querySelector("#chapter-1")?.children).toHaveLength(1);
      expect(report.querySelector("#chapter-1")).not.toHaveTextContent(/主轴突出 · 次位近分|画像描述反映本次自评/);
      expect(report.querySelector("#chapter-2 [data-reading-overview] [data-interest-legend]")).toBeNull();
      expect(report.querySelector("#chapter-2 [data-interest-code]")).toHaveTextContent("IRA");
      expect([...report.querySelectorAll('#chapter-2 ul[aria-label="六维兴趣分数"] strong')].map(el => el.textContent))
        .toEqual(["75", "86", "71", "36", "43", "54"]);
      expect(report.querySelector("#chapter-2")).not.toHaveTextContent("怎么用这次结果做一次试探");
      const workflow = chapters[3].querySelector("[data-team-workflow]");
      expect(workflow).toHaveTextContent(/排查报销附件上传失败.*先分头处理.*完整时间.*自己选择先试哪一种做法.*下一步由谁复核/u);
      expect(chapters[3].querySelector('[data-work-scenario="method_discretion"], [data-work-scenario="task_switching"]')).toBeNull();
      const decisions = [...report.querySelectorAll("#chapter-3 [data-role-decision]")];
      expect(decisions).toHaveLength(3);
      expect(new Set(decisions.map(item => item.textContent)).size).toBe(3);
      expect(chapters[2]).not.toHaveTextContent("如果你手上已有");
      expect(chapters[2].querySelector('[data-reading-job="web-developers"] [data-role-trial]'))
        .toHaveTextContent(/虚构订单.*查不到订单和输错单号/u);
      expect(chapters[2].querySelector('[data-reading-job="computer-systems-analysts"] [data-role-trial]'))
        .toHaveTextContent(/预约改期规则.*两条验收场景/u);
      expect(chapters[2].querySelector('[data-reading-job="network-and-computer-systems-administrators"] [data-role-trial]'))
        .toHaveTextContent(/虚构的服务告警.*确认服务恢复/u);
      expect(report.querySelector('[data-reading-job="computer-systems-analysts"]'))
        .toHaveTextContent(/排查业务系统异常.*先定位规则在哪分岔.*跨组协调和追进度/u);
      expect(report.querySelector('[data-reading-job="web-developers"]'))
        .toHaveTextContent(/分析页面需求.*找清原因.*维护旧页面/u);
      expect(report.querySelector('[data-reading-job="network-and-computer-systems-administrators"] [data-role-gate="schedule"]'))
        .toHaveTextContent(/不能接受定期夜班.*若确认包含定期夜班.*移出当前候选/u);
      expect(report.querySelector('[data-reading-job="civil-engineers"] [data-role-revisit]'))
        .toHaveTextContent(/对口工程基础.*设计计算还是驻场核查.*签署职责/u);

      expect(report.querySelector("#chapter-1")).not.toHaveTextContent("独立深耕");
      expect(report).not.toHaveTextContent(/85\.7143|71\.4286|93\.75|兴建/);
      expect(report.querySelectorAll("#chapter-3 [data-role-revisit]")).toHaveLength(4);
    }
    expect(report.querySelector("#chapter-1 img, #chapter-1 [data-archetype-placeholder]")).toBeNull();
    expect(chapters[4].querySelector("h2")).toHaveTextContent("择业标准与取舍");
    expect(chapters[4].firstElementChild?.querySelector("p")).toBeNull();
    expect(chapters[4]).not.toHaveTextContent(/忙起来的代价|团队里的分工|换方向的成本/u);
    expect([...chapters[4].querySelectorAll("h3")].map(item => item.textContent))
      .toEqual(["我的选岗标准", ...Array.from({ length: 3 }, () => expect.stringMatching(/？$/u))]);
    expect(report.querySelector("#chapter-2 > aside")).toBeNull();
    const conversations = report.querySelector("#reading-action-kit");
    expect(conversations?.querySelectorAll("[data-ai-conversation]")).toHaveLength(3);
    expect(conversations?.querySelectorAll("button")).toHaveLength(3);
    expect(report.querySelector("#mentor-brief")).toBeNull();
    expect(chapters[7].querySelector('a[href="/zh/career/compare"], a[href="/zh/career/interest-worksheet"]')).toBeNull();
    const cases = [...report.querySelectorAll("[data-reading-person] a")];
    expect(cases.every(link => link.getAttribute("href")?.startsWith("/zh/tests/explore/global-history-quiz/results/"))).toBe(true);
    if (index === 1) expect(report).not.toHaveTextContent("补学安排");
  });
});
