import styles from "./AssessmentTake.module.css";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { LiveCompletedCounter } from "@/components/marketing/LiveCompletedCounter";

export function QuizTakeProgress({ progressText, percent }: { progressText: string; percent: number }) {
  return <>
    <div className={styles.progressMeta}>
      <span>{progressText}</span>
      <span className={styles.percent}>{percent}%</span>
    </div>
    <div className={styles.progress} role="progressbar" aria-label={progressText} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
      <div style={{ width: `${Math.max(0, Math.min(100, percent))}%` }} />
    </div>
  </>;
}

export function QuizTakeHeaderV2({
  brand,
  completedPrefix,
  completedSuffix,
  estimatedTimeLabel,
  minutesUnit,
  estimatedMinutes,
  progressText,
  current,
  total,
  answered,
  showCompletedCount = true,
  appearance = "default",
}: {
  brand: string;
  completedPrefix: string;
  completedSuffix: string;
  estimatedTimeLabel: string;
  minutesUnit: string;
  estimatedMinutes?: number | null;
  progressText: string;
  current: number;
  total: number;
  answered: number;
  showCompletedCount?: boolean;
  appearance?: "default" | "focused";
}) {
  const safeTotal = Math.max(1, total);
  const safeCurrent = Math.min(Math.max(1, current), safeTotal);
  const percent = Math.round((Math.max(0, answered) / safeTotal) * 100);
  const brandContent = brand === "费马测试" || brand === "FermatMind"
    ? <BrandLogo locale={brand === "费马测试" ? "zh" : "en"} />
    : brand;

  if (appearance === "focused") {
    return (
      <header className={styles.header}>
        <div className={styles.headerRow}>
          <p className={styles.testName}>{brandContent}</p>
          {typeof estimatedMinutes === "number" && estimatedMinutes > 0 ? (
            <p className={styles.time}>{estimatedTimeLabel} {estimatedMinutes} {minutesUnit}</p>
          ) : null}
        </div>
        <QuizTakeProgress progressText={progressText} percent={percent} />
      </header>
    );
  }

  return (
    <header className="space-y-[var(--fm-gap-sm)] rounded-2xl border border-[var(--fm-border)] bg-white/95 p-[var(--fm-space-4)] shadow-[var(--fm-shadow-sm)] backdrop-blur">
      <div className="flex flex-wrap items-start justify-between gap-[var(--fm-gap-sm)]">
        <div className="min-w-0">
          <p className="m-0 font-serif text-lg font-semibold text-[var(--fm-text)]">{brandContent}</p>
          {showCompletedCount ? (
            <p className="fm-tabular-nums mt-1 flex flex-wrap items-baseline gap-1 text-xs text-[var(--fm-text-muted)]">
              {completedPrefix ? <span>{completedPrefix}</span> : null}
              <LiveCompletedCounter className="font-semibold text-[var(--fm-text)]" suffix="+" />
              {completedSuffix ? <span>{completedSuffix}</span> : null}
            </p>
          ) : null}
        </div>

        {typeof estimatedMinutes === "number" && estimatedMinutes > 0 ? (
          <p className="m-0 rounded-full border border-[var(--fm-border)] bg-[var(--fm-surface-muted)] px-[var(--fm-pad-btn-sm-x)] py-[var(--fm-pad-btn-sm-y)] text-xs font-semibold text-[var(--fm-text)]">
            {estimatedTimeLabel}: {estimatedMinutes} {minutesUnit}
          </p>
        ) : null}
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between gap-[var(--fm-gap-sm)] text-xs">
          <p className="m-0 font-semibold text-[var(--fm-text)]">{progressText}</p>
          <p className="m-0 fm-tabular-nums font-semibold text-[var(--fm-trust-blue)]">
            {percent}% ({safeCurrent}/{safeTotal})
          </p>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-[var(--fm-surface-muted)]" aria-hidden>
          <div
            className="h-full bg-gradient-to-r from-[var(--fm-trust-blue)] to-[var(--fm-teal)] transition-all duration-300"
            style={{ width: `${Math.max(0, Math.min(100, percent))}%` }}
          />
        </div>
      </div>
    </header>
  );
}
