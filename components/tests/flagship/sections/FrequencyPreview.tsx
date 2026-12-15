"use client";
import { useState } from "react";
import { pick, processCopy } from "@/components/cognitive/process";
import type { DisplayLocale } from "@/lib/i18n/locales";
import s from "./frequency.module.css";
type Key = keyof typeof processCopy;
export function FrequencyPreview({
  locale,
  scores,
}: {
  locale: DisplayLocale;
  scores: Record<Key, number>;
}) {
  const t = pick(locale),
    i = locale === "en" ? 0 : locale === "zh" ? 1 : 2;
  const order = (Object.keys(scores) as Key[]).sort(
    (a, b) => scores[b] - scores[a],
  );
  const [key, setKey] = useState(order[0]);
  return (
    <div className={s.preview} data-flagship-chart="profile">
      <div className={s.bar}>
        <b>{t("Fictional sample", "虚构样张", "虛構範例")}</b>
        <span>0　·　50　·　100</span>
      </div>
      <div aria-live="polite">
        <strong>{scores[key]}</strong>
        <b>
          {key} · {processCopy[key][i]}
        </b>
        <p>{processCopy[key][3 + i]}</p>
      </div>
      <div className={s.tiles}>
        {order.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={key === k}
            onClick={() => setKey(k)}
            onFocus={() => setKey(k)}
          >
            <b>{k}</b> {scores[k]}
            <span>
              <i style={{ width: scores[k] + "%" }} />
            </span>
          </button>
        ))}
      </div>
      <a href="#sample">
        {t("Read the example report", "对照完整样张", "對照完整範例")} ↓
      </a>
    </div>
  );
}
export function StepRuler({ locale }: { locale: DisplayLocale }) {
  const t = pick(locale),
    [value, change] = useState(1);
  const captions = [
    t("Equal scores", "两项同分", "兩項同分"),
    t("One answer step", "相差一档", "相差一級"),
    t("Two answer steps", "相差两档", "相差兩級"),
  ];
  return (
    <figure className={s.ruler} data-flagship-chart="stepRuler">
      <figcaption>
        {t(
          "Illustration only · keep Ne at 50 and adjust Ni",
          "假设情境 · 固定 Ne 为 50，调整 Ni",
          "假設情境 · 固定 Ne 為 50，調整 Ni",
        )}
      </figcaption>
      <div className={s.rail}>
        {[50, 53.125, 56.25].map((v, n) => (
          <button
            key={v}
            aria-pressed={value === n}
            type="button"
            onClick={() => change(n)}
          >
            {v}
          </button>
        ))}
      </div>
      <p aria-live="polite">
        <b>Ni {50 + value * 3.125}　Ne 50</b>　{captions[value]} · Δ{" "}
        {value * 3.125}
      </p>
      <small>
        {t(
          "Only a short section of the 0–100 scale is shown. This example says nothing about your own ranking.",
          "只放大量尺上 50 到 56.25 这一小段。这里没有使用你的作答。",
          "只放大顯示量尺上 50 到 56.25 這一段，未使用你的作答資料。",
        )}
      </small>
    </figure>
  );
}
