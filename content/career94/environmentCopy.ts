import englishReadings from "./environment-readings.en.json";
import traditionalReadings from "./environment-readings.zh-TW.json";
import traditionalProfiles from "./environment-profile-scenes.zh-TW.json";
import englishProfiles from "./environment-profile-scenes.en.json";
import type { Career94ReportLocale } from "./report-copy";
import { conditionBalance, getEnvironmentProfile, missingWorkCondition, missingWorkStyle, simplifiedWorkflow, workConditions, workRhythms, workSchedule, type EnvironmentProfile } from "./work-environment.zh-CN";
import { conditions, contextLabel, contextNames, styles, type ConditionId, type Context, type StyleId } from "@/components/career/result-v2/model";

export const environmentReadings = {
  zh: { conditionBalance, missingWorkCondition, missingWorkStyle, workConditions, workRhythms, workSchedule, workflow: simplifiedWorkflow },
  "zh-TW": traditionalReadings,
  en: englishReadings,
} as const;

type Labels = {
  styles: Record<StyleId, readonly [string, string, string]>;
  conditions: Record<ConditionId, string>;
  contexts: { [K in keyof Context]: Record<NonNullable<Context[K]>, string> };
  fields: Record<keyof Context, string>;
  unanswered: string;
};

const labels = {
  "zh-TW": {
    styles: {
      coordination: ["工作中的協作頻率", "分段獨立完成", "經常即時協作"],
      method_discretion: ["選擇工作方法的自由度", "依照明確流程", "自行決定做法"],
      task_switching: ["切換任務的頻率", "一次專注一項任務", "交替處理多項任務"],
      external_contact: ["對外溝通頻率", "主要在幕後完成", "直接與客戶溝通"],
      physical_activity: ["工作中的身體活動", "在固定位置工作", "在不同地點走動"],
    },
    conditions: {
      predictable_hours: "工時可預期性", learning_support: "學習支援", visible_benefit: "看得見的工作成果",
      stable_income: "收入穩定性", advancement_path: "明確的升遷路徑", flexible_location: "工作地點彈性",
    },
    contexts: {
      career_stage: { student: "在學或準備選科系", entry: "準備進入職場", employed: "已在工作，考慮在原領域發展", transition: "正在找工作或考慮轉行" },
      experience: { none: "沒有全職經驗", under_2: "不到兩年全職經驗", two_to_five: "兩到五年全職經驗", over_5: "五年以上全職經驗" },
      education: { secondary_or_less: "中學或更早階段", vocational: "職業教育、學徒訓練或其他專科訓練", degree: "學士或同等學位", postgraduate: "研究所或同等學位" },
      exploration_goal: { first_direction: "第一個科系或工作方向", adjacent_move: "能運用既有經驗的方向", new_field: "不同領域的新方向", open: "先看看有哪些方向" },
      training_budget: { none: "暫時不安排額外學習", up_to_3m: "最多三個月", up_to_12m: "最多一年", over_12m: "可以超過一年" },
      experience_areas: { analysis: "研究或分析", making: "製作、設計或現場操作", support: "教學、服務或協助他人", business: "商務、推廣或組織協調", operations: "紀錄、流程或營運", none: "沒有特別想保留的一類" },
      night_shifts: { accept: "可以考慮", cannot: "目前無法接受" },
      travel: { accept: "可以考慮", cannot: "目前無法接受" },
    },
    fields: {
      career_stage: "目前階段", experience: "全職經驗", education: "已完成的最高學歷", exploration_goal: "這次想比較的方向",
      training_budget: "能投入的學習時間", experience_areas: "想延續的經驗", night_shifts: "定期夜班", travel: "頻繁過夜出差",
    },
    unanswered: "尚未作答 · 不確定",
  },
  en: {
    styles: {
      coordination: ["How Often You Collaborate", "Work independently in stages", "Collaborate frequently in real time"],
      method_discretion: ["Freedom to Choose Your Approach", "Follow a defined process", "Choose your own methods"],
      task_switching: ["How Often You Switch Tasks", "Focus on one task at a time", "Move between several tasks"],
      external_contact: ["How Often You Work With People Outside Your Team", "Work behind the scenes", "Speak directly with clients"],
      physical_activity: ["Physical Activity at Work", "Work at a fixed station", "Move between work areas"],
    },
    conditions: {
      predictable_hours: "Predictable hours", learning_support: "Learning support", visible_benefit: "Visible results",
      stable_income: "Stable income", advancement_path: "Clear advancement opportunities", flexible_location: "Location flexibility",
    },
    contexts: {
      career_stage: { student: "Studying or choosing a field of study", entry: "Preparing to enter the workforce", employed: "Working and considering growth in the same field", transition: "Looking for work or considering a career change" },
      experience: { none: "No full-time experience", under_2: "Less than two years of full-time experience", two_to_five: "Two to five years of full-time experience", over_5: "More than five years of full-time experience" },
      education: { secondary_or_less: "Secondary education or earlier", vocational: "Vocational education, apprenticeship or other specialist training", degree: "Bachelor's degree or equivalent", postgraduate: "Postgraduate degree or equivalent" },
      exploration_goal: { first_direction: "A first field of study or job direction", adjacent_move: "A direction that uses my experience", new_field: "A different field", open: "Explore the options first" },
      training_budget: { none: "No additional learning planned", up_to_3m: "Up to three months", up_to_12m: "Up to a year", over_12m: "More than a year is possible" },
      experience_areas: { analysis: "Research or analysis", making: "Making, design or fieldwork", support: "Teaching, service or support", business: "Business, promotion or coordination", operations: "Records, processes or operations", none: "No specific kind of experience to carry forward" },
      night_shifts: { accept: "Open to it", cannot: "Cannot accept at present" },
      travel: { accept: "Open to it", cannot: "Cannot accept at present" },
    },
    fields: {
      career_stage: "Current stage", experience: "Full-time experience", education: "Highest education completed", exploration_goal: "What you're comparing",
      training_budget: "Time available for learning", experience_areas: "Experience to carry forward", night_shifts: "Regular night shifts", travel: "Frequent overnight travel",
    },
    unanswered: "Unanswered · Still uncertain",
  },
} satisfies Record<Exclude<Career94ReportLocale, "zh">, Labels>;

