import type { DisplayLocale } from "@/lib/i18n/locales";
import copy from "./mbtiReportCopy.json";
const variants = {
  zh: {
    A: [
      "被问到理由时，你对自己的判断仍有把握。",
      "NERIS 的 A 后缀描述较有把握的自我评价。",
    ],
    T: [
      "被问到理由时，你开始担心自己漏了什么。",
      "NERIS 的 T 后缀涉及自我评价与对压力的敏感程度。",
    ],
  },
  "zh-TW": {
    A: [
      "被問到原因時，你對自己的判斷仍有信心。",
      "NERIS 的 A 後綴描述對自己較有信心的傾向。",
    ],
    T: [
      "被問到原因時，你開始擔心自己漏了什麼。",
      "NERIS 的 T 後綴涉及自我評價與對壓力的敏感程度。",
    ],
  },
  en: {
    A: [
      "When asked why, you still trust your judgment.",
      "In NERIS, A suggests confidence in your judgment.",
    ],
    T: [
      "When asked why, you wonder what you missed.",
      "In NERIS, T relates to self-evaluation and sensitivity to stress.",
    ],
  },
};
export function reportText(code: string, locale: DisplayLocale) {
  const [base, suffix] = code.split("-");
  const text = copy[base as keyof typeof copy][locale];
  if (suffix !== "A" && suffix !== "T") return text;
  const [scene, traits] = variants[locale][suffix];
  return [
    text[0] + (locale === "en" ? " " : "") + scene,
    text[1] + (locale === "en" ? " " : "") + traits,
    ...text.slice(2),
  ];
}
