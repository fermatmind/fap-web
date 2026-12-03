import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSimpleMarkdownHeadings, renderSimpleMarkdown } from "@/lib/content/renderSimpleMarkdown";
import {
  getMonthlyResearchLanguages,
  monthlyResearchArchivePath,
  monthlyResearchAssets,
  monthlyResearchCsv,
  monthlyResearchJsonLd,
  monthlyResearchLabels,
} from "@/lib/research/monthlyReport";
import type { ResearchReport } from "@/lib/research/reports";
import styles from "./monthly-research.module.css";

export async function MonthlyResearchArticle({ report }: { report: ResearchReport }) {
  const locale = report.locale;
  const labels = monthlyResearchLabels[locale];
  const languages = await getMonthlyResearchLanguages(report);
  const options = {
    minimumHeadingLevel: 2,
    headingIdPrefix: "research",
    eagerImageSrc: `${monthlyResearchAssets}/charts/${locale === "en" ? "en" : "zh"}/01-assessment-mix.png`,
    scrollableTables: true,
    articleTableLocale: locale,
    scrollableTableLabel: locale === "en" ? "Horizontally scrollable table" : locale === "zh" ? "可横向滚动的表格" : "可橫向捲動的表格",
  } as const;
  const headings = getSimpleMarkdownHeadings(report.bodyMd, options).filter(({ level }) => level === 2);
  return (
    <main className={styles.page}>
      <JsonLd id="monthly-assessment-research" data={monthlyResearchJsonLd(report)} />
      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <Link href={monthlyResearchArchivePath(locale)}>{labels.title}</Link>
          <h1>{report.title}</h1>
          <p>{report.executiveSummary}</p>
          <div className={styles.byline}>{report.authorName}</div>
        </div>
      </header>
      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <nav aria-label={labels.contents}>
            <h2>{labels.contents}</h2>
            {headings.map(({ id, text }) => <a key={id} href={`#${id}`}>{text}</a>)}
            <a href={monthlyResearchCsv} download>{labels.data}</a>
          </nav>
        </aside>
        <article className={styles.body}>
          {languages.length > 1 ? <nav className={styles.languages} aria-label={locale === "en" ? "Read in another language" : "閱讀語言"}>
            {languages.map(({ locale: alternate, href, tag, label }) => alternate === locale
              ? <span lang={tag} key={tag} aria-current="page">{label}</span>
              : <Link key={tag} href={href} lang={tag} hrefLang={tag}>{label}</Link>)}
          </nav> : null}
          {renderSimpleMarkdown(report.bodyMd, options)}
          <div className={styles.languages}>
            <a href={monthlyResearchCsv} download>{labels.data}</a>
            <a href={`${monthlyResearchAssets}/README.md`}>{labels.fields}</a>
          </div>
        </article>
      </div>
    </main>
  );
}
