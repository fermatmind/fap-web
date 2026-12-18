import { NativePreview } from "./NativePreview";
import type { ReactNode, HTMLAttributes } from "react";
import { Master } from "./Master";
import { resultReading } from "./resultReading";
import { Atlas } from "./Atlas";
import type { AtlasRow } from "./product";
import { collectionEntry } from "./collection";
import style from "./collection.module.css";

type LayoutProps = {
  slug: string;
  lang: string;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, unknown>;
  schema?: ReactNode;
  hero: ReactNode;
  question?: ReactNode;
  start?: ReactNode;
  contents?: ReactNode;
  sections?: ReactNode;
  questions?: ReactNode;
  closing?: ReactNode;
  rows?: readonly AtlasRow[];
  columns?: readonly [string, string];
  links?: readonly (readonly [string, string])[];
  as?: "main" | "div";
  fallbackTag?: "main" | "div";
};

// Keep authored sections and native controls as React nodes on the server.
// Only the question actually selected for inline start crosses the client boundary.
export function CollectionLayout({
  as,
  slug,
  lang,
  attributes = {},
  schema,
  hero,
  question,
  start,
  contents,
  sections,
  questions,
  closing,
  rows,
  columns,
  links,
  fallbackTag: Tag = "main",
}: LayoutProps) {
  const entry = collectionEntry(slug, lang);
  if (!entry)
    return (
      <Tag {...attributes}>
        {schema}
        {hero}
        {start}
        {contents}
        {sections}
        {questions}
        {closing}
      </Tag>
    );
  const reading = resultReading[entry.slug]?.[lang];
  const headings =
    columns ??
    (lang === "en"
      ? ["Results", "At a glance"]
      : lang === "zh-TW"
        ? ["結果", "快速查閱"]
        : ["结果", "快速查阅"]);
  const hasRows = !!rows?.length && rows.length <= 30;
  const kind =
    entry.family === "dimensions"
      ? "dimensions"
      : entry.family === "scale"
        ? "bands"
        : "types";
  const native =
    entry.family === "calculator" ||
    entry.family === "archetype" ||
    entry.family === "questionnaire";
  const wrap = (node: ReactNode) =>
    native && node ? (
      <NativePreview
        examples={rows?.slice(0, 3) ?? []}
        question={question}
        label={lang === "en" ? "Example" : lang === "zh-TW" ? "範例" : "示例"}
      >
        {node}
      </NativePreview>
    ) : (
      node
    );
  return (
    <Master
      as={as}
      definition={entry}
      slug={slug}
      lang={lang}
      attributes={{
        ...attributes,
        className: [attributes.className, style.collection]
          .filter(Boolean)
          .join(" "),
        ...{
          "data-ent-family": entry.family,
          "data-ent-mode": entry.resultSeoMode,
        },
        dir: lang === "ar" ? "rtl" : "ltr",
      }}
      slots={{
        schema,
        hero: wrap(hero),
        start: wrap(start),
        contents: (
          <>
            {contents}
            {links?.length ? (
              <nav className={style.index} aria-label={headings[0]}>
                {links.map(([id, text]) => (
                  <a key={id} href={"#" + id}>
                    {text}
                  </a>
                ))}
              </nav>
            ) : null}
            {reading && (
              <p className={style.reading} data-result-reading="">
                {reading}
              </p>
            )}
            {hasRows && (
              <section id="ent-quick" className={style.quick}>
                <Atlas
                  rows={rows}
                  kind={kind}
                  title={headings.join(" · ")}
                  columns={headings}
                  fold
                  compact
                />
              </section>
            )}
          </>
        ),
        sections,
        questions,
        closing,
      }}
    />
  );
}
