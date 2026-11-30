import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { loadArchetypePreview } from "@/app/(localized)/[locale]/career/assessment/preview-v2/previewData";
import { InterestsChapter, RolesChapter } from "@/components/career/result-v2/ReadingChapters";
import { getLocalizedInterestReadings, hasLocalizedInterestReadings } from "@/content/career94/localizedInterestReadings";
import { getEnglishRolePrimary, hasEnglishRoleChapter } from "@/content/career94/englishRoleEvidence";
import englishAngles from "@/content/career94/role-angles.en.json";
import englishQuestions from "@/content/career94/role-reference-questions.en.json";
import { getReportRoleTitle } from "@/content/career94/localizedRoleCopy";
import { getTraditionalRoleEvidence } from "@/content/career94/traditionalRoleEvidence";
import { CareerResultPreview } from "@/components/career/result-v2/CareerResultPreview";
import { ProtectedPreview } from "@/components/career/result-v2/ProtectedPreview";
import registry from "@/content/career94/archetypes-registry.json";
import contexts from "@/content/career94/interest-profile-contexts.zh-CN.json";
import environmentProfiles from "@/content/career94/environment-profile-scenes.zh-CN.json";
import { getEnvironmentProfile } from "@/content/career94/work-environment.zh-CN";
import { getInterestProfileContexts, interestReadings } from "@/content/career94/interest-readings.zh-CN";
import { band, conditions, readingRoles, RIASEC_DIMENSIONS, styles } from "@/components/career/result-v2/model";
import { getArchetypeCopy } from "@/content/career94/archetypeCopy";
import { getReportChapterCopy, protectedChapterCopy } from "@/content/career94/reportChapters";
import choiceProfiles from "@/content/career94/choice-profile-cases.zh-CN.json";
import { choiceSections, getChoiceProfile } from "@/content/career94/career-choice.zh-CN";
import copy from "@/content/career94/report-chapters.zh-CN.json";
import roleMap from "@/content/career94/role-map.zh-CN.json";
import { getRoleProfileAngles, roleReferenceQuestions, roleTrials } from "@/content/career94/role-decisions.zh-CN";

const chapters = [
  [1, "portrait"], [8, "action"],
] as const;

