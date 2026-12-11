import type { ReactNode } from "react";
import iq from "./trio/iq-an-landing.module.css";
import styles from "./assessment-editorial-slots.module.css";

type Slot = {
  id: string;
  number: string;
  title: string;
  question: string;
  tone?: "dark" | "warm";
  source: string;
  pending?: { direction: string; keywords: string; layout: "portrait" | "chart" | "interval" };
};

export function AssessmentEditorialSlots({ slots, content, showPlaceholders, labels }: {
  slots: readonly Slot[];
  content: Readonly<Partial<Record<string, ReactNode>>>;
  showPlaceholders: boolean;
  labels: { navigation: string; sectionCount: (count: number) => string; pending: string; reference: string; keywords: string };
}) {
  const visible = slots.filter(slot => slot.pending ? showPlaceholders : content[slot.id] != null);
  return <div className={styles.editorial} data-assessment-editorial-slots>
    <nav className={`${iq.toc} ${styles.toc}`} aria-label={labels.navigation} data-assessment-slot-nav>
      <strong>{labels.navigation}<span>{labels.sectionCount(visible.length)}</span></strong>
      <ol>{visible.map(slot => <li key={slot.id}><a href={`#${slot.id}`} data-index={slot.number}>
        {slot.title}{slot.pending && <small>{labels.pending}</small>}
      </a></li>)}</ol>
    </nav>
    {visible.map(slot => <section id={slot.id} key={slot.id} className={iq.section} data-tone={slot.tone}
      data-assessment-slot={slot.number} aria-labelledby={`${slot.id}-heading`}>
      <div className={iq.wrap}>
        <div className={iq.heading}><span>{slot.question}</span><h2 id={`${slot.id}-heading`}>{slot.title}</h2></div>
        {slot.pending ? <article data-assessment-placeholder data-layout={slot.pending.layout} className={styles.placeholder}>
          <div className={styles.placeholderCopy}>
            <p className={styles.slotLabel}>Slot {slot.number} · {labels.pending}</p>
            <h3>{labels.reference} {slot.source}</h3>
            <p>{slot.pending.direction}</p>
            <p><strong>{labels.keywords}</strong> {slot.pending.keywords}</p>
          </div>
          <div aria-hidden="true" className={styles.placeholderLayout}>
            {Array.from({length: slot.pending.layout === "portrait" ? 8 : 1}, (_, i) => <span key={i} />)}
          </div>
        </article> : content[slot.id]}
      </div>
    </section>)}
  </div>;
}
