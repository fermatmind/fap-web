import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import styles from "./landing.module.css";

type Action = { href: string; label: string };
type Section = { title: string; body: ReactNode };
type ResultRow = { id: string; name: string; detail: string; guide?: string };
export type EntertainmentPage = {
  slug: string;
  lang: string;
  theme: "midnight" | "garden" | "ocean";
  hero: {
    title: string;
    hook: string;
    description: string;
    facts: readonly string[];
    primary: Action;
  };
  sample: ReactNode;
  entry:
    | { kind: "quiz"; firstQuestion: ReactNode }
    | { kind: "challenge" | "tool"; launch: ReactNode }
    | { kind: "link" };
  summary: Section;
  method: Section & { origin?: ReactNode };
  profiles: {
    kind: "bands" | "dimensions" | "types";
    title: string;
    columns: readonly [string, string];
    rows: readonly ResultRow[];
  };
  interpretation?: Section;
  related?: Section;
  comparison?: {
    title: string;
    columns: readonly [string, string];
    rows: readonly ResultRow[];
  };
  faq: { title: string; items: readonly (readonly [string, string])[] };
  contentsLabel: string;
};
function Results({
  data,
}: {
  data:
    | EntertainmentPage["profiles"]
    | NonNullable<EntertainmentPage["comparison"]>;
}) {
  if (
    new Set(data.rows.map((r) => r.id)).size !== data.rows.length ||
    !data.rows.length
  )
    throw new Error("Expected nonempty, unique result IDs");
  return (
    <table aria-label={data.title}>
      <thead>
        <tr>
          {data.columns.map((c) => (
            <th key={c} scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.rows.map((r) => (
          <tr key={r.id}>
            <th scope="row">
              {r.guide ? <a href={r.guide}>{r.name}</a> : r.name}
            </th>
            <td>{r.detail}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function EntertainmentLanding({ page: p }: { page: EntertainmentPage }) {
  const { hero, entry, faq } = p;
  const start = (
    <a className={styles.start} href={hero.primary.href}>
      {hero.primary.label}
      <span aria-hidden>→</span>
    </a>
  );
  const sections = {
    summary: p.summary,
    method: {
      title: p.method.title,
      body: (
        <>
          {p.method.origin}
          {p.method.body}
        </>
      ),
    },
    profiles: { title: p.profiles.title, body: <Results data={p.profiles} /> },
    interpretation: p.interpretation,
    related: p.related,
    comparison: p.comparison && {
      title: p.comparison.title,
      body: <Results data={p.comparison} />,
    },
    reference: {
      title: faq.title,
      body: faq.items.map(([q, a], i) => (
        <details key={q} open={i < 3}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      )),
    },
  };
  return (
    <main
      className={styles.page}
      lang={p.lang}
      data-theme={p.theme}
      data-product={p.slug}
      data-profile-kind={p.profiles.kind}
    >
      <JsonLd
        id="entertainment-faq"
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.items.map(([name, text]) => ({
            "@type": "Question",
            name,
            acceptedAnswer: { "@type": "Answer", text },
          })),
        }}
      />
      <header data-ent-module="hero" className={styles.sky}>
        <div className={styles.hero}>
          <div>
            <h1>
              {hero.title}
              <em>{hero.hook}</em>
            </h1>
            <p>{hero.description}</p>
            <div className={styles.actions}>
              {start}
              <a href="#profiles">{p.profiles.title} ↓</a>
            </div>
            <ul>
              {hero.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          {p.sample}
        </div>
      </header>
      <div className={styles.content}>
        {entry.kind !== "link" && (
          <div className={styles.entry} id="play" data-entry={entry.kind}>
            {entry.kind === "quiz" ? entry.firstQuestion : entry.launch}
          </div>
        )}
        <nav aria-label={p.contentsLabel}>
          {Object.entries(sections).map(
            ([id, s]) =>
              s && (
                <a key={id} href={"#" + id}>
                  {s.title}
                </a>
              ),
          )}
        </nav>
        {Object.entries(sections).map(
          ([id, s]) =>
            s && (
              <section key={id} id={id} data-ent-module={id}>
                <h2>{s.title}</h2>
                {s.body}
              </section>
            ),
        )}
        <footer>{start}</footer>
      </div>
    </main>
  );
}
