"use client";
import { useState } from "react";
import Image from "next/image";
import { MBTI_GUIDE_TYPES as types } from "@/lib/personality/mbtiTypeGuide";
import { getMbtiResultPortrait } from "@/lib/mbti/resultPortrait";
import type { DisplayLocale } from "@/lib/i18n/locales";
import gallery from "@/lib/personality/mbtiGalleryCopy.json";
import s from "./MbtiGallery.module.css";

export function TypePairPicker({
  locale,
  pairs,
  withIndex = false,
}: {
  locale: DisplayLocale;
  pairs: string[][];
  withIndex?: boolean;
}) {
  const [selection, setSelection] = useState(["INTJ", "INTP"]);
  const [left, right] = selection;
  const copy = gallery[locale];
  const t = (zh: string, tw: string, en: string) =>
    locale === "en" ? en : locale === "zh-TW" ? tw : zh;
  const target = pairs.find(
    ([a, b]) => selection.includes(a) && selection.includes(b) && a !== b,
  );
  const diff = copy.axes
    .filter((_, i) => left[i] !== right[i])
    .map((axis) => axis.split("").join(" / "))
    .join(" · ");
  const terms: Record<string, string[]> = copy.terms;
  const cell = (letter: string) => (
    <td>
      <b>
        {letter} {terms[letter][0]}
      </b>
      <span>{terms[letter][1]}</span>
    </td>
  );
  return (
    <div className={s.compare} id="axes">
      <div id="similar-types">
        <h2>{t("对比两种人格", "對比兩種人格", "Compare two types")}</h2>
        <p aria-live="polite">
          {left} {t("与", "與", "and")} {right}{" "}
          {t("的不同偏好", "的不同偏好", "differ on")} · {diff}
        </p>
        <div className={s.actors}>
          {selection.map((code, i) => (
            <div key={i}>
              <Image
                unoptimized
                src={getMbtiResultPortrait(code)!}
                width={168}
                height={200}
                alt=""
              />
              <select
                aria-label={
                  t("选择类型", "選擇類型", "Select type") + " " + (i + 1)
                }
                value={code}
                onChange={(e) =>
                  setSelection(
                    selection.map((v, j) => (i === j ? e.target.value : v)),
                  )
                }
              >
                {types.map((x) => (
                  <option
                    key={x.code}
                    disabled={selection[1 - i] === x.code}
                    value={x.code}
                  >
                    {x.code} {x.nickname[locale]}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
        <table aria-label={left + " vs " + right}>
          <tbody>
            {copy.labels.map((label, i) => (
              <tr key={label} data-different={left[i] !== right[i]}>
                {cell(left[i])}
                <th scope="row">{label}</th>
                {cell(right[i])}
              </tr>
            ))}
          </tbody>
        </table>
        {target && (
          <a className={s.primary} href={target[2]}>
            {t("查看完整对比", "查看完整對比", "See full comparison")} →
          </a>
        )}
      </div>
      {withIndex && (
        <>
          <div className={s.suffix}>
            <strong>{t("A/T 怎么读？", "A/T 怎麼讀？", "What is A/T?")}</strong>
            <p>
              {copy.suffix}{" "}
              <a href="https://www.16personalities.com/articles/our-theory">
                16Personalities ↗
              </a>
            </p>
          </div>
          <details open id="browse">
            <summary>
              {t("全部对比索引", "全部對比索引", "All comparisons")}
            </summary>
            <p>
              {t(
                "选一个类型，再选想对比的对象。",
                "選一個類型，再選想對比的對象。",
                "Choose a type, then select a comparison.",
              )}
            </p>
            <div className={s.index}>
              <div className={s.keys}>
                {types.map(({ code, group }) => (
                  <button
                    key={code}
                    data-group={group}
                    type="button"
                    aria-pressed={code === left}
                    onClick={() =>
                      setSelection([code, code === right ? left : right])
                    }
                  >
                    {code}
                  </button>
                ))}
              </div>
              <div>
                <h3>
                  {left} ·{" "}
                  {types.find((x) => x.code === left)?.nickname[locale]}
                </h3>
                <div className={s.links}>
                  {pairs
                    .filter(([a, b]) => a === left || b === left)
                    .map(([a, b, href]) => (
                      <a
                        key={href}
                        href={href}
                        aria-current={target?.[2] === href ? "true" : undefined}
                      >
                        {a} × {b}
                      </a>
                    ))}
                </div>
              </div>
            </div>
          </details>
        </>
      )}
    </div>
  );
}
