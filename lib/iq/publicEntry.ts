import type { DisplayLocale } from "@/lib/i18n/locales";

const iqEntry = {
  en: {
    description: "Try 52 mixed reasoning questions and related tasks. See how many you get right and your accuracy.",
    questionsLabel: "52 questions",
    durationLabel: "About 30 minutes",
    action: "Start the free IQ test.",
  },
  zh: {
    description: "完成 52 题综合推理和认知任务，查看本次答对题数与正确率。",
    questionsLabel: "52 题",
    durationLabel: "约 30 分钟",
    action: "开始智商免费测试。",
  },
  "zh-TW": {
    description: "完成 52 題綜合推理與認知任務，查看本次答對題數與正確率。",
    questionsLabel: "52 題",
    durationLabel: "約 30 分鐘",
    action: "開始智商免費測驗。",
  },
} satisfies Record<DisplayLocale, { description: string; questionsLabel: string; durationLabel: string; action: string }>;

export function getPublicIqEntry(locale: DisplayLocale) {
  return iqEntry[locale];
}
