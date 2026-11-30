import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { buildPreviewReport, careerAssets, previewFixtures } from "@/app/(localized)/[locale]/career/assessment/preview-v2/previewData";
import { CareerLink } from "@/components/career/result-v2/JobEvidence";
import { getReportAuthoredRoleTrial, getReportRoleTitle } from "@/content/career94/localizedRoleCopy";
import roleTitles from "@/content/career94/role-titles.json";
import roleMap from "@/content/career94/role-map.zh-CN.json";
import { CareerResultPreview } from "@/components/career/result-v2/CareerResultPreview";
import { deepSelection, freeSelection } from "@/components/career/result-v2/engine";
import { fromCareerProfile, rankInterests, readingRoles, type CareerProfilePayload } from "@/components/career/result-v2/model";
import profiles from "@/content/career94/recommendation-profiles.zh-CN.json";
import micro from "@/content/career94/career-micro-profiles.zh-CN.json";
import type { Career94MicroProfile } from "@/content/career94/schema";
import scored from "./fixtures/career94-line-b-scored.json";

const samples = scored as { id: string; answers: Record<string, number | string | null>; profile: CareerProfilePayload }[];
const microProfiles = micro.entries as Record<string, Career94MicroProfile>;
const existingEntrySources: Readonly<Partial<Record<string, string>>> = {
  "photonics-engineers": "https://www.siom.cas.cn/xlzt/sgyc/tbyjzl/202206/t20220628_6467080.html",
  astronomers: "https://nao.cas.cn/news/zp/202506/t20250603_7794997.html",
  "biochemists-and-biophysicists": "https://ibp.cas.cn/zp/zxzx/202611/t20261117_8310210.html",
  "soil-and-plant-scientists": "https://iga.cas.cn/temp/zp/202611/t20261105_8303390.html",
};
const normalizedCopy = (value: string) => value.normalize("NFKC").replace(/[^\p{L}\p{N}]/gu, "");
const pendingText = "国内入行与资格要求须按目标城市及雇主招聘公告核实，检索词仅作方向参考";

