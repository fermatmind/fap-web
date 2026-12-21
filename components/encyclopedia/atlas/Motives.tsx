import { Example } from "./Example";
const cards: Record<string, string[]> = {
  caregiver: [
    "照护者 · 支持还是替人决定？",
    "照顧者 · 協助或代替決定？",
    "Caregiver / helper · Support or take over?",
  ],
  sage: [
    "智者 · 求证还是推迟承诺？",
    "智者 · 求證或延後承諾？",
    "Sage / seeker of truth · Verify or delay?",
  ],
  creator: [
    "创造者 · 想做出新东西还是想被看见？",
    "創作者 · 想創新或想被看見？",
    "Creator / maker · Invent or gain recognition?",
  ],
  ruler: [
    "掌舵者 · 维持秩序还是保住权力？",
    "領導者 · 維持秩序或保住權力？",
    "Ruler / organizer · Preserve order or power?",
  ],
  innocent: [
    "天真者 · 选择相信还是忽略风险？",
    "純真者 · 選擇信任或忽略風險？",
    "Innocent / optimist · Trust or overlook risk?",
  ],
  explorer: [
    "探索者 · 争取自由还是回避承诺？",
    "探索者 · 爭取自由或迴避承諾？",
    "Explorer / wanderer · Freedom or escape?",
  ],
  hero: [
    "英雄 · 迎接挑战还是证明价值？",
    "英雄 · 迎接挑戰或證明價值？",
    "Hero / warrior · Seek a challenge or prove worth?",
  ],
  rebel: [
    "反叛者 · 质疑规则还是拒绝约束？",
    "反叛者 · 質疑規則或抗拒限制？",
    "Rebel / outlaw · Question a rule or resist limits?",
  ],
  magician: [
    "魔法师 · 促成改变还是追求惊奇？",
    "魔法師 · 促成改變或追求驚奇？",
    "Magician / transformer · Change or surprise?",
  ],
  everyperson: [
    "普通人 · 追求归属还是害怕分歧？",
    "平凡人 · 追求歸屬或害怕分歧？",
    "Everyperson / neighbor · Belong or avoid disagreement?",
  ],
  lover: [
    "爱人 · 寻求连结还是讨好？",
    "愛人 · 追求連結或討好？",
    "Lover / companion · Connect or please?",
  ],
  jester: [
    "小丑 · 缓解紧张还是躲开正题？",
    "弄臣 · 緩和氣氛或避開正題？",
    "Jester / trickster · Ease tension or change the subject?",
  ],
};
export function Motives({ id, locale }: { id: string; locale: string }) {
  const i = locale === "zh" ? 0 : locale === "zh-TW" ? 1 : 2;
  const steps = [
    [
      "下面是帮助理解的别称与问题。换掉旁观者，看看动机是否改变。",
      "以下為方便理解的別稱與提問。換掉旁觀者，看看動機是否改變。",
      "These informal aliases invite reflection. Would the motive change with a different audience?",
    ][i],
  ];
  if (cards[id]) steps.push(cards[id][i]);
  else steps.push(...Object.values(cards).map((c) => c[i]));
  return (
    <Example
      title={["别名与动机", "別稱與動機", "Aliases and motives"][i]}
      steps={steps}
    />
  );
}
