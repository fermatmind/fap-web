import type { DisplayLocale } from "@/lib/i18n/locales";
import gallery from "./mbtiGalleryCopy.json";

// Published routes for the one-letter contrasts used by the directory's pair notes.
// Some canonical slugs follow editorial order rather than alphabetical order.
const contrasts = [
  "intj-vs-intp",
  "entj-vs-entp",
  "infj-vs-infp",
  "enfj-vs-enfp",
  "istj-vs-isfj",
  "esfj-vs-estj",
  "isfp-vs-istp",
  "esfp-vs-estp",
];

export function readingGuide(codes: string[], locale: DisplayLocale) {
  const [first, second] = codes;
  const [base, suffix] = first.split("-");
  if (second && base === second.slice(0, 4) && !suffix) return;
  const t = (zh: string, tw: string, en: string) =>
    locale === "en" ? en : locale === "zh-TW" ? tw : zh;
  const path = (slug: string) =>
    "/" + locale + "/personality/" + slug.toLowerCase();
  if (second && suffix) {
    return {
      scene: t(
        "同一份提案被退回，A 型可能仍相信原来的判断，T 型可能更在意自己漏掉了什么。两者都可能认真修改。",
        "同一份提案被退回，A 型可能仍對原本的判斷有信心，T 型可能更在意自己漏了什麼。兩者都可能仔細修改。",
        "When a proposal comes back for edits, the Assertive writer may still trust their judgment. The Turbulent writer may wonder what they missed. Both may revise just as carefully.",
      ),
      action: t("比较压力反应", "比較壓力反應", "Compare stress responses"),
    };
  }
  if (second) {
    const { axes } = gallery[locale];
    const indices = axes.map((_, i) => i).filter((i) => base[i] !== second[i]);
    const diff = indices.map((i) => axes[i].split("").join("/")).join(" · ");
    const i = indices[indices.length - 1];
    // The CMS lead covers the shared letters. Illustrate one contrast in the same situation.
    const context = [
      t("遇到难题时", "碰到難題時", "working through a problem"),
      t("接手新项目时", "接手新專案時", "starting a project"),
      t("有人申请破例时", "有人希望破例時", "considering an exception"),
      t("安排周末出游时", "規劃週末出遊時", "planning a weekend trip"),
    ][i];
    const examples: Record<string, string> = {
      E: t("找人边聊边想", "找人邊聊邊想", "think out loud with a friend"),
      I: t(
        "独自理清思路再讨论",
        "自己想過再討論",
        "reflect alone before discussing it",
      ),
      S: t(
        "先看过去的具体做法",
        "先看過去的實際做法",
        "look at what worked last time",
      ),
      N: t(
        "先想几种可能的发展方向",
        "先想幾種可能的發展方向",
        "explore where the idea could lead",
      ),
      T: t(
        "先核对同类情况的处理标准",
        "先確認類似案例的處理原則",
        "check how similar requests were handled",
      ),
      F: t(
        "先了解决定会怎样影响当事人",
        "先了解決定會如何影響當事人",
        "ask how the decision affects the people involved",
      ),
      J: t("想先订好回程票", "想先訂好回程票", "book a return ticket early"),
      P: t(
        "想留到当天再选车次",
        "想等到當天再挑班次",
        "leave the return time open",
      ),
    };
    const left = examples[base[i]],
      right = examples[second[i]];
    return {
      scene:
        locale === "en"
          ? `When ${context}, ${base} may ${left}, while ${second} may ${right}.`
          : `${context}，${base} 可能${left}，${second} 可能${right}。`,
      action: t("查看差异", "查看差異", "Compare") + " " + diff,
    };
  }
  if (suffix) {
    return {
      scene:
        suffix === "A"
          ? t(
              "收到不同意见后，你可能仍相信自己的判断，同时愿意根据新证据改主意。",
              "聽到不同意見後，你可能仍相信自己的判斷，也願意依新證據調整想法。",
              "You might trust your judgment after criticism and still change your mind when new evidence comes in.",
            )
          : t(
              "收到修改意见后，你可能会反复检查自己的判断。四字母中的 T 才表示思考偏好。",
              "收到修改建議後，你可能會反覆檢視自己的判斷。四個字母中的 T 才代表思考偏好。",
              "You might revisit a decision after criticism. A T in the third position means Thinking.",
            ),
      action: t(first + " 的含义", first + " 的意思", first + " meaning"),
    };
  }
  const slug = contrasts.find((s) =>
    s.split("-vs-").includes(base.toLowerCase()),
  );
  return {
    action: t(
      base + " 是什么人格？",
      base + " 是什麼人格？",
      "What does " + base + " mean?",
    ),
    related: slug && {
      href: path(slug),
      label: t(
        slug.toUpperCase().replace("-VS-", " 和 ") + " 的区别",
        slug.toUpperCase().replace("-VS-", " 與 ") + " 的差別",
        slug.toUpperCase().replace("-VS-", " or ") + "? How to tell",
      ),
    },
  };
}
