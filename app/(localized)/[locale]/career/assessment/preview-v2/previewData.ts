import { readFile } from "node:fs/promises";
import path from "node:path";
import registry from "@/content/career94/archetypes-registry.json";
import type { Career94Candidate } from "@/content/career94/schema";
import { buildCareer94Report } from "@/components/career/result-v2/reportData";
import { RIASEC_DIMENSIONS, fromCareerProfile, styles, type CareerProfilePayload, type Job, type Report, type Track } from "@/components/career/result-v2/model";
import scoredSamples from "./scoredSamples.json";

export { careerAssets } from "@/components/career/result-v2/reportData";

// Synthetic raw answers replayed through the actual PHP scorer. The preview consumes its response, not hand-entered scores.
export const previewFixtures = scoredSamples as { id: string; answers: Record<string, number | string | null>; profile: CareerProfilePayload }[];
export const samples = previewFixtures.map(({ id, profile }) => ({ id, ...fromCareerProfile(profile) }));

type Profile = {
  subject?: { canonical_slug?: string; slug?: string };
  locale?: string;
  blocks?: { items: { copy_key: string; availability: string; source_refs?: string[]; data: { paragraphs?: string[]; column_keys?: string[]; rows?: string[][]; entries?: (string | { id: string; values: string[] })[] } }[] }[];
  fact_register?: { facts?: { fact_id: string; display_value: string; market: string; occupation_scope?: string; period?: string; source_refs: string[] }[] };
};

type Item = NonNullable<Profile["blocks"]>[number]["items"][number];
function preparationOf(items: Item[]): Job["preparation"] {
  const education = items.filter(item => item.copy_key === "career.item.employer-evidence")
    .flatMap(item => item.data.entries ?? [])
    .flatMap(row => typeof row !== "string" && /^(education|clearance)$/.test(row.id) ? row.values : []);
  const sourced = items.filter(item => item.source_refs?.length && /career-path-block|onet-structured-fields-block|entry-requirements|recruitment-signals/.test(item.copy_key))
    .flatMap(item => item.data.paragraphs ?? []);
  const fieldStudy = items.filter(item => item.copy_key === "career.item.credential-decision" && item.source_refs?.length)
    .flatMap(({ data }) => {
      const requirement = data.column_keys?.indexOf("universal_entry_requirement") ?? -1;
      const conditions = data.column_keys?.indexOf("conditions") ?? -1;
      if (requirement < 0 || conditions < 0) return [];
      return (data.rows ?? []).flatMap(row => {
        const entry = row[conditions];
        return /^(?:常见要求|通常需要|通常要求|必需|必须)$/.test(row[requirement] ?? "")
          && /(?:完成|具备|取得|拥有).{1,55}(?:相关本科教育|相关专业(?:本科|学士|学位))/.test(entry ?? "") ? [entry] : [];
      });
    });
  const raw = [...new Set([...fieldStudy, ...education, ...sourced])]
    .filter(line => /学士|本科|大专|专科|副学士|硕士|博士|学历|学位|Job\s*Zone|职业资格|教师资格|作业证/i.test(line))
    .filter(line => /O\*NET|BLS|学历|本科|副学士|专科|学位|Job\s*Zone|资格/i.test(line))
    .slice(0, 9);
  if (!raw.length) return undefined;
  const evidence = raw.join("\n");
  const zone = evidence.match(/Job\s*Zone\s*(?:第\s*)?(Five|Four|Three|Two|One|[1-5一二三四五])/i)?.[1];
  const high = /(?:需|要求|通常|典型|比重最高).{0,6}(?:博士|硕士)|(?:博士|硕士).{0,5}(?:及以上|学位是|为主)|Job\s*Zone\s*(?:5|Five|第五)/i.test(evidence)
    && !/不能由一个博士后样本断言全部岗位需博士/.test(evidence);
  const license = /教师资格证|教师资格要求|低压电工证|特种作业操作证|执业资格|均实行景观建筑师许可|化学工程或相关工程专业本科/.test(evidence);
  const field = /航空航天或相关工程学士|BLS通常列相关工程学士/.test(evidence);
  const bachelor = /典型.{0,15}(本科|学士)|常见.{0,6}(本科|学士)|通常.{0,8}(本科|学士)|本科及以上|(?:[5-9]\d%)[^。；]{0,12}(本科|学士)|本科是|学士学位/.test(evidence);
  const parent = /(?:BLS|17-2199)[^。；]{0,38}(?:父类|合并组)[^。；]{0,24}(?:本科|学士)|父类典型本科/.test(evidence);
  const markets = /O\*NET|BLS|美国/i.test(evidence) ? "（含美国资料）" : "";
  let text = "档案未列可概括的典型学历，按目标招聘核对";
  if (field) text = "通常参考航空航天或相关工程学士";
  else if (fieldStudy.length) text = "档案将相关学科教育列为常见准备，具体要求以目标招聘为准";
  else if (high && bachelor) text = "本科路径可参考，部分研究岗位涉及硕博";
  else if (high) text = "研究路径通常需要硕士或博士训练";
  else if (license && bachelor) text = "有本科路径，专业或许可要求需按岗位核对";
  else if (license) text = "入行需另查专业或资格要求";
  else if (parent) text = "美国上位职业组的典型入门学历为本科";
  else if (bachelor) text = "典型入行教育以本科为参考";
  else if (zone) text = `档案给出 Job Zone ${zone}，具体学历以招聘为准`;
  return { reasons: [text + markets], raw, gate: high || license || field || fieldStudy.length ? "advanced" : bachelor ? "verified-route" : "unknown" };
}

