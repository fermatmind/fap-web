import type { DisplayLocale } from "@/lib/i18n/locales";

const iqEntry = {
  en: {
    title: "IQ Test",
    description: "Try 52 mixed reasoning questions and related tasks. See how many you get right and your accuracy.",
    questionsLabel: "52 questions",
    durationLabel: "About 30 minutes",
    action: "Start the free IQ test.",
  },
  zh: {
    title: "智商测试",
    description: "完成 52 题综合推理和认知任务，查看本次答对题数与正确率。",
    questionsLabel: "52 题",
    durationLabel: "约 30 分钟",
    action: "开始智商免费测试。",
  },
  "zh-TW": {
    title: "智力測驗",
    description: "完成 52 題綜合推理與認知任務，查看本次答對題數與正確率。",
    questionsLabel: "52 題",
    durationLabel: "約 30 分鐘",
    action: "開始免費智力測驗。",
  },
} satisfies Record<DisplayLocale, { title: string; description: string; questionsLabel: string; durationLabel: string; action: string }>;

export function getPublicIqEntry(locale: DisplayLocale) {
  return iqEntry[locale];
}
