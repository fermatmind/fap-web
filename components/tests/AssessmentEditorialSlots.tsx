import type { ReactNode } from "react";
import iq from "./trio/iq-an-landing.module.css";
import styles from "./assessment-editorial-slots.module.css";

type Slot = {
  id: string;
  number: string;
  title: string;
  question: string;
  tone?: "dark" | "warm";
};

export function AssessmentEditorialSlots({ slots, content, labels }: {
  slots: readonly Slot[];
  content: Readonly<Partial<Record<string, ReactNode>>>;
  labels: { navigation: string; sectionCount: (count: number) => string };
}) {
  const visible = slots.filter(slot => content[slot.id] != null);
  return <div className={styles.editorial} data-assessment-editorial-slots>
    <nav className={`${iq.toc} ${styles.toc}`} aria-label={labels.navigation} data-assessment-slot-nav>
      <strong>{labels.navigation}<span>{labels.sectionCount(visible.length)}</span></strong>
      <ol>{visible.map(slot => <li key={slot.id}><a href={`#${slot.id}`} data-index={slot.number}>
        {slot.title}
      </a></li>)}</ol>
    </nav>
    {visible.map(slot => <section id={slot.id} key={slot.id} className={iq.section} data-tone={slot.tone}
      data-assessment-slot={slot.number} aria-labelledby={`${slot.id}-heading`}>
      <div className={iq.wrap}>
        <div className={iq.heading}><span>{slot.question}</span><h2 id={`${slot.id}-heading`}>{slot.title}</h2></div>
        {content[slot.id]}
      </div>
    </section>)}
  </div>;
}
