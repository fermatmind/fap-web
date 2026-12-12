import { hollandChapterText } from "@/content/tests/flagship/holland";
import type { ReactNode } from "react";
import { type HollandLocale } from "@/lib/tests/hollandLanding";
import styles from "./holland-flagship.module.css";

export function HollandScrollRegion({ children, labelId, locale, kind = "steps", hint, assessment }: {
  children: ReactNode;
  labelId: string;
  locale: HollandLocale;
  kind?: "table" | "steps";
  hint?: string;
  assessment?: "career94";
}) {
  const text = hollandChapterText[locale].scroll.HollandScrollRegion;
    const hintId = `${labelId}-scroll-hint`;
  return <>
    <div className={styles.mobileScroll} role="region" aria-labelledby={labelId} aria-describedby={hintId} tabIndex={0} data-career-scroll={assessment === "career94" ? "" : undefined}>
      {children}
    </div>
    <p className={styles.mobileScrollHint} id={hintId}>
      {hint ?? (kind === "table"
        ? text.swipeToSeeAllColumns
        : text.swipeToSeeMore)}
      <span aria-hidden="true">↔</span>
    </p>
  </>;
}
