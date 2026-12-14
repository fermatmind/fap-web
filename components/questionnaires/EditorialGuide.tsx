import type { ReactNode } from "react";
import { ArticleReadingNavigation } from "@/components/articles/ArticleReadingNavigation";
import Link from "next/link";
import { editorialReadingMinutes } from "@/lib/content/articleEditorial";
import type { QuestionnaireSection } from "@/lib/questionnaires/types";
import type { Locale } from "@/lib/i18n/locales";
import "@/app/article-editorial.css";
import styles from "./EditorialGuide.module.css";

type Props = {
  locale: Locale;
  title: string;
  summary: string;
  sections: QuestionnaireSection[];
  entry: string;
  quizTitle: string;
  guideLabel: string;
  related: ReactNode;
  schema: ReactNode;
  children: ReactNode;
};

export function EditorialGuide({ locale, title, summary, sections, entry, quizTitle, guideLabel, related, schema, children }: Props) {
  const zh = locale === "zh";
  const text = sections.flatMap(section => section.paragraphs.map(p => p[locale])).join(" ");
  const minutes = editorialReadingMinutes(text, locale);
  const duration = zh ? `约 ${minutes} 分钟` : `${minutes} min read`;
  const testLink = <Link prefetch={false} href={entry}>{quizTitle}</Link>;
  const headings = sections.map(({ id, title }) => ({
    id: "report-" + id,
    level: 2,
    text: title[locale],
  }));

  return (
    <main className={`fm-article-page ${styles.guide}`} data-language={locale} data-public-guide="editorial">
      {schema}
      <header className="fm-article-page-header">
        <h1>{title}</h1>
        <p className="fm-article-deck">{summary}</p>
        <div className="fm-article-inline-meta">{testLink}<span>{duration}</span><span>{guideLabel}</span></div>
      </header>
      <div className="fm-article-layout" data-contents={headings.length > 0 || undefined}>
        <ArticleReadingNavigation locale={locale} headings={headings} />
        <div className="fm-article-main">
          <article className="fm-article-prose" data-testid="article-detail-content">
            {children}
          </article>
        </div>
        <aside className="fm-article-sidebar" aria-label={locale === "zh" ? "解读信息" : "Guide details"}>
          <dl className="fm-article-meta">
            <div><dt>{zh ? "测评" : "Test"}</dt><dd>{testLink}</dd></div>
            <div><dt>{zh ? "阅读" : "Reading time"}</dt><dd>{duration}</dd></div>
            <div><dt>{zh ? "章节" : "Sections"}</dt><dd>{sections.length}</dd></div>
            <div><dt>{zh ? "说明" : "Scope"}</dt><dd><p>{guideLabel}</p></dd></div>
          </dl>
          {related}
        </aside>
      </div>
    </main>
  );
}
