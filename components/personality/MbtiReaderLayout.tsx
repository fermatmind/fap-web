import Image from "next/image";
import { ComparisonStudio } from "./ComparisonStudio";
import studio from "./ReaderStudio.module.css";
import type { DisplayLocale } from "@/lib/i18n/locales";
import styles from "@/components/topics/reading/reading.module.css";
import { renderSimpleMarkdown } from "@/lib/content/renderSimpleMarkdown";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ReaderKind = "detail" | "comparison";

export function MbtiReaderPage({
  kind,
  ...props
}: ComponentPropsWithoutRef<"main"> & { kind: ReaderKind }) {
  return (
    <main
      {...props}
      className={`mx-auto w-full max-w-[80rem] space-y-8 px-[var(--fm-container-gutter)] py-8 sm:py-10 [&_[id]]:scroll-mt-[calc(var(--fm-space-30)+var(--fm-space-10))] lg:[&_[id]]:scroll-mt-24 ${kind === "comparison" ? "[&_table]:min-w-[36rem]" : ""}`}
    />
  );
}

export function MbtiReaderHero({
  kind,
  id,
  title,
  children,
  visual,
  footer,
  quote,
  slug,
  locale,
  intro,
  summary,
}: {
  kind: ReaderKind;
  id: string;
  title: ReactNode;
  children?: ReactNode;
  visual?: ReactNode;
  footer?: ReactNode;
  slug: string;
  locale: DisplayLocale;
  intro?: ReactNode;
  summary?: string | null;
  quote?: ReactNode;
}) {
  const codes = slug.toUpperCase().split("-VS-");
  const valid = codes.every((c) => /^[EI][NS][TF][JP](-[AT])?$/.test(c));
  const lead =
    summary?.match(/^.*?(?:[。！？]|[.!?](?=\s|$)|\n)/u)?.[0] || summary;
  const rest = summary?.slice(lead?.length).trim();
  const chapter = codes[0].endsWith("-A")
    ? "relationships"
    : codes[0].endsWith("-T")
      ? "career"
      : "traits";
  return (
    <>
      <section className={styles.surface+" "+studio.banner} id={id} data-reader={kind}>
        <div className={studio.lead}>
          <h1>{title}</h1>
          {intro}
          {lead && <p>{lead}</p>}
          {kind === "comparison" && children}
          <a className={studio.jump} href="#reader-start">
            {
              { zh: "查看正文", "zh-TW": "閱讀解析", en: "Read the guide" }[
                locale
              ]
            }{" "}
            ↓
          </a>
        </div>
        {valid && codes.length === 2 ? (
          <ComparisonStudio codes={codes} locale={locale} />
        ) : valid ? (
          <Image
            className={studio.art}
            alt=""
            width={768}
            height={512}
            unoptimized
            priority
            src={`/images/mbti/result-chapters/${codes[0].slice(0, 4).toLowerCase()}/${chapter}.webp`}
          />
        ) : (
          visual
        )}
        {footer && <div className={studio.actions}>{footer}</div>}
      </section>
      <div id="reader-start" className={studio.panel}>
        {valid && <div className={studio.legacy}>{visual}</div>}
        {rest && <p className="whitespace-pre-line">{rest}</p>}
        {kind === "detail" && children}
        {quote}
      </div>
    </>
  );
}

export const mbtiReaderMobileLinkClass =
  "rounded-full border border-[rgba(16,24,40,0.10)] bg-[var(--fm-surface)] px-4 py-2 text-sm font-semibold text-[var(--fm-text)] transition hover:border-[var(--fm-accent)] hover:text-[var(--fm-accent)]";
export const mbtiReaderDesktopLinkClass =
  "group flex items-center justify-between gap-3 border-b border-[rgba(16,24,40,0.08)] px-3 py-3 text-sm font-semibold text-[#3d4652] transition hover:bg-[rgba(23,98,135,0.06)] hover:text-[var(--fm-accent)]";

export function MbtiReaderMobileNav({
  children,
  ...props
}: ComponentPropsWithoutRef<"nav">) {
  return (
    <nav
      {...props}
      className="sticky top-20 z-20 -mx-1 overflow-x-auto rounded-2xl border border-[rgba(16,24,40,0.10)] bg-[var(--fm-hub-sticky-bg)] p-2 shadow-[var(--fm-shadow-sm)] backdrop-blur lg:hidden"
    >
      <div className="flex min-w-max gap-2">{children}</div>
    </nav>
  );
}

export function MbtiReaderToc({
  title,
  label,
  children,
  ...props
}: ComponentPropsWithoutRef<"div"> & { title: string; label: string }) {
  return (
    <div {...props}>
      <p className="m-0 pb-3 text-base font-semibold text-[#2f3744]">{title}</p>
      <nav aria-label={label} className="mt-2">
        <ul className="m-0 list-none space-y-0 p-0">{children}</ul>
      </nav>
    </div>
  );
}

export function MbtiReaderColumns({
  kind,
  children,
}: {
  kind: ReaderKind;
  children: ReactNode;
}) {
  const comparison = kind === "comparison";
  return (
    <div
      className={`${studio.columns} grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)] ${comparison ? "" : "xl:items-start"}`}
      data-testid={
        comparison
          ? "personality-comparison-reading-layout"
          : "personality-detail-v85-reading-layout"
      }
    >
      {children}
    </div>
  );
}

export function MbtiReaderAside(props: ComponentPropsWithoutRef<"aside">) {
  return (
    <aside {...props} className="sticky top-24 hidden self-start lg:block" />
  );
}

export function MbtiReaderSections(props: ComponentPropsWithoutRef<"section">) {
  return <section {...props} className={styles.profile} />;
}

export function MbtiFaqAnswer({ markdown }: { markdown: string }) {
  return (
    <div className="mt-2 space-y-3 text-sm leading-7 text-[var(--fm-text-muted)]">
      {renderSimpleMarkdown(markdown, {
        allowImages: false,
        minimumHeadingLevel: 4,
      })}
    </div>
  );
}

export function MbtiComparisonFaq({
  id,
  title,
  items,
  ...props
}: ComponentPropsWithoutRef<"section"> & {
  id: string;
  title: string;
  items: ReadonlyArray<{ question: string; answer: string }>;
}) {
  if (items.length === 0) return null;

  return (
    <section
      {...props}
      id={id}
      className="rounded-[1.25rem] border border-[rgba(16,24,40,0.10)] bg-white p-5 shadow-[0_12px_35px_rgba(15,23,42,0.05)]"
      data-authority-source="comparison_public_projection_v1"
    >
      <h2 className="m-0 text-xl font-semibold text-[var(--fm-text)]">
        {title}
      </h2>
      <div className="mt-4 space-y-4">
        {items.map((item) => (
          <article
            key={item.question}
            className="border-t border-[var(--fm-border)] pt-4 first:border-t-0 first:pt-0"
          >
            <h3 className="m-0 text-base font-semibold text-[var(--fm-text)]">
              {item.question}
            </h3>
            <MbtiFaqAnswer markdown={item.answer} />
          </article>
        ))}
      </div>
    </section>
  );
}
