"use client";

import { useEffect, useState, type ComponentProps } from "react";
import { loadTraditionalAssessmentText } from "@/lib/tests/traditionalAssessmentDisplay";
import { JungReportView } from "./JungReportView";

export function JungResult({ displayLocale, ...props }: Omit<ComponentProps<typeof JungReportView>, "translate">) {
  const display = displayLocale ?? props.locale;
  const [converter, setConverter] = useState<((text: string) => string) | null>(null);
  useEffect(() => {
    let active = true;
    if (display === "zh-TW") void loadTraditionalAssessmentText().then(value => { if (active) setConverter(() => value); });
    return () => { active = false; };
  }, [display]);
  return <JungReportView {...props} displayLocale={display} translate={converter ?? undefined} />;
}
