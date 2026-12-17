import type { ReactNode } from "react";
import type { DisplayLocale } from "@/lib/i18n/locales";
import styles from "./IqFocusedTake.module.css";

export function IqFocusedTake({ locale, total, current, answered, prompt, artwork, children, actions, inline = false, editorial = false }: {
  locale: DisplayLocale;
  total: number;
  current: number;
  answered: number;
  prompt: string;
  artwork: ReactNode;
  children: ReactNode;
  actions: ReactNode;
  inline?: boolean;
  editorial?: boolean;
}) {
  const text = (zh: string, tw: string, en: string) => locale === "en" ? en : locale === "zh-TW" ? tw : zh;
  const saveNote = text("进度保存在此设备", "進度儲存在此裝置", "Progress is saved on this device");
  const simple = inline && editorial;
  const stable = (locale === "zh" && (editorial || !inline)) || (simple && (locale === "zh-TW" || locale === "en"));
  const Title = inline ? "h3" : "h1";
  return <section className={styles.shell} data-stable={stable || undefined} data-inline={inline || undefined} data-editorial={editorial || undefined} aria-labelledby={simple ? "iq-take-prompt" : "iq-take-title"}>
    <div className={styles.frame}>
      {(!simple || stable) && <header className={styles.header}>
        {!simple && <Title id="iq-take-title">{text("智商测试", "智商測驗", "IQ Test")}</Title>}
        <div className={styles.progressLine}>
          <strong aria-live="polite">{stable && locale === "zh" ? `第 ${current} 题，共 ${total} 题` : text(`第 ${current} 题 / 共 ${total} 题`, `第 ${current} 題 / 共 ${total} 題`, `Question ${current} / ${total}`)}</strong>
          {stable && <span>{Math.round(answered * 100 / total)}%</span>}
        </div>
        <progress className={styles.progress} value={answered} max={total}
          aria-label={text("已答题进度", "已答題進度", "Answered questions")} />
      </header>}
      <article key={editorial ? current : undefined} className={styles.question} data-testid="iq-take-question-panel" aria-labelledby="iq-take-prompt">
        <h2 id="iq-take-prompt">{prompt}</h2>
        {artwork}
        {children}
        {simple && <p className={styles.inlineHint}>{text("观察图形的变化规律，选出能补全图案的一项。", "觀察圖形的變化規律，選出能補全圖案的選項。", "Look for the pattern and choose the option that completes the matrix.")}</p>}
      </article>
      {actions && <div className={styles.actions}>
        {actions}
        <span className={styles.destination}>{saveNote}</span>
      </div>}
    </div>
  </section>;
}

export function IqInlineQuestionLoading({ locale = "zh", inline = true, editorial = true }: { locale?: DisplayLocale; inline?: boolean; editorial?: boolean } = {}) {
  return <div className={styles.shell} data-stable={locale === "zh" || undefined} data-inline={inline || undefined} data-editorial={editorial || undefined} role="status"
    data-testid={inline ? "iq-inline-question-loading" : "iq-take-loading-state"}>
    <div className={styles.frame}>
      <div className={styles.question}>
        <p className={styles.loadingLabel}>{locale === "en" ? "Loading the question…" : locale === "zh-TW" ? "正在載入題目…" : "正在加载题目…"}</p>
        <div className={`${styles.stem} ${styles.loadingMatrix}`} aria-hidden="true" />
        <div className={styles.visualBoard} aria-hidden="true">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className={`${styles.visualChoice} ${styles.loadingChoice}`} />
          ))}
        </div>
        <span className={styles.loadingHintSpace} aria-hidden="true" />
      </div>
    </div>
  </div>;
}
