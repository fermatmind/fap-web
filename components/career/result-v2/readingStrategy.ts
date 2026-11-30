import { englishChoiceQuestions, getLocalizedChoiceProfile, traditionalChoiceQuestions, type ChoiceLocale } from "@/content/career94/choiceCopy";
import { environmentConditions, environmentContextField, environmentContextValue } from "@/content/career94/environmentCopy";
import { highConditions } from "./engine";
import { conditions, hardLimits, type DeepReportData } from "./model";

const scheduleFields = ["night_shifts", "travel"] as const;
const criterionCopy = {
  zh: {
    flat: "先看两份岗位平时各做什么",
    tasks: "想核实的日常任务",
    priorities: "优先考虑",
    limit: (label: string) => `不接受${label}`,
    pending: (labels: string[]) => `${labels.join("、")}待确认`,
    pendingQuestions: {
      night_shifts: "近三个月实际排过几次夜班？一般怎么轮值？",
      travel: "近三个月实际有几次过夜出差？每次通常几晚？",
    },
    remove: "确认岗位有这些要求时，移出候选。",
    confirm: "拿到具体安排后再判断能否接受。",
    join: "",
  },
  "zh-TW": {
    flat: "先看兩份職缺平常各做什麼",
    tasks: "想確認的日常任務",
    priorities: "優先考慮",
    limit: (label: string) => `不接受${label}`,
    pending: (labels: string[]) => `${labels.join("、")}待確認`,
    pendingQuestions: {
      night_shifts: "最近三個月實際排了幾次夜班？通常怎麼輪班？",
      travel: "最近三個月有幾次過夜出差？每次通常幾晚？",
    },
    remove: "確定職缺有這些要求時，就移出候選清單。",
    confirm: "問到具體安排後，再判斷能否接受。",
    join: "",
  },
  en: {
    flat: "Compare what each job does in a typical week",
    tasks: "Day-to-day tasks to check",
    priorities: "Priorities: ",
    limit: (label: string) => `Cannot take ${label.toLowerCase()}`,
    pending: (labels: string[]) => `Still to check: ${labels.map(label => label.toLowerCase()).join(", ")}`,
    pendingQuestions: {
      night_shifts: "How many night shifts did people work in the last three months? How does the rotation usually work?",
      travel: "How many overnight trips were there in the last three months? How many nights was a typical trip?",
    },
    remove: "Remove a job from the shortlist if the employer confirms it has any of these requirements.",
    confirm: "Decide what you can accept after checking the actual arrangement.",
    join: " ",
  },
} as const;

const limitQuestions = {
  "zh-TW": {
    night_shifts: "這份職缺是否需要定期夜班？上一次輪班怎麼安排？",
    travel: "過去一個月實際有幾次過夜出差？每次通常要多久？",
  },
  en: {
    night_shifts: "Does the job require regular night shifts? How was the last rotation scheduled?",
    travel: "How many overnight trips did the job require last month, and how long did they usually last?",
  },
} as const;

export function getCareerChoiceCriteria(report: DeepReportData, locale: ChoiceLocale = "zh") {
  const { context, value } = report.answers;
  const incomeMatters = report.track === "T" && value.stable_income != null && value.stable_income >= 75;
  const budget = report.track === "T" && context.training_budget != null
    ? environmentContextValue(locale, "training_budget", context.training_budget) : null;
  const limits = hardLimits(context).map(limit => locale === "zh" ? limit : {
    ...limit,
    label: environmentContextField(locale, limit.key as typeof scheduleFields[number]),
    question: limitQuestions[locale][limit.key as typeof scheduleFields[number]],
  });
  const pending = scheduleFields.filter(key => context[key] == null).map(key => environmentContextField(locale, key));
  return { budget, incomeMatters, limits, pending };
}

export function getPersonalJobCriteria(report: DeepReportData, locale: ChoiceLocale = "zh") {
  const { limits, pending } = getCareerChoiceCriteria(report, locale);
  const { question } = getLocalizedChoiceProfile(locale, report.archetype.id);
  const copy = criterionCopy[locale];
  const priorities = highConditions(report.answers).flatMap(id => environmentConditions(locale).filter(axis => axis.id === id));
  const rows: { kind: "tasks" | "priorities" | "limits" | "pending"; label: string; question: string }[] = [{
    kind: "tasks",
    label: report.shape.flat ? copy.flat : copy.tasks,
    question,
  }];
  if (priorities.length) rows.push({
    kind: "priorities",
    label: copy.priorities + priorities.map(({ name }) => name).join(locale === "en" ? ", " : "、"),
    question: priorities.map(({ id }) => {
      if (locale === "en") return englishChoiceQuestions[id];
      if (locale === "zh-TW") return traditionalChoiceQuestions[id];
      return id === "learning_support" ? "新人第一次独立交付由谁复核？" : conditions.find(axis => axis.id === id)!.question;
    }).join(copy.join),
  });
  if (limits.length) rows.push({
    kind: "limits",
    label: limits.map(({ label }) => copy.limit(label)).join(" · "),
    question: [...limits.map(({ question }) => question), copy.remove].join(copy.join),
  });
  if (pending.length) rows.push({
    kind: "pending",
    label: copy.pending(pending),
    question: [...scheduleFields.filter(key => report.answers.context[key] == null).map(key => copy.pendingQuestions[key]), copy.confirm].join(copy.join),
  });
  return rows;
}
