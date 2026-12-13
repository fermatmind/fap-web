import type { DisplayLocale } from "@/lib/i18n/locales";

const readings = {
  "spirit-animal": {
    article: "spirit-animal-quiz-vs-birthday-chart",
    guides: ["wolf", "otter"],
    en: "Why can a birthday chart and a quiz give you different animals?",
    zh: "生日对照表和问卷为什么会给出不同的动物？",
    "zh-TW": "為什麼生日對照表和測驗會給你不同的動物？",
  },
  "aura-color": {
    article: "how-to-find-your-aura-color",
    guides: ["blue", "indigo"],
    en: "Why can several aura colors tie, and how does a photo filter differ?",
    zh: "为什么会有几种气场颜色并列？和照片滤镜有什么区别？",
    "zh-TW": "為什麼會有好幾種光環顏色並列？和照片濾鏡有什麼不同？",
  },
  "moral-alignment": {
    article: "chaotic-neutral-vs-chaotic-evil",
    guides: ["chaotic-neutral", "chaotic-evil"],
    en: "Chaotic Neutral or Chaotic Evil? Compare the same decision in two stories.",
    zh: "混乱中立和混乱邪恶怎么区分？对照同一个决定看差别。",
    "zh-TW": "混亂中立和混亂邪惡怎麼分？從同一個決定看差異。",
  },
};

export function QuizArticleLink({ slug, locale, guide }: { slug: string; locale: DisplayLocale; guide?: string }) {
  if (!Object.hasOwn(readings, slug)) return null;
  const reading = readings[slug as keyof typeof readings];
  if (guide && !reading.guides.includes(guide)) return null;
  return <p className="mt-4 leading-7">
    <a className="inline-block min-h-11 py-2 underline" href={`/${locale}/articles/${reading.article}`}>{reading[locale]}</a>
  </p>;
}
