import { MBTI_GUIDE_TYPES } from "@/lib/personality/mbtiTypeGuide";
import { MBTI_ENTRY_TEST_SLUG } from "@/lib/mbti/entryTracking";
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
      className={`mx-auto w-full max-w-[1320px] space-y-8 px-6 md:px-10 xl:px-12 py-8 sm:py-10 [&_[id]]:scroll-mt-[calc(var(--fm-space-30)+var(--fm-space-10))] lg:[&_[id]]:scroll-mt-24 ${kind === "comparison" ? "[&_table]:min-w-[36rem]" : ""}`}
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
  const pair = kind === "comparison";
  const base = codes[0].slice(0, 4),
    suffix = codes[0].slice(5);
  const names = codes.map(
    (c) =>
      MBTI_GUIDE_TYPES.find((t) => t.code === c.slice(0, 4))?.nickname[locale],
  );
  const text = (zh: string, tw: string, en: string) =>
    locale === "en" ? en : locale === "zh-TW" ? tw : zh;
  const at = base + "-A vs " + base + "-T";
  const atHref =
    "/" + locale + "/personality/" + at.replaceAll(" ", "-").toLowerCase();
  const subtitle = pair
    ? suffix
      ? text("自我确信与压力反应", "自信與壓力反應", "Confidence and stress")
      : text(
          names.join("型与") + "型",
          names.join("型與") + "型",
          names.join(" and "),
        )
    : suffix
      ? names[0] +
        " · " +
        (suffix === "A"
          ? text("自我确信型", "自信型", "Assertive")
          : text("动荡型", "動盪型", "Turbulent"))
      : names[0] + text("型", "型", "");
  const differing = [...base]
    .filter((x, i) => pair && x !== codes[1][i])
    .map((x) =>
      ["EI", "SN", "TF", "JP"]
        .find((a) => a.includes(x))
        ?.split("")
        .join("/"),
    )
    .join(" · ");
  const focus = MBTI_GUIDE_TYPES.find((t) => t.code === base)?.focus[locale];
  const scene = suffix
    ? focus +
      (locale === "en" ? " " : "") +
      text(
        "如果有人追问理由，你对自己的判断还有多少把握？",
        "如果有人追問原因，你對自己的判斷還有多少信心？",
        "How confident do you feel when someone asks you to explain your choice?",
      )
    : pair
      ? text(
          "先看看你们在哪些偏好上有所不同",
          "先看看彼此有哪些偏好不同",
          "Start with the preferences that differ",
        ) +
        " · " +
        differing
      : focus;
  return (
    <>
      <section
        className={styles.surface + " " + studio.banner}
        id={id}
        data-reader={kind}
      >
        <div className={studio.lead}>
          <h1>
            {valid ? (
              <>
                {pair
                  ? codes.join(" vs ")
                  : codes[0] + text(" 人格", " 人格", " personality")}
                <span>{subtitle}</span>
              </>
            ) : (
              title
            )}
          </h1>
          {intro}
          {pair && <p>{scene}</p>}
          {lead && <p>{lead}</p>}
          {!pair && <p>{scene}</p>}
          <div className={studio.heroLinks}>
            {pair ? (
              children
            ) : (
              <a href="#reader-start">
                {text("阅读解读", "閱讀解析", "Read the guide")} ↓
              </a>
            )}
            {pair ? (
              <a href="#reader-start">
                {text("查看对照", "查看對照", "Compare")} ↓
              </a>
            ) : (
              <a href={atHref}>{at} ↗</a>
            )}
          </div>
        </div>
        {valid ? <ComparisonStudio codes={codes} locale={locale} /> : visual}
      </section>
      <div id="reader-start" className={studio.panel}>
        {valid && <h2>{title}</h2>}
        {rest && <p className="whitespace-pre-line">{rest}</p>}
        {!pair && children}
        {quote}
        {!pair && footer && (
          <div className={studio.actions}>
            {suffix && (
              <a href={"/" + locale + "/personality/" + base.toLowerCase()}>
                {text("了解 ", "認識 ", "Explore ")}
                {base}
              </a>
            )}
            {locale === "zh-TW" && !suffix && <a href={atHref}>{at}</a>}
            {footer}
            {locale === "zh-TW" && (
              <a
                href={
                  "/zh-TW/tests/" + MBTI_ENTRY_TEST_SLUG + "#choose-version"
                }
              >
                比較 93 題與 144 題版本
              </a>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export function ReaderShortcut({
  slug,
  locale,
}: {
  slug: string;
  locale: DisplayLocale;
}) {
  const base = slug.slice(0, 4).toLowerCase();
  const target = slug.includes("-vs-")
    ? slug.split("-vs-")[0]
    : base + "-a-vs-" + base + "-t";
  return (
    <a className={studio.rail} href={"/" + locale + "/personality/" + target}>
      {target.toUpperCase().replace("-VS-", " vs ")} <span aria-hidden>↗</span>
    </a>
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
