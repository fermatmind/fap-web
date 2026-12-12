import type { HollandDimension, HollandLocale as Locale } from "@/lib/tests/hollandLanding";

export const reportCopy = {
  zh: {
    label: "霍兰德报告样张", title: "职业兴趣报告", example: "虚构示例", tabs: "切换报告样张",
    top: "前三兴趣代码", gap: "第一与第二名分差", points: "分", next: "下一步试做",
    scores: "六维兴趣分数（0–100）",
  },
  "zh-TW": {
    label: "霍蘭德報告樣張", title: "職業興趣報告", example: "虛構範例", tabs: "切換報告樣張",
    top: "前三興趣代碼", gap: "第一與第二名分差", points: "分", next: "下一步試作",
    scores: "六型興趣分數（0–100）",
    names: ["研究與設計", "組織與協作", "工程與實作"],
    tasks: [
      "訪談一位目標使用者，把遇到的問題整理成一頁圖文設計方案。",
      "規劃一場 30 分鐘的內部分享會，統籌流程並整理簽到與回饋。",
      "拆解一個常用工具或軟體原型，記下運作原理，再畫一張改良草圖。",
    ],
  },
  en: {
    label: "Holland report preview", title: "Career interest report", example: "Fictional example", tabs: "Switch report example",
    top: "Top three interests", gap: "Gap between first and second", points: "points", next: "Try next",
    scores: "Six interest scores (0–100)",
    names: ["Research & design", "People & coordination", "Engineering & making"],
    tasks: [
      "Interview a potential user and turn what you learn into a one-page design proposal.",
      "Plan a 30-minute team session, coordinate the agenda, then review attendance and feedback.",
      "Take apart a familiar tool or examine a software prototype, note how it works, and sketch an improvement.",
    ],
  },
} as const;

export const localizedDimensions: Record<Exclude<Locale, "zh">, Record<HollandDimension, string>> = {
  en: { R: "Realistic", I: "Investigative", A: "Artistic", S: "Social", E: "Enterprising", C: "Conventional" },
  "zh-TW": { R: "實作型", I: "研究型", A: "藝術型", S: "社會型", E: "企業型", C: "事務型" },
};
