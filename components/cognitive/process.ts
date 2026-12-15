import type { DisplayLocale } from "@/lib/i18n/locales";
export const processCopy = {
  Ni: [
    "Introverted intuition",
    "内倾直觉",
    "內向直覺",
    "Find a pattern that explains several changes.",
    "从几处变化中提炼出一条趋势。",
    "從幾個變化看出同一個趨勢。",
  ],
  Ne: [
    "Extraverted intuition",
    "外倾直觉",
    "外向直覺",
    "Imagine several ways a situation could unfold.",
    "从眼前的线索联想到多种可能。",
    "從眼前的線索聯想到好幾種可能。",
  ],
  Ti: [
    "Introverted thinking",
    "内倾思维",
    "內向思考",
    "Check whether the pieces of an explanation fit.",
    "核对一个解释前后能否说得通。",
    "檢查一個說法前後是否一致。",
  ],
  Te: [
    "Extraverted thinking",
    "外倾思维",
    "外向思考",
    "Make a plan with a measurable finish line.",
    "用可核对的标准组织行动。",
    "用能核對的標準安排工作。",
  ],
  Fi: [
    "Introverted feeling",
    "内倾情感",
    "內向情感",
    "Weigh a choice against your own values.",
    "核对选择是否符合自己的原则。",
    "看看選擇是否符合自己重視的原則。",
  ],
  Fe: [
    "Extraverted feeling",
    "外倾情感",
    "外向情感",
    "Notice how others are responding and adjust.",
    "留意他人的反应，调整交流方式。",
    "留意別人的反應，調整溝通方式。",
  ],
  Si: [
    "Introverted sensing",
    "内倾感觉",
    "內向感覺",
    "Compare what you notice with previous experience.",
    "把眼前情况和过往经验对照。",
    "把眼前的情況和過去的經驗比對。",
  ],
  Se: [
    "Extraverted sensing",
    "外倾感觉",
    "外向感覺",
    "Respond to what is changing right now.",
    "根据此时此地的变化及时行动。",
    "觀察現場的變化，隨時調整行動。",
  ],
};
export const pick =
  (locale: DisplayLocale) => (en: string, zh: string, tw: string) =>
    locale === "en" ? en : locale === "zh" ? zh : tw;