describe("Career94 429-career recommendation cohort", () => {
  it("covers the six axes with complete profiles and traceable or pending notes", () => {
    const cohort = careerAssets.entries.filter(job => job.recommendation);
    expect(cohort).toHaveLength(429);
    expect(new Set(cohort.map(job => job.display_name_zh)).size).toBe(429);
    expect(careerAssets.entries).toHaveLength(434);
    expect(careerAssets.entries.some(job => job.exposure_tier === "unclassified")).toBe(false);
    const slugs = cohort.map(job => job.slug).sort();
    expect(slugs).toEqual(careerAssets.entries.filter(job => !job.recommend_alias_of).map(job => job.slug).sort());
    const alias = careerAssets.entries.find(job => job.slug === "financial-and-investment-analysts");
    const mainFinancial = careerAssets.entries.find(job => job.slug === "financial-analysts");
    expect(alias?.recommend_alias_of).toBe(mainFinancial?.slug);
    expect(alias?.scene_cluster).toBe(mainFinancial?.scene_cluster);
    expect(Object.keys(microProfiles).sort()).toEqual(slugs);
    expect(Object.keys(profiles.entries).sort()).toEqual(slugs);

    const expectedAxisCounts = { R: [93, 44], I: [108, 31], A: [44, 20], S: [71, 22], E: [49, 15], C: [64, 29] };
    for (const [axis, [total, broad]] of Object.entries(expectedAxisCounts)) {
      const group = cohort.filter(job => job.recommendation?.activities[0] === axis);
      expect(group).toHaveLength(total);
      expect(group.filter(job => job.exposure_tier === "broad_mainstream")).toHaveLength(broad);
    }

    for (const job of cohort) {
      const profile = microProfiles[job.slug];
      expect(job.recommend_alias_of).toBeUndefined();
      const recommendation = job.recommendation!;
      expect(recommendation.tier).toBe(job.exposure_tier);
      expect(["open", "major_bound", "advanced"]).toContain(recommendation.entry);
      expect(recommendation.activities.length).toBeGreaterThanOrEqual(1);
      expect(recommendation.activities.length).toBeLessThanOrEqual(3);
      expect(new Set(recommendation.activities).size).toBe(recommendation.activities.length);
      expect(recommendation.activities.every(activity => /^[RIASEC]$/u.test(activity))).toBe(true);
      expect(recommendation.experience.length).toBeGreaterThan(0);
      expect(recommendation.experience.every(tag => ["analysis", "making", "support", "business", "operations"].includes(tag))).toBe(true);
      expect(recommendation.work.every(tag => ["desk", "equipment", "field", "external"].includes(tag))).toBe(true);
      expect(normalizedCopy(recommendation.basis)).not.toBe("");
      expect(job.comparison_facets.tasks.some(task => task.status === "已证实")).toBe(true);
      expect(job.scene_cluster).not.toBe(job.slug);
      expect(profile.plain_summary.trim()).not.toBe("");
      expect(profile.cn_search_terms.length).toBeGreaterThan(0);
      expect(profile.cn_search_terms.every(term => normalizedCopy(term))).toBe(true);
      expect(profile.skills.length).toBeGreaterThan(0);
      expect(profile.skills.every(skill => normalizedCopy(skill))).toBe(true);
      const approvedSource = existingEntrySources[job.slug];
      if (approvedSource) {
        expect(profile.entry_requirement_note).toMatchObject({ status: "sample", source: approvedSource });
        expect(profile.search_evidence).toBe(approvedSource);
      } else {
        expect(profile.entry_requirement_note).toEqual({ text: pendingText, status: "pending" });
        expect(profile.search_evidence).toBeUndefined();
        expect(JSON.stringify(profile)).not.toMatch(/https?:\/\/|www\./iu);
      }
      if (job.exposure_tier === "broad_mainstream") {
        expect(profile.rewarding_part?.trim()).toBeTruthy();
        expect(profile.draining_part?.trim()).toBeTruthy();
        expect(profile.starter_project?.skill_gap.trim()).toBeTruthy();
        expect(profile.starter_project?.artifact.trim()).toBeTruthy();
        expect(profile.starter_project?.check.trim()).toBeTruthy();
        expect(profile.tradeoff?.trim()).toBeTruthy();
      } else {
        expect(profile.starter_project).toBeUndefined();
        expect(profile.rewarding_part).toBeUndefined();
        expect(profile.draining_part).toBeUndefined();
        expect(profile.tradeoff).toBeUndefined();
      }
    }
    for (const field of ["plain_summary", "rewarding_part", "draining_part", "tradeoff"] as const) {
      const copy = Object.values(microProfiles).flatMap(profile => profile[field] ? [normalizedCopy(profile[field])] : []);
      expect(new Set(copy).size).toBe(copy.length);
    }
    expect(new Set(Object.values(profiles.entries).map(profile => normalizedCopy(profile.basis))).size).toBe(429);
  });

  it.each(samples)("replays the $id lead through the Career94 decision report", async ({ id, profile, answers }) => {
    expect(Object.keys(answers)).toHaveLength(94);
    const report = await buildPreviewReport(`line-b-${id}`, profile, true);
    if (report.kind !== "deep") throw new Error(`Missing scored Career94 report ${id}`);
    expect(rankInterests(report.interest)[0].code).toBe(id);
    expect(report.shape.flat).toBe(false);
    const { primary, secondary } = readingRoles(report.directions);
    expect(primary).toHaveLength(3);
    expect(secondary).toHaveLength(4);
    expect(primary.every(job => job.tier === "broad_mainstream")).toBe(true);
    const short = report.track !== "S" && ["none", "up_to_3m"].includes(report.answers.context.training_budget ?? "");
    if (short) expect(primary.every(job => job.recommendation?.entry === "open")).toBe(true);
    expect(secondary.every(job => job.tier === "specialized_track" ||
      (short && (job.recommendation?.entry === "major_bound" || job.recommendation?.entry === "advanced")))).toBe(true);
    expect(primary.map(job => Number(job.warnings.length > 0))).toEqual(
      primary.map(job => Number(job.warnings.length > 0)).sort((a, b) => a - b),
    );
    const jobs = [...primary, ...secondary];
    expect(jobs.every(job => microProfiles[job.slug] && job.reading?.notes)).toBe(true);
    expect(new Set(jobs.map(job => job.name)).size).toBe(7);
    expect(primary.some(job => job.recommendation?.activities[0] === id)).toBe(true);
    expect(secondary.some(job => job.recommendation?.activities[0] === id)).toBe(true);
    if (id === "S") {
      expect(primary.map(job => job.slug)).toContain("human-resources-specialists");
      expect(secondary.every(job => job.recommendation?.activities[0] === "S")).toBe(true);
    }
    if (id === "A") {
      expect(primary.map(job => job.slug)).toEqual(expect.arrayContaining(["interior-designers", "broadcast-and-sound-engineering-technicians"]));
    }
    expect(deepSelection(report.answers, { entries: [...careerAssets.entries].reverse() }).map(({ job }) => job.slug))
      .toEqual(report.directions.map(job => job.slug));
    if (id === "E") {
      expect(report.answers.style.external_contact).toBeLessThanOrEqual(35);
      expect(jobs.some(job => job.recommendation?.work.includes("external") && job.warnings.some(note => note.includes("后台交付")))).toBe(true);
    }
    const html = renderToStaticMarkup(<CareerResultPreview preset={report} />);
    expect(html).not.toMatch(/>undefined<|留下undefined|先做undefined/u);
    console.info(`[${id}/${report.track}] 优先 3 ${primary.map(job => job.name).join(" / ")} · 纵深 4 ${secondary.map(job => job.name).join(" / ")}`);
  });

  it("keeps senior titles in the reference tier for student, entry and short transition reports", async () => {
    const seniorTitle = /经理|负责人|总监|主管|首席|架构师|厨师长/u;
    const senior = careerAssets.entries.filter(job => job.recommendation && seniorTitle.test(job.display_name_zh));
    expect(senior.length).toBeGreaterThan(20);
    for (const job of senior) {
      expect(job.recommendation?.tier, job.slug).toBe("specialized_track");
      expect(job.recommendation?.entry, job.slug).not.toBe("open");
    }
    const entryRoutes = previewFixtures.filter(fixture =>
      ["student", "entry", "transition", "new_field"].includes(fixture.id));
    for (const { id, profile } of [...entryRoutes, ...samples.filter(sample => ["R", "A", "S", "C"].includes(sample.id))]) {
      const report = await buildPreviewReport(`seniority-${id}`, profile, true);
      if (report.kind !== "deep") throw new Error(`Missing scored sample ${id}`);
      const { primary } = readingRoles(report.directions);
      expect(primary.length).toBeGreaterThanOrEqual(3);
      expect(primary.every(job => !seniorTitle.test(job.name))).toBe(true);
    }

    const arts = fromCareerProfile(samples.find(sample => sample.id === "A")!.profile);
    const artsTrack = deepSelection(arts, careerAssets);
    expect(artsTrack.find(({ job }) => job.slug === "media-technical-directors-managers")?.lane).toBe("B");
    const financeManager = senior.find(job => job.slug === "financial-managers")!;
    const accounting = careerAssets.entries.find(job => job.slug === "accountants-and-auditors")!;
    const employed = fromCareerProfile(previewFixtures.find(fixture => fixture.id === "employed")!.profile);
    const depth = deepSelection(employed, { entries: [financeManager, accounting] });
    expect(depth.map(({ job, lane }) => [job.slug, lane])).toEqual([
      ["accountants-and-auditors", "A"], ["financial-managers", "B"],
    ]);
  });

  const regulatedPaths = [
    "emergency-medicine-physicians", "critical-care-nurses", "pharmacists", "phlebotomists",
    "lawyers", "chemistry-teachers-postsecondary", "tax-examiners-and-collectors-and-revenue-agents",
    "fire-inspectors-and-investigators", "emts-and-paramedics", "paramedics",
    "career-technical-education-teachers-middle-school", "special-education-teachers-preschool",
  ];

  function healthInterestProfile() {
    const { profile } = previewFixtures.find(fixture => fixture.id === "student")!;
    return { ...profile, axes: { ...profile.axes, interest: {
      R: { score: 53.5714 }, I: { score: 89.2857 }, A: { score: 39.2857 },
      S: { score: 85.7143 }, E: { score: 32.1429 }, C: { score: 46.4286 },
    } } };
  }

  it.each(["none", "up_to_3m"] as const)("excludes strong-entry careers from matched short transition at %s", async trainingBudget => {
    const health = healthInterestProfile();
    const profile: CareerProfilePayload = { ...health, context: { ...health.context,
      career_stage: "transition", exploration_goal: "new_field", training_budget: trainingBudget,
    } };
    const regulated = regulatedPaths.map(slug => {
      const job = careerAssets.entries.find(candidate => candidate.slug === slug);
      if (!job) throw new Error(`Missing regulated job ${slug}`);
      expect(job.recommendation?.tier, slug).toBe("specialized_track");
      expect(["major_bound", "advanced"], slug).toContain(job.recommendation?.entry);
      return job;
    });
    const exercise = careerAssets.entries.find(job => job.slug === "exercise-physiologists")!;
    expect(exercise.recommendation).toMatchObject({ tier: "broad_mainstream", entry: "major_bound" });
    const allGated = [...regulated, exercise];
    const answers = fromCareerProfile(profile);
    expect(deepSelection(answers, { entries: allGated }).some(({ lane }) => lane === "A")).toBe(false);
    const report = await buildPreviewReport(`short-health-${trainingBudget}`, profile, true);
    if (report.kind !== "deep") throw new Error("Expected an interest report");
    const { primary } = readingRoles(report.directions);
    expect(primary).toHaveLength(3);
    expect(primary.every(job => job.recommendation?.entry === "open")).toBe(true);
    expect(primary.some(job => allGated.some(candidate => candidate.slug === job.slug))).toBe(false);
  });

  it("shows health majors as student references and reserves one scene for prehospital tracks", async () => {
    const report = await buildPreviewReport("medical-student", healthInterestProfile(), true);
    if (report.kind !== "deep") throw new Error("Expected a student interest report");
    const { primary, secondary } = readingRoles(report.directions);
    expect(report.track).toBe("S");
    expect(primary.every(job => job.tier === "broad_mainstream")).toBe(true);
    const health = secondary.find(job => job.slug === "emergency-medicine-physicians");
    expect(health?.categories).toContain("本科·医学");
    expect(health?.tier).toBe("specialized_track");
    const html = renderToStaticMarkup(<CareerResultPreview preset={report} />);
    const root = new DOMParser().parseFromString(html, "text/html");
    const card = root.querySelector('[data-reading-job="emergency-medicine-physicians"]');
    expect(card?.getAttribute("data-role-variant")).toBe("reference");
    expect(card?.textContent).toContain("关联专业");
    const prehospital = careerAssets.entries.filter(job => ["emts-and-paramedics", "paramedics"].includes(job.slug));
    expect(prehospital).toHaveLength(2);
    expect(new Set(prehospital.map(job => job.scene_cluster)).size).toBe(1);
    expect(prehospital.map(job => job.recommendation?.entry).sort()).toEqual(["advanced", "major_bound"]);
    const selected = deepSelection(report.answers, { entries: prehospital });
    expect(selected).toHaveLength(1);
    expect(selected[0].lane).toBe("B");
  });

  it("keeps high-risk work and advanced leadership outside the open lane", () => {
    const restrictedSlugs = [
      "air-traffic-controllers", "airline-pilots-copilots-and-flight-engineers",
      "bus-drivers-school", "captains-mates-and-pilots-of-water-vessels",
      "explosives-workers-ordnance-handling-experts-and-blasters", "pile-driver-operators",
      "roustabouts-oil-and-gas", "wellhead-pumpers", "railroad-conductors-and-yardmasters",
      "water-transportation-occupations", "regulatory-affairs-managers", "investment-fund-managers",
    ];
    for (const slug of restrictedSlugs) {
      const job = careerAssets.entries.find(candidate => candidate.slug === slug);
      expect(job?.recommendation?.tier, slug).toBe("specialized_track");
      expect(["major_bound", "advanced"], slug).toContain(job?.recommendation?.entry);
      expect(microProfiles[slug]?.starter_project, slug).toBeUndefined();
    }
    const answers = fromCareerProfile(samples[0].profile);
    const selected = deepSelection(answers, careerAssets).filter(({ lane }) => lane === "A");
    expect(selected).toHaveLength(3);
    expect(selected.every(({ job }) => !restrictedSlugs.includes(job.slug))).toBe(true);
  });

  it("orders two real cohort roles by continuous relevance before slug when the ordinal scores tie", () => {
    const { interest } = fromCareerProfile(samples[1].profile);
    const scores = { ...interest, I: 92, C: 75, A: 60, E: 49, R: 47, S: 30 };
    const entries = careerAssets.entries.filter(job => ["computer-systems-analysts", "market-research-analysts"].includes(job.slug));
    expect(freeSelection(scores, { entries }).map(job => job.slug))
      .toEqual(["market-research-analysts", "computer-systems-analysts"]);
  });
});

