import type { DisplayLocale } from "@/lib/i18n/locales";

// Current DISC entry only. The original paired-choice catalog still describes legacy results.
export const discPublicEntry = {
  zh: {
    title: "DISC 行为测试",
    description: "回想近三个月的合作经历，看看你常用哪些方式推动任务、与人沟通。",
    questionsLabel: "60 题",
    durationLabel: "约 5–8 分钟",
    outputLabel: "四维分数与基础解读",
    primaryLabel: "查看 DISC 测试",
  },
  "zh-TW": {
    title: "DISC 行為測驗",
    description: "回想近三個月的合作經驗，看看你常用哪些方式推動任務、與人溝通。",
    questionsLabel: "60 題",
    durationLabel: "約 5–8 分鐘",
    outputLabel: "四向度分數與基本解讀",
    primaryLabel: "查看 DISC 測驗",
  },
  en: {
    title: "DISC Behavioral Assessment",
    description: "Think back over the past three months. How often do you take the lead, invite input, support others or check details?",
    questionsLabel: "60 questions",
    durationLabel: "About 5–8 min",
    outputLabel: "Four scores and a basic interpretation",
    primaryLabel: "View DISC assessment",
  },
} as const;

export function discEntrySummary(locale: DisplayLocale) {
  const entry = discPublicEntry[locale];
  return `${entry.questionsLabel} · ${entry.durationLabel} · ${entry.description}`;
}
