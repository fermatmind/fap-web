import roles from "./roles.json";
import form from "@/lib/questionnaires/data/8-values-political.json";
import {
  eightValuesPairs,
  scoreEightValuesQuestionnaire,
  type EightValuesResult,
} from "@/lib/questionnaires/eightValues";
import type { Questionnaire } from "@/lib/questionnaires/types";
export type Language = "en" | "zh" | "zh-TW";
export const copy = (language: Language) => (zh: string, tw: string, en: string) =>
  language === "en" ? en : language === "zh-TW" ? tw : zh;
export const entry = (language: Language) => "/" + language + "/tests/explore/8-values-political";
export const axes = eightValuesPairs;
export const colors = ["#ffbd74", "#58dfd0", "#bcafff", "#ff94a5"];
export type FormText = { lang: Language; prompts: string[]; labels: string[]; poles: string[][]; titles: string[] };
export const questions = form.questions;
export type Scores = Extract<EightValuesResult, { status: "complete" }>["eightValuesAxes"];
export function compute(choices: string[]) {
  const result = scoreEightValuesQuestionnaire(
    form as Questionnaire,
    Object.fromEntries(questions.map(({ id }, i) => [id, choices[i]])),
  );
  return result.status === "complete" ? result.eightValuesAxes : null;
}
export function sampleChoices() {
  // Fixed example. The sample, preview and review all use the live scorer.
  return "3535254451234422353442331353311152352313323324432443312551422434225551".split("");
}
export function contributions(index: number, choice: string) {
  const question = questions[index],
    option = question.options.find((o) => o.id === choice);
  if (!option) throw Error("Missing 8values response");
  const weights = form.eightValues.effects[question.id as keyof typeof form.eightValues.effects];
  return axes.map(({ axis }) => ({
    weight: weights[axis],
    multiplier: option.score,
    points: option.score * weights[axis],
  }));
}
export function signed(n: number) {
  return n > 0 ? "+" + n : String(n);
}
// Work in tenths of a percentage point so ties agree with the visible chart.
function rank(scores: Scores) {
  return axes
    .map(({ axis, positive, negative }, index) => {
      const delta = Math.round(scores[axis].percentage * 10) - 500;
      return { index, distance: Math.abs(delta), pole: delta > 0 ? positive : negative, side: delta > 0 ? 0 : 1 };
    })
    .sort((a, b) => b.distance - a.distance);
}
function classify(scores: Scores) {
  const ranked = rank(scores);
  const [first, second, third] = ranked;
  if (!first.distance) return { key: "even", leaders: [], main: -1 };
  if (first.distance === second.distance)
    return { key: "tie", leaders: ranked.filter((r) => r.distance === first.distance), main: -2 };
  // The five-point cutoff is for nicknames only. It never changes the four scores.
  const leaders = second.distance >= 50 && second.distance > third.distance ? [first, second] : [first];
  return { key: leaders.map((r) => r.pole).join("-"), leaders, main: first.index };
}
export function focus(scores: Scores) {
  return classify(scores).main;
}
const byKey = new Map(roles.map((r) => [r.key, r]));
export function cardCopy(lang: Language, scores: Scores) {
  const { key, leaders } = classify(scores);
  const role = byKey.get(key);
  if (!role) throw new Error("Missing 8values role");
  const [name, line, reading] = role[lang];
  return { code: role.code, name, line, reading, leaders };
}
export function nicknameRule(lang: Language) {
  return copy(lang)(
    "昵称只看本次答卷。按图上各轴离 50% 的距离排序，取领先的一端。第二名唯一且离中点至少 5 个百分点时，再加入第二个方向。第一名并列为“多线程玩家”，四轴都是 50% 为“宇宙平衡师”。",
    "暱稱只看這次作答。依圖上各軸與 50% 的距離排序，取領先的一端。第二名只有一軸且離中點至少 5 個百分點時，再加入第二個方向。第一名並列為「多工玩家」，四軸都是 50% 為「宇宙平衡師」。",
    "Each nickname reflects this run. Rank the four displayed scores by distance from 50%. Use the leading side of the first axis. Add the runner-up only if it is unique and at least five percentage points from 50%. A tie for first gives Multitasker. Four midpoints give Cosmic Balance.",
  );
}
export function axisNotes(lang: Language) {
  const t = copy(lang);
  return [
    t(
      "公共服务由谁负担？这组题把税收、福利和公共设施放在一起。支持公共教育，也可以同时赞成市场竞争。",
      "公共服務由誰負擔？這組題把稅收、福利與公共設施放在一起。支持公共教育，也可以同時贊成市場競爭。",
      "Who pays for public services? These items combine taxes, welfare and ownership. Support for public education can coexist with a preference for competition.",
    ),
    t(
      "跨境合作该走多远？科研合作和政策决定权各有取舍。支持联合研究，未必意味着愿意让渡更多决定权。",
      "跨境合作該走多遠？科研合作與政策決定權各有取捨。支持聯合研究，未必代表願意交出更多決定權。",
      "How far should international cooperation go? Sharing research and delegating decisions are separate choices. Your answers may point in opposite directions.",
    ),
    t(
      "个人选择和共同规则如何平衡？可以把隐私题与公共秩序题对照着看，找出在哪些情境下你愿意接受更多限制。",
      "個人選擇和共同規則如何平衡？對照隱私與公共秩序的題目，看看哪些情境會讓你願意接受更多限制。",
      "Where do you draw the line between personal choice and collective rules? Compare privacy and public order items to see when you accept restrictions.",
    ),
    t(
      "哪些变化值得尝试，哪些习惯值得保留？接受新技术和珍惜家庭传统可以同时出现，两种选择可能在总分里相互抵消。",
      "哪些改變值得嘗試，哪些習慣值得保留？接受新科技與珍惜家庭傳統可以並存，兩種選擇可能在總分裡互相抵銷。",
      "Which changes are worth trying, and which customs matter to you? Welcoming technology and valuing family traditions can offset each other in the total.",
    ),
  ];
}

