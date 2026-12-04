"use client";

import Link from "next/link";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { historyCoreTests } from "@/lib/entertainment/global-history/ai-referrer";
import { trackHistoryResultCta } from "@/lib/tracking/publicResultCta";
import styles from "./GlobalHistoryAtlas.module.css";

const copy = {
  zh: {
    heading: "继续探索自己",
    mbti: "了解人格偏好 · MBTI",
    iq: "练习矩阵推理 · IQ",
    holland: "探索职业兴趣 · 霍兰德",
    career: "梳理工作方式 · Career94",
  },
  "zh-TW": {
    heading: "繼續探索自己",
    mbti: "了解人格偏好 · MBTI",
    iq: "練習矩陣推理 · IQ",
    holland: "探索職涯興趣 · 何倫碼",
    career: "梳理工作方式 · Career94",
  },
  en: {
    heading: "Explore your own preferences and abilities",
    mbti: "Personality preferences · MBTI",
    iq: "Matrix reasoning · IQ",
    holland: "Career interests · Holland",
    career: "Working style · Career94",
  },
} as const;

export function GlobalHistoryNextTests({ locale, sourcePath, className = styles.referenceCard }: {
  locale: DisplayLocale;
  sourcePath: string;
  className?: string;
}) {
  const labels = copy[locale];
  return <section className={className} aria-labelledby="history-next-tests">
    <h2 id="history-next-tests">{labels.heading}</h2>
    <ul className={styles.nextTests}>
      {historyCoreTests.map(({ key, path }) => {
        const href = `/${locale}${path}`;
        return <li key={key}>
          <Link href={href} prefetch={false} onClick={() =>
            trackHistoryResultCta(locale, sourcePath, href)
          }>{labels[key]}</Link>
        </li>;
      })}
    </ul>
  </section>;
}
