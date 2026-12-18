"use client";
import { useState, type ReactNode } from "react";
import styles from "./landing.module.css";

type Sample = { id: string; label: string; body: ReactNode };
export function SampleDeck({
  label,
  samples,
}: {
  label: string;
  samples: readonly [Sample, ...Sample[]];
}) {
  const [id, select] = useState(samples[0].id);
  const current = samples.find((item) => item.id === id) ?? samples[0];
  return (
    <div className={styles.deck}>
      <div className={styles.card} aria-live="polite" aria-atomic="true">
        {current.body}
      </div>
      <div className={styles.switcher} role="group" aria-label={label}>
        <span>{label}</span>
        {samples.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={current.id === s.id}
            onClick={() => select(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
