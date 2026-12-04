import { fixedComparisonPairs, fixedComparisonPath } from "@/lib/career/fixedComparisonPreview";
import { listModularComparisonIndexEntries } from "@/lib/career/modularComparisons/discoverability";
import people from "@/content/career94/historical-figures-map.json";
import historyProfiles from "@/content/career94/history-profile-cases.zh-CN.json";
import profiles from "@/content/career94/career-micro-profiles.zh-CN.json";
import type { Career94Figure, Career94MicroProfile } from "@/content/career94/schema";
import type { Direction, HistoryCase, RoleNotes } from "@/components/career/result-v2/model";

const microProfiles: Readonly<Partial<Record<string, Career94MicroProfile>>> = profiles.entries as Record<string, Career94MicroProfile>;

const figuresById = new Map((people.entries as Career94Figure[]).map(person => [person.id, person]));

export function readingHistory(archetypeId: string): HistoryCase {
  if (!Object.prototype.hasOwnProperty.call(historyProfiles, archetypeId)) {
    throw new Error(`Missing Career94 history profile: ${archetypeId}`);
  }
  const { person, trial } = historyProfiles[archetypeId as keyof typeof historyProfiles];
  const figure = figuresById.get(person);
  if (!figure?.work || !figure.context) {
    throw new Error(`Missing Career94 history evidence: ${person}`);
  }
  return {
    id: figure.id, name: figure.name_zh, field: figure.field_zh,
    href: figure.href, work: figure.work, context: figure.context, trial,
  };
}

const taskNotes: Record<string, string> = {
  "computer-systems-analysts": "找出系统故障的原因，和相关团队一起恢复业务。",
  statisticians: "分析数据，判断不同来源之间的差异是否值得关注。",
  "information-security-engineers": "识别安全系统的薄弱环节，记录需要改进的地方。",
  "social-science-research-assistants": "整理研究数据，编写清洗和分析时会用到的小程序。",
  "web-administrators": "持续观察网站运行，发现异常后及时协调处理。",
  "data-warehousing-specialists": "设计数据如何提取、整理并进入仓库。",
  "information-security-analysts": "制定资料保护方案，并为数据应急处理做好准备。",
  "logistics-analysts": "对照运输、库存和订单数据，找出供应链中值得核查的环节。",
  "operations-research-analysts": "和各方确认约束与目标，再建立评价方案的指标。",
  "graphic-designers": "了解受众和用途，再把客户需求转成版式和视觉方案。",
  logisticians: "协调库存、运输和仓储资源，让交付达到约定要求。",
  "training-and-development-specialists": "设计角色扮演、演练或小组讨论，帮助学员练习实际任务。",
  editors: "核对事实、日期和统计，并给编辑稿保留可追查的来源。",
};

const taskSkills = [
  ["数据分析", /统计数据|数据分析|统计分析/], ["数据整理", /数据清理|数据清洗|数据转换/],
  ["需求澄清", /确认目标|客户需求|需求分析|运营需求/], ["系统排障", /故障|异常|恢复正常/],
  ["信息安全监测", /安全系统|侵入|安全监控/], ["库存与运输协调", /库存.*运输|运输.*库存/],
  ["受众调研", /受众/], ["版式设计", /版式设计/], ["教学设计", /模拟|教学|演练/],
  ["资料核查", /核事实|事实核查|核对来源/], ["制图与规范核对", /图纸|图稿|制图/],
  ["实验与测试", /试验|测试|实验/], ["方案评估", /评估|评价指标/],
  ["光学建模", /光学|成像/], ["天文观测", /望远镜|天体/],
  ["样品分析", /样品|标本|取样/], ["试验记录", /记录|文档/],
  ["统计解释", /显著差异|中位数/], ["技术调研", /研究|调查/],
] as const;

const modularZh = new Set(listModularComparisonIndexEntries().filter(spec => spec.locale === "zh").map(spec => spec.pairId));

export function readingJob(job: Pick<Direction, "slug" | "tasks">): NonNullable<Direction["reading"]> {
  const asset = microProfiles[job.slug];
  const notes: RoleNotes | undefined = asset && {
    search: asset.cn_search_terms.join(" / "), source: asset.search_evidence ?? asset.entry_requirement_note.source ?? "",
    positioning: asset.plain_summary, rewarding: asset.rewarding_part, repetitive: asset.draining_part,
    skill: asset.starter_project?.skill_gap, sample: asset.starter_project?.artifact, check: asset.starter_project?.check,
    trialInstruction: asset.starter_project?.instruction, skills: asset.skills, tradeoff: asset.tradeoff,
    chinaEntry: { text: asset.entry_requirement_note.text, source: asset.entry_requirement_note.source },
  };
  const lead = job.tasks.find(task => !task.startsWith("投入对象")) ?? job.tasks[0];
  const clause = lead?.split(/[。；，]/).find(text => text.trim().length > 7);
  const daily = notes?.positioning ?? taskNotes[job.slug] ?? (clause ? `${clause}。` : "查看职业档案中的典型任务与交付。");
  const evidence = job.tasks.join(" ");
  const matches = taskSkills.filter(([, pattern]) => pattern.test(evidence)).map(([name]) => name);
  const skills = [...new Set([...(notes?.skills ?? []), ...matches, "任务拆解"])].slice(0, 3);
  const comparisons = fixedComparisonPairs.filter(pair => pair.slugs.includes(job.slug) && pair.labels.zh)
    .sort((a, b) => Number(modularZh.has(b.slugs.join("-vs-"))) - Number(modularZh.has(a.slugs.join("-vs-"))))
    .slice(0, 1).map(pair => ({ href: fixedComparisonPath("zh", pair), title: pair.labels.zh! }));
  return { daily, skills, comparisons, notes };
}
