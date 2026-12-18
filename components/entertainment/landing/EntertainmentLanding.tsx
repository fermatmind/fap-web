import { Atlas } from "./Atlas";
import type { AtlasRow } from "./product";
import { Master } from "./Master";
import type { EntryKind, Definition } from "./registry";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import styles from "./landing.module.css";

type Action = { href: string; label: string };
type Section = { title: string; body: ReactNode };
type ResultRow = AtlasRow;
export type EntertainmentPage = {
  editorial?: import("./products/model").PageData["editorial"];
  slug: string;
  lang: string;
  theme: Definition["theme"];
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
    | { kind: Exclude<EntryKind, "quiz"> | "tool"; launch: ReactNode }
    | { kind: "link" };
  summary: Section;
  method: Section & { origin?: ReactNode };
  atlas?: string | null;
  profiles: {
    kind: "bands" | "dimensions" | "types";
    fold?: boolean;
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
            <th scope="row">{r.name}</th>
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
    profiles: {
      title: p.profiles.title,
      body:
        p.atlas === undefined ? (
          <Atlas {...p.profiles} />
        ) : p.atlas ? (
          <a href={p.atlas}>{p.profiles.title}</a>
        ) : (
          <Results data={p.profiles} />
        ),
    },
    interpretation: p.editorial
      ? { title: "", body: p.editorial.interpretation }
      : p.interpretation,
    related: p.editorial?.related ?? p.related,
    comparison:
      p.editorial?.comparison ??
      (p.comparison && {
        title: p.comparison.title,
        body: <Results data={p.comparison} />,
      }),
    reference: {
      title: faq.title,
      body: (
        <>
          {faq.items.map(([q, a], i) => (
            <details data-ent-faq key={q} open={i < 3}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          {p.editorial?.note}
          {p.editorial?.boundary}
        </>
      ),
    },
  };
  return (
    <Master
      slug={p.slug}
      definition={p}
      lang={p.lang}
      attributes={{
        className: styles.page,
        ...{
          "data-flagship-entry": p.editorial ? p.slug : undefined,
          "data-product": p.slug,
          "data-profile-kind": p.profiles.kind,
        },
      }}
      slots={{
        schema: (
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
        ),
        hero: (
          <header data-ent-module="hero" className={styles.sky}>
            <div className={styles.hero}>
              <div>
                <h1>{hero.title}</h1>
                <div className={styles.hook}>
                  <em>{hero.hook}</em>
                </div>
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
        ),
        start: (
          <div id="take-test" className={styles.content}>
            {entry.kind !== "link" && (
              <div className={styles.entry} id="play" data-entry={entry.kind}>
                {entry.kind === "quiz" ? entry.firstQuestion : entry.launch}
              </div>
            )}
          </div>
        ),
        contents: (
          <div className={styles.content}>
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
          </div>
        ),
        sections: (
          <div className={styles.content}>
            {Object.entries(sections).map(
              ([id, s]) =>
                s && (
                  <section key={id} id={id} data-ent-module={id}>
                    {s.title && <h2>{s.title}</h2>}
                    {s.body}
                  </section>
                ),
            )}
          </div>
        ),
        questions: null,
        closing: (
          <div className={styles.content}>
            <footer>{start}</footer>
          </div>
        ),
      }}
    />
  );
}