it("binds profile-specific copy and keeps the interest chart next to its dimension readings", async () => {
  const ids = registry.entries.map(({ id }) => id).filter(id => id !== "protected");
  expect(Object.keys(copy.entries)).toEqual(ids);
  expect(Object.keys(contexts)).toEqual(ids);
  expect(Object.keys(environmentProfiles)).toEqual(ids);
  expect(Object.keys(choiceProfiles)).toEqual(ids);
  expect(Object.keys(roleMap.profileAngles)).toEqual(ids);
  const written = new Set<string>();
  let primaryCards = 0;
  let referenceCards = 0;
  const record = (passage: string, label: string, minimumLength = 12) => {
    expect(passage.trim().length, label).toBeGreaterThanOrEqual(minimumLength);
    const normalized = passage.normalize("NFKC").replace(/[^\p{L}\p{N}]/gu, "");
    expect(written.has(normalized), label).toBe(false);
    written.add(normalized);
  };

  for (const id of ids) {
    const report = await loadArchetypePreview(id);
    if (report?.kind !== "deep") throw new Error(`Missing full preview for ${id}`);
    expect(report.archetype.id).toBe(id);
    const body = new DOMParser().parseFromString(renderToStaticMarkup(<CareerResultPreview preset={report} />), "text/html");
    const chapterCopy = getReportChapterCopy(id);
    const { portrait } = getArchetypeCopy(id);
    expect(body.querySelector("#chapter-2 [data-reading-overview]")?.nextElementSibling?.getAttribute("aria-labelledby"), id)
      .toBe("dimension-readings-title");
    const profileContexts = getInterestProfileContexts(id);
    expect(Object.keys(profileContexts)).toEqual([...RIASEC_DIMENSIONS]);
    for (const axis of RIASEC_DIMENSIONS) {
      const score = report.interest[axis];
      if (score == null) throw new Error(`Missing sample score for ${id} ${axis}`);
      const card = body.querySelector(`#chapter-2 [data-interest-reading="${axis}"]`);
      record(profileContexts[axis], `${id} interest ${axis}`);
      expect(card?.querySelector("[data-interest-profile-context]")?.textContent, id).toBe(profileContexts[axis]);
      expect(card?.textContent, id).toContain(interestReadings[axis][band(score)].meaning);
    }
    const environment = getEnvironmentProfile(id);
    const scene = body.querySelector("#chapter-4 [data-environment-profile-scene]");
    record(environment.title, `${id} environment title`, 4);
    record(environment.scene, `${id} environment scenario`);
    expect(scene?.querySelector("h4")?.textContent, id).toBe(environment.title);
    expect(scene?.querySelector("p")?.textContent, id).toBe(environment.scene);
    for (const { id: axis } of styles) {
      const score = report.answers.style[axis];
      const measure = body.querySelector(`#chapter-4 [data-reading-axis="${axis}"]`);
      const question = measure?.querySelector(`[data-environment-style-check="${axis}"]`);
      record(environment.styles[axis], `${id} style ${axis}`, 8);
      expect(measure?.getAttribute("data-reading-band"), id).toBe(score == null ? "missing" : band(score));
      expect(question?.textContent, id).toBe(score == null ? undefined : environment.styles[axis]);
    }
    for (const { id: condition } of conditions) {
      const score = report.answers.value[condition];
      const measure = body.querySelector(`#chapter-4 [data-reading-condition="${condition}"]`);
      const question = measure?.querySelector(`[data-environment-condition-check="${condition}"]`);
      record(environment.conditions[condition], `${id} condition ${condition}`, 8);
      expect(measure?.getAttribute("data-condition-band"), id).toBe(score == null ? "missing" : score >= 75 ? "high" : "tradeoff");
      expect(question?.textContent, id).toBe(score == null ? undefined : environment.conditions[condition]);
    }
    const roles = readingRoles(report.directions);
    const angles = getRoleProfileAngles(id);
    for (const job of roles.primary) {
      const card = body.querySelector(`#chapter-3 [data-reading-job="${job.slug}"][data-role-variant="primary"]`);
      const angle = angles[job.slug];
      const trial = roleTrials[job.slug];
      if (!angle || !trial) throw new Error(`Missing priority copy for ${id} ${job.slug}`);
      record(angle, `${id} ${job.slug}`);
      expect(card?.querySelector("[data-role-profile-angle]")?.textContent, id).toContain(angle);
      expect(card?.querySelector("[data-role-trial] > p")?.textContent, id).toBe(trial.trial);
      expect(card?.querySelector("[data-trial-check]")?.textContent, id).toContain(trial.check);
      if (card?.querySelector("[data-role-gate]")) {
        expect(card.querySelector("[data-role-badge]")?.textContent).toBe("先核实排班");
        expect(card.querySelector("[data-role-gate]")?.nextElementSibling?.hasAttribute("data-role-fit")).toBe(true);
      }
      primaryCards++;
    }
    for (const job of roles.secondary) {
      const card = body.querySelector(`#chapter-3 [data-reading-job="${job.slug}"][data-role-variant="reference"]`);
      const question = roleReferenceQuestions[job.slug];
      if (!question) throw new Error(`Missing reference question for ${id} ${job.slug}`);
      expect(card?.querySelector("[data-role-verify]")?.textContent, id).toContain(question);
      referenceCards++;
    }
    for (const [number, slot] of chapters) {
      const passage = slot === "portrait" ? portrait : chapterCopy[slot];
      record(passage, `${id} ${slot}`);
      expect(body.querySelector(`#chapter-${number} [data-chapter-copy="${slot}"]`)?.textContent, id).toBe(passage);
    }
    const choice = getChoiceProfile(id);
    const strategy = body.querySelector("#chapter-5");
    record(choice.question, `${id} choice question`);
    expect(strategy?.querySelector('[data-choice-criterion="tasks"] dd')?.textContent, id).toBe(choice.question);
    for (const { key, title } of choiceSections) {
      const scenario = strategy?.querySelector(`[data-choice-${key}]`);
      expect(scenario?.querySelector("h3")?.textContent, id).toBe(title);
      for (const field of ["scene", "tradeoff"] as const) {
        record(choice[key][field], `${id} choice ${key} ${field}`);
        expect(scenario?.querySelector(`[data-choice-${field}]`)?.textContent, id).toBe(choice[key][field]);
      }
    }
    for (const [period, passage] of Object.entries(chapterCopy.milestones)) {
      record(passage, `${id} ${period}`);
      expect(body.querySelector(`#chapter-8 [data-action-milestone="${period}"]`)?.textContent, id).toBe(passage);
    }
    record(chapterCopy.artifact, `${id} artifact`, 8);
    expect(body.querySelector('[data-ai-conversation="experience"]')?.textContent, id).toContain(chapterCopy.action);
    const comparison = body.querySelector('[data-ai-conversation="compare"]')?.textContent;
    expect(comparison, id).toContain(choice.question);
    for (const job of roles.primary.slice(0, 2)) {
      const card = body.querySelector(`#chapter-3 [data-reading-job="${job.slug}"]`);
      const task = card?.querySelector("[data-role-fit] > p")?.textContent;
      const trial = card?.querySelector("[data-role-trial] > p")?.textContent;
      const check = roleTrials[job.slug]?.check;
      expect(comparison, id).toContain(job.name);
      if (task) expect(comparison, id).toContain(task);
      expect(trial, id).toBeTruthy();
      expect(comparison, id).toContain(trial);
      expect(comparison, id).toContain(check);
    }
    expect(body.querySelector('[data-ai-conversation="next-step"]')?.textContent, id).toContain(chapterCopy.artifact);
  }
  expect(primaryCards).toBe(228);
  expect(referenceCards).toBe(288);
  expect(written.size).toBe(74 * 35 + primaryCards);
}, 30_000);

