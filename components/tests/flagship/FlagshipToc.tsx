import type { ReactNode } from "react";
import iq from "../trio/iq-an-landing.module.css";
import styles from "../assessment-editorial-slots.module.css";

import type { ChapterHeading, Thirteen } from "@/content/tests/flagship/schema";

export function FlagshipToc({ slots, content, labels }: {
  slots: Thirteen<ChapterHeading>;
  content: Readonly<Partial<Record<string, ReactNode>>>;
  labels: { navigation: string; sectionCount: (count: number) => string };
}) {
  const visible = slots;
  const groups = visible.flatMap((slot, i) => slot.group ? [{ title: slot.group, start: i }] : []);
  const entry = (slot: ChapterHeading) => <li key={slot.id}>
    <a href={`#${slot.id}`} data-index={slot.number}>{slot.title}</a>
  </li>;
  return <div className={styles.editorial} data-assessment-editorial-slots>
    <nav className={`${iq.toc} ${styles.toc}`} aria-label={labels.navigation} data-assessment-slot-nav>
      <strong>{labels.navigation}<span>{labels.sectionCount(visible.length)}</span></strong>
      {groups.length && groups[0].start === 0 ? <div data-reading-guide>
        {groups.map(({ title, start }, i) => <div key={title}>
          <b>{title}</b>
          <ol start={start + 1} aria-label={title}>{visible.slice(start, groups[i + 1]?.start).map(entry)}</ol>
        </div>)}
      </div> : <ol>{visible.map(entry)}</ol>}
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
