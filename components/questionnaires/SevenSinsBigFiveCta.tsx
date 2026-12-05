"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { sevenSinsShareCopy } from "@/lib/questionnaires/sevenSinsShareCopy";
import { trackPublicResultCta, trackSevenSinsBigFiveView } from "@/lib/tracking/publicResultCta";
import styles from "./SevenSinsOverview.module.css";

export function SevenSinsBigFiveCta({ locale }: { locale: DisplayLocale }) {
  const href = `/${locale}/tests/big-five-personality-test-ocean-model`;
  const link = useRef<HTMLAnchorElement>(null);
  const reported = useRef(new Set<DisplayLocale>());

  useEffect(() => {
    const element = link.current;
    if (!element || reported.current.has(locale)) return;
    let frame = 0;
    const checkVisibility = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (reported.current.has(locale) || document.visibilityState !== "visible") return;
        const { top, bottom, left, right } = element.getBoundingClientRect();
        if (top < 0 || bottom > window.innerHeight || left < 0 || right > window.innerWidth) return;
        const hit = document.elementFromPoint((left + right) / 2, (top + bottom) / 2);
        if (element.contains(hit) && trackSevenSinsBigFiveView(locale)) {
          reported.current.add(locale);
          stop();
        }
      });
    };
    function stop() {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", checkVisibility);
      window.removeEventListener("resize", checkVisibility);
      window.removeEventListener("fm:analytics-consent-updated", checkVisibility);
      document.removeEventListener("visibilitychange", checkVisibility);
    }
    window.addEventListener("scroll", checkVisibility, { passive: true });
    window.addEventListener("resize", checkVisibility);
    window.addEventListener("fm:analytics-consent-updated", checkVisibility);
    document.addEventListener("visibilitychange", checkVisibility);
    checkVisibility();
    return stop;
  }, [locale]);

  return <div className={styles.bigFiveBridge} data-seven-sins-big-five>
    <Link ref={link} prefetch={false} referrerPolicy="no-referrer" href={href}
      onClick={() => trackPublicResultCta(locale, href, "questionnaire_result_bigfive", "BIG5_OCEAN")}>
      {sevenSinsShareCopy[locale].options[0]} →
    </Link>
  </div>;
}
