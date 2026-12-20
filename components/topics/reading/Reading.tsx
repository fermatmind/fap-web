import Image from "next/image";
import type { ReactNode } from "react";
import type { DisplayLocale } from "@/lib/i18n/locales";
import styles from "./reading.module.css";
import { Contents } from "./Controls";

const images: Record<string, string> = {
  big_five: "big-five/overview-character",
  mbti: "mbti/result-portraits/intj",
  "big-five": "big-five/overview-character",
  enneagram: "enneagram-report-reflection",
  riasec: "riasec/ai-career-interests",
  disc: "disc/preview-moving-forward",
  jung: "jung/archetypes/shared-reflection",
  "jung-archetypes": "jung/archetypes/collection",
  eq: "eq/preview-relationship-management",
};
export function Illustration({ family }: { family: string }) {
  const asset = images[family];
  if (!asset)
    return (
      <svg className={styles.art} viewBox="0 0 300 220" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <g
            key={i}
            transform={`translate(${80 + (i % 3) * 70} ${40 + Math.floor(i / 3) * 70})`}
          >
            <rect
              x="-30"
              y="-30"
              width="60"
              height="60"
              rx="12"
              fill="white"
              stroke="#ccd9ef"
            />
            {i === 8 ? (
              <text
                y="10"
                textAnchor="middle"
                fontSize="32"
                fill="currentColor"
              >
                ?
              </text>
            ) : (
              <g transform={`rotate(${(i % 3) * 90})`}>
                <path
                  d="M-15 -16V15H16"
                  stroke="currentColor"
                  strokeWidth="5"
                  fill="none"
                />
                <circle
                  cx="10"
                  cy="-9"
                  r={4 + Math.floor(i / 3) * 2}
                  fill="#f59e0b"
                />
              </g>
            )}
          </g>
        ))}
      </svg>
    );
  return (
    <Image
      className={styles.art}
      src={"/images/" + asset + ".webp"}
      width={440}
      height={320}
      sizes="(max-width: 720px) 60vw, 380px"
      alt=""
    />
  );
}
export function ReadingHero({
  family,
  children,
}: {
  family: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.hero} data-family={family}>
      <div>{children}</div>
      <Illustration family={family} />
    </div>
  );
}
export function Chapters({
  children,
  locale,
}: {
  children: ReactNode;
  locale: DisplayLocale;
}) {
  return (
    <div className={styles.columns}>
      <Contents
        label={
          locale === "zh"
            ? "阅读目录"
            : locale === "zh-TW"
              ? "閱讀目錄"
              : "On this page"
        }
      />
      <div className={styles.chapters}>{children}</div>
    </div>
  );
}
