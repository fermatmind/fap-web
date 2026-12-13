"use client";

import { useState } from "react";
import { samples } from "@/components/disc60/samples";
import type { DisplayLocale } from "@/lib/i18n/locales";
import model from "../big5.module.css";
import s from "./disc-measurement.module.css";

const axes = ["D", "I", "S", "C"] as const;
const groups = [1, 2, 3, 4].map(n => Object.values(samples).filter(p => p.interpretation_leaders.length === n));
const labels = {
  zh: ["选择一份模拟答卷", "四维分数", "与最高项的分差", "最高项", "一起解读", "其他维度", "解读组合", "各项独立计分，范围 0–100。", "深绿色标出距最高项 6.25 分以内的维度。", "分差按未四舍五入的分数计算，图中保留一位小数。"],
  "zh-TW": ["選擇一份模擬答卷", "四項分數", "與最高項的分差", "最高項", "一起解讀", "其他向度", "解讀組合", "各項獨立計分，範圍 0–100。", "深綠色標出距最高項 6.25 分以內的向度。", "分差以未四捨五入的分數計算，圖中保留一位小數。"],
  en: ["Choose a sample", "Four scores", "Gap from the top", "Highest", "Read together", "Other scores", "Combined reading", "Each score ranges from 0 to 100.", "Green marks scores within 6.25 points of the top.", "Gaps use unrounded scores. Values are displayed to one decimal place."],
};

export function DiscCombinationMap({ locale }: { locale: DisplayLocale }) {
  const [profile, select] = useState<(typeof samples)[keyof typeof samples]>(samples["tied-d-c"]);
  const [choose, scores, gaps, top, included, other, reading, range, rule, rounding] = labels[locale];
  const { scores_100: values, interpretation_leaders: leaders } = profile;
  const max = Math.max(...Object.values(values));
  return <figure className={model.modelMap + " " + s.map} data-flagship-chart="disc-combinations">
    <ol>
      <li>
        <h4>{choose}</h4>
        <div className={s.options} role="group" aria-label={choose}>
          {groups.map(group => <div key={group[0].profile_id}>
            {group.map(item => <button key={item.profile_id} type="button"
              aria-pressed={profile.profile_id === item.profile_id} onClick={() => select(item)}>
              {item.interpretation_leaders.join(" / ")}
            </button>)}
          </div>)}
        </div>
      </li>
      <li>
        <h4>{scores}</h4>
        {axes.map(axis => <span key={axis} className={s.score}>
          {axis}
          <svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
            <rect y="3" width="100" height="6" rx="2" fill="#e5eee8"/>
            <rect y="3" width={values[axis]} height="6" rx="2" fill={values[axis] === max ? "#b9751c" : leaders.includes(axis) ? "#195444" : "#80988f"}/>
            <path d="M25 3v6 M50 3v6 M75 3v6" stroke="#fff" strokeWidth=".7"/>
          </svg>
          {values[axis].toFixed(1)}
        </span>)}
        <small>{range}</small>
      </li>
      <li>
        <h4>{gaps}</h4>
        {axes.map(axis => <span key={axis} data-selected={leaders.includes(axis)} className={s.gap}>
          {axis}<em>{values[axis] === max ? top : leaders.includes(axis) ? included : other}</em>
          {(max-values[axis]).toFixed(1)}
        </span>)}
        <small>{rule}</small>
      </li>
    </ol>
    <figcaption aria-live="polite" aria-atomic="true">{reading} · {leaders.join(" / ")}　{leaders.map(axis =>
      axis + " " + values[axis as keyof typeof values].toFixed(1)).join(" · ")}<small>{rounding}</small></figcaption>
  </figure>;
}
