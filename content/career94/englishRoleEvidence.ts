import angles from "./role-angles.en.json";
import primary from "./role-primary.en.json";
import referenceDetails from "./role-reference-details.en.json";
import referenceBackstop from "./role-reference-backstop.en.json";
import referenceQuestions from "./role-reference-questions.en.json";
import roleMap from "./role-map.zh-CN.json";
import { getReportAuthoredRoleTrial } from "./localizedRoleCopy";
import { isSpecialized, readingRoles, type DeepReportData, type Direction } from "@/components/career/result-v2/model";

const byProfile: Readonly<Record<string, Readonly<Partial<Record<string, string>>>>> = angles;
const byPrimary: Readonly<Partial<Record<string, { task: string; tradeoff: string; skills: string[]; trial?: string; check?: string }>>> = primary;
const byReference: Readonly<Partial<Record<string, { revisit: string; deskCheck?: string }>>> = referenceDetails;
const questions: Readonly<Partial<Record<string, string>>> = referenceQuestions;
const backstop: Readonly<Partial<Record<string, readonly string[]>>> = referenceBackstop;

export function getEnglishRolePrimary(slug: string) {
  if (!Object.prototype.hasOwnProperty.call(byPrimary, slug)) return undefined;
  const evidence = byPrimary[slug];
  const authored = getReportAuthoredRoleTrial("en", slug);
  const trial = authored?.trial ?? evidence?.trial;
  return evidence && trial ? { ...evidence, trial, check: authored?.check ?? evidence.check } : undefined;
}
export function getEnglishRoleAngle(id: string, slug: string) {
  return byProfile[id]?.[slug];
}
export function getEnglishRoleReference(slug: string) {
  return byReference[slug];
}
export function getEnglishReferenceQuestion(slug: string, questionIndex = -1) {
  return questions[slug] ?? backstop[slug]?.[questionIndex];
}

export function getEnglishFallbackRequirement(job: Direction) {
  return job.reading?.notes?.tradeoff ? byPrimary[job.slug]?.tradeoff : job.questions[0] ? backstop[job.slug]?.[0] : undefined;
}

function referenceReady(job: Direction) {
  if (Object.prototype.hasOwnProperty.call(roleMap.references, job.slug) && !questions[job.slug]) return false;
  if (job.questions.some(question => question.trim()) && !questions[job.slug] &&
      job.questions.some((question, index) => question.trim() && !backstop[job.slug]?.[index])) return false;
  const entry = job.recommendation?.entry;
  return entry === "major_bound" || entry === "advanced" || isSpecialized(job) || Boolean(byReference[job.slug]) ||
    Boolean(getEnglishFallbackRequirement(job)) || (!job.reading?.notes?.tradeoff && !job.questions[0]);
}

export function hasEnglishRoleChapter(report: DeepReportData) {
  const { primary, secondary } = readingRoles(report.directions);
  return Object.prototype.hasOwnProperty.call(byProfile, report.archetype.id) &&
    primary.every(job => getEnglishRolePrimary(job.slug) !== undefined) &&
    secondary.every(referenceReady);
}

const fieldsOfStudy: Readonly<Record<string, string>> = {
  "理学": "Science", "管理学": "Management", "财经商贸大类": "Finance, Economics and Commerce",
  "艺术学": "Arts", "文化艺术大类": "Culture and Arts", "经济学": "Economics",
  "医学": "Medicine", "医药卫生大类": "Medicine and Health", "工学": "Engineering",
  "装备制造大类": "Equipment Manufacturing", "交通运输大类": "Transportation", "文学": "Literature",
  "新闻传播大类": "Journalism and Communication", "农林牧渔大类": "Agriculture, Forestry, Animal Husbandry and Fisheries",
  "农学": "Agricultural Sciences", "历史学": "History", "土木建筑大类": "Civil Engineering and Construction",
  "法学": "Law", "公安与司法大类": "Public Security and Justice", "教育与体育大类": "Education and Sports",
  "教育学": "Education", "旅游大类": "Tourism", "公共管理与服务大类": "Public Administration and Services",
  "生物与化工大类": "Biology and Chemical Engineering", "食品药品与粮食大类": "Food, Pharmaceuticals and Grain",
  "电子与信息大类": "Electronics and Information", "轻工纺织大类": "Light Industry and Textiles",
  "资源环境与安全大类": "Resources, Environment and Safety", "能源动力与材料大类": "Energy, Power and Materials",
  "水利大类": "Water Resources", "交叉学科": "Interdisciplinary Studies", "哲学": "Philosophy",
};

export function getEnglishRoleCategory(category: string) {
  const [level, field] = category.split("·");
  const name = Object.prototype.hasOwnProperty.call(fieldsOfStudy, field) ? fieldsOfStudy[field] : undefined;
  if (!name || (level !== "本科" && level !== "高职")) throw new Error(`Missing English Career94 category: ${category}`);
  return `${level === "本科" ? "Undergraduate" : "Higher vocational"}: ${name}`;
}

export function getEnglishRoleWarning(warning: string, deskCheck?: string) {
  if (warning.startsWith("你偏向案头处理")) {
    return deskCheck ?? "You tend to prefer desk-based work. The occupation profile includes equipment or field tasks. Ask how much of a typical week they take.";
  }
  if (warning.startsWith("你更愿意多点走动")) {
    return "You tend to prefer opportunities to move around. These deliverables are usually desk-based, so check how long you would spend at one workstation.";
  }
  if (warning.startsWith("你更偏向后台交付")) {
    return "You tend to prefer working behind the scenes. Check how much contact there is with clients, the public or outside partners, and who handles it.";
  }
  throw new Error("Unrecognized Career94 work warning");
}
