import type { DisplayLocale } from "@/lib/i18n/locales";
import type { QuizQuestion } from "./types";
export const first = {
  question_id: "JA_HERO_01",
  text: "小组可以选容易或有挑战的任务时，挑战本身更能吸引我。",
  options: ["完全不符合", "不太符合", "一般符合", "比较符合", "非常符合"].map((text, i) => ({
    code: String(i + 1),
    text,
  })),
};

function translatedFirst(text: string, options: string[]) {
  return {
    question_id: first.question_id,
    text,
    options: options.map((text, i) => ({ code: String(i + 1), text })),
  };
}

export const firstByLocale = {
  zh: first,
  "zh-TW": translatedFirst("小組可以選容易或有挑戰的任務時，挑戰本身更能吸引我。", [
    "完全不符合",
    "不太符合",
    "一般符合",
    "比較符合",
    "非常符合",
  ]),
  en: translatedFirst(
    "When a group can choose an easy or a difficult task, the challenge itself draws me in.",
    ["Not at all like me", "A little like me", "Somewhat like me", "Mostly like me", "Very much like me"],
  ),
};
const storageKey = (locale: DisplayLocale) => `fermatmind.jung_archetypes_48.${locale}.first`;
export const jungForm = "jung_archetypes_48";

export function stageJungAnswer(anonId: string, code: string, locale: DisplayLocale = "zh") {
  const key = storageKey(locale);
  try {
    sessionStorage.setItem(key, JSON.stringify({ anonId, code, time: Date.now() }));
  } catch {
    // Storage is optional. The ordinary test will open on the first item.
  }
}

export function consumeJungAnswer(
  anonId: string,
  questions: QuizQuestion[],
  hasProgress: boolean,
  locale: DisplayLocale = "zh",
) {
  const key = storageKey(locale);
  const expected = firstByLocale[locale];
  try {
    const stored = sessionStorage.getItem(key);
    sessionStorage.removeItem(key);
    const q = questions[0];
    if (
      !anonId ||
      !stored ||
      hasProgress ||
      questions.length !== 48 ||
      q.id !== expected.question_id ||
      q.title !== expected.text ||
      q.options.length !== 5 ||
      expected.options.some((o, i) => o.code !== q.options[i].id || o.text !== q.options[i].text)
    )
      return;
    const data = JSON.parse(stored);
    const age = Date.now() - data.time;
    if (data.anonId === anonId && age >= 0 && age < 120000)
      return q.options.find((o) => o.id === data.code)?.id;
  } catch {
    // An unreadable or stale selection must never replace an existing answer.
  }
}
