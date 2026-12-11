"use client";

import { useState } from "react";
import { CodeBadges, InterestReportCard, InterestReportChart } from "./HollandReportPreview";
import type { HollandDimension } from "@/lib/tests/hollandLanding";
import styles from "./holland-landing.module.css";

type Score = { code: HollandDimension; label: string; score: number };

export function Career94HeroReport({ language, profile, code, tie, scores, labels }: {
  language: string;
  profile: string;
  code: string;
  tie: string;
  scores: readonly Score[];
  labels: {
    title: string;
    example: string;
    tabs: readonly [string, string, string];
    code: string;
    tie: string;
    score: string;
    reading: string;
    action: string;
    tip: string;
  };
}) {
  const [view, setView] = useState(0);
  return <InterestReportCard language={language} title={labels.title} example={labels.example}>
    <div className={styles.sampleTabs} role="group" aria-label={labels.title}>
      {labels.tabs.map((label, index) => <button key={label} type="button" aria-pressed={view === index}
        aria-controls="career94-hero-sample" onClick={() => setView(index)}>{label}</button>)}
    </div>
    <div id="career94-hero-sample" aria-live="polite">
      <div className={styles.reportSummary}>
        <div><p>{labels.code}</p><CodeBadges code={code} /></div>
        <div><p>{labels.tie}</p><b>{tie}</b></div>
      </div>
      {view === 0 ? <InterestReportChart dimensions={scores} ranked={[...scores].sort((a, b) => b.score - a.score)} scoresLabel={labels.score} />
        : <div className={styles.reportTip}><b>{profile}</b><span>{view === 1 ? labels.reading : labels.action}</span></div>}
      {view !== 2 && <div className={styles.reportTip}><b>{labels.tip}</b><span>{labels.action}</span></div>}
    </div>
  </InterestReportCard>;
}
