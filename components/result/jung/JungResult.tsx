"use client";

import { useEffect, useState, type ComponentProps } from "react";
import { loadTraditionalAssessmentText } from "@/lib/tests/traditionalAssessmentDisplay";
import { JungReportView } from "./JungReportView";

export function JungResult(props: Omit<ComponentProps<typeof JungReportView>, "translate">) {
  const [translate, setTranslate] = useState<((text: string) => string)>();
  const displayLocale = props.displayLocale;
  useEffect(() => {
    if (displayLocale !== "zh-TW") return;
    let active = true;
    void loadTraditionalAssessmentText().then(copy => {
      if (active) setTranslate(() => copy);
    });
    return () => { active = false; };
  }, [displayLocale]);

  return <JungReportView {...props} translate={translate} />;
}
