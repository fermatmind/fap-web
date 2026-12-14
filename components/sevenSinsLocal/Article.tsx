import { withSinsArt } from "@/components/articles/SinsArticle";
import {
  Children,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";
import { DocumentSchema } from "./DocumentSchema";
import { renderSimpleMarkdown } from "@/lib/content/renderSimpleMarkdown";
import type { readArticle } from "@/lib/sevenSinsLocal/article";
import { test, article } from "@/lib/sevenSinsLocal/registry";
import { Schema } from "./Shell";
import s from "./local.module.css";
export function Article({
  editor,
  post,
  lang,
  u,
}: {
  editor: string;
  post: NonNullable<Awaited<ReturnType<typeof readArticle>>>;
  lang: string;
  u: string[];
}) {
  const body = renderSimpleMarkdown(post.body, {
    minimumHeadingLevel: 2,
    headingIdPrefix: "reading",
  });
  const headings = Children.toArray(body).filter(
    (el): el is ReactElement<{ id: string; children: ReactNode }> =>
      isValidElement(el) && el.type === "h2",
  );
  return (
    <main className={s.read}>
      <article>
        <h1>{post.title}</h1>
        <p>{editor}</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.image} width={1600} height={900} alt={post.alt} />
        {
          <>
            <DocumentSchema lang={lang} name={post.title} suffix={article} />
            <details>
              <summary>{u[42]}</summary>
              <ol>
                {headings.map((h) => (
                  <li key={h.props.id}>
                    <a href={"#" + h.props.id}>{h.props.children}</a>
                  </li>
                ))}
              </ol>
            </details>
          </>
        }
        <aside className={s.invite}>
          <strong>{u[43]}</strong>
          <small>{u[1]}</small>
          <a className={s.start} href={"/" + lang + test}>
            {u[0]} {lang === "ar" ? "←" : "→"}
          </a>
        </aside>
        {withSinsArt(body, "seven-deadly-sins-and-seven-virtues", lang)}
        <a className={s.start} href={"/" + lang + test}>
          {u[0]} {lang === "ar" ? "←" : "→"}
        </a>
      </article>
      <Schema value={post.schema} />
    </main>
  );
}
