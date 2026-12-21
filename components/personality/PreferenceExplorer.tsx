"use client";
import { useState } from "react";
import Image from "next/image";
import type { DisplayLocale } from "@/lib/i18n/locales";
import s from "./ReaderStudio.module.css";
const examples = [
  {
    axis: 3,
    label: "周末旅行",
    question: "周五晚上，朋友约你周末出游。你会先想什么？",
    thoughts: [
      "「先把车票和住处订好，剩下的路上慢慢想。」",
      "「明天看天气再挑路线吧，我还想多留几个选择。」",
    ],
  },
  {
    axis: 3,
    label: "项目方案",
    question: "三个方案都能做，离交稿还有一周。现在拍板吗？",
    thoughts: [
      "「我想今天定一个方向，好把接下来的分工排好。」",
      "「我想再试试把两个方案合起来，说不定更合适。」",
    ],
  },
  {
    axis: 3,
    label: "个人计划",
    question: "打算记录家人的故事，第一篇从哪里写起？",
    thoughts: [
      "「我想先列好每章的主题，再约家里人聊。」",
      "「我想先听听外婆的故事，聊完再看接着写谁。」",
    ],
  },
  {
    axis: 3,
    label: "朋友聚会",
    question: "朋友们周末都有空，聚会流程要提前定好吗？",
    thoughts: [
      "「先把吃饭和玩游戏的时间定下来，大家都好安排。」",
      "「先约好在哪儿碰头，等人齐了看看大家想玩什么。」",
    ],
  },
  {
    axis: 2,
    label: "申请破例",
    question: "同学家里有急事，错过了报名截止时间。能补报吗？",
    thoughts: [
      "「我想先看看以前怎么处理，遇到相同情况都该有这个机会。」",
      "「我想先听听他遇到了什么困难，看看怎么帮他赶上。」",
    ],
  },
  {
    axis: 2,
    label: "团队分工",
    question: "同事临时请假，剩下的工作怎么分？",
    thoughts: [
      "「先算一下每个人手上的工作量，尽量让总工时接近。」",
      "「先问问大家今晚有什么安排，别让已经有约的人为难。」",
    ],
  },
  {
    axis: 2,
    label: "修理旧物",
    question: "旧相机换个外壳更耐用，却会丢掉原来的刻字。怎么选？",
    thoughts: [
      "「我想先比较两种修法能用多久，再决定值不值得换。」",
      "「我想先问问主人，那行刻字对他有什么特别的意义。」",
    ],
  },
  {
    axis: 2,
    label: "临时换场地",
    question: "活动当天突然下雨，临时换到哪里好？",
    thoughts: [
      "「先把几个场地的价格、容量和路程摆在一起比一比。」",
      "「先看看换地方会让谁来不了，尤其是已经上路的朋友。」",
    ],
  },
  {
    axis: 0,
    label: "新项目",
    question: "刚接到一个没做过的项目，你习惯怎么理清思路？",
    thoughts: [
      "「找同事聊几分钟，边说边听他们追问，思路就清楚了。」",
      "「我想先自己写个提纲，想通几个关键点再找大家聊。」",
    ],
  },
  {
    axis: 0,
    label: "看完电影",
    question: "电影散场了，朋友问你觉得结局怎么样。",
    thoughts: [
      "「我也没想好，咱们边走边聊，听你一说我就有想法了。」",
      "「让我先回味一下最后那幕，等我想清楚了再跟你说。」",
    ],
  },
  {
    axis: 1,
    label: "看摄影展",
    question: "一组街景照片里，你最先注意到什么？",
    thoughts: [
      "「我看见路面上有一片红色的倒影，像刚下过雨。」",
      "「这几张照片里都有人在等车，会不会讲的是告别？」",
    ],
  },
  {
    axis: 1,
    label: "接手新店",
    question: "接手一家咖啡店，发现下午客人很少。你会从哪里入手？",
    thoughts: [
      "「先翻翻这几周的订单，看看具体从几点开始人变少。」",
      "「我在想，附近办公楼改了作息，会不会连带改变了下午的客流？」",
    ],
  },
];
const translations = {
  en: [
    [
      "Weekend trip",
      "A friend suggests a trip on Friday night. What comes first?",
      "Book the train and a room now.",
      "Check the weather tomorrow and choose a route.",
    ],
    [
      "Project",
      "Three plans look workable. You have a week.",
      "Pick one so we can divide the work.",
      "Try combining two ideas first.",
    ],
    [
      "Time off",
      "You have a day to yourself. How do you use it?",
      "Decide what to finish before lunch.",
      "Leave room to follow an idea.",
    ],
    [
      "Dinner",
      "Friends are free this weekend. What do you arrange?",
      "Set times for dinner and games.",
      "Meet up and see how we feel.",
    ],
    [
      "Exception",
      "A family emergency made a classmate miss a deadline.",
      "What rule would apply equally to everyone?",
      "What happened and what support would help?",
    ],
    [
      "Teamwork",
      "A colleague calls in sick. How do you split the work?",
      "Compare hours already assigned.",
      "Ask who has commitments tonight.",
    ],
    [
      "Repair",
      "A new case would erase an engraving on a camera.",
      "Compare how long each repair will last.",
      "Ask what the engraving means to the owner.",
    ],
    [
      "Change of venue",
      "Rain forces a last-minute move.",
      "Compare cost, space and travel times.",
      "Check who might struggle to get there.",
    ],
    [
      "New project",
      "How would you approach an unfamiliar task?",
      "Talk it through with a colleague.",
      "Sketch out my thoughts on my own.",
    ],
    [
      "Film",
      "A friend asks what you thought of the ending.",
      "Let’s talk it over on the walk home.",
      "Give me a moment to take it in.",
    ],
    [
      "Photo exhibition",
      "What draws your eye in a street scene?",
      "The red reflection on the wet road.",
      "Everyone seems to be waiting for someone.",
    ],
    [
      "Coffee shop",
      "The café is quiet in the afternoon. Where do you start?",
      "Look at orders by hour.",
      "Explore whether work patterns nearby changed.",
    ],
  ],
  "zh-TW": [
    [
      "週末旅行",
      "週五晚上朋友約你出遊，你先想到什麼？",
      "先訂車票和住宿。",
      "明早看天氣再挑路線。",
    ],
    [
      "專案",
      "三個提案都可行，還有一週才交件。",
      "今天先定方向，方便分工。",
      "想再試試把兩個構想合在一起。",
    ],
    [
      "個人計畫",
      "難得放一天假，你想怎麼過？",
      "先決定午餐前要做完什麼。",
      "先留點時間，看看當天想做什麼。",
    ],
    [
      "朋友聚會",
      "週末聚會要先排好流程嗎？",
      "先約好吃飯和玩遊戲的時間。",
      "先約碰面地點，到了再說。",
    ],
    [
      "申請通融",
      "同學因家裡有急事錯過報名期限。",
      "遇到相同狀況的人都能補報嗎？",
      "先聽聽他的情況和需要。",
    ],
    [
      "團隊分工",
      "同事臨時請假，工作怎麼分？",
      "先比較大家手上的工作量。",
      "先問大家今晚有沒有其他安排。",
    ],
    [
      "修理舊物",
      "換相機外殼會失去原來的刻字。",
      "兩種修法各能用多久？",
      "刻字對主人有什麼意義？",
    ],
    [
      "臨時換場地",
      "活動當天下雨，要改去哪裡？",
      "比較租金、容納人數和交通。",
      "看看換地點會讓誰趕不上。",
    ],
    [
      "新專案",
      "剛接觸陌生任務，怎麼釐清想法？",
      "找同事聊聊，邊說邊想。",
      "自己先列個大綱。",
    ],
    [
      "看完電影",
      "朋友問你覺得結局如何。",
      "回家路上一起聊聊吧。",
      "讓我先回味一下。",
    ],
    [
      "攝影展",
      "看到街景照片，你先注意到什麼？",
      "濕漉漉的路面映著紅光。",
      "大家好像都在等人。",
    ],
    [
      "接手新店",
      "咖啡店下午生意冷清，從哪裡查起？",
      "看最近幾週的訂單時段。",
      "附近辦公室的作息改了嗎？",
    ],
  ],
};
const axes = ["EI", "SN", "TF", "JP"];
export function PreferenceExplorer({
  locale,
  pairs,
}: {
  locale: DisplayLocale;
  pairs: string[][];
}) {
  const [code, setCode] = useState("INTJ"),
    [axis, setAxis] = useState(3),
    [index, setIndex] = useState(0);
  const entries = examples
    .map((v, i) => ({
      axis: v.axis,
      words:
        locale === "zh"
          ? [v.label, v.question, ...v.thoughts]
          : translations[locale][i],
    }))
    .filter((v) => v.axis === axis);
  const words = entries[index].words;
  const types = axes[axis]
    .split("")
    .map((x) => code.slice(0, axis) + x + code.slice(axis + 1));
  const href = pairs.find(
    ([a, b]) => types.includes(a) && types.includes(b) && a !== b,
  )?.[2];
  return (
    <section id="axes" className={s.panel}>
      <h2 className="text-2xl font-bold">
        {
          {
            zh: "换一个字母，同一件事会怎么想？",
            "zh-TW": "換一個字母，同一件事會怎麼想？",
            en: "Change one letter, compare two perspectives",
          }[locale]
        }
      </h2>
      <div className={s.controls}>
        {axes.map((x, i) => (
          <select
            key={x}
            aria-label={x}
            value={code[i]}
            onChange={(e) => {
              setCode(code.slice(0, i) + e.target.value + code.slice(i + 1));
              setAxis(i);
              setIndex(0);
            }}
          >
            {x.split("").map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        ))}
        <a
          className="self-center underline"
          href={`/${locale}/personality/${code.toLowerCase()}`}
        >
          {code} →
        </a>
      </div>
      <div className={s.controls}>
        {axes.map((x, i) => (
          <button
            key={x}
            type="button"
            aria-pressed={i === axis}
            onClick={() => {
              setAxis(i);
              setIndex(0);
            }}
          >
            {x.split("").join(" / ")}
          </button>
        ))}
      </div>
      <div className={s.controls}>
        {entries.map(({ words: w }, i) => (
          <button
            key={w[0]}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {w[0]}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <p className="my-4 font-bold">{words[1]}</p>
        <div className={s.pair}>
          {types.map((c, i) => (
            <div className={s.card} key={c}>
              <Image
                width={144}
                height={160}
                unoptimized
                alt=""
                src={`/images/mbti/result-portraits/${c.toLowerCase()}.webp`}
              />
              <strong>{c}</strong>
              <p>{words[i + 2]}</p>
            </div>
          ))}
        </div>
        {href && (
          <a className="inline-block py-4 font-bold underline" href={href}>
            {types.join(" vs ")} →
          </a>
        )}
      </div>
      <p>
        {
          {
            zh: "场景仅作示例，单次选择不能确定人格类型。",
            "zh-TW": "情境只供參考，無法從一次選擇判斷人格類型。",
            en: "These examples illustrate preferences. One choice cannot determine your type.",
          }[locale]
        }
      </p>
    </section>
  );
}
