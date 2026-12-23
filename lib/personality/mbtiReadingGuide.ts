import type { DisplayLocale } from "@/lib/i18n/locales";
import guideLocales from "./mbtiGuideLocales.json";
import guideExamples from "./mbtiGuideExamples.json";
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

// Personality reading copy only. Evidence is scoped to a locale and the published
// route order (MBTI-DEMAND520-20261223). Keep other locales on their existing copy.
const localizedGuides: Record<string, readonly string[]> = guideLocales;

// Editorial examples stay scoped to the locale and the original pair order.
// Search evidence and inferred questions are recorded separately in the research table.
const examplesByLocale: Record<
  DisplayLocale,
  Record<string, string>
> = guideExamples;

export function readingGuide(codes: string[], locale: DisplayLocale) {
  const [first, second] = codes;
  const [base, suffix] = first.split("-");
  if (second && base === second.slice(0, 4) && !suffix) return;
  const t = (zh: string, tw: string, en: string) =>
    locale === "en" ? en : locale === "zh-TW" ? tw : zh;
  const slugKey = codes.join("-vs-").toLowerCase();
  const example = examplesByLocale[locale][slugKey];
  if (example) {
    const dimensions =
      second && !suffix
        ? gallery[locale].axes
            .filter((_, index) => base[index] !== second[index])
            .map((axis) => axis.split("").join("/"))
            .join(" · ")
        : "";
    return {
      scene: example,
      action: dimensions
        ? t("对照差异", "比較差異", "Compare preferences") + " " + dimensions
        : second
          ? t(
              "对照 A 与 T 的压力反应",
              "比較 A 與 T 的壓力反應",
              "Compare stress responses",
            )
          : t(
              `${first} 如何看待反馈？`,
              `${first} 如何看待回饋？`,
              `How does ${first} handle feedback?`,
            ),
    };
  }
  const localized = localizedGuides[slugKey]?.includes(locale);
  const path = (slug: string) =>
    "/" + locale + "/personality/" + slug.toLowerCase();
  if (second && suffix) {
    if (localized) {
      return {
        scene: t(
          `同样收到修改意见，${first} 和 ${second} 面对压力时有什么区别？A 型可能仍相信原来的判断，T 型可能先回想自己漏掉了什么。两人都可能改得很仔细。`,
          `同樣收到修改建議，${first} 和 ${second} 面對壓力時有什麼差別？A 型可能仍對自己的判斷有信心，T 型可能先回頭確認自己漏了什麼。兩人都可能改得很仔細。`,
          `How do ${first} and ${second} respond to criticism? An Assertive person may feel confident deciding which edits to make. A Turbulent person may first wonder what they missed. Both can revise just as carefully.`,
        ),
        action: t(
          "看 A 和 T 的区别",
          "看 A 與 T 的差別",
          "Compare A and T under stress",
        ),
      };
    }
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
    if (localized) {
      const question = [
        t(
          "遇到难题时，两种人格会怎么理清思路？",
          "碰到難題時，兩種類型會怎麼整理想法？",
          "How do they work through a problem?",
        ),
        t(
          "接手新项目时，两种人格会先关注什么？",
          "接手新專案時，兩種類型會先留意什麼？",
          "What do they notice first on a new project?",
        ),
        t(
          "有人申请破例时，两种人格会先考虑什么？",
          "有人希望破例時，兩種類型會先考慮什麼？",
          "How do they weigh a request for an exception?",
        ),
        t(
          "安排周末出游时，怎么分辨这两种人格？",
          "規劃週末出遊時，怎麼分辨這兩種類型？",
          "How might they plan a weekend trip differently?",
        ),
      ][i];
      return {
        scene:
          question +
          t(
            `${base} 可能${left}，${second} 可能${right}。`,
            `${base} 可能${left}，${second} 可能${right}。`,
            ` ${base} may ${left}, while ${second} may ${right}.`,
          ),
        action: t("查看区别", "看差別", "Key differences") + " " + diff,
      };
    }
    return {
      scene:
        locale === "en"
          ? `When ${context}, ${base} may ${left}, while ${second} may ${right}.`
          : `${context}，${base} 可能${left}，${second} 可能${right}。`,
      action: t("查看差异", "查看差異", "Compare") + " " + diff,
    };
  }
  if (suffix) {
    if (localized) {
      const assertive = suffix === "A";
      return {
        scene: assertive
          ? t(
              "比如，有人质疑你的方案，你可能对原来的判断仍有把握，同时愿意听听对方发现了什么。",
              "例如，有人質疑你的提案，你可能仍對自己的判斷有信心，也願意聽聽對方發現了什麼。",
              "If someone challenges your proposal, you might still trust your judgment and ask what they noticed. Being Assertive leaves room for changing your mind.",
            )
          : t(
              "比如，别人只提了一处修改建议，你可能会重新检查整份方案。这里的后缀 T 描述自我评价，别把它和四字母中表示思考的 T 混淆。",
              "例如，別人只提了一個修改建議，你可能會重新檢查整份提案。結尾的 T 描述自我評價，和四個字母中表示思考的 T 不同。",
              "One suggested edit might prompt you to review your whole proposal. The final T means Turbulent. Only a T in the third position stands for Thinking.",
            ),
        action: t(
          `${first} 的 ${suffix} 代表什么？`,
          `${first} 的 ${suffix} 是什麼意思？`,
          `What does ${first} mean?`,
        ),
      };
    }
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
  if (localized && slug) {
    const other = slug
      .toUpperCase()
      .split("-VS-")
      .find((item) => item !== base);
    return {
      action: t(
        `${base} 四个字母代表什么？`,
        `${base} 四個字母是什麼意思？`,
        `What does ${base} stand for?`,
      ),
      related: {
        href: path(slug),
        label: t(
          `怎么区分 ${base} 和 ${other}？`,
          `${base} 和 ${other} 怎麼分辨？`,
          `How to tell ${base} and ${other} apart`,
        ),
      },
    };
  }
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