it("only renders recovery content for the protected profile", async () => {
  const report = await loadArchetypePreview("protected");
  if (report?.kind !== "protected") throw new Error("Expected protected preview");
  const body = new DOMParser().parseFromString(renderToStaticMarkup(<ProtectedPreview report={report} />), "text/html");
  expect(body.querySelectorAll("[data-protected-report] > section")).toHaveLength(4);
  expect(body.querySelector('[data-chapter-copy="portrait"]')?.textContent).toBe(getArchetypeCopy("protected").portrait);
  for (const [slot, passage] of Object.entries(protectedChapterCopy)) {
    expect(body.querySelector(`[data-chapter-copy="${slot}"]`)?.textContent).toBe(passage);
  }
  expect(body.querySelector("[data-reading-report], [data-reading-job], [data-interest-reading], [data-reading-axis], [data-reading-condition], #chapter-5, #chapter-7, #chapter-8, #reading-action-kit, [download]")).toBeNull();
});


it.each([
  ["zh", "zh-CN", "留一点余力"],
  ["zh-TW", "zh-TW", "先留一點餘力"],
  ["en", "en", "Give Yourself Some Room"],
] as const)("renders the protected page in %s without unlocking report features", async (locale, language, title) => {
  const report = await loadArchetypePreview("protected");
  if (report?.kind !== "protected") throw new Error("Expected protected preview");
  const html = renderToStaticMarkup(<ProtectedPreview report={report} locale={locale} />);
  const body = new DOMParser().parseFromString(html, "text/html");
  expect(body.querySelector("[data-view=protected]")?.getAttribute("lang")).toBe(language);
  expect(body.querySelector("h1")?.textContent).toBe(title);
  expect(body.querySelectorAll("[data-protected-report] > section")).toHaveLength(4);
  expect(body.querySelectorAll("[data-chapter-copy]")).toHaveLength(4);
  expect(body.querySelector("[data-ai-conversation], [download], [data-reading-job]")).toBeNull();
  if (locale === "en") expect(body.body.textContent).not.toMatch(/\p{Script=Han}/u);
});

