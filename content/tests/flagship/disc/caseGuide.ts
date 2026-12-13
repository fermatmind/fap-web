import type { DisplayLocale } from "@/lib/i18n/locales";
import type { Three } from "../schema";

type Scene = { title: string; observation: string; key: string; story: string; question: string };
type Guide = {
  hook: string; intro: string; report: string; chart: string; captions: Three<string>;
  legend: string; threshold: string; explain: string; reason: string; scoring: string;
  scenes: Three<Scene>; tips: readonly [readonly [string,string], readonly [string,string]];
  review: string; prompt: string; context: string; groups: Three<string>;
};

export const discCaseGuide: Record<DisplayLocale, Guide> = {
  "zh": {
    "hook": "先看分数，再看分差。",
    "intro": "下面是三份模拟答卷。前两份只有 I 的分数不同，第三份的四项分数很接近。想看完整报告的呈现方式，可以打开",
    "report": "DISC 报告样张",
    "chart": "三份 DISC 答卷，三种读法",
    "captions": [
      "单项突出",
      "两项接近",
      "四项接近"
    ],
    "legend": "四项都按 0–100 分表示自评频率。琥珀色虚线标出最高项 D，浅绿色柱表示和 D 一起解读的维度。分数不代表人群排名。",
    "threshold": "为什么以 6.25 分为界？",
    "explain": "D 都是 83.3 分，为什么第二份多了 I？",
    "reason": "第一份的 I 是 63.3 分，距 D 有 20 分。第二份的 I 是 78.3 分，只差 5 分，进入了距最高项 6.25 分以内的范围。两份答卷的 D、S、C 都没变。第二份多了 I，说明这位答题者更常报告带动讨论的行为。",
    "scoring": "查看 15 道题怎样换算成一项分数",
    "scenes": [
      {
        "title": "D 单项突出，做决定就不听意见吗？",
        "observation": "第一份答卷里，D 和 I 相差 20 分。",
        "key": "这个差距能反映提出行动方案和带动讨论的频率，却看不出一次决定听取了多少意见。",
        "story": "例如，交付时间提前了，负责人在会上直接提出先交核心功能。会前他已经逐一问过开发和客服，哪些改动会影响客户。",
        "question": "上次你当场拍板前，已经听过谁的意见？"
      },
      {
        "title": "D 和 I 都靠前，提了问题就算听进去了吗？",
        "observation": "第二份答卷里，D 和 I 只差 5 分。",
        "key": "提出方案和邀请回应可以接连发生。要看反馈有没有影响决定，还得看方案后来改了什么。",
        "story": "例如，你提议周五发布，接着问大家有什么顾虑。客服提醒你，周末没人处理退款，于是你把收费功能留到周一再开。",
        "question": "哪一条反馈让你改了原来的安排？"
      },
      {
        "title": "四项只差 5 分，说明做什么都一样熟练吗？",
        "observation": "第三份答卷里，最高的 D 是 70 分，最低的 C 是 65 分。",
        "key": "四类行为的自评频率接近，单靠排序很难看出你在什么场合更常用哪种做法。",
        "story": "例如，系统临时出错时，你先决定暂停发布。带新人操作时，你放慢节奏，陪他逐项核对。把两次经历分开回想，比给自己挑一个字母更有用。",
        "question": "遇到急事和带新人时，你最先做的事有什么不同？"
      }
    ],
    "tips": [
      [
        "比较同一个维度",
        "从第一份到第二份，I 从 63.3 分变为 78.3 分，相差 15 分。两份答卷来自不同的模拟作答，不能据此推断一个人前后发生了变化。"
      ],
      [
        "每次都和最高项比",
        "第三份的 C 和 D 相差 5 分。判断 C 是否一起解读，要看它离 D 有多远，即使 C 和 S 排在一起，也不用 S 作参照。"
      ]
    ],
    "review": "哪一种读法更贴近你的经历？",
    "prompt": "挑一个最让你意外的分数，找一次符合描述的经历，再找一次例外。比较当时的时间压力、分工和合作对象。",
    "context": "对照不同场合的表现",
    "groups": [
      "双项组合",
      "三项组合",
      "四项组合"
    ]
  },
  "zh-TW": {
    "hook": "先看分數，再看分差。",
    "intro": "以下是三份模擬答卷。前兩份只有 I 的分數不同，第三份的四項分數很接近。想看完整報告的呈現方式，可以開啟",
    "report": "DISC 報告樣本",
    "chart": "三份 DISC 答卷，三種讀法",
    "captions": [
      "單項突出",
      "兩項接近",
      "四項接近"
    ],
    "legend": "四項都以 0–100 分表示自評頻率。琥珀色虛線標出最高項 D，淺綠色柱代表和 D 一起解讀的向度。分數無法用來推算群體排名。",
    "threshold": "為什麼以 6.25 分為界？",
    "explain": "D 都是 83.3 分，為什麼第二份多了 I？",
    "reason": "第一份的 I 是 63.3 分，和 D 相差 20 分。第二份的 I 是 78.3 分，只差 5 分，落在距最高項 6.25 分以內的範圍。兩份答卷的 D、S、C 都沒變。第二份多了 I，代表這位填答者自評帶動討論的頻率較高。",
    "scoring": "看 15 題如何換算成一項分數",
    "scenes": [
      {
        "title": "D 單項突出，做決定就不聽意見嗎？",
        "observation": "第一份答卷裡，D 和 I 相差 20 分。",
        "key": "分差能反映提出行動方案和帶動討論的頻率，卻看不出一次決定聽取了多少意見。",
        "story": "例如，交付日期提前，負責人在會議上直接提議先交付核心功能。會前他已經分別問過工程師和客服，哪些調整會影響客戶。",
        "question": "上次你當場拍板前，已經聽過誰的意見？"
      },
      {
        "title": "D 和 I 都排在前面，開口問就代表聽進去了嗎？",
        "observation": "第二份答卷裡，D 和 I 只差 5 分。",
        "key": "提出方案和邀請回應可以接連發生。要看回饋是否影響決定，還得看後來改了什麼。",
        "story": "例如，你提議週五上線，接著問大家有什麼顧慮。客服提醒你週末沒人處理退款，於是你決定週一再開放付費功能。",
        "question": "哪一則回饋讓你改變了原來的安排？"
      },
      {
        "title": "四項只差 5 分，代表做什麼都一樣熟練嗎？",
        "observation": "第三份答卷中，最高的 D 是 70 分，最低的 C 是 65 分。",
        "key": "四類行為的自評頻率接近，單靠排序很難看出你在什麼場合更常用哪種做法。",
        "story": "例如，系統臨時出錯時，你先決定暫停上線。帶新人操作時，你放慢腳步，陪他逐項核對。分開回想兩次經驗，比替自己挑一個字母更有用。",
        "question": "遇到急事和帶新人時，你最先做的事有什麼不同？"
      }
    ],
    "tips": [
      [
        "比較同一個向度",
        "第一份的 I 是 63.3 分，第二份是 78.3 分，相差 15 分。兩份答卷來自不同的模擬作答，無法據此推論同一個人前後有何變化。"
      ],
      [
        "每次都和最高項比較",
        "第三份的 C 和 D 相差 5 分。判斷 C 是否一起解讀，要看它離 D 多遠，即使 C 和 S 排在一起，也不用 S 當基準。"
      ]
    ],
    "review": "哪種讀法更貼近你的經驗？",
    "prompt": "挑一個最讓你意外的分數，找一次符合描述的經驗，再找一次例外。比較當時的時間壓力、分工和合作對象。",
    "context": "比較不同場合的表現",
    "groups": [
      "雙項組合",
      "三項組合",
      "四項組合"
    ]
  },
  "en": {
    "hook": "Start with the scores, then compare the gaps.",
    "intro": "Only I changes between the first two simulated profiles. The third has four similar scores. To see how a full report presents the results, open the",
    "report": "sample DISC report",
    "chart": "Three DISC profiles, three ways to read them",
    "captions": [
      "One clear lead",
      "Two close scores",
      "Four close scores"
    ],
    "legend": "All four scores describe reported frequency on a 0–100 scale. The amber line marks D, the highest score in these examples. Light green bars show which dimensions are read alongside D. These are not population percentiles.",
    "threshold": "Why use a 6.25-point window?",
    "explain": "D is 83.3 in both profiles. Why does only the second include I?",
    "reason": "In the first example I is 63.3, a full 20 points below D. In the second, I is 78.3. That five-point gap puts I within 6.25 points of the top score. D, S and C stay the same. The second profile shows more frequent attempts to involve others in discussion.",
    "scoring": "See how 15 answers become one score",
    "scenes": [
      {
        "title": "Does a clear D lead mean ignoring advice?",
        "observation": "D leads I by 20 points in the first profile.",
        "key": "The gap tells you how often someone reports proposing action and drawing others in. It cannot tell you whose advice shaped a decision.",
        "story": "A deadline moves up. The lead opens the meeting by proposing a limited release. Before the meeting, she asked engineering and support which cuts would affect customers.",
        "question": "Whose views had you heard before you made your last quick decision?"
      },
      {
        "title": "Does inviting feedback mean acting on it?",
        "observation": "D and I are five points apart in the second profile.",
        "key": "You can suggest a plan and invite reactions in the same breath. What changed afterwards tells you whether the feedback mattered.",
        "story": "You suggest a Friday launch and ask about concerns. Support points out that nobody handles refunds on weekends. You move the paid feature to Monday.",
        "question": "Which comment changed your original plan?"
      },
      {
        "title": "Do four close scores mean equal skill?",
        "observation": "In the third profile, D is highest at 70 and C is lowest at 65.",
        "key": "Similar reported frequencies tell you little about which behavior comes first in a particular setting.",
        "story": "When the system fails you immediately pause the release. When training a colleague, you slow down and check each step together. Compare the two situations before choosing a single label.",
        "question": "How does your first move change between an emergency and a training session?"
      }
    ],
    "tips": [
      [
        "Compare the same dimension",
        "I is 63.3 in the first profile and 78.3 in the second. The 15-point difference compares separate examples. It does not track one person over time."
      ],
      [
        "Use the same reference",
        "In the third example C is five points below D. Compare C with D, the highest score, even though S sits closer to C in the ranking."
      ]
    ],
    "review": "Which reading fits your experience?",
    "prompt": "Choose a surprising score. Recall one occasion that fits the description and one that does not. Compare the deadlines, responsibilities and people involved.",
    "context": "Compare different settings",
    "groups": [
      "Pairs",
      "Trios",
      "All four"
    ]
  },
};