export function environmentAxes(locale: Career94ReportLocale) {
  if (locale === "zh") return styles;
  return styles.map(({ id }) => {
    const [name, low, high] = labels[locale].styles[id];
    return { id, name, low, high };
  });
}

export function environmentConditions(locale: Career94ReportLocale) {
  return locale === "zh" ? conditions : conditions.map(({ id }) => ({ id, name: labels[locale].conditions[id] }));
}

export function environmentContextField(locale: Career94ReportLocale, field: keyof Context) {
  return locale === "zh" ? contextNames[field] : labels[locale].fields[field];
}

export function environmentContextValue<K extends keyof Context>(locale: Career94ReportLocale, field: K, value: Context[K]) {
  if (locale === "zh") return contextLabel(field, value) + (field === "experience" && value ? "全职经验" : "");
  return value == null ? labels[locale].unanswered
    : (labels[locale].contexts[field] as Record<string, string>)[String(value)];
}

const profiles: Readonly<Record<Exclude<Career94ReportLocale, "zh">, Readonly<Partial<Record<string, EnvironmentProfile>>>>> = {
  "zh-TW": traditionalProfiles,
  en: englishProfiles,
};

export function hasEnvironmentProfile(locale: Career94ReportLocale, id: string) {
  return id !== "protected" && (locale === "zh" || Object.prototype.hasOwnProperty.call(profiles[locale], id));
}

export function getLocalizedEnvironmentProfile(locale: Career94ReportLocale, id: string) {
  if (locale === "zh") return getEnvironmentProfile(id);
  const profile = profiles[locale][id];
  if (!hasEnvironmentProfile(locale, id) || !profile) throw new Error(`Missing Career94 work environment: ${locale}/${id}`);
  return profile;
}

export const environmentChrome = {
  zh: {
    title: "工作方式与环境偏好", styleSummary: "工作方式倾向", priorities: "较看重的工作条件", background: "职业背景",
    stageExperience: "阶段与经验", currentLearning: "当前学习投入", style: "工作方式", conditions: "工作条件", schedules: "排班与出差",
    styleKey: "圆点越靠近哪一端，当前偏好就越接近那种做法。落在中段时，可以用具体任务再比较。",
    conditionKey: "按你看重的程度排列。可以拿排在前面的条件，核对两支团队最近的一次真实安排。",
    neutral: "倾向居中", high: "很看重", tradeoff: "待比较", scenarios: "工作中哪些安排会影响你", observe: "从一次实际任务开始观察",
    thrive: "顺手的安排", friction: "容易耗力的地方", adjust: "能调整的做法", currentJob: "现职的调整空间",
    currentJobNote: "如果现职的主要问题是分工，可以和主管重谈独立负责的范围、交接点和验收方式。如果在考虑专业晋升，可以问最近一次晋升看了哪些成果、带人是否属于必选条件。",
  },
  "zh-TW": {
    title: "工作方式與環境偏好", styleSummary: "偏好的工作方式", priorities: "較看重的工作條件", background: "職涯背景",
    stageExperience: "階段與經驗", currentLearning: "目前能投入的學習時間", style: "工作方式", conditions: "工作條件", schedules: "排班與出差",
    styleKey: "圓點越靠近哪一端，你目前就越偏好那種做法。落在中間時，可以用一件具體任務比較。",
    conditionKey: "依你重視的程度排列。選幾項排在前面的條件，請兩個團隊各說一次最近的實際安排。",
    neutral: "傾向居中", high: "很重視", tradeoff: "待比較", scenarios: "哪些工作安排會影響你", observe: "從一次實際任務開始觀察",
    thrive: "做起來順手的安排", friction: "容易費力的地方", adjust: "可以試著調整", currentJob: "目前工作可以怎麼調整",
    currentJobNote: "如果目前主要卡在分工，可以和主管重新談清楚你能獨立負責什麼、何時交接、成果怎麼確認。如果在考慮專業升遷，可以問最近一次升遷看了哪些成果，以及是否一定要帶人。",
  },
  en: {
    title: "Work Style and Environment", styleSummary: "Work Style Preferences", priorities: "Work Conditions You Value Most", background: "Career Background",
    stageExperience: "Stage and Experience", currentLearning: "Time Available for Learning Now", style: "Work Style", conditions: "Working Conditions", schedules: "Schedules and Travel",
    styleKey: "The closer the dot is to one end, the closer your current preference is to that approach. If it sits in the middle, try comparing the two approaches on a specific task.",
    conditionKey: "Conditions are ordered by how much they matter to you. Take the top ones and ask two teams how they handled a recent example.",
    neutral: "Between the two", high: "High priority", tradeoff: "Worth comparing", scenarios: "Work Arrangements That May Affect You", observe: "Start by Observing One Real Task",
    thrive: "What Helps You Work", friction: "What Can Take Extra Effort", adjust: "One Adjustment to Try", currentJob: "What You Can Change in Your Current Role",
    currentJobNote: "If the main issue is how the work is divided, discuss with your manager what you can own, where handoffs happen and how the result will be accepted. If you are considering advancement, ask what work the last promotion was based on and whether supervising others was required.",
  },
} as const;
