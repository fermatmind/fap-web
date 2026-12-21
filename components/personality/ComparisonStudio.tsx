"use client";
import {
  mbtiFunctionStacks,
  type MbtiLandingType,
} from "@/lib/mbti/landingTypeDynamics";
import Image from "next/image";
import { useState } from "react";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { MBTI_GUIDE_TYPES } from "@/lib/personality/mbtiTypeGuide";
import s from "./ReaderStudio.module.css";

const chapters = ["traits", "career", "growth", "relationships"];
const labels = {
  zh: ["人格特点", "职业道路", "个人成长", "人际关系"],
  "zh-TW": ["人格特質", "職涯探索", "個人成長", "人際關係"],
  en: ["Traits", "Careers", "Growth", "Relationships"],
};
export function ComparisonStudio({
  codes,
  locale,
}: {
  codes: string[];
  locale: DisplayLocale;
}) {
  const [tab, setTab] = useState(0);
  const [side, setSide] = useState(0);
  return (
    <div>
      <div className={s.pair}>
        {codes.map((code, i) => {
          const t = MBTI_GUIDE_TYPES.find((t) => t.code === code.slice(0, 4));
          if (!t) return null;
          return (
            <div className={s.card} key={code}>
              <a href={`/${locale}/personality/${code.toLowerCase()}`}>
                {code}
              </a>
              <strong>{t.nickname[locale]}</strong>
              <Image
                alt=""
                width={320}
                height={220}
                src={`/images/mbti/result-chapters/${t.code.toLowerCase()}/${chapters[tab]}.webp`}
                unoptimized
              />
              <div className="my-2 flex flex-wrap gap-1" aria-label={code}>
                {code.split("").map((letter, n) => (
                  <span
                    className={
                      codes[1 - i][n] === letter
                        ? "py-1"
                        : "rounded-md bg-slate-800 px-1 py-1 text-white"
                    }
                    key={n}
                  >
                    {letter}
                  </span>
                ))}
              </div>
              <small className="block pb-3">
                {mbtiFunctionStacks[t.code as MbtiLandingType].join(" · ")}
              </small>
              <button
                type="button"
                aria-pressed={side === i}
                onClick={() => setSide(i)}
                className="min-h-11 w-full rounded-xl bg-white font-semibold aria-pressed:bg-slate-800 aria-pressed:text-white"
              >
                {code} {side === i ? "✓" : "→"}
              </button>
            </div>
          );
        })}
      </div>
      <div className={s.controls}>
        {labels[locale].map((l, i) => (
          <button
            type="button"
            key={l}
            aria-pressed={tab === i}
            onClick={() => setTab(i)}
          >
            {l}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="text-base leading-7">
        <strong>{codes[side]} · </strong>
        {promptFor(codes[side], codes[1 - side], tab, locale)}
      </p>
    </div>
  );
}
function promptFor(
  code: string,
  other: string,
  tab: number,
  locale: DisplayLocale,
) {
  const t = MBTI_GUIDE_TYPES.find((t) => t.code === code.slice(0, 4));
  if (!tab && !code.includes("-")) return t?.focus[locale];
  const ask = (zh: string, tw: string, en: string) =>
    ({ zh, "zh-TW": tw, en })[locale];
  const suffix = code.endsWith("-A");
  if (code.includes("-"))
    return (
      suffix
        ? [
            ask(
              "你有把握时，会用什么证据复核？",
              "有把握時，你會用什麼證據再確認？",
              "When you feel confident, what evidence do you check?",
            ),
            ask(
              "方案已定，什么反馈会让你修改？",
              "方案已定，哪些回饋會讓你調整？",
              "What feedback would change your plan?",
            ),
            ask(
              "一次顺利之后，哪里仍值得练习？",
              "做得順利時，還有哪些地方值得練習？",
              "After a success, what could you still practice?",
            ),
            ask(
              "你觉得没问题时，怎样确认对方的想法？",
              "你覺得沒問題時，會怎麼確認對方的想法？",
              "When things seem fine, how do you check in?",
            ),
          ]
        : [
            ask(
              "反复怀疑时，有哪些事实值得再查？",
              "反覆懷疑時，有哪些事實值得再查？",
              "When doubt persists, what facts need checking?",
            ),
            ask(
              "收到修改意见时，怎样确定交付标准？",
              "收到修改意見時，如何確認交付標準？",
              "How do you define done after a revision request?",
            ),
            ask(
              "你怎样区分实践中的错误和对自己的苛责？",
              "怎麼分辨實作上的錯誤與過度自責？",
              "Was there a mistake, or are you judging yourself harshly?",
            ),
            ask(
              "在意一句回复时，你会怎样问清原意？",
              "在意一句回覆時，你會怎麼問清原意？",
              "When a reply worries you, how do you clarify it?",
            ),
          ]
    )[tab];
  if (tab === 2) return t?.pairNote[locale];
  // Hold the situation fixed and compare a preference that actually differs.
  const axis = (tab === 1 ? [3, 1, 2, 0] : [2, 0, 1, 3]).find(
    (i) => code[i] !== other[i],
  );
  if (axis === undefined) return t?.focus[locale];
  const questions: Record<string, string> =
    tab === 1
      ? {
          E: ask(
            "接到新任务，你想先和谁讨论初步想法？",
            "收到新任務，你想先和誰討論初步構想？",
            "Who would you talk the new assignment through with?",
          ),
          I: ask(
            "接到新任务，讨论前想先独自理清什么？",
            "收到新任務，討論前想先獨自釐清什麼？",
            "What would you think through alone before the kickoff?",
          ),
          S: ask(
            "接到新任务，你会先核对哪份样例？",
            "收到新任務，你會先核對哪一份範例？",
            "Which previous example would you check first?",
          ),
          N: ask(
            "接到新任务，你会先验证哪种可能性？",
            "收到新任務，你會先驗證哪種可能性？",
            "Which possibility would you test first?",
          ),
          T: ask(
            "接到新任务，你会怎样统一验收标准？",
            "收到新任務，你會如何統一驗收標準？",
            "Which common criteria would you set for the new work?",
          ),
          F: ask(
            "接到新任务，你想先了解谁的需要？",
            "收到新任務，你想先瞭解誰的需求？",
            "Whose needs would you clarify before you start?",
          ),
          J: ask(
            "接到新任务，你会先定哪些交付条件？",
            "接到新任務，會先確認哪些交付條件？",
            "Which deliverables would you define first?",
          ),
          P: ask(
            "接到新任务，你会先试哪些方案？",
            "接到新任務，會先試哪些方案？",
            "Which options would you try first?",
          ),
        }
      : {
          E: ask(
            "意见不同时，想先和对方聊清哪一点？",
            "意見不同時，想先跟對方談清楚哪一點？",
            "What would you talk through together first?",
          ),
          I: ask(
            "意见不同时，回复前想先想清什么？",
            "意見不同時，回應前想先想清楚什麼？",
            "What would you think over before replying?",
          ),
          S: ask(
            "意见不同时，你会先核对哪件具体的事？",
            "意見不同時，你會先確認哪件具體的事？",
            "Which incident would you check together?",
          ),
          N: ask(
            "意见不同时，还有哪些可能的解释？",
            "意見不同時，還有哪些可能的解釋？",
            "What other explanations could fit the disagreement?",
          ),
          T: ask(
            "意见不同时，双方认可哪些共同标准？",
            "意見不同時，雙方認同哪些共同標準？",
            "What criteria do you both accept?",
          ),
          F: ask(
            "意见不同时，谁的需要还没说出来？",
            "意見不同時，誰的需求還沒說出來？",
            "Whose needs have gone unspoken?",
          ),
          J: ask(
            "意见不同时，哪些小事可以先约定下来？",
            "意見不同時，有哪些小事可以先約定？",
            "What small agreement could you make now?",
          ),
          P: ask(
            "意见不同时，哪些选项可以留到下次谈？",
            "意見不同時，哪些選項能留到下次討論？",
            "What could you leave open until you talk again?",
          ),
        };
  return questions[code[axis]];
}
