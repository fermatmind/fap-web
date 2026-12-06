"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import type { DisplayLocale } from "@/lib/i18n/locales";

export function IqMemoryOptions({ stimulus, exposed, onExpose, locale, children }: {
  stimulus: string;
  exposed: boolean;
  onExpose: () => void;
  locale: DisplayLocale;
  children: ReactNode;
}) {
  const [stage, setStage] = useState(exposed ? "answer" : "ready");
  const text = (zh: string, tw: string, en: string) => locale === "en" ? en : locale === "zh-TW" ? tw : zh;
  useEffect(() => {
    if (stage !== "show") return;
    const hide = window.setTimeout(() => setStage("answer"), 5500);
    return () => window.clearTimeout(hide);
  }, [stage]);
  if (stage === "answer") return children;
  return <div className="flex min-h-40 flex-col items-center justify-center gap-4 rounded-lg bg-slate-50 px-4 text-center">
    {stage === "ready" ? <>
      <p className="text-sm">{text("点击后，序列会显示约 5 秒。序列消失后作答。", "點選後，序列會顯示約 5 秒。序列消失後作答。", "The sequence will appear for about five seconds, then you can answer.")}</p>
      <Button type="button" onClick={() => { onExpose(); setStage("show"); }}>
        {text("显示序列", "顯示序列", "Show sequence")}
      </Button>
    </> : <p className="whitespace-pre-wrap text-3xl font-semibold tabular-nums" aria-live="polite">{stimulus}</p>}
  </div>;
}
