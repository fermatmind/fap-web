import englishMilestones from "./action-milestones.en.json";
import { getConversationFocus } from "./conversationFocus";
import traditional from "./report-chapters.zh-TW.json";
import { getReportChapterCopy } from "./reportChapters";
import { actionPlanPeriods, actionPlanStart } from "./strategy-action.zh-CN";
import type { Career94ReportLocale } from "./report-copy";
import type { Track } from "@/components/career/result-v2/model";

type Milestone = Exclude<(typeof actionPlanPeriods)[number][0], "week">;
type ActionPlan = { action: string; milestones: Record<Milestone, string> };
const englishPlans: Partial<Record<string, ActionPlan["milestones"]>> = englishMilestones;

const traditionalPlans: Partial<Record<string, ActionPlan>> = traditional.entries;
const traditionalPeriods = {
  week: "本週",
  month: "本月",
  quarter: "未來 3 個月",
  halfYear: "未來 6 個月",
  year: "未來 12 個月",
  ongoing: "持續進行",
  annual: "年度回顧",
} as const;

export const actionChapterCopy = {
  zh: {
    title: "行动计划与 AI 对话",
    timeline: "行动计划",
    periods: Object.fromEntries(actionPlanPeriods) as Record<(typeof actionPlanPeriods)[number][0], string>,
    start: actionPlanStart,
    evidence: "科学依据与使用边界",
    method: "职业兴趣采用 RIASEC 六维框架。工作方式、工作条件和当前处境由费马题本采集。页面分值四舍五入取整展示，形态分流按精确值计算。题本 career_v1 · 评分 career_profile_v1。",
    use: "用兴趣结果挑一项愿意试做的任务，用工作方式和条件核对岗位的真实安排。判断上手程度时，带一份作品或一次交付的反馈。群体研究无法换算出个人满意度、录用概率或薪酬预期。遇到难以判断的升学或转职选择，可以带着报告、作品和岗位资料，请合格生涯咨询师一起核对。",
  },
  "zh-TW": {
    title: "行動計畫與 AI 對話",
    timeline: "行動計畫",
    periods: traditionalPeriods,
    start: {
      S: "從課堂作業、社團或實習選一份材料。沒有舊作品，就用手邊的材料做一份。",
      G: "從近期交付中選一件分工清楚的事。現有專案不方便試作時，可以另外做一個小樣。",
      T: "找一兩份實際的職缺說明來對照。能沿用的成果就先拿來比，缺資料時再做一個小樣。",
    } satisfies Record<Track, string>,
    evidence: "科學依據與使用範圍",
    method: "職業興趣採用 RIASEC 六個向度。工作方式、工作條件和目前處境由費馬的題本蒐集。頁面分數四捨五入為整數，結果分流採用未四捨五入的分數。題本 career_v1 · 計分 career_profile_v1。",
    use: "依興趣結果挑一項願意試做的任務，再用工作方式和條件核對職缺的實際安排。想知道自己能不能上手，可以帶一件作品或一次交付的回饋來看。群體研究無法換算成個人的工作滿意度、錄取機率或薪資預期。若升學或轉職難以抉擇，可以帶著報告、作品和職缺資料，請合格的職涯諮詢專業人員一起核對。",
  },
  en: {
    title: "Action Plan and AI Conversations",
    timeline: "Action plan",
    periods: {
      week: "This week",
      month: "This month",
      quarter: "Next 3 months",
      halfYear: "Next 6 months",
      year: "Next 12 months",
      ongoing: "Ongoing",
      annual: "Annual review",
    },
    start: {
      S: "Pick something from a course, club, or placement. If you have no past work to use, make a small sample with what you have.",
      G: "Choose a recent deliverable with clear responsibilities. If you cannot use a current project, make a separate sample.",
      T: "Pick one or two real job descriptions and compare them with work you already have. Make a small sample where evidence is missing.",
    } satisfies Record<Track, string>,
    evidence: "Scientific basis and limits",
    method: "The assessment uses the six RIASEC dimensions for vocational interests. The FermatMind questionnaire also asks about work style, working conditions, and current circumstances. Scores shown here are rounded to whole numbers. Profile selection uses unrounded scores. Questionnaire: career_v1. Scoring: career_profile_v1.",
    use: "Use the interest results to choose a task you want to try. Compare a role’s real arrangements against your work style and conditions. Use a work sample or feedback from a delivery to check what you can take on. Group-level research cannot estimate your personal job satisfaction, chance of being hired, or pay. If you are unsure about further study or a career move, you can take this report, work samples, and job materials to a qualified career counselor.",
  },
} as const;

export function getLocalizedActionPlan(locale: Career94ReportLocale, id: string): ActionPlan {
  if (locale === "zh") return getReportChapterCopy(id);
  if (locale === "zh-TW" && traditionalPlans[id]) return traditionalPlans[id];
  if (locale === "en") {
    const milestones = englishPlans[id];
    const focus = getConversationFocus(locale, id);
    if (milestones && focus) return { action: focus.action, milestones };
  }
  throw new Error(`Missing Career94 action plan: ${locale}/${id}`);
}
