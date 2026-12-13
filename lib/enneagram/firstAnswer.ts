import type { DisplayLocale } from "@/lib/i18n/locales";
import { DEFAULT_ENNEAGRAM_FORM_CODE } from "./forms";
import { SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";

export const firstQuestion = {
  question_id: "1",
  text: "我做事时通常会追求尽善尽美。",
  options: ["非常不同意", "比较不同意", "不确定/中立", "比较同意", "非常同意"].map((text, i) => ({
    text,
    code: String(i - 2),
  })),
};
function localizedQuestion(text: string, labels: string[]) {
  return {
    ...firstQuestion,
    text,
    options: firstQuestion.options.map(({ code }, i) => ({ code, text: labels[i] })),
  };
}
export const firstQuestions = {
  zh: firstQuestion,
  "zh-TW": localizedQuestion("我做事時通常會追求盡善盡美。", [
    "非常不同意",
    "比較不同意",
    "不確定/中立",
    "比較同意",
    "非常同意",
  ]),
  en: localizedQuestion("I usually strive to do things as perfectly as possible.", [
    "Strongly disagree",
    "Somewhat disagree",
    "Neutral / not sure",
    "Somewhat agree",
    "Strongly agree",
  ]),
};
function storageKey(locale: DisplayLocale) {
  return `fm:${locale}:enneagram_likert_105:first:v1`;
}
export function handoffFirstAnswer(code: string, anonId: string, locale: DisplayLocale = "zh") {
  const key = storageKey(locale);
  if (!anonId || !firstQuestion.options.some((o) => o.code === code)) return;
  try {
    sessionStorage.setItem(key, JSON.stringify({ code, anonId, time: Date.now() }));
  } catch {
    /* start on question one */
  }
}
type Question = { question_id: string; text: string; options: { code: string; text: string }[] };
export function consumeFirstAnswer(
  questions: Question[],
  slug: string,
  form: string,
  anonId: string,
  hasProgress: boolean,
  locale: DisplayLocale = "zh",
) {
  const key = storageKey(locale);
  const expected = firstQuestions[locale];
  try {
    const raw = sessionStorage.getItem(key);
    sessionStorage.removeItem(key);
    const q = questions[0];
    if (
      !raw ||
      !anonId ||
      hasProgress ||
      slug !== SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM ||
      form !== DEFAULT_ENNEAGRAM_FORM_CODE ||
      questions.length !== 105 ||
      q.question_id !== expected.question_id ||
      q.text !== expected.text ||
      q.options.length !== 5 ||
      expected.options.some((o, i) => o.code !== q.options[i].code || o.text !== q.options[i].text)
    )
      return;
    const data = JSON.parse(raw);
    if (typeof data?.time !== "number" || typeof data.code !== "string") return;
    const age = Date.now() - data.time;
    if (data.anonId === anonId && age >= 0 && age < 120000)
      return q.options.find((o) => o.code === data.code)?.code;
  } catch {
    /* Ignore an inaccessible or invalid handoff. */
  }
}
