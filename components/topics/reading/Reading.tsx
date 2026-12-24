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
// Framework image remains the compact fallback. Use only published local artwork.
const subjectImages: Record<string, Record<string, string>> = {
  disc: {
    "single-d": "disc/preview-moving-forward",
    "single-i": "disc/preview/single-i",
    "single-s": "disc/preview/single-s",
    "single-c": "disc/preview/single-c",
  },
};
const subjects: Record<string, string[]> = {
  "jung-archetypes": [
    "caregiver",
    "creator",
    "everyperson",
    "explorer",
    "hero",
    "innocent",
    "jester",
    "lover",
    "magician",
    "rebel",
    "ruler",
    "sage",
  ],
  big_five: [
    "openness",
    "extraversion",
    "conscientiousness",
    "agreeableness",
    "emotionality",
  ],
  riasec: ["artistic", "conventional", "enterprising", "realistic", "social"],
};
function subjectArt(family: string, subject: string) {
  const key = subject.split("-")[0];
  if (!subjects[family]?.includes(key)) return;
  if (family === "jung-archetypes") return "jung/archetypes/" + key;
  if (family === "big_five") return "big-five/" + key + "-character";
  return "riasec/" + key;
}
export function Illustration({
  family,
  subject = "",
  illustration,
}: {
  family: string;
  subject?: string;
  illustration?: string;
}) {
  if (
    family === "riasec" &&
    illustration &&
    [
      "realistic",
      "ias-researcher",
      "artistic",
      "social",
      "enterprising",
      "conventional",
    ].includes(illustration)
  )
    return (
      <Image
        className={styles.art}
        src={"/images/riasec/" + illustration + ".webp"}
        alt=""
        width={440}
        height={320}
        unoptimized
      />
    );
  const art = subjectArt(family, subject);
  const asset = subjectImages[family]?.[subject] ?? images[family];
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
  const image = (
    <Image
      className={styles.art}
      src={"/images/" + asset + ".webp"}
      width={440}
      height={320}
      sizes="(max-width: 720px) 60vw, 380px"
      alt=""
    />
  );
  return art ? (
    <picture>
      <source media="(min-width: 701px)" srcSet={"/images/" + art + ".webp"} />
      {image}
    </picture>
  ) : (
    image
  );
}
export function ReadingHero({
  family,
  subject,
  illustration,
  theme = family,
  visual,
  children,
}: {
  family: string;
  subject?: string;
  illustration?: string;
  theme?: string;
  visual?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={styles.surface + " " + styles.hero} data-family={theme}>
      <div>{children}</div>
      {visual ?? (
        <Illustration
          family={family}
          subject={subject}
          illustration={illustration}
        />
      )}
    </div>
  );
}
export function Chapters({
  relatedLinks,
  resources,
  initialLinks,
  children,
  locale,
}: {
  children: ReactNode;
  relatedLinks?: { label: string; href: string; sameTab?: boolean }[];
  resources?: ReactNode;
  initialLinks?: { id: string; title: string }[];
  locale: DisplayLocale;
}) {
  return (
    <div className={styles.columns}>
      <Contents
        relatedLinks={relatedLinks}
        resources={resources}
        initialLinks={initialLinks}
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
