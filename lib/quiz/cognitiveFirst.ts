import type { DisplayLocale } from "@/lib/i18n/locales";
import type { QuizQuestion } from "./types";
import taiwan from "./cognitiveTaiwan.json";
export const cognitiveHash =
  "5ff385d6c0beb653b83472fa2f4fcd2f1fbbfe69a53d150ad4bf145eab212849";
export const anchors = ["從不", "很少", "有時", "經常", "幾乎每次"];
function translatedFirst(text: string, options: string[]) {
  return {
    question_id: "JCF_NI_01",
    text,
    options: options.map((text, i) => ({ code: String(i + 1), text })),
  };
}

export const firstByLocale = {
  zh: translatedFirst(
    "接连见到几个小问题时，我会把它们连起来，判断事情可能往哪走。",
    ["从不", "很少", "有时", "经常", "几乎每次"],
  ),
  "zh-TW": translatedFirst(taiwan.JCF_NI_01, anchors),
  en: translatedFirst(
    "When several small issues turn up in succession, I connect them to judge where things may be heading.",
    ["Never", "Rarely", "Sometimes", "Often", "Almost always"],
  ),
};
const storageKey = (locale: DisplayLocale) =>
  `fermatmind.jung_cognitive_functions_64.${locale}.v1.first`;
export const cognitiveForm = "jung_cognitive_functions_64";

export function stageCognitiveAnswer(
  anonId: string,
  code: string,
  locale: DisplayLocale = "zh",
) {
  const key = storageKey(locale);
  try {
    sessionStorage.setItem(
      key,
      JSON.stringify({ anonId, code, time: Date.now() }),
    );
  } catch {
    // Storage is optional. The ordinary test will open on the first item.
  }
}

export function consumeCognitiveAnswer(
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
      questions.length !== 64 ||
      q.id !== expected.question_id ||
      q.title !== expected.text ||
      q.options.length !== 5 ||
      expected.options.some(
        (o, i) => o.code !== q.options[i].id || o.text !== q.options[i].text,
      )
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
