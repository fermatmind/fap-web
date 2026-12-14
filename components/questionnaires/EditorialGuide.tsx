import type { ReactNode } from "react";
import { ArticleReadingNavigation } from "@/components/articles/ArticleReadingNavigation";
import type { Locale } from "@/lib/i18n/locales";
import "@/app/article-editorial.css";
import styles from "./EditorialGuide.module.css";

type Props = {
  locale: Locale;
  title: string;
  summary: string;
  sections: { id: string; title: Record<Locale, string> }[];
  context: ReactNode;
  related: ReactNode;
  schema: ReactNode;
  children: ReactNode;
};

export function EditorialGuide({ locale, title, summary, sections, context, related, schema, children }: Props) {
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
      </header>
      <div className="fm-article-layout" data-contents={headings.length > 0 || undefined}>
        <ArticleReadingNavigation locale={locale} headings={headings} />
        <div className="fm-article-main">
          <article className="fm-article-prose" data-testid="article-detail-content">
            {children}
          </article>
        </div>
        <aside className="fm-article-sidebar" aria-label={locale === "zh" ? "解读信息" : "Guide details"}>
          {context}
          {related}
        </aside>
      </div>
    </main>
  );
}
