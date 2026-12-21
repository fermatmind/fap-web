"use client";
import {useState} from "react";
import Image from "next/image";
import studio from "./ReaderStudio.module.css";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { DisplayLocale } from "@/lib/i18n/locales";
import {
  MBTI_GUIDE_GROUPS,
  MBTI_GUIDE_TYPES,
  type MbtiGuideGroupKey,
} from "@/lib/personality/mbtiTypeGuide";

const GROUP_LABELS: Record<MbtiGuideGroupKey, Record<DisplayLocale, string>> = {
  NT: { en: "Analysts", zh: "分析家", "zh-TW": "分析家" },
  NF: { en: "Diplomats", zh: "外交家", "zh-TW": "外交家" },
  SJ: { en: "Sentinels", zh: "守护者", "zh-TW": "守護者" },
  SP: { en: "Explorers", zh: "探索者", "zh-TW": "探索者" },
};

type GuideCopy = {
  quickHeading: string;
  quickIntro: string;
  groupJump: string;
  profileLink: (typeCode: string) => string;
  actionsHeading: string;
  actionsIntro: string;
  knowTitle: string;
  knowBody: string;
  knowMeaning: string;
  knowRoutes: string;
  knowDirectory: string;
  doTitle: string;
  doBody: string;
  mbtiCta: string;
  cognitiveLead: string;
  cognitiveCta: string;
  boundary: string;
};

const COPY: Record<DisplayLocale, GuideCopy> = {
  en: {
    quickHeading: "Explore all 16 personality types",
    quickIntro: "Pick two profiles that feel familiar. Compare how you approach the same decision when you have room to choose. J/P concerns structure and flexibility. T/F concerns how you weigh consistent criteria and personal values. Either type can make the same choice.",
    groupJump: "Jump by type group",
    profileLink: (typeCode) => `Open the ${typeCode} profile`,
    actionsHeading: "Still deciding between two types?",
    actionsIntro: "Start with the letters that differ. If you are weighing INTJ and INTP, for example, look at how you handle open decisions when there is no deadline.",
    knowTitle: "Compare the profiles",
    knowBody: "Read about each preference pair or go straight to a profile for examples. You can browse the full guide without taking a test.",
    knowMeaning: "How the four preference pairs combine",
    knowRoutes: "Choose a page by question",
    knowDirectory: "Back to the full 16-type directory",
    doTitle: "Explore your preferences",
    doBody: "The MBTI test groups your answers into four preference pairs. The separate 64-item questionnaire asks how often you use eight cognitive processes.",
    mbtiCta: "Go to the free MBTI test",
    cognitiveLead: "Want to compare eight cognitive functions?",
    cognitiveCta: "Open the 64-item cognitive functions test",
    boundary: "Neither questionnaire can confirm the other’s result. Use the descriptions for reflection. They cannot establish ability, job fit or compatibility.",
  },
  zh: {
    quickHeading: "16 型人格速查",
    quickIntro: "选两个你觉得都像自己的类型，回想一次能自主决定的经历。即使最后做法一样，你当时优先考虑的是什么？J/P 关注计划与弹性，T/F 关注做决定时如何权衡一致的标准和个人价值。",
    groupJump: "按类型组跳转",
    profileLink: (typeCode) => `查看 ${typeCode} 基础人格`,
    actionsHeading: "两个类型都像你？",
    actionsIntro: "先看不同的字母。比如比较 INTJ 和 INTP，可以想想没有截止日期时，你习惯什么时候定下方案。",
    knowTitle: "对照类型说明",
    knowBody: "可以先了解四组偏好，也可以直接打开类型页看具体例子。阅读图鉴无需先做测试。",
    knowMeaning: "重读四组偏好怎样组合",
    knowRoutes: "按问题选择阅读页面",
    knowDirectory: "回到完整 16 型目录",
    doTitle: "了解自己的偏好",
    doBody: "MBTI 测试从四组偏好解读你的回答。荣格八维测试另用 64 道题，了解你自评使用八种认知功能的频率。",
    mbtiCta: "去做免费 MBTI 测试",
    cognitiveLead: "想区分八种认知功能？",
    cognitiveCta: "了解 64 题荣格八维测试",
    boundary: "两份自评结果不能相互验证。类型可供自我观察，不能用来判定能力、岗位适配或关系走向。",
  },
  "zh-TW": {
    quickHeading: "16 型人格速查",
    quickIntro: "挑兩個你覺得都像自己的類型，回想一次能自己做主的經驗。即使做法一樣，你當時最在意的是什麼？J/P 關注計畫與彈性，T/F 關注決定時如何權衡一致的標準與個人價值。",
    groupJump: "按類型組跳轉",
    profileLink: (typeCode) => `查看 ${typeCode} 基礎人格`,
    actionsHeading: "兩個類型都像你嗎？",
    actionsIntro: "先找出不同的字母。以 INTJ 和 INTP 為例，沒有期限壓力時，你通常會在什麼時候敲定計畫？",
    knowTitle: "對照類型說明",
    knowBody: "可以先認識四組偏好，或直接點進類型頁看例子。查閱圖鑑前不必先做測驗。",
    knowMeaning: "重讀四組偏好怎麼組合",
    knowRoutes: "按問題選擇閱讀頁面",
    knowDirectory: "回到完整 16 型目錄",
    doTitle: "探索自己的偏好",
    doBody: "MBTI 測驗從四組偏好解讀你的回答。榮格八維測驗則透過 64 道題，讓你回顧自己使用八種認知功能的頻率。",
    mbtiCta: "前往免費 MBTI 測驗",
    cognitiveLead: "想區分八種認知功能？",
    cognitiveCta: "了解 64 題榮格八維測驗",
    boundary: "兩份自評結果無法互相驗證。類型可供自我觀察，無法判定能力、工作適配度或感情走向。",
  },
};