describe("Career94 shared saved report data", () => {
  it("projects authorized scored results with the same archetype, scores and selection as the preview", async () => {
    const { profile } = previewFixtures[0];
    const { buildSavedCareer94Report } = await import("@/components/career/result-v2/savedReportData");
    const saved = await buildSavedCareer94Report({ attempt_id: "saved-attempt", unlocked: true, result: profile });
    const preview = await buildPreviewReport("preview-attempt", profile, true);
    if (saved?.kind !== "deep" || preview.kind !== "deep") throw new Error("Expected both complete reports");
    expect(saved.id).toBe("saved-attempt");
    expect(saved.archetype.id).toBe(preview.archetype.id);
    expect(saved.answers).toEqual(preview.answers);
    expect(saved.directions.map(({ slug, lane }) => [slug, lane])).toEqual(
      preview.directions.map(({ slug, lane }) => [slug, lane]),
    );
  });

  it("keeps locked, legacy and malformed results outside the deep report", async () => {
    const { profile } = previewFixtures[0];
    const { buildSavedCareer94Report } = await import("@/components/career/result-v2/savedReportData");
    const inputs = [
      { attempt_id: "locked", unlocked: false, result: profile },
      { attempt_id: "legacy", unlocked: true, result: { axes: profile.axes } },
      { attempt_id: "malformed", unlocked: true, result: { ...profile, axes: { ...profile.axes, style: {} } } },
    ];
    for (const input of inputs) expect(await buildSavedCareer94Report(input)).toBeNull();
    for (const unlocked of [false, true]) {
      const protectedReport = await buildSavedCareer94Report({ attempt_id: "protected", unlocked, result: previewFixtures[3].profile });
      expect(protectedReport?.kind).toBe("protected");
      expect(protectedReport).not.toHaveProperty("directions");
    }
  });
});