export function axisSummary(values: number[]) {
  const pos = values.reduce((s, v) => s + Math.max(v, 0), 0);
  const neg = values.reduce((s, v) => s + Math.max(-v, 0), 0);
  const net = pos - neg;
  const strongest = (dir: number) =>
    values.reduce((best, v, i) => (dir * v > (best < 0 ? 0 : dir * values[best]) ? i : best), -1);
  const dir = net < 0 ? -1 : 1;
  return { pos, neg, net, indices: [strongest(dir), strongest(-dir)].filter((i) => i >= 0) };
}
export function band(lang: Language, high: number) {
  const t = copy(lang);
  return high <= 60
    ? t("接近中点", "接近中點", "Near the midpoint")
    : high <= 75
      ? t("偏向一端", "偏向一端", "A lean")
      : high <= 90
        ? t("偏向较明显", "偏向較明顯", "A clear lean")
        : t("接近端点", "接近端點", "Near an endpoint");
}
export function explain(lang: Language, [left, right]: string[], pos: number, neg: number) {
  const t = copy(lang);
  if (!pos && !neg)
    return t(
      "这一轴的相关题都选了中间项，没有加减分。",
      "這一軸的相關題目都選了中間選項，沒有加減分。",
      "Every relevant answer was neutral. No points moved this axis.",
    );
  if (pos === neg)
    return t(
      "两端各有 " + pos + " 分，恰好抵消。可以对照下面两题，看看你在哪些情境下做了不同取舍。",
      "兩端各有 " + pos + " 分，剛好抵銷。對照下方兩題，看看你在哪些情境下做了不同選擇。",
      "Each side gained " + pos + " points. The answers below show how opposing choices can balance out.",
    );
  const first = pos > neg ? left : right,
    second = pos > neg ? right : left,
    a = Math.max(pos, neg),
    b = Math.min(pos, neg);
  return !b
    ? t(
        "所有非零分都推向" + first + "，共 " + a + " 分。没有题目把分数拉向" + second + "。",
        "所有非零分數都偏向" + first + "，共 " + a + " 分。沒有題目將分數拉向" + second + "。",
        "All " + a + " points went toward " + first + ". No answer added points toward " + second + ".",
      )
    : t(
        "推向" +
          first +
          "的 " +
          a +
          " 分中，有 " +
          b +
          " 分被偏向" +
          second +
          "的回答抵消。两边相差 " +
          (a - b) +
          " 分。",
        "偏向" +
          first +
          "的 " +
          a +
          " 分中，有 " +
          b +
          " 分被偏向" +
          second +
          "的答案抵銷。兩端相差 " +
          (a - b) +
          " 分。",
        "Your answers added " +
          a +
          " points toward " +
          first +
          " and " +
          b +
          " toward " +
          second +
          ". That leaves a difference of " +
          (a - b) +
          " points.",
      );
}
