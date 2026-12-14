import type { DisplayLocale, Locale } from "@/lib/i18n/locales";
import { scoreSecsQuestionnaire } from "@/lib/questionnaires/secs";
import type { Questionnaire } from "@/lib/questionnaires/types";
import { countSamplePresentation } from "./comparison-samples";

const secsLabels = {
  en: ["All responses at the midpoint", "Different averages", "One set without a mean"],
  zh: ["各题都选中点", "两组均分不同", "有一项没有均分"],
  "zh-TW": ["每題都選中點", "兩組均分不同", "有一項資料不足"],
};

export const conservatismPresentation = countSamplePresentation(12, 4, {
  en: { headline: "SECS 2013 U.S. issues · Full results free", stylesTitle: "Two sets of terms, two readings", focus: "How warmly you respond to specific social and economic terms", output: "Two independent 0–100 means" },
  zh: { headline: "SECS2013美国议题 · 完整结果免费", stylesTitle: "两组词语分开读", focus: "你对特定社会与经济词语的感受", output: "两项独立的 0–100 均分" },
  "zh-TW": { headline: "2013 年美國議題用語 · 完整結果免費", stylesTitle: "社會與經濟詞語分開看", focus: "你對特定社會與經濟詞語的感受", output: "兩項各自的 0–100 均分" },
}, {
  en: "Each mean is on a 0–100 scale. A set needs all its responses, including any reverse marking.",
  zh: "每组均分范围为 0–100。该组须全部有效作答，反向题先转换。",
  "zh-TW": "每組均分從 0 到 100。該組需有效作答滿題數，反向題會先換算。",
});

export function conservatismSamples(quiz: Questionnaire, locale: DisplayLocale, key: Locale) {
  const identifiers = ["midpoint", "different", "one-missing"] as const;
  return secsLabels[locale].map((title, sample) => {
    const answers = Object.fromEntries(quiz.questions.map((question, index) => {
      if (sample === 2 && index === 0) return [question.id, "na"];
      const value = sample === 1 ? (question.options[0].directionId === "social" ? 80 : 20) : 50;
      return [question.id, String(question.reverse ? 100 - value : value)];
    }));
    const result = scoreSecsQuestionnaire(quiz, answers);
    if (result.status !== "complete") throw new Error(`Invalid conservatism sample ${identifiers[sample]}`);
    const axes = (["social", "economic"] as const).map((id, index) => {
      const { mean, rated, total } = result.secsDomains[id];
      return { id, title: quiz.directions[index].title[key], value: mean ?? 0, maximum: 100,
        score: mean === null ? `${rated} / ${total} · ${conservatismPresentation[locale].insufficient}` : `${mean.toFixed(2)} / 100` };
    });
    return { id: identifiers[sample], title, axes };
  });
}

export function conservatismChoiceNote(
  _quiz: Questionnaire,
  question: Questionnaire["questions"][number],
  option: Questionnaire["questions"][number]["options"][number],
  locale: DisplayLocale,
) {
  if (typeof option.score !== "number") return locale === "en" ? "This response is unscored. Its domain will not have a mean."
    : locale === "zh" ? "这个答案不计分，该项不生成均分。" : "這個答案不計分，因此該項不會顯示均分。";
  const score = question.reverse ? 100 - option.score : option.score;
  return locale === "en" ? `Adds ${score} to the domain’s raw sum.`
    : locale === "zh" ? `本组原始和加 ${score}。` : `這個領域的原始總和加 ${score}。`;
}
