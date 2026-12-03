import Link from "next/link";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { getMonthlyResearchReport, monthlyResearchLabels } from "@/lib/research/monthlyReport";
import { buildResearchReportPath } from "@/lib/research/reports";

export async function MonthlyResearchArchive({ locale }: { locale: DisplayLocale }) {
  const report = await getMonthlyResearchReport(locale);
  const labels = monthlyResearchLabels[locale];
  return (
    <main className="mx-auto max-w-4xl px-6 py-14">
      <h1 className="font-serif text-4xl">{labels.title}</h1>
      {report?.bodyMd ? (
        <article className="mt-8 space-y-4 border-y border-[var(--fm-border)] py-7">
          {report.publishedAt ? <time dateTime={report.publishedAt}>
            {new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : locale, { year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Shanghai" }).format(new Date(report.publishedAt))}
          </time> : null}
          <h2 className="font-serif text-2xl">
            <Link className="underline-offset-4 hover:underline" href={buildResearchReportPath(report.slug, locale)}>{report.title}</Link>
          </h2>
          <p className="text-[var(--fm-text-muted)]">{report.executiveSummary}</p>
        </article>
      ) : <p className="mt-8">{labels.empty}</p>}
    </main>
  );
}
