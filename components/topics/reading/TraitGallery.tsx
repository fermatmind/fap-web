import Image from "next/image";
import type { traitDirectory } from "@/lib/personality/gallery";
import { GallerySelection } from "./GallerySelection";
import s from "./gallery.module.css";
type Directory = ReturnType<typeof traitDirectory>;
const outside = { target: "_blank", rel: "noopener" } as const;
export function TraitGallery({ data: d }: { data: Directory }) {
  const { groups, headings: h, descriptions: p } = d;
  return (
    <main
      className={s.gallery}
      data-personality-traditional-href={d.traditional}
    >
      <nav className={s.wrap + " " + s.fmcrumb} aria-label={d.crumbs[2]}>
        <ol>
          {[d.root, d.root + "/topics", d.home].map((href, i) => (
            <li key={href}>
              {i > 0 && <span>/</span>}
              <a href={href}>{d.crumbs[i]}</a>
            </li>
          ))}
        </ol>
      </nav>
      <div className={s.wrap + " " + s.intro}>
        <div>
          <h1>
            {d.title[0]}
            <span>{d.title[1]}</span>
          </h1>
          <p>{d.intro}</p>
          <a className={s.btn} href="#traits">
            {d.buttons[0]}
          </a>
          　
          <a className={s.more} href="#parts">
            {d.buttons[1]}
          </a>
        </div>
        <Image
          unoptimized
          loading="eager"
          width={560}
          height={700}
          src={d.image}
          alt=""
        />
      </div>
      <section className={s.wrap} id="traits">
        <h2>{h[0]}</h2>
        <p>{p[0]}</p>
        <div className={s.grid}>
          {groups.map((g, i) => (
            <article key={g.id} data-tone={i}>
              <a className={s.topline} href={"#" + g.id}>
                <div>
                  <small>{g.term}</small>
                  <h3>
                    {g.id} {g.name} →
                  </h3>
                </div>
                <Image
                  unoptimized
                  loading="eager"
                  width={560}
                  height={700}
                  src={g.image}
                  alt=""
                />
              </a>
              <p>{g.prompt}</p>
              <div className={s.scale}>
                <span>{g.ends[0]}</span>
                <i />
                {g.ends[1]}
              </div>
              <div className={s.toks}>
                {g.entries.map((x) => (
                  <a key={x.key} href={"#" + x.key}>
                    {x.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className={s.wrap + " " + s.chapter} id="levels">
        <h2>{h[1]}</h2>
        <p>{p[1]}</p>
        <div className={s.matrix}>
          <div className={s.matrixRow + " " + s.titles}>
            {d.levels.map((v) => (
              <span key={v}>{v}</span>
            ))}
          </div>
          {groups.map((g, i) => (
            <div key={g.id} className={s.matrixRow} data-tone={i}>
              <h3>
                <em>{g.id}</em>
                <a href={g.href}>{g.name}</a>
              </h3>
              {g.bands.map((b) => (
                <a key={b.href} {...outside} href={b.href}>
                  <small>
                    <span>{g.name}</span>
                    {b.label}
                  </small>
                  <span>{b.example}</span>
                  <b aria-hidden="true">↗</b>
                </a>
              ))}
            </div>
          ))}
        </div>
      </section>
      <section className={s.facetBand} id="parts">
        <div className={s.wrap}>
          <h2>
            <a href={d.index}>{h[2]}</a>
          </h2>
          <p>
            {p[2]}
            <a href="#ref1" aria-label={d.references[0].label}>
              [1]
            </a>
          </p>
          <GallerySelection
            label={d.choose}
            groups={groups.map((g) => ({
              id: g.id,
              name: g.name,
              keys: g.entries.map((e) => e.key),
            }))}
          >
            {groups.map((g, i) => (
              <div
                key={g.id}
                className={s.sampleView}
                data-tone={i}
                id={"view" + g.id}
              >
                <div>
                  <h3>{g.heading}</h3>
                  <p>{g.description}</p>
                  {g.entries.map((x) => (
                    <a
                      className={s.item}
                      key={x.key}
                      id={x.key}
                      {...outside}
                      href={x.href}
                    >
                      <strong>{x.label}</strong>
                      <span>{x.prompt}</span>
                      <b>↗</b>
                    </a>
                  ))}
                  {g.note && <p>{g.note}</p>}
                </div>
                <div className={s.profile}>
                  <h3>
                    <em>{g.id}</em>
                    {g.name}
                    <small>{d.example}</small>
                  </h3>
                  {g.entries.map((x) => (
                    <a key={x.key} href={"#" + x.key}>
                      <span>{x.label}</span>
                      <i data-position={x.position} aria-hidden="true" />
                      <strong>{x.level}</strong>
                    </a>
                  ))}
                  <h4>{g.story[0]}</h4>
                  <p>{g.story[1]}</p>
                </div>
              </div>
            ))}
          </GallerySelection>
        </div>
      </section>
      <section className={s.wrap + " " + s.chapter} id="uses">
        <h2>{h[3]}</h2>
        <p>
          {p[3]}
          <a href="#ref2" aria-label={d.references[1].label}>
            [2]
          </a>
        </p>
        {d.uses.map(([label, title, body]) => (
          <div key={label} className={s.useRow}>
            <strong>{label}</strong>
            <div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          </div>
        ))}
      </section>
      <section className={s.wrap + " " + s.questions} id="questions">
        <h2>{h[4]}</h2>
        {d.questions.map(({ question, answer, link, target }, i) => (
          <details key={question} open={i < 3}>
            <summary>{question}</summary>
            <p>
              {answer}
              {link && <a href={"#" + target}>{link}</a>}
            </p>
          </details>
        ))}
      </section>
      <section className={s.wrap + " " + s.sources} id="sources">
        <h2>{h[5]}</h2>
        {d.references.map(({ url, label, title }, i) => (
          <a key={url} id={"ref" + (i + 1)} href={url} {...outside}>
            <strong>{label}</strong>
            <span>{title}</span>
            <b>↗</b>
          </a>
        ))}
      </section>
    </main>
  );
}
