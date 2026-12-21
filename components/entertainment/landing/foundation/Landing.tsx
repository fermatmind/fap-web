"use client";
import { useState, useEffect, type ReactNode, type MouseEvent } from "react";
import Image from "next/image";
import { Media } from "./Artwork";
import { Samples } from "./Samples";
import { ArrowRight } from "lucide-react";
import { CompanionTarget } from "./Companion";
import { Master } from "../Master";
import { VisualHero } from "../VisualHero";
import { VisualFAQ, VisualQuestion, VisualFinish } from "../VisualSections";
import { EntryCard } from "./EntryCard";
import { chapters, validate, type PageModel, type Link } from "./plan";
import {
  saveChoice,
  stageDeniedChoice,
  watchChoiceTraversal,
} from "../firstChoice";
import "./foundation.css";

function Directory({ page: p }: { page: PageModel }) {
  const [expanded, toggle] = useState(true);
  return (
    <div className="jumpBar">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="section-links"
        onClick={() => toggle(!expanded)}
      >
        {p.directory} <span aria-hidden="true">{expanded ? "−" : "+"}</span>
      </button>
      <nav id="section-links" aria-label={p.directory} className="jumpLinks">
        {chapters(p).map((c) => (
          <a key={c.id} href={"#" + c.id}>
            {c.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
const arrow = <ArrowRight size={19} aria-hidden />;
function More({ link }: { link?: Link }) {
  return link?.href ? (
    <a className="atlas" href={link.href}>
      {link.text} {arrow}
    </a>
  ) : null;
}
function Grid({
  data,
}: {
  data: NonNullable<PageModel["atlas"]> | NonNullable<PageModel["compare"]>;
}) {
  return (
    <table>
      <thead>
        <tr>
          {data.headers.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.rows.map(({ id, cells }, i) => (
          <tr key={i} id={id}>
            {cells.map(({ art, image, note, text, href, balance }, j) => {
              const Cell = j ? "td" : "th";
              return (
                <Cell
                  key={j}
                  scope={j ? undefined : "row"}
                  data-heading={data.headers[j]}
                >
                  {art && !href && <Media art={art} square />}
                  {href ? (
                    <a href={href} className={balance ? "balanced-label" : undefined}>
                      {art && <Media art={art} square />}
                      {image && !art && (
                        <Image
                          unoptimized
                          width={68}
                          height={68}
                          src={image}
                          alt=""
                        />
                      )}
                      {text}
                    </a>
                  ) : (
                    text
                  )}
                  {note && <small>{note}</small>}
                </Cell>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
function Benefits({ data: b }: { data: PageModel["benefits"] }) {
  return (
    <section className="width benefits" id={b.id} data-ent-module="summary">
      <h2>{b.title}</h2>
      <p data-ent-summary="">{b.lead}</p>
      <div className="features">
        {b.features.map((f) => (
          <article key={f.title} data-ent-deliverable="">
            {f.art ? (
              <Media art={f.art} square />
            ) : (
              <Image
                unoptimized
                width={160}
                height={160}
                src={f.image}
                alt=""
              />
            )}
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </div>
      <More link={b.link} />
    </section>
  );
}
function Method({
  data: s,
  figure,
}: {
  data: PageModel["scoring"];
  figure: ReactNode;
}) {
  return (
    <section
      className="width demoScore"
      id={s.id}
      data-ent-module="method"
      aria-labelledby="questionnaire-method"
    >
      <div>
        <h2 id="questionnaire-method">{s.title}</h2>
        <p>{s.example}</p>
        {"steps" in s ? (
          <ol className="weighted method-steps">
            {s.steps.map((step, i) => (
              <li key={i}>
                <b>0{i + 1}</b>
                {step}
              </li>
            ))}
          </ol>
        ) : (
          <div className="weighted">
            <strong dir="ltr" data-ent-formula="">
              {s.formula}
            </strong>
            <div
              aria-hidden="true"
              className="scoreLine"
              style={
                {
                  "--position":
                    ((s.value - s.min) * 100) / (s.max - s.min) + "%",
                } as React.CSSProperties
              }
            />
            <div className="scoreLabels">
              <span>{s.min}</span>
              <b>{s.marker}</b>
              <span>{s.max}</span>
            </div>
          </div>
        )}
        <p>{s.note}</p>
        {s.link && (
          <a className="readMore" href={s.link.href}>
            {s.link.text} →
          </a>
        )}
      </div>
      <figure>
        {figure}
        <figcaption>{s.caption}</figcaption>
      </figure>
    </section>
  );
}
function Body({
  page: p,
  figure,
  demonstration,
}: {
  page: PageModel;
  figure: ReactNode;
  demonstration?: ReactNode[];
}) {
  const { meaning: m, atlas: a, reading: r, play: g, compare: c } = p;
  return (
    <>
      <Benefits data={p.benefits} />
      <div className="guide">
        <section className="width meaning" id={m.id}>
          <div>
            <h2>{m.title}</h2>
            {m.paragraphs.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <div className="themes">
            {m.topics.map((t) => (
              <article key={t.tag}>
                {t.art && <Media art={t.art} />}
                <b>{t.tag}</b>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </article>
            ))}
          </div>
        </section>
        <Method data={p.scoring} figure={figure} />
        {a && (
          <section className="width bands" id={a.id}>
            <h2>{a.title}</h2>
            {a.intro && <p>{a.intro}</p>}
            <Grid data={a} />
            <More link={a.link} />
          </section>
        )}
        <section className="width gapread" id={r.id}>
          <h2>{r.title}</h2>
          <p>{r.intro}</p>
          <div className="trio">
            {r.cards.map((t) => (
              <article key={t.tag} data-ent-interpretation="">
                {t.art && <Media art={t.art} />}
                <b>{t.tag}</b>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </article>
            ))}
          </div>
          {r.note && <p>{r.note}</p>}
          {r.notes?.length ? (
            <details className="reading-notes">
              <summary>{p.native?.notesTitle ?? "展开详细解读"}</summary>
              {r.notes.map(([title, text]) => (
                <div key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </details>
          ) : null}
          {r.guides && (
            <div className="result-guides">
              {r.guides.map((t) => (
                <article
                  key={t.id}
                  data-ent-result-id={t.id}
                  id={"result-" + t.id}
                >
                  <h3 data-ent-title="">{t.title}</h3>
                  <p data-ent-hook="">{t.text}</p>
                  <a data-ent-guide="" href={t.link.href}>
                    {t.link.text} →
                  </a>
                </article>
              ))}
            </div>
          )}
          {r.more && (
            <a className="readMore" href={r.more.href}>
              {r.more.text} →
            </a>
          )}
        </section>
        {g && (
          <section className="width demoGuess" id={g.id}>
            <div>
              <h2>{g.title}</h2>
              <p>{g.lead}</p>
              <ol>
                {g.steps.map((line, i) => (
                  <li key={i}>
                    <b>{i + 1}</b>
                    {line}
                  </li>
                ))}
              </ol>
              <p>{g.note}</p>
            </div>
            <div className="demoPair">
              {demonstration?.map((node, i) => (
                <figure key={i}>
                  {node}
                  <figcaption>{g.captions[i]}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
        {c && (
          <section className="width alternatives" id={c.id}>
            <h2>{c.title}</h2>
            {c.intro.map((line, i) => (
              <p key={i}>
                {line.map((bit, j) =>
                  typeof bit === "string" ? (
                    bit
                  ) : (
                    <a key={j} href={bit.href}>
                      {bit.text}
                    </a>
                  ),
                )}
              </p>
            ))}
            <Grid data={c} />
          </section>
        )}
      </div>
    </>
  );
}

// Only the engineering adapters supply artwork and session handlers. Locale assets contain data only.
export function Landing({
  page: p,
  operation,
  editorial,
  supplement,
  guideAd,
  deck,
  figure,
  demonstration,
  schema,
  resume,
}: {
  page: PageModel;
  operation?: ReactNode;
  editorial?: ReactNode;
  supplement?: ReactNode;
  guideAd?: ReactNode;
  deck: ReactNode;
  figure: ReactNode;
  demonstration?: ReactNode[];
  schema: ReactNode;
  resume?: (start: string, answers: string[]) => boolean;
}) {
  validate(p);
  if (
    Boolean(supplement) !== ((p.native?.engine ?? p.entry.kind) === "party") ||
    Boolean(operation) !== (p.entry.questions.length === 0) ||
    !deck ||
    !figure ||
    (p.play && demonstration?.length !== p.play.captions.length)
  )
    throw Error(p.slug + "/artwork");
  const [answers, set] = useState<string[]>([]),
    [failed, fail] = useState(false),
    [sticky, stick] = useState(false);
  const [target, mount] = useState<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!target) return;
    function reveal() {
      const el = document.getElementById(location.hash.slice(1));
      const panel = el?.closest<HTMLDetailsElement>("details.supplement");
      if (el && panel) {
        panel.open = true;
        el.scrollIntoView();
      }
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, [target]);
  const extra = p.extra && (
    <details className="width supplement" id={p.extra.id}>
      <summary>{p.extra.title}</summary>
      <div ref={mount}>{supplement}</div>
    </details>
  );
  const { start, hero: h, faq: f, finish: end } = p;
  useEffect(() => {
    const sync = () =>
      stick(
        (document
          .querySelector(".ent-foundation .taste")
          ?.getBoundingClientRect().bottom ?? Infinity) <= 65 &&
          !document.querySelector("body > header [aria-expanded=true]"),
      );
    const cleanup =
      resume || start.startsWith("#")
        ? undefined
        : watchChoiceTraversal(p.slug, false);
    sync();
    window.addEventListener("resize", sync);
    window.addEventListener("scroll", sync);
    return () => {
      window.removeEventListener("resize", sync);
      window.removeEventListener("scroll", sync);
      cleanup?.();
    };
  }, [resume, p.slug, start]);
  function advance() {
    if (resume) {
      fail(!resume(start, answers));
      return;
    }
    const first = p.entry.questions[0],
      q = { id: first.id, options: first.options.map((o) => ({ id: o.code })) };
    if (saveChoice(start, p.version, q, answers[0]))
      location.replace(start + "#continue");
    else if (stageDeniedChoice(start, p.version, q, answers[0]))
      location.reload();
    else fail(true);
  }
  function clicked(e: MouseEvent) {
    if (!answers.length || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey)
      return;
    e.preventDefault();
    advance();
  }
  function action(label: string) {
    return (
      <a className="go" data-ent-start="" href={start} onClick={clicked}>
        {answers.length ? end.resume : label}
        {arrow}
      </a>
    );
  }
  return (
    <div className="ent-foundation">
      <div
        className="wrap front"
        dir={p.lang === "ar" ? "rtl" : undefined}
        data-engine={p.native?.engine}
      >
        <Master
          lang={p.lang}
          slug={p.slug}
          definition={{ theme: "midnight" }}
          attributes={{
            id: operation ? "ent-main" : "take-test",
            className: "launch",
            ...{
              "data-ent-foundation": "1",
              "data-mental-age-classic-public":
                p.slug === "mental-age" ? true : undefined,
            },
          }}
          slots={{
            schema,
            hero: (
              <VisualHero
                classic
                lead={
                  <>
                    <h1 className={h.balance ? "balanced-label" : undefined}>{h.title}</h1>
                    <div className="agePrompt">
                      {h.prompt[0]}
                      <em>{h.prompt[1]}</em>
                      {h.prompt[2]}
                    </div>
                    <p>
                      {h.intro[0]}
                      <strong>{h.intro[1]}</strong>
                      {h.intro[2]}
                    </p>
                    <div className="heroLinks">
                      {action(h.primary)}
                      <a className="heroGallery" href={h.secondary.href}>
                        {h.secondary.text} {arrow}
                      </a>
                    </div>
                    <div className="trust" data-hero-facts="">
                      {h.facts.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </>
                }
                deck={
                  p.assets?.samples ? (
                    <Samples
                      lang={p.lang}
                      items={p.assets.samples}
                      caption={p.native?.sampleLabel}
                      method={p.scoring.label}
                    />
                  ) : (
                    deck
                  )
                }
              />
            ),
            start: operation ? (
              <section
                className="taste activity"
                id="ent-activity"
                data-entry={p.entry.kind}
                tabIndex={-1}
                aria-label={p.finish.name}
              >
                <div className="engine">
                  <CompanionTarget.Provider value={target}>
                    {operation}
                  </CompanionTarget.Provider>
                </div>
              </section>
            ) : (
              <EntryCard
                entry={p.entry}
                answers={answers}
                change={set}
                advance={advance}
                failed={failed}
                start={start}
              />
            ),
            contents: <Directory page={p} />,
            sections: (
              <>
                <Body
                  page={p}
                  figure={
                    p.assets?.method ? <Media art={p.assets.method} /> : figure
                  }
                  demonstration={demonstration}
                />
                {editorial && <div className="width reading-notes">{editorial}</div>}
                {!guideAd && extra}
              </>
            ),
            questions: (
              <>
              <VisualFAQ
                classic
                sectionId={f.id}
                id={f.heading}
                caption={f.caption}
                title={f.title}
              >
                {f.items.map(([q, a], i) => (
                  <VisualQuestion marker key={q} question={q} open={i < 3}>
                    {a}
                    {p.assets?.answers?.[i] && (
                      <Media art={p.assets.answers[i]} />
                    )}
                  </VisualQuestion>
                ))}
              </VisualFAQ>
              {guideAd}
              {guideAd && extra}
              </>
            ),
            closing: (
              <>
                {p.assets?.closing && (
                  <div className="width">
                    <Media art={p.assets.closing} />
                  </div>
                )}
                <VisualFinish
                  classic
                  title={end.title}
                  intro={end.intro}
                  action={action(end.primary)}
                  facts={end.facts}
                />
                {sticky && (
                  <div className="dock">
                    <strong>{end.name}</strong>
                    {action(end.short)}
                  </div>
                )}
              </>
            ),
          }}
        />
      </div>
    </div>
  );
}
