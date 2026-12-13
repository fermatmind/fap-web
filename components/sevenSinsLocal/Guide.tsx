import type { PageProps } from "@/lib/sevenSinsLocal/content";
import { article, test, guides } from "@/lib/sevenSinsLocal/registry";
import s from "./local.module.css";
export function Guide({
  hasArticle,
  copy,
  lang,
  index,
  u,
}: PageProps & { hasArticle: boolean; index: number }) {
  const r = copy.report;
  const p = copy.pairs[index];
  return (
    <main className={s.read}>
      <a href={"/" + lang + test}>
        {lang === "ar" ? "→" : "←"} {copy.h1}
      </a>
      <p>
        {p.sin} · {p.virtue}
      </p>
      <h1>{p.title}</h1>
      <p>{r.public}</p>
      <p>{p.hook}</p>
      <nav aria-label={r.choose}>
        <ol>
          {p.sections.map((section, i) => (
            <li key={i}>
              <a href={"#part-" + i}>{section.title}</a>
            </li>
          ))}
        </ol>
      </nav>
      <p>{p.scene}</p>
      {p.sections.map((part, i) => (
        <section key={i}>
          <h2 id={"part-" + i}>{part.title}</h2>
          {part.paragraphs.map((text, j) => (
            <p key={j}>{text}</p>
          ))}
        </section>
      ))}
      <h2>{u[28]}</h2>
      <p>
        {r.scope} {u[29]}
      </p>
      <h2>{u[27]}</h2>
      {[copy.faq[3], copy.faq[4], { q: r.mid, a: r.middle }].map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
      <h2>{u[13]}</h2>
      <div className={s.grid}>
        {copy.pairs.map(
          (pair, i) =>
            i !== index && (
              <a key={i} href={"/" + lang + guides[i]}>
                {pair.sin} · {pair.virtue}
              </a>
            ),
        )}
      </div>
      <p>
        <a className={s.start} href={"/" + lang + test + "/take"}>
          {u[0]} {lang === "ar" ? "←" : "→"}
        </a>
      </p>
      {hasArticle && <a href={"/" + lang + article}>{u[41]}</a>}
    </main>
  );
}
