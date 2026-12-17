"use client";

import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { useState } from "react";
import styles from "../../holland-flagship.module.css";
import css from "./enneagram-map.module.css";

const cycles = [[3, 6, 9], [1, 4, 2, 8, 5, 7]];
const rawPositions = Array.from({length: 9}, (_, i) => {
  const angle = (i + 1) * Math.PI * 2 / 9;
  return { x: 110 + 87 * Math.sin(angle), y: 110 - 87 * Math.cos(angle) };
});

// Keep SSR and browser coordinates identical across Math.sin implementations.
const zhPositions = rawPositions.map(({x,y})=>({x:+x.toFixed(6),y:+y.toFixed(6)}));

export function EnneagramMap({ names, locale }: { locale: DisplayLocale; names: readonly string[] }) {
  const positions = locale === "zh" ? zhPositions : rawPositions;
  const t = wording(locale);
  const [active, setActive] = useState(5);
  const wings = [(active + 7) % 9 + 1, active % 9 + 1];
  const cycle = cycles.find(row => row.includes(active))!;
  const i = cycle.indexOf(active);
  const connected = [cycle[(i + cycle.length - 1) % cycle.length], cycle[(i + 1) % cycle.length]].sort((a,b) => a-b);
  const current = positions[active - 1];
  const label = (n: number) => n + t(" 号 · ", " 號 · ", " · ") + names[n - 1];
  return (
    <figure className={styles.hex} data-flagship-chart="relationshipMap">
      <div className={styles.hexPlot + " " + css.plot} role="group" aria-label={t("选择一个类型查看邻位和连线", "選擇一個類型查看鄰位和連線", "Choose a type to explore its neighbors and connections")}>
        <svg viewBox="0 0 220 220" aria-hidden="true">
          <circle cx="110" cy="110" r="87" fill="none" stroke="#769d88" />
          {cycles.map(row => <polygon key={row[0]} strokeDasharray="3 3" points={row.map(n => {
            const p = positions[n - 1];
            return p.x + "," + p.y;
          }).join(" ")} />)}
          {connected.map(n => <line key={n} x1={current.x} y1={current.y} x2={positions[n-1].x} y2={positions[n-1].y} />)}
        </svg>
        {positions.map(({ x,y }, i) => (
          <button key={i} type="button" aria-label={label(i+1)} aria-pressed={active === i+1}
            data-wing={wings.includes(i+1)} style={{ left: x / 2.2 + "%", top: y / 2.2 + "%" }}
            onClick={() => setActive(i+1)}>{i+1}</button>
        ))}
      </div>
      <figcaption aria-live="polite" aria-atomic="true">
        <strong>{label(active)}</strong><br />{t("相邻侧翼 · ", "相鄰側翼 · ", "Possible wings · ")}{wings.map(label).join(" / ")}<br />{t("内部连线 · ", "內部連線 · ", "Connections · ")}{connected.map(label).join(" / ")}
      </figcaption>
    </figure>
  );
}
