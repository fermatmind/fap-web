"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { hollandDimensions, hollandPoint, type HollandLocale } from "@/lib/tests/hollandLanding";
import { SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";
import { DEFAULT_RIASEC_FORM_CODE, RIASEC_SCALE_CODE, resolveRiasecFormMeta } from "@/lib/riasec/forms";
import { hollandInteraction } from "@/content/tests/flagship/holland/interaction";
import styles from "./holland-flagship.module.css";

const InlineTake = lazy(() => import("@/app/(localized)/[locale]/tests/[slug]/take/QuizTakeClient"));

export function HollandInlineStart({ locale, href, name }: { locale: HollandLocale; href: string; name: string }) {
  const copy = hollandInteraction[locale];
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current || visible) return;
    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible]);

  const { formCode, questionCount, estimatedMinutes } = resolveRiasecFormMeta(DEFAULT_RIASEC_FORM_CODE);
  const placeholder = <p className={styles.inlinePlaceholder}>{copy.firstPlaceholder}</p>;
  return <section ref={ref} className={styles.practice} data-holland-inline data-simplified-inline
    aria-label={copy.firstLabel}>
    <Suspense fallback={placeholder}>
      {visible ? <InlineTake slug={SCALE_CANONICAL_SLUG_MAP.RIASEC} testTitle={name} scaleCode={RIASEC_SCALE_CODE}
        formCode={formCode} questionCount={questionCount} estimatedMinutes={estimatedMinutes} inlineContinueHref={href} /> : placeholder}
    </Suspense>
  </section>;
}

export function HollandFlagshipHexagon({ locale }: { locale: HollandLocale }) {
  const [active, setActive] = useState(1);
  const copy = hollandInteraction[locale];
  const names = copy.hexagonNames;
  const points = hollandDimensions.map((_, i) => hollandPoint(i, 79));
  const neighbors = [(active + 5) % 6, (active + 1) % 6];
  const opposite = (active + 3) % 6;
  const label = (i: number) => `${hollandDimensions[i][0]} · ${names[i]}`;
  const [x, y] = points[active];
  return <figure className={styles.hex}>
    <div className={styles.hexPlot}>
      <svg viewBox="0 0 220 220" aria-hidden="true">
        {[79, 56, 32].map(r => <polygon key={r} points={points.map((_, i) => hollandPoint(i, r).join(",")).join(" ")} />)}
        {neighbors.map(i => <line key={i} x1={x} y1={y} x2={points[i][0]} y2={points[i][1]} />)}
        <line strokeDasharray="4 4" x1={x} y1={y} x2={points[opposite][0]} y2={points[opposite][1]} />
      </svg>
      {points.map(([left, top], i) => <button key={i} type="button" aria-label={label(i)} aria-pressed={active === i}
        data-letter={hollandDimensions[i][0]} style={{ left: `${left / 2.2}%`, top: `${top / 2.2}%` }}
        onClick={() => setActive(i)}>{hollandDimensions[i][0]}</button>)}
    </div>
    <figcaption aria-live="polite"><strong>{label(active)}</strong><br />
      {copy.adjacent} · {neighbors.map(label).join(" / ")}<br />
      {copy.opposite} · {label(opposite)}
    </figcaption>
  </figure>;
}
