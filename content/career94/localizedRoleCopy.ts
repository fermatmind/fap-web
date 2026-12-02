import titles from "./role-titles.json";
import englishTrials from "./role-trials.en.json";
import traditionalRoles from "./role-map.zh-TW.json";
import simplifiedRoles from "./role-map.zh-CN.json";
import type { Career94ReportLocale } from "./report-copy";

const roleTitles: Readonly<Record<string, Readonly<Record<Exclude<Career94ReportLocale, "zh">, string>>>> = titles.entries;
type RoleTrial = Readonly<{ trial: string; check: string }>;
const roleTrials: Readonly<Record<Career94ReportLocale, Readonly<Partial<Record<string, RoleTrial>>>>> = {
  zh: simplifiedRoles.trials,
  "zh-TW": traditionalRoles.trials,
  en: englishTrials,
};

export function getReportRoleTitle(locale: Career94ReportLocale, job: { slug: string; name: string }) {
  if (locale === "zh") return job.name;
  if (!Object.prototype.hasOwnProperty.call(roleTitles, job.slug)) throw new Error(`Missing Career94 role title: ${locale}/${job.slug}`);
  return roleTitles[job.slug][locale];
}

export function getReportAuthoredRoleTrial(locale: Career94ReportLocale, slug: string) {
  const trials = roleTrials[locale];
  return Object.prototype.hasOwnProperty.call(trials, slug) ? trials[slug] : undefined;
}

export const reportRoleLink = {
  zh: "查看完整职业档案",
  "zh-TW": "查看完整職業檔案",
  en: "View Full Career Profile",
} satisfies Record<Career94ReportLocale, string>;

export const roleChapterChrome = {
  zh: {
    title: "职业地图与入行路径", flatGroup: "并列试做方向", primaryGroup: "可试做的岗位", referenceGroup: "纵深参照方向",
    schedule: "先核实排班", interest: "先核对主要兴趣", flat: "探索方向", priority: "优先可试", reference: "延伸参考",
    task: "岗位任务", angle: "结合你的画像", tradeoff: "日常取舍", trial: "试做任务", trialCheck: "做完怎么核对",
    skills: "相关技能", prerequisite: "探索前提", example: "问一个实际例子", majors: "关联专业",
    night: "你不能接受定期夜班。先问轮值安排，若确认包含定期夜班，就把该岗位移出当前候选。",
    majorBound: "确认专业背景获招聘方认可后再考虑。",
    advanced: "确认能安排所需的专业训练、学历或资格准备后再考虑。",
    unverified: "核对实际分工和准备要求后，再决定是否纳入候选。",
    empty: "这次暂未列出可核对的岗位。可以从真实招聘里选一项经常要完成的任务，再用第 05 章的标准比较。",
    gap: (names: string[]) => `档案的主要任务未突出你靠前的${names.join("、")}。了解岗位时，先问一周里有没有这类任务，以及能负责到哪一步。`,
  },
  "zh-TW": {
    title: "職涯地圖與入行路徑", flatGroup: "可並列試做的方向", primaryGroup: "可以先試做的職務", referenceGroup: "可以深入了解的方向",
    schedule: "先確認排班", interest: "先確認主要興趣", flat: "探索方向", priority: "優先試做", reference: "延伸參考",
    task: "職務任務", angle: "對照你的興趣與偏好", tradeoff: "日常取捨", trial: "試做任務", trialCheck: "做完後怎麼確認",
    skills: "相關技能", prerequisite: "探索前提", example: "問一個實際例子", majors: "相關科系（中國大陸分類）",
    night: "你無法接受定期夜班。先問清楚輪班安排，如果確定包含定期夜班，就將這份職缺移出目前的候選清單。",
    majorBound: "先確認招募單位是否認可你的科系背景，再決定是否考慮。",
    advanced: "先確認能否完成所需的專業訓練、學歷或資格準備，再決定是否考慮。",
    unverified: "先確認實際分工和準備要求，再決定是否列入候選。",
    empty: "這次暫未列出可核對的職務。你可以從實際職缺挑一項經常要完成的任務，再用第 05 章的標準來比較。",
    gap: (names: string[]) => `職業檔案的主要任務沒有特別提到你較想投入的${names.join("、")}。看職缺時，可以先問這類任務一週會不會做、你會負責到哪一步。`,
  },
  en: {
    title: "Career Options and Paths In", flatGroup: "Options to Try Side by Side", primaryGroup: "Roles to Try First", referenceGroup: "Options to Explore Further",
    schedule: "Check the Schedule First", interest: "Check Your Main Interests", flat: "Explore", priority: "Try First", reference: "Further Exploration",
    task: "Typical Tasks", angle: "How This Relates to Your Profile", tradeoff: "Day-to-Day Trade-offs", trial: "Try a Small Task", trialCheck: "How to Check Your Work",
    skills: "Related Skills", prerequisite: "What to Check Before Pursuing It", example: "Ask for a Real Example", majors: "Related Fields of Study (Mainland China Classification)",
    night: "You cannot take regular night shifts. Ask how the rotation works. If regular night shifts are required, remove this job from your current shortlist.",
    majorBound: "Check whether the employer accepts your field of study before considering this role.",
    advanced: "Check whether you can complete the specialist training, degree or credential preparation the role calls for.",
    unverified: "Check what the team actually assigns and what preparation it expects before adding this role to the shortlist.",
    empty: "This report has no roles to verify right now. Pick a recurring task from a real job posting and compare it using the criteria in Chapter 5.",
    gap: (names: string[]) => `The occupation profile does not emphasize these areas that ranked highly for you: ${names.join(", ")}. Ask whether the work includes them in a typical week and how much you would own.`,
  },
} as const;
