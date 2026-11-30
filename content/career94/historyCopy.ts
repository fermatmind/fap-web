import english from "./history-case-reading.en.json";
import traditional from "./history-case-reading.zh-TW.json";
import traditionalExercises from "./history-profile-cases.zh-TW.json";
import type { Career94ReportLocale } from "./report-copy";
import type { HistoryCase } from "@/components/career/result-v2/model";
import { globalHistoryResultPath } from "@/lib/entertainment/global-history/config";

type HistoryReading = Pick<HistoryCase, "name" | "field" | "work" | "context">;

export const historyChrome = {
  zh: { title: "从历史人物看职业实践", link: "查看人物档案与资料", exercise: "今天可以试的任务" },
  "zh-TW": { title: "從歷史人物看職涯實務", link: "查看人物檔案與資料", exercise: "今天可以試的任務" },
  en: { title: "How Historical Figures Worked", link: "See the figure’s profile and sources", exercise: "A task to try today" },
} as const;

const englishCases: Partial<Record<string, HistoryReading & { trial: string }>> = english;
const traditionalCases: Partial<Record<string, HistoryReading>> = traditional;
const traditionalTrials: Partial<Record<string, { person: string; trial: string }>> = traditionalExercises;

export function getLocalizedHistoryCase(locale: Career94ReportLocale, archetypeId: string, source: HistoryCase): HistoryCase {
  if (locale === "zh") return source;
  const reading = locale === "en" ? englishCases[archetypeId] : traditionalCases[archetypeId];
  const trial = locale === "en" ? englishCases[archetypeId]?.trial : traditionalTrials[archetypeId]?.trial;
  if (!reading || !trial || traditionalTrials[archetypeId]?.person !== source.id) {
    throw new Error(`Missing or mismatched Career94 history case: ${locale}/${archetypeId}`);
  }
  return { ...reading, id: source.id, trial, href: globalHistoryResultPath(locale, source.id) };
}
