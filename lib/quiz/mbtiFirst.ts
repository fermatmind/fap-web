import type { QuizQuestion } from "./types";

export const mbtiSlug = "mbti-personality-test-16-personality-types";
type Form = "mbti_36" | "mbti_93" | "mbti_144";
type Language = "zh" | "en" | "zh-TW";
const key = (form: Form, lang: Language) => `fermatmind.${form}.${lang}.first`;
function item(text: string, options: string[]) {
  return {
    id: "MBTI-001",
    text,
    options: options.map((text, i) => ({ text, code: "ABCDE"[i] })),
  };
}
export const mbtiFirst = {
  zh: item("你经常结交新朋友。", [
    "非常认同",
    "认同",
    "不确定",
    "不认同",
    "非常不认同",
  ]),
  "zh-TW": item("你經常結交新朋友。", [
    "非常認同",
    "認同",
    "不確定",
    "不認同",
    "非常不認同",
  ]),
  en: item("You often make new friends.", [
    "Strongly agree",
    "Agree",
    "Neutral",
    "Disagree",
    "Strongly disagree",
  ]),
};
export function stageMbtiAnswer(
  anonId: string,
  code: string,
  form: Form,
  lang: Language,
) {
  try {
    sessionStorage.setItem(
      key(form, lang),
      JSON.stringify({ anonId, code, time: Date.now() }),
    );
  } catch {
    /* The full test still opens at question one. */
  }
}
export function consumeMbtiAnswer(
  anonId: string,
  questions: QuizQuestion[],
  hasProgress: boolean,
  form: Form,
  lang: Language,
) {
  try {
    const stored = sessionStorage.getItem(key(form, lang));
    sessionStorage.removeItem(key(form, lang));
    const q = questions[0];
    if (
      !stored ||
      !anonId ||
      hasProgress ||
      questions.length !== (form === "mbti_36" ? 36 : form === "mbti_93" ? 93 : 144) ||
      q.id !== mbtiFirst[lang].id ||
      q.title !== mbtiFirst[lang].text ||
      q.options.length !== 5 ||
      mbtiFirst[lang].options.some(
        (o, i) => q.options[i].id !== o.code || q.options[i].text !== o.text,
      )
    )
      return;
    const data = JSON.parse(stored);
    const age = Date.now() - data.time;
    if (data.anonId === anonId && age >= 0 && age < 120000)
      return q.options.find((o) => o.id === data.code)?.id;
  } catch {
    /* Ignore expired or unavailable browser state. */
  }
}
