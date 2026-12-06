import type { ReactNode } from "react";
import type { DisplayLocale } from "@/lib/i18n/locales";
import styles from "./IqFocusedTake.module.css";

export function IqFocusedTake({ locale, total, current, answered, prompt, artwork, children, actions }: {
  locale: DisplayLocale;
  total: number;
  current: number;
  answered: number;
  prompt: string;
  artwork: ReactNode;
  children: ReactNode;
  actions: ReactNode;
}) {
  const text = (zh: string, tw: string, en: string) => locale === "en" ? en : locale === "zh-TW" ? tw : zh;
  const saveNote = text("进度保存在此设备", "進度儲存在此裝置", "Progress is saved on this device");
  return <section className={styles.shell} aria-labelledby="iq-take-title">
    <div className={styles.frame}>
      <header className={styles.header}>
        <h1 id="iq-take-title">{text("智商测试", "智商測驗", "IQ Test")}</h1>
        <div className={styles.progressLine}>
          <strong aria-live="polite">{text(`第 ${current} 题 / 共 ${total} 题`, `第 ${current} 題 / 共 ${total} 題`, `Question ${current} / ${total}`)}</strong>
        </div>
        <progress className={styles.progress} value={answered} max={total}
          aria-label={text("已答题进度", "已答題進度", "Answered questions")} />
      </header>
      <article className={styles.question} data-testid="iq-take-question-panel" aria-labelledby="iq-take-prompt">
        <h2 id="iq-take-prompt">{prompt}</h2>
        {artwork}
        {children}
      </article>
      <div className={styles.actions}>
        {actions}
        <span className={styles.destination}>{saveNote}</span>
      </div>
    </div>
  </section>;
}
