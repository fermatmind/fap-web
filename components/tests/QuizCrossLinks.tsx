import { QuizNextLink } from "./QuizNextLink";
import type { DisplayLocale } from "@/lib/i18n/locales";

type Suggestion = {
  target: string;
  copy: Record<DisplayLocale, [reason: string, label: string]>;
};

const suggestions: Partial<Record<string, Suggestion[]>> = {
  "mythical-creature": [{
    target: "spirit-animal",
    copy: {
      en: ["Prefer a real animal as a symbol for your everyday choices?", "Find your spirit animal"],
      zh: ["想用现实中的动物比喻日常选择？", "看看你像哪种动物"],
      "zh-TW": ["想用真實動物來比喻平常的選擇嗎？", "看看你像哪種動物"],
    },
  }],
  "spirit-animal": [{
    target: "mythical-creature",
    copy: {
      en: ["Take those instincts into a fantasy world.", "Which mythical creature are you?"],
      zh: ["把同样的直觉带进奇幻世界。", "你像哪种神话生物？"],
      "zh-TW": ["帶著你的直覺走進奇幻世界。", "你像哪種神話生物？"],
    },
  }],
  "response-color": [{
    target: "aura-color",
    copy: {
      en: ["Curious about the colors that represent how you express yourself?", "Explore your symbolic aura color"],
      zh: ["想知道哪种颜色能代表你的表达方式？", "试试光环颜色测试"],
      "zh-TW": ["哪種顏色能象徵你的表達方式？", "試試光環顏色測驗"],
    },
  }],
  "aura-color": [
    {
      target: "response-color",
      copy: {
        en: ["How do you react when plans change?", "Compare your color personality"],
        zh: ["想看计划改变时的应对方式？", "试试颜色人格测试"],
        "zh-TW": ["想了解計畫變動時的反應？", "試試顏色人格測驗"],
      },
    },
    {
      target: "color-season",
      copy: {
        en: ["Which colors do you like seeing together?", "Explore seasonal color palettes"],
        zh: ["想直接挑选喜欢的配色？", "探索四季色板"],
        "zh-TW": ["想直接挑選喜歡的配色？", "探索四季配色"],
      },
    },
  ],
  "moral-dilemma-test": [{
    target: "moral-alignment",
    copy: {
      en: ["How would you handle rules and competing loyalties in a fictional world?", "Find your place on the alignment grid"],
      zh: ["换到虚构情境里，你会如何看待规则和立场？", "看看你的阵营坐标"],
      "zh-TW": ["換到虛構情境中，你會如何看待規則與立場？", "找出你的陣營座標"],
    },
  }],
  "moral-alignment": [{
    target: "moral-dilemma-test",
    copy: {
      en: ["Which matters more to you in a tough choice, the outcome or the principle?", "Try a moral dilemma"],
      zh: ["两难时，你更在意结果还是原则？", "试试道德困境测试"],
      "zh-TW": ["兩難時，你更在意結果還是原則？", "試試道德困境測驗"],
    },
  }],
  "friendship-compatibility": [{
    target: "friendship-quiz",
    copy: {
      en: ["Want to see who can guess your answers?", "Make a quiz for your friends"],
      zh: ["想看看谁最懂你的偏好？", "出一份朋友默契挑战"],
      "zh-TW": ["想看看誰最懂你的喜好？", "出題讓朋友猜"],
    },
  }],
};

export function QuizCrossLinks({ slug, locale }: { slug: string; locale: DisplayLocale }) {
  const items = suggestions[slug];
  if (!items) return null;
  return <div className="mt-4 space-y-2">
    {items.map(({ target, copy }) => {
      const [reason, label] = copy[locale];
      return <p key={target}>{reason} <QuizNextLink target={target} locale={locale}>{label}</QuizNextLink></p>;
    })}
  </div>;
}
