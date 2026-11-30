import type { Career94ReportLocale } from "./report-copy";
import type { RiasecCode } from "./schema";

type InterestOverviewCopy = {
  chapterTitle: string;
  scores: string;
  code: string;
  distribution: string;
  leading: string;
  incomplete: string;
  incompleteNote: string;
  flat: string;
  flatNote: (low: string, high: string) => string;
  tied: string;
  tiedNote: (names: string[]) => string;
  unscored: string;
  labels: Record<RiasecCode, readonly [string, string]>;
};

export const interestOverviewCopy = {
  zh: {
    chapterTitle: "你的六维兴趣图谱",
    scores: "六维兴趣分数",
    code: "本次兴趣代码",
    distribution: "本次兴趣分布",
    leading: "本次靠前的三项兴趣",
    incomplete: "有效作答不足",
    incompleteNote: "缺答维度单独标为未计分。可以先对照已计分的活动，等补答后再比较先后。",
    flat: "六维整体接近",
    flatNote: (low, high) => `六维分数在 ${low}–${high} 分之间。先挑两种做过的活动，比较哪一种更愿意重复。`,
    tied: "高位兴趣有并列",
    tiedNote: names => `${names.join("、")}都可以纳入比较。挑两项靠前的活动，用同一个实际任务试试看。`,
    unscored: "未计分",
    labels: {
      R: ["现实型", "动手实操"], I: ["研究型", "研究思考"], A: ["艺术型", "构思创造"],
      S: ["社会型", "辅导助人"], E: ["企业型", "说服推动"], C: ["常规型", "流程整理"],
    },
  },
  "zh-TW": {
    chapterTitle: "你的六大職涯興趣",
    scores: "六大興趣分數",
    code: "本次興趣代碼",
    distribution: "本次興趣分布",
    leading: "本次排名前三的興趣",
    incomplete: "有效作答不足",
    incompleteNote: "作答不足的面向會標為未計分。可以先看看已計分的活動，等補答後再比較。",
    flat: "六個面向的分數接近",
    flatNote: (low, high) => `六個面向的分數落在 ${low}–${high} 分之間。先挑兩種做過的活動，看看哪一種比較想再做一次。`,
    tied: "排名靠前的興趣有並列",
    tiedNote: names => `${names.join("、")}都值得放在一起比較。挑兩項排名靠前的活動，用同一件實際任務試試看。`,
    unscored: "未計分",
    labels: {
      R: ["實作型", "動手實作"], I: ["研究型", "研究分析"], A: ["藝術型", "構思創作"],
      S: ["社會型", "教學助人"], E: ["企業型", "說服與推動"], C: ["常規型", "整理流程"],
    },
  },
  en: {
    chapterTitle: "Your Six Career Interests",
    scores: "Scores for the Six Interest Areas",
    code: "Your Interest Code",
    distribution: "Your Interest Profile",
    leading: "Your Three Highest Interest Areas",
    incomplete: "Too Few Usable Answers",
    incompleteNote: "Areas without enough answers are marked as unscored. You can review the scored activities now and compare them after answering the remaining items.",
    flat: "Your Six Scores Are Close",
    flatNote: (low, high) => `Your scores range from ${low} to ${high}. Pick two activities you have done and consider which one you would rather do again.`,
    tied: "Some of Your Higher Scores Are Tied",
    tiedNote: names => `You can compare all ${names.length} of these areas: ${names.join(", ")}. Pick two of your higher-scoring activities and try both within the same real task.`,
    unscored: "Unscored",
    labels: {
      R: ["Realistic", "Hands-On Work"], I: ["Investigative", "Investigation"], A: ["Artistic", "Creative Work"],
      S: ["Social", "Helping Others"], E: ["Enterprising", "Persuasion and Initiative"], C: ["Conventional", "Organizing Processes"],
    },
  },
} as const satisfies Record<Career94ReportLocale, InterestOverviewCopy>;

export const interestReadingChrome = {
  zh: {
    title: "职业兴趣剖面",
    band: { high: "当前意愿较高", neutral: "当前意愿居中", low: "当前意愿较低" },
    points: " 分",
    checks: "分数解读与岗位核对",
    contributions: "这类工作怎么参与",
    watchouts: "选岗时核实",
    unscored: "有效作答不足 · 未计分",
    observation: "这一维还缺少有效作答，等补齐后再查看相应的兴趣解读。",
  },
  "zh-TW": {
    title: "職涯興趣剖面",
    band: { high: "目前意願較高", neutral: "目前意願居中", low: "目前意願較低" },
    points: " 分",
    checks: "分數解讀與職缺核對",
    contributions: "如何參與這類工作",
    watchouts: "看職缺時可以確認",
    unscored: "有效作答不足 · 未計分",
    observation: "這個面向的有效作答不足，補答後就能查看對應的解讀。",
  },
  en: {
    title: "Your Career Interests in Detail",
    band: { high: "Higher current interest", neutral: "Moderate current interest", low: "Lower current interest" },
    points: " pts",
    checks: "Score Interpretation and Job Questions",
    contributions: "Ways to Contribute",
    watchouts: "What to Check in a Role",
    unscored: "Too few usable answers · Unscored",
    observation: "There are too few usable answers to interpret this area. You can revisit it after answering the remaining items.",
  },
} as const;
