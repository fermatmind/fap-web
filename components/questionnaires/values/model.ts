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
  return "5442543231244512435124254433542154142152423554425354352214425453441354".split("");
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
export function focus(scores: Scores) {
  const distances = axes.map(({ axis }) => Math.abs(Math.round(scores[axis].percentage * 10) - 500));
  const maximum = Math.max(...distances);
  return maximum === 0 ? -1 : distances.filter((d) => d === maximum).length > 1 ? -2 : distances.indexOf(maximum);
}
// A nickname belongs to this chart only. Use the same rounded distances as the report.
export function cardCopy(lang: Language, scores: Scores) {
  const t = copy(lang),
    i = focus(scores);
  if (i === -1)
    return {
      name: t("中心点玩家", "中心點玩家", "Dead Center"),
      line: t("四个五五开，你能复制吗？", "四個五五波，你能複製嗎？", "Can you match four 50s?"),
    };
  if (i === -2)
    return {
      name: t("多面手", "多面手", "All-Rounder"),
      line: t("我的第一名，要坐好几位。", "我的第一名，要坐好幾位。", "More than one takes the lead."),
    };
  const score = scores[axes[i].axis];
  const pole = score.percentage > 50 ? axes[i].positive : axes[i].negative;
  switch (pole) {
    case "equality":
      return {
        name: t("分饼师", "分餅師", "Pie Divider"),
        line: t("切蛋糕时，我会先数人头。", "切蛋糕時，我會先數人頭。", "I count heads before I slice."),
      };
    case "markets":
      return {
        name: t("自由摊主", "自由攤主", "Market Maker"),
        line: t("摊位摆开，让大家自己挑。", "攤位擺開，讓大家自己挑。", "Set up shop. Let people pick."),
      };
    case "globe":
      return {
        name: t("跨海搭桥人", "跨海搭橋人", "Bridge Builder"),
        line: t("地图上，我先找能连的线。", "地圖上，我先找能連的線。", "I look for links on the map."),
      };
    case "nation":
      return {
        name: t("主场队长", "主場隊長", "Home Captain"),
        line: t("我的主场，我来拍板。", "我的主場，我來拍板。", "Home turf, home rules."),
      };
    case "liberty":
      return {
        name: t("自由领航员", "自由領航員", "Free Navigator"),
        line: t("方向盘，还是握在自己手里。", "方向盤，還是握在自己手裡。", "Let me take the wheel."),
      };
    case "authority":
      return {
        name: t("节拍指挥家", "節拍指揮家", "Conductor"),
        line: t("一起上场，先对好节拍。", "一起上場，先對好節拍。", "One band, one beat."),
      };
    case "progress":
      return {
        name: t("明日试飞员", "明日試飛員", "Test Pilot"),
        line: t("新点子？让我先试一圈。", "新點子？讓我先試一圈。", "New idea? Let me try it."),
      };
    case "tradition":
      return {
        name: t("时光典藏家", "時光典藏家", "Time Keeper"),
        line: t("有些老配方，我舍不得换。", "有些老配方，我捨不得換。", "Some recipes are keepers."),
      };
  }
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