it.each(["zh-TW", "en"] as const)("binds %s interest contexts and score readings to the correct dimension", async locale => {
  const ids = registry.entries.map(({ id }) => id).filter(id => id !== "protected");
  expect(ids).toHaveLength(74);
  expect(ids.filter(id => hasLocalizedInterestReadings(locale, id))).toEqual(ids);
  const usedContexts = new Set<string>();
  for (const id of ids) {
    const report = await loadArchetypePreview(id);
    if (report?.kind !== "deep") throw new Error(`Missing full preview for ${id}`);
    const { contexts: localizedContexts, readings } = getLocalizedInterestReadings(locale, id);
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(<InterestsChapter report={report} locale={locale} />), "text/html");
    const chapter = doc.querySelector("#chapter-2");
    expect(chapter?.querySelectorAll("[data-interest-reading]"), id).toHaveLength(6);
    if (locale === "en") expect(chapter?.textContent, id).not.toMatch(/\p{Script=Han}/u);
    for (const axis of RIASEC_DIMENSIONS) {
      const card = doc.querySelector(`[data-interest-reading="${axis}"]`);
      const level = band(report.interest[axis]!);
      const reading = readings[axis][level];
      expect(card?.querySelector("[data-interest-profile-context]")?.textContent, id).toBe(localizedContexts[axis]);
      usedContexts.add(localizedContexts[axis]);
      for (const text of [reading.meaning, reading.check, ...reading.contributions, ...reading.watchouts]) {
        expect(card?.textContent, `${id}/${axis}/${level}`).toContain(text);
      }
    }
  }
  expect(usedContexts.size).toBe(ids.length * 6);
  expect(() => getLocalizedInterestReadings(locale, "protected")).toThrow();
});

it("covers the original keys for every English role angle and reference question", () => {
  expect(Object.keys(englishAngles)).toEqual(Object.keys(roleMap.profileAngles));
  expect(Object.keys(englishQuestions)).toEqual(Object.keys(roleMap.references));
  const source = Object.entries(roleMap.profileAngles);
  for (const [profile, angles] of source) {
    const localized = englishAngles[profile as keyof typeof englishAngles];
    expect(Object.keys(localized), profile).toEqual(Object.keys(angles));
    expect(Object.values(localized).join(""), profile).not.toMatch(/\p{Script=Han}/u);
  }
  expect(Object.values(englishQuestions).join("")).not.toMatch(/\p{Script=Han}/u);
});

it.each(["zh-TW", "en"] as const)("renders the same selected roles and schedule gates in %s", async locale => {
  for (const { id } of registry.entries) {
    if (id === "protected") continue;
    const report = await loadArchetypePreview(id);
    if (report?.kind !== "deep") throw new Error(`Missing full preview for ${id}`);
    const renderRoles = (locale: "zh" | "zh-TW" | "en") =>
      new DOMParser().parseFromString(renderToStaticMarkup(<RolesChapter report={report} locale={locale} />), "text/html");
    const source = renderRoles("zh");
    if (locale === "en") expect(hasEnglishRoleChapter(report), id).toBe(true);
    const translated = renderRoles(locale);
    if (locale === "en") expect(translated.body.textContent, id).not.toMatch(/\p{Script=Han}/u);
    const cards = (doc: Document) => [...doc.querySelectorAll("[data-reading-job]")];
    const identity = (card: Element) => [card.getAttribute("data-reading-job"), card.getAttribute("data-role-variant"),
      card.querySelector("[data-role-gate]")?.getAttribute("data-role-gate")];
    expect(cards(translated).map(identity), id).toEqual(cards(source).map(identity));
    for (const card of cards(translated)) {
      const slug = card.getAttribute("data-reading-job")!;
      const role = report.directions.find(job => job.slug === slug)!;
      expect(card.querySelector("h4")?.textContent, slug).toContain(getReportRoleTitle(locale, role));
      expect(card.querySelector("a")?.getAttribute("href"), slug).toBe(`/${locale}/career/jobs/${slug}`);
      if (card.getAttribute("data-role-variant") === "primary") {
        const evidence = locale === "en" ? getEnglishRolePrimary(slug) : getTraditionalRoleEvidence(slug);
        if (!evidence) throw new Error(`Missing ${locale} primary evidence for ${slug}`);
        expect(card.querySelector("[data-role-trial]")?.textContent, slug).toContain(evidence.trial);
        if (evidence.check) expect(card.querySelector("[data-trial-check]")?.textContent, slug).toContain(evidence.check);
      }
    }
  }
});

