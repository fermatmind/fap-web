"use client";
import studio from "./ReaderStudio.module.css";
import { useState } from "react";
import Image from "next/image";
import { MBTI_GUIDE_TYPES } from "@/lib/personality/mbtiTypeGuide";
import type { DisplayLocale } from "@/lib/i18n/locales";

export function TypePairPicker({
  locale,
  pairs,
}: {
  locale: DisplayLocale;
  pairs: string[][];
}) {
  const [selection, setSelection] = useState(["INTJ", "INTP"]);
  const link = pairs.find(
    ([a, b]) => selection.includes(a) && selection.includes(b) && a !== b,
  );
  const compare =
    locale === "en" ? "Compare" : locale === "zh" ? "对比" : "比較";
  return (
    <div className="min-w-0 text-center">
      <div className={studio.pair}>
        {selection.map((code, i) => {
          const type = MBTI_GUIDE_TYPES.find((t) => t.code === code)!;
          return (
            <div
              key={i}
              className={studio.card}
            >
              <select
                aria-label={compare + " " + (i + 1)}
                className="min-h-11 w-full rounded-xl border border-indigo-200 bg-indigo-50 px-2 font-bold text-indigo-950"
                value={code}
                onChange={(e) =>
                  setSelection(
                    selection.map((v, j) => (i === j ? e.target.value : v)),
                  )
                }
              >
                {MBTI_GUIDE_TYPES.map((t) => (
                  <option
                    key={t.code}
                    value={t.code}
                    disabled={selection[1 - i] === t.code}
                  >
                    {t.code} · {t.nickname[locale]}
                  </option>
                ))}
              </select>
              <Image
                className="mx-auto h-32 w-full object-contain"
                width={144}
                height={144}
                src={
                  "/images/mbti/result-portraits/" +
                  code.toLowerCase() +
                  ".webp"
                }
                alt=""
              />
              <div className="my-2 flex flex-wrap gap-1">{code.split("").map((c,j)=><span key={c} className={selection[1-i][j]!==c?"rounded-md bg-slate-800 px-2 py-1 text-white":"px-1 py-1"}>{c}</span>)}</div>
              <p className="text-sm leading-6 text-slate-700">
                {type.focus[locale]}
              </p>
            </div>
          );
        })}
      </div>
      <a
        href={link?.[2] || "#type-directory"}
        className="mt-4 inline-flex min-h-11 items-center font-semibold text-indigo-800"
      >
        {link
          ? compare + " " + selection.join(" / ")
          : locale === "en"
            ? "All types"
            : locale === "zh"
              ? "全部类型"
              : "全部類型"}{" "}
        →
      </a>
    </div>
  );
}
