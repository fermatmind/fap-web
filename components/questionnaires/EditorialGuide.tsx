import type { ReactNode } from "react";
import { ArticleReadingNavigation } from "@/components/articles/ArticleReadingNavigation";
import Link from "next/link";
import { editorialReadingMinutes } from "@/lib/content/articleEditorial";
import type { QuestionnaireSection } from "@/lib/questionnaires/types";
import type { DisplayLocale } from "@/lib/i18n/locales";
import "@/app/article-editorial.css";
import { Chapters, ReadingHero } from "@/components/topics/reading/Reading";
import reading from "@/components/topics/reading/reading.module.css";
import styles from "./EditorialGuide.module.css";

type Props = {
  readingFamily?: string;
  subject?: string;
  locale: DisplayLocale;
  title: string;
  summary?: string;
  prefix?: string;
  navigation?: ReactNode;
  sections: QuestionnaireSection[];
  entry: string;
  quizTitle: string;
  guideLabel: string;
  related?: ReactNode;
  schema?: ReactNode;
  children: ReactNode;
};

export function EditorialGuide({ locale, title, summary, sections, prefix = "report", ...rest }: Props) {
  const zh = locale !== "en";
  const key = zh ? "zh" : "en";
  const text = sections.flatMap(section => section.paragraphs.map(p => p[key])).join(" ");
  const minutes = editorialReadingMinutes(text, locale);
  const duration = locale === "zh-TW" ? `約 ${minutes} 分鐘` : zh ? `约 ${minutes} 分钟` : `${minutes} min read`;

  const headings = sections.map(({ id, title }) => ({
    id: prefix + "-" + id,
    level: 2,
    text: title[key],
  }));

  const labels = locale === "zh-TW" ? ["解讀資訊", "測驗", "閱讀", "章節", "說明"]
    : zh ? ["解读信息", "测评", "阅读", "章节", "说明"]
    : ["Guide details", "Test", "Reading time", "Sections", "Scope"];
  return <GuideLayout {...rest} locale={locale} title={title} summary={summary} headings={headings} labels={labels} duration={duration} />;
}

type LayoutProps = Omit<Props, "sections" | "prefix" | "guideLabel"> & {
  headings: { id: string; text: string; level: number }[];
  labels: string[];
  duration?: string;
  guideLabel?: string;
  language?: string;
  tocLabel?: string;
};

export function GuideLayout({ readingFamily, subject, locale, language = locale, title, summary, entry, quizTitle, headings, labels,
  guideLabel, duration, tocLabel, navigation, related, schema, children }: LayoutProps) {
  const testLink = <Link prefetch={false} href={entry}>{quizTitle}</Link>;
  if (readingFamily) {
    return (
      <main className={reading.shell} data-language={language} data-public-guide="editorial">
        {schema}
        <ReadingHero family={readingFamily} subject={subject}>
          <h1>{title}</h1>
          {summary && <p>{summary}</p>}
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
            <Link prefetch={false} className={reading.cta} href={entry}>{quizTitle}</Link>
            {duration && <span>{duration}</span>}
            {guideLabel && <span>{guideLabel}</span>}
          </div>
          {navigation}
        </ReadingHero>
        <Chapters locale={locale} initialLinks={headings.map(({ id, text }) => ({ id, title: text }))}>
          <article data-testid="article-detail-content">{children}</article>
          <aside aria-label={labels[0]}>
            <dl className="mb-6 flex flex-wrap gap-x-8 gap-y-3 rounded-2xl bg-white p-6 text-sm">
              <div><dt>{labels[1]}</dt><dd>{testLink}</dd></div>
              {duration && <div><dt>{labels[2]}</dt><dd>{duration}</dd></div>}
              <div><dt>{labels[3]}</dt><dd>{headings.length}</dd></div>
              {guideLabel && <div><dt>{labels[4]}</dt><dd>{guideLabel}</dd></div>}
            </dl>
            {related}
          </aside>
        </Chapters>
      </main>
    );
  }
  return (
    <main className={`fm-article-page ${styles.guide}`} data-language={language} data-public-guide="editorial">
      {schema}
      <header className="fm-article-page-header">
        <h1>{title}</h1>
        {summary && <p className="fm-article-deck">{summary}</p>}
        <div className="fm-article-inline-meta">{testLink}{duration && <span>{duration}</span>}{guideLabel && <span>{guideLabel}</span>}</div>
        {navigation && <div className="fm-article-extra-nav">{navigation}</div>}
      </header>
      <div className="fm-article-layout" data-contents={headings.length > 0 || undefined}>
        <ArticleReadingNavigation locale={locale} tocLabel={tocLabel} headings={headings} />
        <div className="fm-article-main">
          <article className="fm-article-prose" data-testid="article-detail-content">
            {children}
          </article>
        </div>
        <aside className="fm-article-sidebar" aria-label={labels[0]}>
          <dl className="fm-article-meta">
            <div><dt>{labels[1]}</dt><dd>{testLink}</dd></div>
            {duration && <div><dt>{labels[2]}</dt><dd>{duration}</dd></div>}
            <div><dt>{labels[3]}</dt><dd>{headings.length}</dd></div>
            {guideLabel && <div><dt>{labels[4]}</dt><dd><p>{guideLabel}</p></dd></div>}
          </dl>
          {related}
        </aside>
      </div>
    </main>
  );
}

export function GuideLinks({ heading, items }: {
  heading: string;
  items: { href: string; title: string }[];
}) {
  if (!items.length) return null;
  return <section className="fm-article-related" aria-label={heading}>
    <h2>{heading}</h2>
    <ul>{items.map(({ href, title }) => <li key={href}><Link prefetch={false} href={href}>
      <span className="fm-article-related-title">{title}</span>
    </Link></li>)}</ul>
  </section>;
}
