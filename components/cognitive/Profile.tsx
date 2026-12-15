import { documentSchema } from "./document";
import { CognitiveReport } from "./Report";
import type { ReactNode } from "react";
import { pick, processCopy } from "./process";
export { pick, processCopy } from "./process";
import { z } from "zod";
import type { DisplayLocale } from "@/lib/i18n/locales";
import s from "./profile.module.css";

const names = Object.keys(processCopy) as (keyof typeof processCopy)[];
const dimension = z.enum(
  names as [keyof typeof processCopy, ...(keyof typeof processCopy)[]],
);
const profile = z.object({
  version: z.literal("jcf.v1"),
  scores: z
    .record(z.string(), z.number().min(0).max(100))
    .refine((v) => names.every((k) => k in v) && Object.keys(v).length === 8),
  balance: z.record(
    z.string(),
    z.object({
      left: z.number(),
      right: z.number(),
      difference: z.number(),
      close: z.boolean(),
    }),
  ),
  stability: z.enum(["concentrated", "unstable", "insufficient"]),
  candidates: z.array(
    z.object({ type: z.string(), stack: z.array(dimension).length(4) }),
  ),
});
export type Summary = z.infer<typeof profile>;
const sections = z.array(z.tuple([z.string(), z.array(z.string())])).length(8);
export function CognitiveProfile({
  locale,
  value,
  mode = "free",
  compact = false,
  pdfAction,
  embedded = false,
}: {
  locale: DisplayLocale;
  value: unknown;
  mode?: "free" | "sample" | "full";
  compact?: boolean;
  pdfAction?: ReactNode;
  embedded?: boolean;
}) {
  const t = pick(locale);
  const data = value as
    | {
        profile?: unknown;
        document?: Record<string, unknown>;
        chapters?: Record<string, unknown>;
      }
    | undefined;
  const p = profile.safeParse(mode === "free" ? value : data?.profile).data;
  const chapters = sections.safeParse(
    data?.chapters?.[locale === "zh" ? "zh-CN" : locale],
  ).data;
  const lang = locale === "zh" ? "zh-CN" : locale;
  const model =
    mode === "free"
      ? undefined
      : documentSchema.safeParse(data?.document?.[lang]).data;
  if (
    !p ||
    (mode !== "free" &&
      data?.document &&
      (!model ||
        model.locale !== lang ||
        model.sample !== (mode === "sample") ||
        Object.entries(model.reading.cards).some(
          ([k, v]) => v.score !== p.scores[k],
        ))) ||
    !["N/S", "T/F", "I/E"].every((key) => p.balance[key]) ||
    (!compact && mode !== "free" && !model && !chapters)
  )
    return (
      <p role="status">
        {t(
          "This report is unavailable. Try reloading.",
          "报告暂时不可用，请刷新。",
          "報告暫時無法顯示，請重新整理。",
        )}
      </p>
    );
  const sorted = [...names].sort((a, b) => p.scores[b] - p.scores[a]);
  if (!compact && mode === "full" && !data?.document && chapters)
    return (
      <article data-report-mode="full" className={s.profile}>
        {pdfAction}
        {chapters.map(([h, lines]) => (
          <section key={h} className={s.section}>
            <h2>{h}</h2>
            {lines.map((v, i) => (
              <p key={i}>{v}</p>
            ))}
          </section>
        ))}
      </article>
    );
  if (!compact)
    return (
      <CognitiveReport
        key={JSON.stringify([mode, locale, p.scores])}
        locale={locale}
        mode={mode}
        summary={p}
        model={model}
        pdfAction={pdfAction}
        embedded={embedded}
      />
    );
  return (
    <article className={s.profile} data-report-mode={mode}>
      <div className={s.chart}>
        <div className={s.top}>
          <strong>
            {mode === "sample"
              ? t("Sample profile", "示例图谱", "範例圖譜")
              : t("Your eight scores", "你的八维图谱", "你的八維圖譜")}
          </strong>
          <small>JCF · 64</small>
        </div>
        {sorted.map((k) => (
          <div key={k} className={s.row}>
            <b>{sorted.findIndex((v) => p.scores[v] === p.scores[k]) + 1}</b>
            <strong>{k}</strong>
            <span className={s.track}>
              <span
                style={{
                  width: p.scores[k] + "%",
                  background:
                    p.scores[k] >= p.scores[sorted[1]] &&
                    p.stability !== "insufficient"
                      ? "#dd9353"
                      : undefined,
                }}
              />
            </span>
            <span>{p.scores[k]}</span>
          </div>
        ))}
        <div className={s.scale}>
          <span>0</span>
          <span>50</span>
          <span>100</span>
        </div>
        <small>
          {t(
            "50 is the scale midpoint. Scores can rise together.",
            "50 为量尺中点，八项可以同时偏高。",
            "50 是量尺中點，八項可以同時偏高。",
          )}
        </small>
      </div>
    </article>
  );
}
