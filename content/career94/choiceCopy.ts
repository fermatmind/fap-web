import { choiceSections, getChoiceProfile, incomeCheck } from "./career-choice.zh-CN";
import english from "./choice-profile-cases.en.json";
import { getConversationFocus } from "./conversationFocus";
import type { Career94ReportLocale } from "./report-copy";
import traditional from "./choice-profile-cases.zh-TW.json";
import type { ConditionId } from "@/components/career/result-v2/model";

export type ChoiceLocale = Career94ReportLocale;

export const choiceCopy = {
  zh: {
    title: "择业标准与取舍",
    criteria: "我的选岗标准",
    intro: "拿两份真实岗位对照，尽量请对方用最近一次交付来回答。下面三个情境可以帮你判断，在哪些条件下值得多投入。",
    budget: "你的补学时间",
    income: "过渡期的收入",
    incomeCheck,
    sections: choiceSections,
  },
  "zh-TW": {
    title: "選職標準與取捨",
    criteria: "我的選職標準",
    intro: "拿兩份實際職缺來比較，盡量請對方用最近完成的一件工作來回答。下面三種情況可以幫你判斷，什麼時候值得多投入。",
    budget: "你能投入的學習時間",
    income: "過渡期的收入",
    incomeCheck: "先用可確認的固定實領收入，核對過渡期的必要支出。變動收入先另外列出，入帳時間還不清楚時，就先保留待確認。",
    sections: [
      { key: "pressure", title: "工作一忙，實際要多投入多少時間？" },
      { key: "team", title: "職稱相同，實際能負責到哪一步？" },
      { key: "cost", title: "到第一次獨立完成工作，要投入多少？" },
    ],
  },
  en: {
    title: "Job Criteria and Trade-offs",
    criteria: "My Job Criteria",
    intro: "Compare two real jobs and ask each team to answer with a recent example of completed work. Use the three situations below to decide when extra time and effort would be worthwhile.",
    budget: "Time you can spend preparing",
    income: "Income during the transition",
    incomeCheck: "Compare the fixed take-home pay you can verify with essential expenses during the transition. List variable pay separately and keep uncertain payment dates open.",
    sections: [
      { key: "pressure", title: "How much extra time does a busy period take?" },
      { key: "team", title: "What would you actually own in jobs with the same title?" },
      { key: "cost", title: "What will it take to deliver independently for the first time?" },
    ],
  },
} as const;

export const traditionalChoiceQuestions = {
  predictable_hours: "多早可以確認班表？上一次臨時改班怎麼處理？",
  learning_support: "新人的第一份獨立成果由誰複查？",
  visible_benefit: "你們怎麼知道交出去的成果解決了問題？能舉例嗎？",
  stable_income: "固定薪資和變動收入各占多少？怎麼結算？",
  advancement_path: "不帶團隊的專業職務如何升遷？最近有什麼實際例子？",
  flexible_location: "平常在哪裡工作？哪些任務需要到場？",
} satisfies Record<ConditionId, string>;

export const englishChoiceQuestions = {
  predictable_hours: "How far ahead is the schedule confirmed? What happened the last time it changed at short notice?",
  learning_support: "Who reviews a new hire's first independent deliverable?",
  visible_benefit: "Can you show how the team learned whether a deliverable solved the problem?",
  stable_income: "How much pay is fixed, how much is variable, and how is each paid?",
  advancement_path: "How can a specialist advance without managing a team? Can you give a recent example?",
  flexible_location: "Where do people normally work? Which tasks have to be done on site?",
} satisfies Record<ConditionId, string>;

export function hasChoiceProfile(locale: ChoiceLocale, id: string) {
  if (id === "protected") return false;
  if (locale === "en") return Object.prototype.hasOwnProperty.call(english, id) && getConversationFocus(locale, id) !== undefined;
  return locale === "zh" || Object.prototype.hasOwnProperty.call(traditional, id);
}

export function getLocalizedChoiceProfile(locale: ChoiceLocale, id: string): ReturnType<typeof getChoiceProfile> {
  if (locale === "zh") return getChoiceProfile(id);
  if (locale === "zh-TW" && Object.prototype.hasOwnProperty.call(traditional, id)) return traditional[id as keyof typeof traditional];
  if (locale === "en" && Object.prototype.hasOwnProperty.call(english, id)) {
    const focus = getConversationFocus(locale, id);
    if (focus) return { question: focus.compareQuestion, ...english[id as keyof typeof english] };
  }
  throw new Error(`Missing Career94 choice case: ${locale}/${id}`);
}
