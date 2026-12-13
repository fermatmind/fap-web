"use client";
import { last } from "@/lib/browser/compat";
import { wave3cVariant } from "@/lib/questionnaires/wave3cScope";
import { wave3bArchetypeVariant } from "@/lib/questionnaires/archetypeResultCard";
import { stableTakeSlugs } from "@/lib/entertainment/stableTake";
import { archiveTopic } from "@/lib/entertainment/archive90";
import { ArchiveQuestionnaireNextStep } from "./ArchiveQuestionnaireExperience";
import { useQuestionnaireDisplayCopy } from "./TraditionalQuestionnaireCopy";
import Link from "next/link";
import { useQuestionnaireAutoAdvance } from "./useQuestionnaireAutoAdvance";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n/locales";
import { QuestionnaireTakeContext } from "./QuestionnaireTakeContext";
import takeStyles from "@/components/quiz/AssessmentTake.module.css";
import styles from "./QuestionnaireTake.module.css";

/** Invoke each mounted engine's real start handler once, after hydration. */
export function QuestionnaireTakeSession({ children, title, minutes, locale, landing, autoStart = true, autoAdvance = true }: { children: ReactNode; title: string; minutes: number; locale: Locale; landing: string; autoStart?: boolean; autoAdvance?: boolean }) {
  const region = useRef<HTMLDivElement>(null), entered = useRef(false);
  useQuestionnaireAutoAdvance(region, autoAdvance);
  const [preparing, setPreparing] = useState(autoStart), [slow, setSlow] = useState(false);
  const { displayText } = useQuestionnaireDisplayCopy();
  const slug = last(landing.split("/")) ?? "";
  const stable = autoStart && (stableTakeSlugs.has(slug) || slug === "dark-triad");
  const archive = archiveTopic(slug);
  const archiveLocale = landing.startsWith("/zh-TW/") ? "zh-TW" : locale;
  const [archiveStage, setArchiveStage] = useState<"answer" | "result" | undefined>(stable && archive ? "answer" : undefined);
  const zh = locale === "zh";
  const shellText = (simplified: string, traditional: string) => archiveLocale === "zh-TW" ? traditional : displayText(simplified);
  useEffect(() => {
    const root = region.current;
    if (!root) return;
    if (!autoStart) {
      const url = new URL(window.location.href);
      url.searchParams.delete("start");
      window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
      if (!archive) return;
    }
    function enter() {
      if (!root) return;
      if (archive) {
        const engine = root.querySelector<HTMLElement>('[data-stage="answer"], [data-stage="result"]');
        const stage = engine?.dataset.stage;
        const waitingForReport = stage === "result" && (
          engine?.querySelector("[data-content-module-pending]") ||
          (engine?.hasAttribute("data-questionnaire-slug") && !engine.querySelector("[data-archive-report-ready]"))
        );
        // Keep the existing hint in the initial flow while the auto-start engine mounts.
        const visibleStage = stage === "answer" || stage === "result" ? stage : undefined;
        setArchiveStage(waitingForReport ? undefined : visibleStage ?? (stable ? "answer" : undefined));
      }
      if (!autoStart || entered.current) return;
      const engine = root.querySelector<HTMLElement>('[data-stage="answer"], [data-stage="result"], [data-jung56-progress]');
      if (engine) { entered.current = true; setPreparing(false); return; }
      if (root.querySelector("[data-take-version-selector]")) { entered.current = true; setPreparing(false); return; }
      const start = root.querySelector<HTMLButtonElement>("button[data-explore-start]:not(:disabled)");
      if (!start) return;
      const url = new URL(window.location.href);
      entered.current = true;
      start.click();
      url.searchParams.delete("start");
      window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
      setPreparing(false);
    }
    enter();
    const observer = new MutationObserver(enter);
    observer.observe(root, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["disabled", "data-stage", "data-archive-report-ready", "data-content-module-pending"],
    });
    const timer = autoStart ? window.setTimeout(() => setSlow(true), 12000) : undefined;
    return () => { observer.disconnect(); window.clearTimeout(timer); };
  }, [archive, autoStart, stable]);
  return <QuestionnaireTakeContext.Provider value>
    <main className={styles.main} data-stable-take={stable ? "quiz" : slug === "friendship-quiz" ? "creator" : undefined}>
      <div className={`${takeStyles.layout} ${styles.surface}`} data-questionnaire-take>
        <header className={takeStyles.headerRow}>
          <h1 className={takeStyles.testName}>{title}</h1>
          {minutes > 0 && <p className={takeStyles.time}>{zh ? shellText(`预计用时 ${minutes} 分钟`, `預計用時 ${minutes} 分鐘`) : `About ${minutes} minutes`}</p>}
        </header>
        {archiveStage === "answer" && archive && <p className="mb-4 leading-7" data-archive-90-hint>{archive.hint[archiveLocale]}</p>}
        {preparing && <div role="status" className={styles.preparing}>{slow ? (zh ? displayText("准备时间较长，可以刷新重试或返回介绍页。") : "Preparation is taking longer. Reload to retry or return to the introduction.") : (zh ? displayText("正在准备题目…") : "Preparing your questions…")}
          {slow && <div className="mt-4 flex flex-wrap gap-4"><button type="button" onClick={() => window.location.reload()}>{zh ? displayText("刷新重试") : "Reload and retry"}</button><Link prefetch={false} href={landing}>{zh ? shellText("返回测评介绍", "返回測驗介紹") : "Back to introduction"}</Link></div>}
        </div>}
        <div ref={region} className={styles.engine} data-preparing={preparing ? "true" : undefined}>{children}</div>
        {archiveStage === "result" && archive && !wave3bArchetypeVariant(slug) && !wave3cVariant(slug) && <ArchiveQuestionnaireNextStep slug={slug} locale={archiveLocale} />}
        <noscript><p>{zh ? shellText("答题需要JavaScript，请启用后刷新。", "答題需要 JavaScript，請啟用後重新整理。") : "Enable JavaScript and reload to answer."} <Link href={landing}>{zh ? shellText("返回测评介绍", "返回測驗介紹") : "Back to introduction"}</Link></p></noscript>
      </div>
    </main>
  </QuestionnaireTakeContext.Provider>;
}
