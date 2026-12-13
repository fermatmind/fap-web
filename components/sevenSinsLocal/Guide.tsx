import type { PageProps } from "@/lib/sevenSinsLocal/content";
import { article, test } from "@/lib/sevenSinsLocal/registry";
import s from "./local.module.css";
export function Guide({
  hasArticle,
  copy,
  lang,
  index,
  u,
}: PageProps & { hasArticle: boolean; index: number }) {
  const p = copy.pairs[index];
  return (
    <main className={s.read}>
      <a href={"/" + lang + test}>← {copy.h1}</a>
      <p>
        {p.sin} · {p.virtue}
      </p>
      <h1>{p.title}</h1>
      <p>{p.hook}</p>
      <p>{p.scene}</p>
      {p.sections.map((part, i) => (
        <section key={i}>
          <h2>{part.title}</h2>
          {part.paragraphs.map((text, j) => (
            <p key={j}>{text}</p>
          ))}
        </section>
      ))}
      <p>{u[29]}</p>
      <p>
        <a className={s.start} href={"/" + lang + test + "/take"}>
          {u[0]} →
        </a>
      </p>
      {hasArticle && <a href={"/" + lang + article}>{u[41]}</a>}
    </main>
  );
}
