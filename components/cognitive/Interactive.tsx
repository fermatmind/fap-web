"use client";
import { useState } from "react";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { pick, CognitiveProfile } from "./Profile";
import sample from "./sample.json";
import s from "./profile.module.css";

export function ReportPreview({
  locale,
  standalone = false,
}: {
  locale: DisplayLocale;
  standalone?: boolean;
}) {
  const [mobile, change] = useState(false),
    t = pick(locale);
  return (
    <>
      <div className={s.switch}>
        {[
          t("Desktop", "桌面版", "電腦版"),
          t("Mobile", "手机版", "手機版"),
        ].map((label, j) => (
          <button
            type="button"
            key={label}
            aria-pressed={mobile === !!j}
            onClick={() => change(!!j)}
          >
            {label}
          </button>
        ))}
      </div>
      <div
        className={standalone ? s.standalone : s.frame}
        data-mobile={mobile}
        tabIndex={0}
      >
        <CognitiveProfile
          locale={locale}
          value={sample}
          mode="sample"
          embedded={!standalone}
        />
      </div>
    </>
  );
}
export function TryScore({ locale }: { locale: DisplayLocale }) {
  const t = pick(locale),
    [n, set] = useState(24);
  return (
    <div className={s.cell}>
      <label>
        {t("Eight answers · raw total", "八题原始分", "八題原始分")} <b>{n}</b>
        <input
          className="my-4 block w-full accent-teal-700"
          type="range"
          min="8"
          max="40"
          value={n}
          onChange={(e) => set(Number(e.target.value))}
        />
        <span className="flex justify-between text-sm">
          <span>8</span>
          <span>24 · {t("midpoint", "中点", "中點")}</span>
          <span>40</span>
        </span>
      </label>
      <strong aria-live="polite">
        ({n} − 8) ÷ 32 × 100 = {(n - 8) * 3.125}
      </strong>
    </div>
  );
}
