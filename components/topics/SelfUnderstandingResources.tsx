import {atlas} from "@/lib/encyclopedia/atlas";
import { Illustration } from "./reading/Reading";
import styles from "./reading/reading.module.css";
import type { traditionalTopicLinks } from "./traditionalTopicLinks";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { type DisplayLocale } from "@/lib/i18n/locales";
import { displayNavigationPath } from "@/lib/i18n/traditionalRoutes";
import { getSelfUnderstandingResources } from "@/lib/navigation/selfUnderstandingResources";

const linkFocus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fm-focus)] focus-visible:ring-offset-4";

export function SelfUnderstandingResources({ locale, traditionalCopy, readingLinks }: {
  locale: DisplayLocale;
  traditionalCopy?: (text: string) => string;
  readingLinks?: Awaited<ReturnType<typeof traditionalTopicLinks>>;
}) {
  const taiwan = locale === "zh-TW";
  const zh = locale === "zh";
  const resources = getSelfUnderstandingResources(locale);
  const copy = (text: string) => traditionalCopy?.(text) ?? text;
  const withLocale = (path: string) => readingLinks?.href(path) ?? displayNavigationPath(path, locale);
  const questions = taiwan ? ["了解概念", "讀懂結果", "實際應用"] : zh ? ["了解概念", "读懂结果", "实际应用"] : ["The concept", "Your result", "In practice"];

  return (
    <>
      <section aria-labelledby="self-understanding-title" className="pb-8 pt-6 md:pb-10 md:pt-8">
        <h1 id="self-understanding-title" className="mb-3 mt-3 font-serif text-3xl font-semibold tracking-tight text-[var(--fm-text-main)] md:text-4xl">{taiwan ? "認識自己，從好問題開始。" : zh ? "认识自己，从好问题开始。" : "Understand yourself. Start with a good question."}</h1>
        <p className="m-0 max-w-3xl text-sm leading-7 text-[var(--fm-text-muted)] md:text-base">{taiwan ? "了解概念，讀懂結果，找到適合自己的做法。" : zh ? "了解概念，读懂结果，找到适合自己的实践。" : "Understand the concepts, read your results, and find practical next steps."}</p>
      </section>
      <div id="explore-directions" aria-label={taiwan ? "八個自我探索方向" : zh ? "八个自我探索方向" : "Eight directions for self-exploration"} className={styles.directory+" grid scroll-mt-24 gap-5 md:grid-cols-2"}>
        {resources.map((item, index) => (
          <section key={item.id} id={item.id} aria-labelledby={`${item.id}-title`} className="min-w-0 scroll-mt-24 border-t border-[var(--fm-border-subtle)] py-6">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[var(--fm-text-muted)]">0{index + 1}</span>
              <h2 id={`${item.id}-title`} className="m-0 font-serif text-xl font-semibold text-[var(--fm-text-main)] md:text-2xl">{copy(item.title)}</h2><Illustration family={item.id}/>
            </div>
            <ol className="m-0 mt-3 list-none p-0">
              {item.paths.map((path, step) => readingLinks?.unresolved(path.href) ? (
                <li key={step} className="py-2">{copy(path.label)}</li>
              ) : (
                <li key={step}>
                  <Link href={withLocale(path.href)} prefetch={false} className={`group flex min-h-11 items-center gap-3 rounded-sm py-2 text-sm text-[var(--fm-text-main)] transition-colors hover:text-[#526223] ${linkFocus}`}>
                    <span className="w-16 shrink-0 text-xs text-[var(--fm-text-muted)]">{questions[step]}</span>
                    <span className="font-semibold underline decoration-[var(--fm-border-subtle)] underline-offset-4 group-hover:decoration-current">{copy(path.label)}{taiwan && withLocale(path.href).startsWith("/zh/") ? "（簡體中文）" : null}</span>
                    <ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none" />
                  </Link>
                </li>
              ))}
            </ol>
            {[
              ...Object.entries(atlas)
                .filter(([, v]) => v.entry && v.group === item.id)
                .map(([path, v]) => ({ href: "/" + locale + path, label: v.titles[zh ? 0 : taiwan ? 1 : 2] })),
              ...(item.relatedTest ? [{ href: withLocale(item.relatedTest.href), label: item.relatedTest.label }] : []),
            ].map(({ href, label }) => (
              <a className="block py-2 font-semibold underline" key={href} href={href}>{label}</a>
            ))}
            <Link href={withLocale(item.testHref)} prefetch={false} className={`mt-1 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-[var(--fm-text-muted)] hover:text-[var(--fm-text-main)] hover:underline ${linkFocus}`}>
              {taiwan ? "想了解自己的結果？查看測驗" : zh ? "想了解自己的结果？查看测评" : "Explore your own result: view assessment"}<ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </section>
        ))}
      </div>
    </>
  );
}
