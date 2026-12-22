import corrections from "./copy/archiveSessionCorrections.json";
import type { DisplayLocale } from "@/lib/i18n/locales";

// These archive entries open a standalone /take document. Both clients
// suppress the legacy save control inside QuestionnaireTakeSession.
const restart = {
  zh: "本次作答不保存进度，刷新或离开答题页后需要重新开始。",
  "zh-TW": "本次作答不會儲存進度，重新整理或離開作答頁面後需要重新開始。",
  en: "Progress isn’t saved. Refreshing or leaving the quiz starts it over.",
};

// Only replace known legacy sentences. Leave unrelated drafts, card downloads,
// time windows and item wording intact. Each value retains the other clauses.
export function archiveSessionCopy(text: string, lang: DisplayLocale) {
  if (text === "Can I begin without signing in or enabling optional saving?")
    return "Can I start without signing in?";
  if (text === "私人答案与可选标签页恢复") return "私人答案与作答进度";
  if (text === "私人答案與可選標籤頁恢復") return "私人答案與作答進度";
  if (text.length < 100 && !/[。.!！?？]/.test(text)) {
    if (lang === "en")
      return text
        .replace(
          "Choose whether to save this tab’s progress",
          "Plan to finish in one sitting",
        )
        .replace(
          /optional tab saving|optional drafts?|optional progress|local results and optional progress|\bDrafts(?=, sharing)|drafts(?= and)/gi,
          "progress",
        )
        .replace(/^progress/, "Progress");
    if (lang === "zh-TW")
      return text
        .replace("自行決定是否儲存本標籤頁進度", "請一次完成作答")
        .replace(
          /自願標籤頁儲存|可選標籤頁儲存|可選草稿|可選進度|草稿(?=與|、分享)/g,
          "答題進度",
        );
    return text
      .replace("自行决定是否保存本标签页进度", "请一次完成作答")
      .replace(
        /自愿标签页保存|可选标签页保存|可选草稿|可选进度|草稿(?=与|、分享)/g,
        "答题进度",
      );
  }
  const entries: Record<string, string> = corrections[lang];
  const en = lang === "en";
  const sentences = text.split(en ? /(?<=[.!?])\s+/ : /(?<=[。！？])/u);
  if (!sentences.some((s) => Object.hasOwn(entries, s))) return text;
  let included = text.includes(restart[lang]);
  return sentences
    .flatMap((s) => {
      if (!Object.hasOwn(entries, s)) return [s];
      const keep = entries[s] ? [entries[s]] : [];
      if (included) return keep;
      included = true;
      return [...keep, restart[lang]];
    })
    .join(en ? " " : "");
}
