"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { DisplayLocale, Locale } from "@/lib/i18n/locales";
import { loadTraditionalAssessmentText } from "@/lib/tests/traditionalAssessmentDisplay";

type Copy = (text: string) => string;
const CopyContext = createContext<Copy | null>(null);

export function TraditionalQuestionnaireCopy({
  children,
  loadingText = "正在準備題目…",
  failureText = "題目暫時無法載入，請重新整理後再試。",
}: { children: ReactNode; loadingText?: string; failureText?: string }) {
  const [copy, setCopy] = useState<Copy | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    let current = true;
    void loadTraditionalAssessmentText().then(
      (translate) => { if (current) setCopy(() => translate); },
      () => { if (current) setUnavailable(true); },
    );
    return () => { current = false; };
  }, []);
  if (!copy) return <p role="status">{unavailable ? failureText : loadingText}</p>;
  return <CopyContext.Provider value={copy}>{children}</CopyContext.Provider>;
}

const originalText: Copy = (text) => text;

export function useQuestionnaireDisplayCopy() {
  const copy = useContext(CopyContext);
  return { displayText: copy ?? originalText, traditional: copy !== null };
}

/** Resolve presentation independently of the question bank and analytics locale. */
export function questionnaireDisplayLocale(sourceLocale: Locale, traditional: boolean): DisplayLocale {
  return traditional && sourceLocale === "zh" ? "zh-TW" : sourceLocale;
}

export function questionnaireSourceLocale(displayLocale: DisplayLocale): Locale {
  return displayLocale === "zh-TW" ? "zh" : displayLocale;
}
