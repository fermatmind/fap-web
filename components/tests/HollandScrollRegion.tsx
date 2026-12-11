import type { ReactNode } from "react";
import { hollandText, type HollandLocale } from "@/lib/tests/hollandLanding";
import styles from "./holland-flagship.module.css";

export function HollandScrollRegion({ children, labelId, locale, kind = "steps" }: {
  children: ReactNode;
  labelId: string;
  locale: HollandLocale;
  kind?: "table" | "steps";
}) {
  const t = hollandText(locale);
  const hintId = `${labelId}-scroll-hint`;
  return <>
    <div className={styles.mobileScroll} role="region" aria-labelledby={labelId} aria-describedby={hintId} tabIndex={0}>
      {children}
    </div>
    <p className={styles.mobileScrollHint} id={hintId}>
      {kind === "table"
        ? t("左右滑动查看全部列", "Swipe to see all columns", "左右滑動查看所有欄位")
        : t("左右滑动查看更多", "Swipe to see more", "左右滑動查看更多")}
      <span aria-hidden="true">↔</span>
    </p>
  </>;
}
