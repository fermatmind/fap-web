import type { DisplayLocale } from "@/lib/i18n/locales";
import { BIG_FIVE_PUBLIC_ROUTE_ENTRIES } from "./bigFivePublicRoutes";

export function isBigFiveDetail(asset: {
  framework: string;
  entityType: string;
}) {
  return (
    asset.framework === "big_five" &&
    (asset.entityType === "polarity" || asset.entityType === "facet_detail")
  );
}

// Order reflects the preferred related reading for each domain.
const facets: Record<string, string[]> = {
  openness: [
    "imagination",
    "actions",
    "ideas",
    "aesthetics",
    "feelings",
    "values",
  ],
  conscientiousness: [
    "self-discipline",
    "dutifulness",
    "order",
    "achievement-striving",
    "deliberation",
    "competence",
  ],
  extraversion: [
    "gregariousness",
    "assertiveness",
    "warmth",
    "activity",
    "positive-emotions",
    "excitement-seeking",
  ],
  agreeableness: [
    "trust",
    "compliance",
    "altruism",
    "straightforwardness",
    "tender-mindedness",
    "modesty",
  ],
  neuroticism: [
    "anxiety",
    "vulnerability",
    "anger",
    "self-consciousness",
    "impulsiveness",
    "depression",
  ],
};

const labels: Record<string, Record<DisplayLocale, string>> = {
  "agreeableness-high": {
    zh: "高宜人性",
    "zh-TW": "高宜人性",
    en: "High Agreeableness",
  },
  "agreeableness-low": {
    zh: "低宜人性",
    "zh-TW": "低宜人性",
    en: "Low Agreeableness",
  },
  "agreeableness-mid": {
    zh: "中等宜人性",
    "zh-TW": "中等宜人性",
    en: "Mid-range Agreeableness",
  },
  "conscientiousness-high": {
    zh: "高尽责性",
    "zh-TW": "高盡責性",
    en: "High Conscientiousness",
  },
  "conscientiousness-low": {
    zh: "低尽责性",
    "zh-TW": "低盡責性",
    en: "Low Conscientiousness",
  },
  "conscientiousness-mid": {
    zh: "中等尽责性",
    "zh-TW": "中等盡責性",
    en: "Mid-range Conscientiousness",
  },
  "extraversion-high": {
    zh: "高外向性",
    "zh-TW": "高外向性",
    en: "High Extraversion",
  },
  "extraversion-low": {
    zh: "低外向性",
    "zh-TW": "低外向性",
    en: "Low Extraversion",
  },
  "extraversion-mid": {
    zh: "中等外向性",
    "zh-TW": "中等外向性",
    en: "Mid-range Extraversion",
  },
  "neuroticism-high": {
    zh: "高神经质",
    "zh-TW": "高神經質",
    en: "High Neuroticism",
  },
  "neuroticism-low": {
    zh: "低神经质",
    "zh-TW": "低神經質",
    en: "Low Neuroticism",
  },
  "neuroticism-mid": {
    zh: "神经质中间位置",
    "zh-TW": "神經質中間位置",
    en: "Mid-range Neuroticism",
  },
  "openness-high": { zh: "高开放性", "zh-TW": "高開放性", en: "High Openness" },
  "openness-low": { zh: "低开放性", "zh-TW": "低開放性", en: "Low Openness" },
  "openness-mid": {
    zh: "中等开放性",
    "zh-TW": "中等開放性",
    en: "Mid-range Openness",
  },
  "achievement-striving": {
    zh: "成就追求",
    "zh-TW": "成就追求",
    en: "Achievement Striving",
  },
  actions: { zh: "行动尝试", "zh-TW": "行動嘗試", en: "Actions" },
  activity: { zh: "活跃度", "zh-TW": "活躍度", en: "Activity" },
  aesthetics: { zh: "审美", "zh-TW": "審美", en: "Aesthetics" },
  altruism: { zh: "利他", "zh-TW": "利他", en: "Altruism" },
  anger: { zh: "愤怒", "zh-TW": "憤怒", en: "Anger" },
  anxiety: { zh: "焦虑", "zh-TW": "焦慮", en: "Anxiety" },
  assertiveness: { zh: "果断性", "zh-TW": "果斷性", en: "Assertiveness" },
  competence: { zh: "胜任感", "zh-TW": "勝任感", en: "Competence" },
  compliance: { zh: "冲突让步", "zh-TW": "衝突讓步", en: "Compliance" },
  deliberation: { zh: "审慎", "zh-TW": "審慎", en: "Deliberation" },
  depression: { zh: "抑郁", "zh-TW": "憂鬱", en: "Depression" },
  dutifulness: { zh: "责任感", "zh-TW": "責任感", en: "Dutifulness" },
  "excitement-seeking": {
    zh: "刺激寻求",
    "zh-TW": "刺激尋求",
    en: "Excitement Seeking",
  },
  feelings: { zh: "情感体验", "zh-TW": "情感體驗", en: "Feelings" },
  gregariousness: { zh: "合群性", "zh-TW": "合群性", en: "Gregariousness" },
  ideas: { zh: "想法探索", "zh-TW": "想法探索", en: "Ideas" },
  imagination: { zh: "想象力", "zh-TW": "想像力", en: "Imagination" },
  impulsiveness: { zh: "冲动性", "zh-TW": "衝動性", en: "Impulsiveness" },
  modesty: { zh: "谦逊", "zh-TW": "謙遜", en: "Modesty" },
  order: { zh: "秩序", "zh-TW": "秩序", en: "Order" },
  "positive-emotions": {
    zh: "积极情绪",
    "zh-TW": "積極情緒",
    en: "Positive Emotions",
  },
  "self-consciousness": {
    zh: "自我意识",
    "zh-TW": "自我意識",
    en: "Self-Consciousness",
  },
  "self-discipline": { zh: "自律", "zh-TW": "自律", en: "Self-Discipline" },
  straightforwardness: {
    zh: "坦率",
    "zh-TW": "坦率",
    en: "Straightforwardness",
  },
  "tender-mindedness": {
    zh: "同情关怀",
    "zh-TW": "同情關懷",
    en: "Tender-Mindedness",
  },
  trust: { zh: "信任", "zh-TW": "信任", en: "Trust" },
  values: { zh: "价值观开放", "zh-TW": "價值觀開放", en: "Values" },
  vulnerability: { zh: "脆弱性", "zh-TW": "脆弱性", en: "Vulnerability" },
  warmth: { zh: "热情", "zh-TW": "熱情", en: "Warmth" },
};

export function bigFiveReading(code: string, locale: DisplayLocale) {
  const group = Object.entries(facets).find(([, members]) =>
    members.includes(code),
  );
  const domain = group?.[0] ?? code.split("-")[0];
  const candidates = group
    ? group[1]
    : [
        ...["high", "mid", "low"].map((range) => domain + "-" + range),
        ...(facets[domain] ?? []),
      ];
  const relatedLinks = candidates
    .filter((key) => key !== code)
    .flatMap((key) => {
      const route = BIG_FIVE_PUBLIC_ROUTE_ENTRIES.find(
        (item) => item.code === key,
      );
      const label = labels[key]?.[locale];
      return route && label
        ? [
            {
              label,
              href: "/" + locale + "/personality/big-five" + route.pathSuffix,
            },
          ]
        : [];
    })
    .slice(0, 4);
  return { label: labels[code]?.[locale], relatedLinks };
}
