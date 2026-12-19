"use client";
import { useState } from "react";
import { Moon } from "./Moon";
export function MoonDate({ lang }: { lang: string }) {
  const en = lang === "en",
    tw = lang === "zh-TW";
  const [angle, set] = useState<number>(),
    [busy, wait] = useState(false),
    [error, fail] = useState(false);
  const labels = (
    en
      ? "New moon|Waxing crescent|First quarter|Waxing gibbous|Full moon|Waning gibbous|Last quarter|Waning crescent"
      : tw
        ? "新月|娥眉月|上弦月|盈凸月|滿月|虧凸月|下弦月|殘月"
        : "新月|娥眉月|上弦月|盈凸月|满月|亏凸月|下弦月|残月"
  ).split("|");
  return (
    <details>
      <summary>
        {en
          ? "Check the moon phase for a date (optional)"
          : tw
            ? "查詢指定日期的月相（選填）"
            : "查询指定日期的月相（选填）"}
      </summary>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const date = String(new FormData(e.currentTarget).get("date"));
          wait(true);
          fail(false);
          try {
            const { MoonPhase } = await import("astronomy-engine");
            set(MoonPhase(new Date(date + "T12:00:00Z")));
          } catch {
            fail(true);
          } finally {
            wait(false);
          }
        }}
      >
        <label>
          {en ? "Date" : "日期"} · 12:00 UTC{" "}
          <input
            type="date"
            name="date"
            min="1900-01-01"
            max="2100-12-31"
            required
            disabled={busy}
            onChange={() => set(undefined)}
          />
        </label>
        <button disabled={busy} type="submit">
          {en ? "Calculate" : tw ? "計算" : "计算"}
        </button>
        <output aria-live="polite">
          {error
            ? en
              ? "Try again"
              : tw
                ? "請重試"
                : "请重试"
            : angle !== undefined && (
                <>
                  <Moon angle={angle} />
                  {labels[Math.round(angle / 45) % 8]} · {angle.toFixed(1)}°
                </>
              )}
        </output>
      </form>
    </details>
  );
}