it("covers every role the selection engine can put in an English saved report", async () => {
  const { buildCareer94Report, careerAssets } = await import("@/components/career/result-v2/reportData");
  const { certifiedTasks, jobTrial } = await import("@/components/career/result-v2/engine");
  const { readingJob } = await import("@/components/career/result-v2/readingData");
  const { previewFixtures } = await import("@/app/(localized)/[locale]/career/assessment/preview-v2/previewData");
  const { ReadingActions, canRenderCareerConversation } = await import("@/components/career/result-v2/ReadingActions");
  const report = await buildCareer94Report("variant", previewFixtures[0].profile, { deep: true });
  if (report.kind !== "deep") throw new Error("Expected a complete report");
  const referenceJobs = careerAssets.entries.filter(job => job.recommendation && !job.recommend_alias_of);
  const expectedPrimary = referenceJobs.filter(job =>
    job.recommendation?.tier === "broad_mainstream" && job.recommendation.entry !== "advanced",
  );
  const primarySlugs = new Set(expectedPrimary.map(job => job.slug));
  expect(referenceJobs).toHaveLength(429);
  expect(primarySlugs.size).toBe(159);

  const read = (element: React.ReactElement) =>
    new DOMParser().parseFromString(renderToStaticMarkup(element), "text/html");
  for (const candidate of referenceJobs) {
    const { slug, recommendation, scene_cluster, display_name_zh, major_categories, comparison_facets } = candidate;
    const card = {
      slug, recommendation, name: display_name_zh, scene: scene_cluster, categories: major_categories,
      tier: recommendation!.tier, tasks: certifiedTasks(candidate), trial: jobTrial(candidate),
      freeSample: false, warnings: [], adjacent: false, siblings: [],
      workStyle: comparison_facets.work_style, workConditions: comparison_facets.work_conditions,
      questions: candidate.card_depth === "deep" ? candidate.jd_check_questions : [],
    };
    const reference = { ...card, reading: readingJob(card), lane: "B" as const };
    const variant = { ...report, directions: [reference] };
    expect(hasEnglishRoleChapter(variant), slug).toBe(true);
    const sourceReference = read(<RolesChapter report={variant} />);
    const englishReference = read(<RolesChapter report={variant} locale="en" />);
    expect(englishReference.body.textContent, slug).not.toMatch(/\p{Script=Han}/u);
    expect(englishReference.querySelectorAll("[data-role-verify]").length, slug)
      .toBe(sourceReference.querySelectorAll("[data-role-verify]").length);
    if (!primarySlugs.has(slug)) continue;
    const primary = { ...variant, directions: [{ ...reference, lane: "A" as const }] };
    const role = getEnglishRolePrimary(slug);
    if (!role?.check) throw new Error(`Missing English role exercise: ${slug}`);
    expect(hasEnglishRoleChapter(primary), slug).toBe(true);
    expect(canRenderCareerConversation(primary, "en"), slug).toBe(true);
    const chapter = read(<RolesChapter report={primary} locale="en" />);
    expect(chapter.querySelector("[data-role-trial] p")?.textContent, slug).toBe(role.trial);
    expect(chapter.querySelector("[data-trial-check]")?.textContent, slug).toContain(role.check);
    const conversation = read(<ReadingActions report={primary} locale="en" />);
    const compare = conversation.querySelector('[data-ai-conversation="compare"]')?.textContent;
    expect(compare, slug).toContain(role.task);
    expect(compare, slug).toContain(role.trial);
    expect(compare, slug).toContain(role.check);
  }
}, 30_000);
