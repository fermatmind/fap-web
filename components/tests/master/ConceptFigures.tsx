import type { ReactNode } from "react";
import s from "./concept.module.css";

export function HistoryLine({label, events, children}: {
  label: string;
  events: readonly (readonly [string, ReactNode, string])[];
  children: ReactNode;
}) {
  return <figure className={s.panel} aria-label={label}>
    <ol className={s.line}>{events.map(([year, title, detail]) =>
      <li key={year}><strong>{year}</strong><b>{title}</b><span>{detail}</span></li>)}</ol>
    <figcaption>{children}</figcaption>
  </figure>;
}

export function ConceptPair({label, children, caption}: {
  label: string; children: ReactNode; caption: ReactNode;
}) {
  return <figure className={s.panel} aria-label={label}>
    <div className={s.pair}>{children}</div>
    <figcaption>{caption}</figcaption>
  </figure>;
}
