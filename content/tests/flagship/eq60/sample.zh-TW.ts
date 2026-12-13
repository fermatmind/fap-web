import type { ProfilePair, SelfReportAxis, Three } from "../schema";

// Public EqSampleController example. Never read a visitor's attempt for this chart.
export const axes = [
  {
    code: "SA",
    name: "自我覺察",
    raw: 58,
    score: 109,
    reverse: 4,
    band: "較突出",
    prompt: "聽到「再改一下」，你心裡先浮現什麼感受？",
    contrast: "有人能分清失望和委屈，有人先注意到肩膀繃緊，過一會兒才說得出原因。",
    check: "試著說出一種感受，再說出你在意的事。",
  },
  {
    code: "ER",
    name: "情緒調節",
    raw: 47,
    score: 87,
    reverse: 6,
    band: "發展中",
    prompt: "氣頭上打好一段話，你會直接送出嗎？",
    contrast: "有人先存成草稿，等心情平復再回覆。也有人訊息送出後，才發現自己沒說清楚想要什麼。",
    check: "上次你停下來後，回覆有什麼變化？",
  },
  {
    code: "EM",
    name: "共情理解",
    raw: 54,
    score: 101,
    reverse: 3,
    band: "較穩定",
    prompt: "朋友說「都可以」，你聽出了什麼？",
    contrast: "有人會追問對方是不是累了，也有人按字面理解，直接選好地點。兩種猜測都要向本人確認。",
    check: "你給了對方更正你猜測的機會嗎？",
  },
  {
    code: "RM",
    name: "關係管理",
    raw: 48,
    score: 89,
    reverse: 3,
    band: "發展中",
    prompt: "兩個人都想照自己的方式做，怎麼辦？",
    contrast: "有人會先確定各自不能讓步的條件，再商量試行方案。也有人為了儘快結束爭論，先答應再說。",
    check: "談完之後，兩個人對下一步的理解一致嗎？",
  },
] as const satisfies readonly SelfReportAxis[];
export const pairs = [
  {
    tab: "覺察與調節",
    axes: [0, 1],
    title: "知道自己急了，卻沒能慢下來",
    assumption: "能說出感受，就一定能控制語氣嗎？",
    explanation: "辨識情緒和調整反應是兩個環節。這份自評裡，前者更突出。",
    example: "排隊時發現自己趕時間，催促的話卻已經說出口。",
    check: "下次察覺語速變快時，能先問還要等多久嗎？",
  },
  {
    tab: "理解與回應",
    axes: [2, 3],
    title: "聽懂了顧慮，仍然不好開口",
    assumption: "理解對方，就能把意見不合談妥嗎？",
    explanation: "理解別人的顧慮之後，還要表達自己的需要，協商誰能做什麼。",
    example: "你知道室友準備考試很辛苦，卻一直沒說自己晚上需要安靜。",
    check: "哪一句請求能讓雙方知道今晚該怎麼做？",
  },
  {
    tab: "自己與他人",
    axes: [0, 2],
    title: "能說清自己，也要聽對方確認",
    assumption: "覺察自己的感受，也能看準別人的心情嗎？",
    explanation: "兩項都來自本人作答。即使自評較高，也要用對方的回應來檢驗推測。",
    example: "慶祝時你覺得很興奮，朋友卻想早點回家休息。",
    check: "你會不會問一句「想再坐一下，還是今天就先回家休息？」",
  },
] as const satisfies Three<ProfilePair>;
export const bands = [
  { min: 55, label: "待探索" },
  { min: 85, label: "發展中" },
  { min: 93, label: "較穩定" },
  { min: 108, label: "較突出" },
  { min: 116, label: "很突出" },
];
export const first = {
  question: "我能精準捕捉並識別自己當下的情緒狀態。",
  labels: ["非常不同意", "不同意", "中立", "同意", "非常同意"],
  consent: "我已知曉本測評僅用於心理素質自評與成長參考，不構成醫療診斷或治療建議。",
};
