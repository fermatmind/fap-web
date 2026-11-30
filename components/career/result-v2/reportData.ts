import { readingHistory, readingJob } from "./readingData";
import pool from "@/content/career94/career-pool-434.zh-CN.json";
import microProfiles from "@/content/career94/career-micro-profiles.zh-CN.json";
import nativeProfiles from "@/content/career94/recommendation-profiles.zh-CN.json";
import type { Career94Occupation, Career94Candidate, Career94MicroProfile, Career94Recommendation } from "@/content/career94/schema";
import { bindCareer94Catalog, career94Archetype, certifiedTasks, classifyInterest, conflictsFor, deepSelection, diagnosisFor, freeSelection, hasTaskExperience,
  highConditions, jobTrial, sameScene, signalsFor, trackFor } from "./engine";
import { conditions, fromCareerProfile, type CareerProfilePayload, type Job, type Report, type Track } from "./model";
import { sceneLabelsZh } from "./sceneLabelsZh";

const profiles: Readonly<Record<string, Career94Recommendation>> = nativeProfiles.entries as Record<string, Career94Recommendation>;
const microEntries = Object.entries(microProfiles.entries as Record<string, Career94MicroProfile>);
const entryNotes = new Set(microEntries
  .filter(([, { entry_requirement_note: note }]) => note.status === "sample" && "source" in note && note.source)
  .map(([slug]) => slug));
const microProfileCompleteness = new Map(microEntries.map(([slug, profile]) => [slug, [
  profile.plain_summary, profile.cn_search_terms.find(term => term.trim()), profile.rewarding_part,
  profile.draining_part, profile.starter_project?.skill_gap, profile.starter_project?.artifact, profile.entry_requirement_note.text,
].filter(value => value?.trim()).length]));
export const careerAssets = bindCareer94Catalog(pool.entries as Career94Occupation[],
  Object.fromEntries(Object.entries(profiles).map(([slug, profile]) => [slug, {
    ...profile, hasLocalEntrySample: entryNotes.has(slug), microProfileCompleteness: microProfileCompleteness.get(slug),
  }])));

const privateVocabulary = /夜班|夜间轮值|过夜|出差|任务切换|工时可预期|对外沟通|身体活动|方法自由度|选择工作方法|过程中的协作|学习支持|收入稳定|晋升路径|地点灵活|看得见的工作成效/;
const safe = (value: string) => !privateVocabulary.test(value);

type CareerEvidence = Pick<Job, "preparation" | "pay" | "outlook">;
type ReadCareerEvidence = (career: Career94Candidate) => Promise<CareerEvidence>;

async function projectJob(career: Career94Candidate, deep: boolean, readEvidence?: ReadCareerEvidence): Promise<Job> {
  const { preparation, pay, outlook } = await readEvidence?.(career) ?? {};
  const trial = jobTrial(career);
  const safeTrial = Object.values(trial).every(safe) ? trial : {
    title: "一页纸交付小样", instruction: "取一份公开材料，选一项上方列出的交付，做一个可复查的小样。", reflection: "记录是否愿意再做一次。",
  };
  return {
    slug: career.slug, name: career.display_name_zh, recommendation: career.recommendation,
    scene: career.scene_cluster, sceneLabel: sceneLabelsZh[career.scene_cluster], categories: career.major_categories,
    tier: career.recommendation?.tier ?? "unclassified", tasks: deep ? certifiedTasks(career) : certifiedTasks(career).filter(safe).slice(0, 2),
    trial: deep ? trial : safeTrial,
    preparation: preparation ? { ...preparation, gate: career.recommendation?.entry ?? "unknown",
      raw: deep ? preparation.raw : preparation.raw.filter(safe),
      reasons: deep ? preparation.reasons : preparation.reasons.filter(safe) } : undefined,
    pay: deep || !pay || safe(pay) ? pay : undefined, outlook: deep || !outlook || safe(outlook) ? outlook : undefined,
  };
}

export async function buildCareer94Report(id: string, profile: CareerProfilePayload, {
  deep, lens, readEvidence,
}: { deep: boolean; lens?: Track; readEvidence?: ReadCareerEvidence }): Promise<Report> {
  const answers = fromCareerProfile(profile);
  const { interest } = answers;
  const shape = classifyInterest(interest);
  const base = { id, interest, shape };
  if (shape.protected) return { ...base, kind: "protected", boundaries: highConditions(answers).map(id => conditions.find(axis => axis.id === id)!.name) };
  const assets = careerAssets;
  const freeJobs = freeSelection(interest, assets);
  if (!deep) return { ...base, kind: "free", signals: signalsFor(answers),
    directions: await Promise.all(freeJobs.map(job => projectJob(job, false, readEvidence))) };

  const actualTrack = trackFor(answers.context);
  const track = lens ?? actualTrack;
  const selected = deepSelection(answers, assets, track);
  const freeSlugs = new Set(freeJobs.map(job => job.slug));
  const directions = await Promise.all(selected.map(async ({ job, lane }) => {
    const card = await projectJob(job, true, readEvidence);
    return { ...card, reading: readingJob(card), lane, freeSample: freeSlugs.has(job.slug), warnings: conflictsFor(answers.style, card.recommendation?.work ?? []), ...sameScene(job, careerAssets.entries),
      adjacent: hasTaskExperience(job, answers.context.experience_areas),
      workStyle: job.comparison_facets.work_style, workConditions: job.comparison_facets.work_conditions,
      questions: job.card_depth === "deep" ? job.jd_check_questions : [] };
  }));
  const archetype = career94Archetype(answers, shape);
  return { ...base, kind: "deep", archetype, track, actualTrack, answers, directions,
    historyCase: readingHistory(archetype.id), diagnosis: diagnosisFor(answers, track), defaultConditions: highConditions(answers) };
}