async function evidenceFor(career: Career94Candidate) {
  const root = process.env.CAREER94_LOCAL_PROFILE_ROOT;
  const profile = root ? await readFile(path.join(root, career.slug, "zh-CN.json"), "utf8")
    .then(bytes => JSON.parse(bytes) as Profile)
    .catch((error: NodeJS.ErrnoException) => {
      if (error.code === "ENOENT") return null;
      throw error;
    }) : null;

  if (profile && (profile.locale !== "zh-CN" ||
    (profile.subject?.canonical_slug ?? profile.subject?.slug) !== career.slug)) {
    throw new Error(`Unexpected Career Current identity: ${career.slug}`);
  }
  const items = profile?.blocks?.flatMap(block => block.items.filter(item => item.availability === "available")) ?? [];
  const facts = profile?.fact_register?.facts ?? [];
  const fact = (primary: RegExp, alternate?: RegExp) => {
    const find = (pattern: RegExp) => facts.find(row => pattern.test(row.fact_id) && row.source_refs.length);
    const value = find(primary) ?? (alternate && find(alternate));
    return value ? { text: value.display_value, market: [value.market, value.period, value.occupation_scope, value.source_refs.join(" / ")].filter(Boolean).join(" · ") } : undefined;
  };
  const marketText = (value?: { text: string; market: string }) => value ? `${value.market} · ${value.text}` : undefined;
  return {
    preparation: preparationOf(items),
    pay: marketText(fact(/^(?:us-wage-(?:median(?:-|$)|20[0-9]{2}$)|or-us-median|median$)/, /^us-annual-median-parent$/)),
    outlook: marketText(fact(/^(?:or-)?us-growth-(?:current-)?20[0-9]{2}/, /^(?:us-growth|growth)$/)),
  };
}

const evidenceCache = new Map<string, ReturnType<typeof evidenceFor>>();
function archive(career: Career94Candidate) {
  const key = `${process.env.CAREER94_LOCAL_PROFILE_ROOT ?? ""}:${career.slug}`;
  const cached = evidenceCache.get(key);
  if (cached) return cached;
  const requested = evidenceFor(career).catch(error => { evidenceCache.delete(key); throw error; });
  evidenceCache.set(key, requested);
  return requested;
}

export async function loadPreviewPreset(index: number, deep: boolean, lens?: Track): Promise<Report> {
  const { id, profile } = previewFixtures[index] ?? previewFixtures[0];
  return buildPreviewReport(id, profile, deep, lens);
}

// Keep the student sample's six high condition scores and put every style axis in the middle.
export function loadNeutralEnvironmentPreview() {
  const { profile } = previewFixtures[2];
  const style = Object.fromEntries(styles.map(({ id }) => [id, { score: 50 }])) as CareerProfilePayload["axes"]["style"];
  return buildPreviewReport("environment-neutral", { ...profile, axes: { ...profile.axes, style } }, true);
}

// The development-only portrait preview supplies representative scores and uses the real classifier.
export function loadArchetypePreview(id: string) {
  const entry = registry.entries.find(item => item.id === id);
  if (!entry) return undefined;
  if (id === "IR_focus") return loadPreviewPreset(0, true);
  if (id === "protected") return loadPreviewPreset(3, true);
  if (id === "flat_mid") return loadPreviewPreset(2, true);

  const { profile } = previewFixtures[0];
  const core = entry.interest_core ?? [];
  const order = [...core, ...RIASEC_DIMENSIONS.filter(axis => !core.includes(axis))];
  const points = id === "flat_high" ? [78, 76, 74, 72, 70, 68] :
    core.length === 1 ? [90, 70, 58, 46, 42, 30] : [88, 80, 60, 54, 42, 30];
  const interest = Object.fromEntries(order.map((axis, index) => [axis, { score: points[index] }])) as CareerProfilePayload["axes"]["interest"];
  const work = { score: entry.work_mode === "focus" ? 25 : 75 };
  const style = { ...profile.axes.style, coordination: work, task_switching: work, external_contact: work };
  return buildPreviewReport(id, { ...profile, axes: { ...profile.axes, interest, style } }, true);
}

export function buildPreviewReport(id: string, profile: CareerProfilePayload, deep: boolean, lens?: Track): Promise<Report> {
  return buildCareer94Report(id, profile, { deep, lens, readEvidence: archive });
}