export function MbtiHubTypeGuide({
  locale,
  mbtiTestHref,
}: {
  locale: DisplayLocale;
  mbtiTestHref: string;
}) {
  const copy = COPY[locale];
  const [filter,setFilter]=useState("");
  const cognitiveTestHref = `/${locale}/tests/jung-cognitive-functions-test`;
  const profileHref = (typeCode: string) => `/${locale}/personality/${typeCode.toLowerCase()}`;

  return (
    <>
      <section
        id="type-quick-guide"
        data-testid="personality-hub-type-quick-guide"
        className="rounded-[1.75rem] border border-[#e7e3ec] bg-white px-5 py-7 shadow-[0_18px_70px_rgba(38,28,54,0.06)] md:px-8"
      >
        <div className="space-y-3">
          <h2 className="m-0 text-2xl font-semibold tracking-normal text-[#17112f]">{copy.quickHeading}</h2>
          <p className="m-0 max-w-3xl text-sm leading-7 text-[#586271]">{copy.quickIntro}</p>
        </div>
        <nav aria-label={copy.groupJump} className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#6d7480]">{copy.groupJump}</span>
          {MBTI_GUIDE_GROUPS.map((group) => (
            <a
              key={group}
              href={`#${group.toLowerCase()}`}
              className="inline-flex min-h-11 items-center rounded-full border border-[#ded7e8] bg-[#fbfafc] px-3 py-2 text-xs font-semibold text-[#5f447e] underline-offset-4 hover:underline"
            >
              {group} · {GROUP_LABELS[group][locale]}
            </a>
          ))}
        </nav>
        <div className={studio.controls}>{["",...MBTI_GUIDE_GROUPS].map(g=><button type="button" key={g} aria-pressed={filter===g} onClick={()=>setFilter(g)}>{g||{zh:"全部","zh-TW":"全部",en:"All"}[locale]}</button>)}</div>
        <ul className="mt-6 grid list-none gap-3 p-0 sm:grid-cols-2 xl:grid-cols-4">
          {MBTI_GUIDE_TYPES.map((type) => (
            <li
              key={type.code} hidden={!!filter&&filter!==type.group}
              className="flex h-full flex-col rounded-xl border border-[#e6e4ea] bg-[#fbfafc] p-4"
              data-testid={`personality-quick-type-${type.code}`}
            >
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.12em] text-[#76598d]">
                {type.group} · {GROUP_LABELS[type.group][locale]}
              </p>
              <Image width={144} height={144} unoptimized className="mx-auto h-32 object-contain" alt="" src={`/images/mbti/result-portraits/${type.code.toLowerCase()}.webp`}/>
              <h3 className="mb-0 mt-1 text-lg font-semibold text-[#17112f]">
                {type.code} · {type.nickname[locale]}
              </h3>
              <div className="flex flex-1 flex-col">
                <p className="mb-0 mt-2 text-sm leading-6 text-[#586271]">{type.focus[locale]}</p>
                <p className="mb-0 mt-2 text-xs leading-5 text-[#6d7480]">{type.pairNote[locale]}</p>
              </div>
              <Link
                href={profileHref(type.code)}
                prefetch={false}
                className="mt-3 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-[#5f447e] underline underline-offset-4 hover:text-[#3f2d5a]"
              >
                {copy.profileLink(type.code)}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="how-to-read-type"
        data-testid="personality-hub-reading-guide"
        className="rounded-[1.75rem] border border-[#e7e3ec] bg-white px-5 py-7 shadow-[0_18px_70px_rgba(38,28,54,0.06)] md:px-8"
      >
        <div className="space-y-3">
          <h2 className="m-0 text-2xl font-semibold tracking-normal text-[#17112f]">{copy.actionsHeading}</h2>
          <p className="m-0 max-w-3xl text-sm leading-7 text-[#586271]">{copy.actionsIntro}</p>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[#d7e3f0] bg-[#eef5fd] p-5">
            <h3 className="m-0 text-base font-semibold text-[#1d3a5c]">{copy.knowTitle}</h3>
            <p className="mb-0 mt-2 text-sm leading-7 text-[#3b556f]">{copy.knowBody}</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
              <a href="#meaning" className="inline-flex min-h-11 items-center text-[#315d96] underline underline-offset-4">
                {copy.knowMeaning}
              </a>
              <a href="#growth_edges" className="inline-flex min-h-11 items-center text-[#315d96] underline underline-offset-4">
                {copy.knowRoutes}
              </a>
              <a href="#type-directory" className="inline-flex min-h-11 items-center text-[#315d96] underline underline-offset-4">
                {copy.knowDirectory}
              </a>
            </div>
          </div>
          <div className="rounded-xl border border-[#ded7e8] bg-[#faf6fd] p-5">
            <h3 className="m-0 text-base font-semibold text-[#17112f]">{copy.doTitle}</h3>
            <p className="mb-0 mt-2 text-sm leading-7 text-[#586271]">{copy.doBody}</p>
            <div className="mt-3 flex flex-col gap-3">
              <Link
                href={mbtiTestHref}
                className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[#5f447e] px-5 py-2 text-sm font-semibold text-white hover:bg-[#4f376d]"
              >
                {copy.mbtiCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <div className="text-sm leading-7">
                <span className="text-[#586271]">{copy.cognitiveLead} </span>
                <Link
                  href={cognitiveTestHref}
                  className="inline-flex min-h-11 items-center font-semibold text-[#5f447e] underline underline-offset-4 hover:text-[#3f2d5a]"
                >
                  {copy.cognitiveCta}
                </Link>
              </div>
            </div>
          </div>
        </div>
        <p className="mb-0 mt-4 text-xs leading-6 text-[#6d7480]">{copy.boundary}</p>
      </section>
    </>
  );
}
