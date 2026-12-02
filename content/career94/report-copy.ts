import englishPortraits from "./archetype-portrait.en.json";
import traditionalPortraits from "./archetype-copy.zh-TW.json";
import { getArchetypeCopy } from "./archetypeCopy";
import { protectedChapterCopy } from "./reportChapters";

export type Career94ReportLocale = "zh" | "zh-TW" | "en";

export const reportChrome = {
  zh: {
    language: "zh-CN",
    title: "费马职业测试 · 94 题职业报告",
    portrait: "你是谁 · 四维综合职业画像",
    print: "打印 / 另存 PDF",
    copied: "已复制",
    copyFailed: "复制失败，可手动选中正文复制",
  },
  "zh-TW": {
    language: "zh-TW",
    title: "費馬職涯測驗 · 94 題職涯報告",
    portrait: "你是誰 · 四個面向的職涯樣貌",
    print: "列印／另存 PDF",
    copied: "已複製",
    copyFailed: "複製失敗，可以選取文字手動複製",
  },
  en: {
    language: "en",
    title: "FermatMind Career Assessment · 94-Question Report",
    portrait: "Your Career Profile Across Four Areas",
    print: "Print or Save as PDF",
    copied: "Copied",
    copyFailed: "Copy failed. You can select and copy the text manually.",
  },
} as const satisfies Record<Career94ReportLocale, {
  language: string;
  title: string;
  portrait: string;
  print: string;
  copied: string;
  copyFailed: string;
}>;

const portraitActivity = {
  "zh-TW": { R: "動手實作", I: "研究分析", A: "構思創作", S: "教學助人", E: "說服與推動", C: "整理流程" },
  en: { R: "Hands-On Work", I: "Investigation", A: "Creative Work", S: "Helping Others", E: "Persuasion and Initiative", C: "Organizing Processes" },
} as const;

const flatPortraitTitles = {
  "zh-TW": { flat_high: "想嘗試的方向很多", flat_mid: "從短時間試做開始" },
  en: { flat_high: "Many Activities Appeal to You", flat_mid: "Start With a Short Trial" },
} as const;

export const portraitGuidance = {
  zh: {
    tensionTitle: "做这类事时，可以留意",
    deskTitle: "选岗时，分清两种实操",
    deskObservation: "你对动手验证有兴趣，也更偏好在固定工位工作。改一版页面并亲手测试，和到现场安装、巡检，都是岗位上可能遇到的实操。",
    deskQuestion: "招聘写着「需要实操」时，可以问一个普通工作周里，这两类任务各占多少时间，遇到突发故障通常由谁到场。",
  },
  "zh-TW": {
    tensionTitle: "做這類工作時，可以留意",
    deskTitle: "看職缺時，分清兩種實作",
    deskObservation: "你對動手驗證有興趣，也比較喜歡在固定工作位置做事。修改網頁並親自測試，到現場安裝設備或巡檢，都可能是職缺所寫的實作。",
    deskQuestion: "看到職缺寫「需要實作」時，可以問一般工作週裡，這兩類任務各占多少時間，遇到突發故障通常由誰到場處理。",
  },
  en: {
    tensionTitle: "What to Watch For in This Work",
    deskTitle: "Ask What Hands-On Work Looks Like",
    deskObservation: "You are interested in testing things yourself and tend to prefer a fixed workstation. Revising and testing a web page and going on site to install or inspect equipment are both forms of hands-on work.",
    deskQuestion: "When a job posting calls for hands-on work, ask how much of a typical week each kind takes and who normally goes on site when something breaks.",
  },
} as const;

export function getReportPortrait(locale: Career94ReportLocale, id: string, sourceTitle: string) {
  if (locale === "zh") return { title: sourceTitle.split(" · ")[0], ...getArchetypeCopy(id) };

  const entries: Record<string, { portrait: string; tension_note: string }> =
    locale === "en" ? englishPortraits : traditionalPortraits.entries;
  if (!Object.prototype.hasOwnProperty.call(entries, id)) throw new Error(`Missing Career94 portrait copy: ${locale}/${id}`);

  const flatTitles = flatPortraitTitles[locale];
  const activities = portraitActivity[locale];
  const [core] = id.split("_", 1);
  const title = Object.prototype.hasOwnProperty.call(flatTitles, id)
    ? flatTitles[id as keyof typeof flatTitles]
    : [...core].map(code => activities[code as keyof typeof activities]).join(locale === "en" ? " and " : "與");
  return { ...entries[id], title };
}

export const recoveryKeys = ["observation", "adjustment", "support"] as const;
type RecoveryKey = typeof recoveryKeys[number];
type RecoveryCopy = {
  title: string;
  portrait: string;
  tensionTitle: string;
  tension: string;
  headings: Record<RecoveryKey, string>;
  sections: Record<RecoveryKey, string>;
};

const recoveryText = {
  zh: {
    title: "留一点余力",
    portrait: getArchetypeCopy("protected").portrait,
    tensionTitle: "什么时候再看",
    tension: getArchetypeCopy("protected").tension_note,
    headings: { observation: "回想一件最近做过的小事", adjustment: "只改一个小地方", support: "想找人一起聊时" },
    sections: protectedChapterCopy,
  },
  "zh-TW": {
    title: "先留一點餘力",
    portrait: "至少有一項興趣面向的有效作答不足，目前還看不出你較想投入哪些活動。如果暫時不想補答，也可以回想最近實際做過的一件小事，想想哪個步驟讓你還想繼續。",
    tensionTitle: "什麼時候再回來看",
    tension: "方便時可以補齊問卷再回來看。現在記下一點觀察也有幫助，想停就可以停。",
    headings: { observation: "回想最近做過的一件小事", adjustment: "只試一個小調整", support: "想找人聊聊時" },
    sections: {
      observation: "挑一件最近做過的小事。如果想記下來，只要寫哪一步做得順手、哪一步比較吃力。做到這裡就夠了。",
      adjustment: "下次遇到同一件事，可以只試一個小改變，例如縮短每次花的時間，或請熟悉的人陪你做一段。開始後也可以隨時停下來。",
      support: "有想一起釐清的事，可以請信任的人聽你聊聊近況。如果你希望有較完整的協助，也可以和合格的職涯諮詢師談談。",
    },
  },
  en: {
    title: "Give Yourself Some Room",
    portrait: "At least one interest area has too few usable answers to show which activities stand out. If you would rather not finish the assessment now, think of one small thing you actually did recently and notice which step, if any, you wanted to keep doing.",
    tensionTitle: "When to Come Back",
    tension: "Finish the unanswered items whenever it suits you. Even one observation can be useful, and you can stop whenever you want.",
    headings: { observation: "Recall One Small Thing You Did Recently", adjustment: "Try One Small Adjustment", support: "If You Want to Talk It Through" },
    sections: {
      observation: "Choose one small thing you did recently. If you feel like writing it down, note which step came easily and which took effort. That is enough for now.",
      adjustment: "Next time you do the same thing, try one small change. You could spend less time on it in one sitting or ask someone you know to do part of it with you. You can stop at any point.",
      support: "If you would like help making sense of something, ask someone you trust to listen to what has been going on. If you want more structured support, you can also talk with a qualified career counselor.",
    },
  },
} satisfies Record<Career94ReportLocale, RecoveryCopy>;

export function getRecoveryCopy(locale: Career94ReportLocale) {
  return recoveryText[locale];
}