it("preserves canonical role identity and authored trials across report languages", () => {
  expect(Object.keys(roleTitles.entries).sort()).toEqual(careerAssets.entries.map(job => job.slug).sort());
  expect(roleTitles.career_current_sha256).toMatch(/^[0-9a-f]{64}$/u);
  for (const { slug, display_name_zh: name } of careerAssets.entries) {
    expect(getReportRoleTitle("zh", { slug, name })).toBe(name);
    expect(getReportRoleTitle("zh-TW", { slug, name }).trim(), slug).toBeTruthy();
    expect(getReportRoleTitle("en", { slug, name }), slug).toMatch(/[a-z]/iu);
    expect(getReportRoleTitle("en", { slug, name }), slug).not.toMatch(/\p{Script=Han}/u);
  }
  for (const slug of Object.keys(roleMap.trials)) {
    for (const locale of ["zh", "zh-TW", "en"] as const) {
      const trial = getReportAuthoredRoleTrial(locale, slug);
      expect(trial?.trial.trim(), `${locale}/${slug}`).toBeTruthy();
      expect(trial?.check.trim(), `${locale}/${slug}`).toBeTruthy();
      if (locale === "en") expect(`${trial?.trial} ${trial?.check}`, slug).not.toMatch(/\p{Script=Han}/u);
    }
  }
  for (const locale of ["zh", "zh-TW", "en"] as const) {
    const markup = renderToStaticMarkup(<CareerLink job={{ slug: "web-developers" }} locale={locale} />);
    expect(markup).toContain(`href="/${locale}/career/jobs/web-developers"`);
  }
  expect(getReportAuthoredRoleTrial("en", "not-a-role")).toBeUndefined();
});
