import { renderSimpleMarkdown } from "@/lib/content/renderSimpleMarkdown";
import type { readArticle } from "@/lib/sevenSinsLocal/article";
import { test } from "@/lib/sevenSinsLocal/registry";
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
  return (
    <main className={s.read}>
      <article>
        <h1>{post.title}</h1>
        <p>{editor}</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.image} width={1600} height={900} alt={post.alt} />
        {renderSimpleMarkdown(post.body, { minimumHeadingLevel: 2 })}
        <a className={s.start} href={"/" + lang + test}>
          {u[0]} {lang === "ar" ? "←" : "→"}
        </a>
      </article>
      <Schema value={post.schema} />
    </main>
  );
}
