"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { TrackedEntryCtaLink } from "@/components/analytics/TrackedEntryCtaLink";
import { hollandDimensions, hollandPoint, hollandText, type HollandLocale } from "@/lib/tests/hollandLanding";
import { SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";
import { DEFAULT_RIASEC_FORM_CODE, RIASEC_SCALE_CODE, resolveRiasecFormMeta } from "@/lib/riasec/forms";
import styles from "./holland-flagship.module.css";

const InlineTake = lazy(() => import("@/app/(localized)/[locale]/tests/[slug]/take/QuizTakeClient"));

export function HollandInlineStart({ locale, href, name }: { locale: HollandLocale; href: string; name: string }) {
  const t = hollandText(locale);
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
  const placeholder = <p className={styles.inlinePlaceholder}>{t("题目加载后即可在这里作答。","Questions will appear here when ready.","題目載入後就能在這裡作答。")}</p>;
  return <section ref={ref} className={styles.practice} data-holland-inline data-simplified-inline
    aria-label={t("霍兰德职业兴趣测试作答", "Holland career interest test questions", "霍蘭德職業興趣測驗作答")}>
    <Suspense fallback={placeholder}>
      {visible ? <InlineTake slug={SCALE_CANONICAL_SLUG_MAP.RIASEC} testTitle={name} scaleCode={RIASEC_SCALE_CODE}
        formCode={formCode} questionCount={questionCount} estimatedMinutes={estimatedMinutes} inlineContinueHref={href} /> : placeholder}
    </Suspense>
  </section>;
}

export function HollandFlagshipHexagon({ locale }: { locale: HollandLocale }) {
  const [active, setActive] = useState(1);
  const t = hollandText(locale);
  const names = [
    t("现实", "Realistic", "實作"), t("研究", "Investigative", "研究"), t("艺术", "Artistic", "藝術"),
    t("社会", "Social", "社會"), t("企业", "Enterprising", "企業"), t("常规", "Conventional", "事務"),
  ];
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
      {t("相邻", "Adjacent", "相鄰")} · {neighbors.map(label).join(" / ")}<br />
      {t("对角", "Opposite", "對角")} · {label(opposite)}
    </figcaption>
  </figure>;
}

export function HollandFlagshipSticky({ href, label, name, eventProperties }: {
  href: string; label: string; name: string; eventProperties: Record<string, string>
}) {
  const [top, setTop] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setTop(window.scrollY < 650 ? null : Math.max(0,
      Math.round(document.querySelector("[data-site-header]")?.getBoundingClientRect().bottom ?? 0)));
    const header = document.querySelector("[data-site-header]");
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    if (header) observer?.observe(header);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  if (top === null) return null;
  return <div className={styles.sticky} data-holland-sticky style={{ top }}>
    <div><strong>{name}</strong><TrackedEntryCtaLink className={styles.primary} href={href} prefetch={false}
      eventProperties={eventProperties}>{label}<ArrowRight size={15} aria-hidden /></TrackedEntryCtaLink></div>
  </div>;
}
