import { useRef, useEffect, use, Suspense } from "react";
import type { PageProps } from "@/lib/sevenSinsLocal/content";
import type { sevenSinsCardPeaks } from "@/lib/questionnaires/sevenSinsCard";
import { guides, test, article } from "@/lib/sevenSinsLocal/registry";
import { Radar, tracks, type Scores } from "./Radar";
import { SaveCard } from "./SaveCard";
import s from "./local.module.css";

function FurtherReading({
  available,
  href,
  title,
}: {
  available: Promise<boolean>;
  href: string;
  title: string;
}) {
  return use(available) ? (
    <a target="_blank" rel="noopener noreferrer" href={href}>
      {title} ↗
    </a>
  ) : null;
}

export function Result({
  rows,
  reset,
  pattern,
  articleAvailable,
  ...props
}: PageProps & {
  rows: Scores;
  pattern: ReturnType<typeof sevenSinsCardPeaks>["pattern"];
  reset: () => void;
  articleAvailable: Promise<boolean>;
}) {
  const { copy, u, lang } = props,
    r = copy.report;
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, []);
  const root = "/" + lang;
  return (
    <main className={s.read}>
      <a href={root + test}>
        {lang === "ar" ? "→" : "←"} {u[31]}
      </a>
      <h1 tabIndex={-1} ref={heading}>
        {u[34]} · {copy.h1}
      </h1>
      <p>{r.scope}</p>
      <div className={s.grid}>
        {tracks.map((track, i) => {
          const peak = Math.max(...rows.map((row) => row[track]));
          const names = copy.pairs
            .filter((_, j) => rows[j][track] === peak)
            .map((p) => p[track]);
          return (
            <div key={track} data-peak={track}>
              <strong>
                {u[3 + i]} · {r.peak} {Math.round(peak)}/100
              </strong>
              {names.length > 1 && (
                <div data-tie>
                  {r.tie} × {names.length}
                </div>
              )}
              <p>{names.join(" · ")}</p>
            </div>
          );
        })}
      </div>
      <p data-pattern={pattern}>
        <strong>{r[pattern]}</strong>
      </p>
      <Radar rtl={lang === "ar"} rows={rows} copy={copy} u={u} />
      <SaveCard {...props} rows={rows} />
      <section>
        <h2 id="readings" tabIndex={-1}>
          {u[7]}
        </h2>
        <p>
          {u[6]} {u[29]}
        </p>
        <label>
          {r.choose}
          <select
            className={s.chooser}
            value=""
            onChange={(e) => document.getElementById(e.target.value)?.focus()}
          >
            <option disabled value="">
              —
            </option>
            {copy.pairs.map((p, i) => (
              <option value={"pair-" + i} key={i}>
                {p.title}
              </option>
            ))}
          </select>
        </label>
        <nav aria-label={r.choose}>
          <ol>
            {copy.pairs.map((p, i) => (
              <li key={i}>
                <a href={"#pair-" + i}>{p.title}</a>
              </li>
            ))}
          </ol>
        </nav>
      </section>
      {copy.pairs.map((p, i) => (
        <section key={i} data-pair={i}>
          <h2 id={"pair-" + i} tabIndex={-1}>
            {i + 1}. {p.title}
          </h2>
          <p>
            <strong>
              {p.sin} {Math.round(rows[i].sin)}/100 · {p.virtue}{" "}
              {Math.round(rows[i].virtue)}/100
            </strong>
          </p>
          <p>{p.hook}</p>
          <h3>{p.sections[2].title}</h3>
          <p>{p.scene}</p>
          <p>{p.sections[2].paragraphs[0]}</p>
          <aside className={s.prompt}>
            <h3>{p.sections[4].title}</h3>
            <p>{p.sections[4].paragraphs[0]}</p>
          </aside>
          <h3>{p.sections[5].title}</h3>
          <p>{p.sections[5].paragraphs[0]}</p>
          <details>
            <summary>{r.more}</summary>
            {p.sections.map((part, j) => {
              const rest = part.paragraphs.slice([2, 4, 5].includes(j) ? 1 : 0);
              return (
                rest.length > 0 && (
                  <div key={j}>
                    <h3>{part.title}</h3>
                    {rest.map((text, k) => (
                      <p key={k}>{text}</p>
                    ))}
                  </div>
                )
              );
            })}
          </details>
          <div className={s.links}>
            <a
              href={root + guides[i]}
              target="_blank"
              rel="noopener noreferrer"
            >
              {r.guide} ↗
            </a>
            <a href="#readings">↑ {r.back}</a>
          </div>
        </section>
      ))}
      <section id="method">
        <h2>{r.method}</h2>
        <p>{copy.pairs[0].sections[1].paragraphs[0]}</p>
        <p>
          {r.mid} {r.middle}
        </p>
        <p>
          {u[6]} {u[29]}
        </p>
        <h3>{copy.pairs[0].sections[7].title} · 2.0.1</h3>
        {copy.pairs[0].sections[7].paragraphs.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </section>
      <h2>{r.next}</h2>
      <div className={s.grid}>
        <a
          href={root + test + "#guides"}
          target="_blank"
          rel="noopener noreferrer"
        >
          {u[7]} ↗
        </a>
        <Suspense fallback={null}>
          <FurtherReading
            available={articleAvailable}
            href={root + article}
            title={u[41]}
          />
        </Suspense>
      </div>
      <footer className={s.privacy}>
        <a href="#method">{r.method}</a>
        <p>{r.privacy}</p>
      </footer>
      <button onClick={reset}>{u[37]}</button>
    </main>
  );
}
