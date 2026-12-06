"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { DisplayLocale } from "@/lib/i18n/locales";
import dynamic from "next/dynamic";
import { IQ_CANONICAL_SCALE_CODE, IQ_MIXED_52_BANK_ID, IQ_PUBLIC_SLUG } from "@/lib/iq/constants";
import { IqInlineQuestionLoading } from "@/components/quiz/iq/IqFocusedTake";
import styles from "./iq-five-landing.module.css";

function QuestionLoading() {
  return <div className={styles.inlineLoading} role="status">
    <p>正在加载题目…</p>
  </div>;
}

const QuizTakeClient = dynamic(() => import("@/app/(localized)/[locale]/tests/[slug]/take/QuizTakeClient"), {
  ssr: false,
  loading: QuestionLoading,
});

const EditorialQuizTakeClient = lazy(() => import("@/app/(localized)/[locale]/tests/[slug]/take/QuizTakeClient"));

export function IqInlineStart({ takeHref, editorial = false, locale = "zh" }: {
  takeHref: string;
  editorial?: boolean;
  locale?: DisplayLocale;
}) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current || visible) return;
    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) setVisible(true);
    }, { rootMargin: "0px 0px 220px" });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible]);

  const TakeClient = editorial ? EditorialQuizTakeClient : QuizTakeClient;
  const loading = editorial ? <IqInlineQuestionLoading locale={locale} /> : <QuestionLoading />;
  const testTitle = locale === "en" ? "IQ Test" : locale === "zh-TW" ? "智力測驗" : "智商测试";
  const takeLabel = locale === "en" ? "Open the test" : locale === "zh-TW" ? "開啟正式作答頁" : "打开正式答题页";

  return <div ref={ref} className={styles.inlineTake}>
    <Suspense fallback={loading}>
      {visible ? <TakeClient slug={IQ_PUBLIC_SLUG} testTitle={testTitle} scaleCode={IQ_CANONICAL_SCALE_CODE}
        formCode={IQ_MIXED_52_BANK_ID} questionCount={52} inlineContinueHref={takeHref} inlineEditorial={editorial} /> : loading}
    </Suspense>
    {!editorial && <noscript><p><a href={takeHref}>{takeLabel}</a></p></noscript>}
  </div>;
}
