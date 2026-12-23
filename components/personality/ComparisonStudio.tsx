"use client";
import Image from "next/image";
import { useState } from "react";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { getMbtiResultPortrait } from "@/lib/mbti/resultPortrait";
import {
  mbtiFunctionStacks,
  type MbtiLandingType,
} from "@/lib/mbti/landingTypeDynamics";
import { MBTI_GUIDE_TYPES } from "@/lib/personality/mbtiTypeGuide";
import { reportText } from "@/lib/personality/mbtiReportText";
import s from "./ReportCard.module.css";

const labels = {
  zh: [
    "演示数据",
    "精力来源",
    "获取信息",
    "做决定",
    "安排生活",
    "附加轴",
    "理论功能栈",
    "人格特征",
    "职业道路",
    "个人成长",
    "人际关系",
    "测测我的 MBTI",
    "偏好读分示例",
    "这里只演示读分方式，不代表个人测评结果。",
    "A/T 为扩展维度，四组偏好相同。",
    "自我确信型",
    "动荡型",
    "清晰度",
  ],
  "zh-TW": [
    "示範資料",
    "精力來源",
    "取得資訊",
    "做決定",
    "安排生活",
    "附加軸",
    "理論功能堆疊",
    "人格特質",
    "職涯探索",
    "個人成長",
    "人際關係",
    "測測我的 MBTI",
    "偏好讀分範例",
    "僅示範讀分方式，並非個人測驗結果。",
    "A/T 為延伸向度，四組偏好相同。",
    "自信型",
    "動盪型",
    "清晰度",
  ],
  en: [
    "Example scores",
    "Energy",
    "Information",
    "Decisions",
    "Lifestyle",
    "Identity",
    "Function stack",
    "Traits",
    "Careers",
    "Growth",
    "Relationships",
    "Take the MBTI test",
    "Reading the scores",
    "Illustrative scores only. Your own results may differ.",
    "A/T is an extra scale. The four preferences stay the same.",
    "Assertive",
    "Turbulent",
    "Gap",
  ],
};
const profileTestLinks: Partial<Record<DisplayLocale, Record<string, string>>> =
  {
    en: {
      INFP: "Wondering if you’re INFP? Take the free test",
      INFJ: "Could you be INFJ? Take the free test",
    },
    "zh-TW": {
      INFP: "想知道自己是不是 INFP？做免費性格測試",
      INFJ: "想知道自己是不是 INFJ？做免費人格測驗",
    },
  };
const axes = ["EI", "SN", "TF", "JP", "AT"];
function ReportCard({
  code,
  locale,
  index,
  pair,
}: {
  code: string;
  locale: DisplayLocale;
  index: number;
  pair: boolean;
}) {
  const [tab, setTab] = useState(0);
  const [axis, setAxis] = useState<number | null>(null);
  const [base, suffix] = code.split("-");
  const type = MBTI_GUIDE_TYPES.find((t) => t.code === base);
  const image = getMbtiResultPortrait(code);
  if (!type || !image) return null;
  const content = reportText(code, locale);
  const l = labels[locale];
  const scores = [70, 66, 68, pair && !suffix ? 52 : 62, 64];
  const link =
    locale === "en"
      ? "Read the " + code + " guide"
      : locale === "zh"
        ? "查看 " + code + " 完整解读"
        : "查看 " + code + " 完整解析";
  return (
    <article data-type-card={code} data-tone={type.group} className={s.card}>
      <div className={s.brand}>
        ✦ FermatMind <i />
        {l[0]} {pair && "0" + (index + 1)}
      </div>
      <div className={s.identity}>
        <div>
          <strong>{code}</strong>
          <h2>
            {type.nickname[locale]}
            {suffix && " · " + l[suffix === "A" ? 15 : 16]}
          </h2>
          <p>{pair && !suffix ? type.focus[locale] : content[0]}</p>
        </div>
        <div className={s.orbit}>
          <Image
            width={192}
            height={277}
            unoptimized
            priority
            alt=""
            src={image}
          />
        </div>
      </div>
      <div className={s.metrics}>
        {axes.slice(0, suffix ? 5 : 4).map((letters, i) => {
          const left = letters[0] === (i === 4 ? suffix : base[i]),
            v = left ? scores[i] : 100 - scores[i];
          const bar = (
            <>
              <span>{i === 4 ? "NERIS" : l[i + 1]}</span>
              <b>
                {letters[0]} {v}%
              </b>
              <progress max="100" value={v} aria-label={letters[0]} />
              <b>
                {100 - v}% {letters[1]}
              </b>
            </>
          );
          return pair ? (
            <div
              key={letters}
              className={s.row}
              data-left={left}
              data-axis={letters}
            >
              {bar}
            </div>
          ) : (
            <button
              type="button"
              key={letters}
              className={s.row}
              data-left={left}
              data-axis={letters}
              aria-pressed={axis === i}
              onClick={() => setAxis(axis === i ? null : i)}
            >
              {bar}
            </button>
          );
        })}
        <div className={s.stack} aria-live="polite">
          {axis === null ? l[6] : axes[axis] + " · " + l[17]}
          <b>
            {axis === null
              ? mbtiFunctionStacks[base as MbtiLandingType].join(" · ")
              : scores[axis] * 2 - 100}
          </b>
        </div>
      </div>
      {pair ? (
        <div className={s.note}>
          <b>{suffix ? "NERIS Identity" : l[12]}</b>
          <p>{l[suffix ? 14 : 13]}</p>
        </div>
      ) : (
        <>
          <div className={s.tabs}>
            {l.slice(7, 11).map((label, i) => (
              <button
                type="button"
                key={label}
                aria-pressed={i === tab}
                onClick={() => setTab(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <p className={s.excerpt} aria-live="polite">
            {content[tab + 1]}
          </p>
        </>
      )}
      <a
        href={
          pair
            ? "/" + locale + "/personality/" + code.toLowerCase()
            : "/" + locale + "/tests/mbti-personality-test-16-personality-types"
        }
      >
        {pair ? link : (profileTestLinks[locale]?.[code] ?? l[11])}
        <span aria-hidden>↗</span>
      </a>
    </article>
  );
}
export function ComparisonStudio({
  codes,
  locale,
}: {
  codes: string[];
  locale: DisplayLocale;
}) {
  return (
    <div className={codes.length === 2 ? s.pair : s.single}>
      {codes.map((code, index) => (
        <ReportCard
          key={code}
          code={code}
          index={index}
          locale={locale}
          pair={codes.length === 2}
        />
      ))}
    </div>
  );
}
