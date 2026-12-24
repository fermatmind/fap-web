import { createElement, type ReactNode } from "react";
import { notFound } from "next/navigation";
import { atlas, addresses, editionFormat } from "@/lib/encyclopedia/atlas";
import { CANONICAL_SITE_URL as host } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";
import scoring from "@/components/tests/master/scoring.module.css";
import catalogue from "@/components/topics/reading/gallery.module.css";
import { Chapters, ReadingHero } from "@/components/topics/reading/Reading";
import cognitive from "@/components/cognitive/reading.module.css";
import reading from "@/components/topics/reading/reading.module.css";
import studio from "@/components/personality/ReaderStudio.module.css";
import product from "@/components/tests/trio/iq-an-landing.module.css";
import core from "@/components/tests/master/master.module.css";
import { editions } from "./editions";
import { Interactions } from "./Interactions";
import "./gallery.css";
import "@/components/topics/reading/fieldbook.css";

type Block = [
  string,
  Record<string, string | boolean> | null,
  ...(string | Block)[],
];
type Opening = {
  id: string;
  crumb: Block;
  lead: Block[];
  chart: Record<string, string>;
  figure: Block[];
};
type Chapter = {
  id?: string;
  title?: string;
  label?: string;
  finish?: boolean;
  mist?: boolean;
  content: Block[];
};
type Score = {
  id: string;
  score: number;
  title: string;
  lead: Block;
  metricsLabel: string;
  metrics: { label: string; value: string; compact: boolean; href: string }[];
  profile: Block[];
  faqLabel: string;
  faq: Block[];
  links: Block[];
  navLabel: string;
  navigation: Block[];
};
export type EditionData = {
  activity?: {
    kind: "wheel" | "sliders" | "palette" | "article";
    words: string[];
  };
  psyche?: {
    art?: Block;
    flip?: string;
    panel?: { roles: string[][]; names: string[]; examples: number[][] };
  };
  interest?: {
    art?: string;
    zones?: string[];
    panels?: Record<string, unknown>[];
  };
  intro?: Block[];
  quiz?: {
    label: string;
    comments?: string[];
    prompts?: string[];
    timeline?: { scenes: (string | number)[][] };
  };
  title: string;
  lead: string;
  schema: Record<string, unknown>;
  opening: Opening | null;
  resources: Block[];
  sections: (Chapter | Score)[];
  banner: Pick<Opening, "crumb" | "lead" | "figure"> | null;
  stats: (string | number)[][] | null;
};
const themes: Record<string, Record<string, string>> = {
  scoring,
  reading,
  studio,
  product,
  core,
};
const allowed = new Set(
  "label output select option radialGradient polygon line image i ol article small header div nav a span h1 em p svg path aside figure defs linearGradient stop clipPath rect text g circle figcaption strong section h2 ul li picture source img h3 table thead tr th tbody td b button br details summary u form label input output blockquote".split(
    " ",
  ),
);
function render(item: string | Block, key: number): ReactNode {
  if (typeof item === "string") return item;
  const [name, props, ...body] = item;
  const [tag, ...classes] = name.split(" ");
  if (!allowed.has(tag)) throw Error("Unknown Atlas element: " + tag);
  const className =
    classes
      .map((c) => {
        const [theme, token] = c.split(":");
        return (
          themes[theme]?.[token] ||
          [
            c,
            c !== "profile" && reading[c],
            studio[c],
            c === "sequence" && cognitive.sequence,
          ]
            .filter(Boolean)
            .join(" ")
        );
      })
      .join(" ") || undefined;
  return createElement(tag, { ...props, key, className }, ...body.map(render));
}
function ScoreChapter({ entry: s }: { entry: Score }) {
  return (
    <section id={s.id} data-score={s.score}>
      <h2>{s.title}</h2>
      <p>{render(s.lead, 0)}</p>
      <div
        className={"sequence " + cognitive.sequence}
        aria-label={s.metricsLabel}
      >
        {s.metrics.map((m) => (
          <a key={m.href} href={m.href}>
            {m.compact ? (
              <strong className="ag-subject">
                <b>{m.value}</b>
              </strong>
            ) : (
              <strong>{m.value}</strong>
            )}
            {m.label}
          </a>
        ))}
      </div>
      <div className={"profile " + reading.profile}>
        {s.profile.map(render)}
      </div>
      <div className="profileView" aria-label={s.faqLabel}>
        {s.faq.map(render)}
      </div>
      <div className={"actions " + studio.actions}>{s.links.map(render)}</div>
      <nav className={"actions " + studio.actions} aria-label={s.navLabel}>
        {s.navigation.map(render)}
      </nav>
    </section>
  );
}
function OpeningFrame({ entry }: { entry: Opening }) {
  return (
    <div
      className={product.page}
      data-iq-an-preview="atlas"
      data-iq-master="iq"
    >
      <header
        data-iq-opening="true"
        data-testid="entry-hero"
        id={entry.id}
        className={product.hero + " " + core.hero}
      >
        <div className={product.wrap}>
          {render(entry.crumb, 0)}
          <div className={product.heroGrid}>
            <div>{entry.lead.map(render)}</div>
            <aside className={product.reportReference} {...entry.chart}>
              {entry.figure.map(render)}
            </aside>
          </div>
        </div>
      </header>
    </div>
  );
}
export function Edition({
  data: d,
  locale,
  format,
}: {
  data: EditionData;
  locale: "zh" | "zh-TW" | "en";
  format: string;
}) {
  if (format === "fieldbook" && d.activity)
    return (
      <div
        data-atlas={format}
        className={d.activity.kind === "wheel" ? "fieldbook" : "fieldbook book"}
      >
        <main>
          {d.intro?.map(render)}
          {d.sections.map(
            (section, i) =>
              "content" in section &&
              section.content.map((block, j) => render(block, i * 100 + j)),
          )}
        </main>
        <Interactions
          activity={d.activity}
          locale={locale}
          format={format}
          stats={null}
        />
      </div>
    );
  const chapters = d.sections.map((s, i) => {
    if ("score" in s) return <ScoreChapter key={s.id} entry={s} />;
    if (
      format === "practice" ||
      format === "dialogue" ||
      format === "cognitive" ||
      format === "occupation"
    )
      return (
        <section
          key={s.id}
          id={s.id}
          data-testid={
            s.id === "faq" && (d.psyche || d.quiz || d.interest)
              ? undefined
              : "public-content-section"
          }
          className="scroll-mt-24 rounded-2xl border border-[var(--fm-border)] bg-white p-6 shadow-[var(--fm-shadow-sm)] md:p-8"
        >
          <h2
            className={
              s.id === "faq" && (d.psyche || d.quiz || d.interest)
                ? "m-0 text-2xl font-semibold tracking-normal text-[var(--fm-text)]"
                : "m-0 text-2xl font-semibold leading-tight tracking-normal text-[var(--fm-text)] md:text-3xl"
            }
          >
            {s.title}
          </h2>
          <div
            className={
              s.id === "faq"
                ? "mt-6 divide-y divide-[var(--fm-border)]"
                : "mt-5"
            }
          >
            {s.content.map(render)}
          </div>
        </section>
      );
    return (
      <section
        key={s.id || i}
        id={s.id}
        aria-labelledby={s.label}
        className={
          d.banner
            ? undefined
            : s.mist
              ? "mist chapter"
              : s.finish
                ? "wrap zhFinish"
                : "wrap chapter"
        }
      >
        {s.content.map(render)}
      </section>
    );
  });
  return (
    <div
      className={d.psyche || d.quiz || d.interest ? undefined : "atlas-gallery"}
      data-atlas={
        d.psyche ? "jung" : d.interest ? "riasec" : d.quiz ? "eq" : "iq"
      }
      data-format={format}
    >
      {d.opening && <OpeningFrame entry={d.opening} />}
      {format === "practice" ||
      format === "dialogue" ||
      format === "cognitive" ||
      format === "occupation" ? (
        <main
          data-testid={
            d.psyche
              ? "cognitive-reading"
              : d.interest
                ? "interest-reading"
                : d.quiz
                  ? "eq-reading"
                  : "iq-reading"
          }
          className={
            "bg-[var(--fm-bg)] text-[var(--fm-text)] " +
            (d.psyche || d.quiz || d.interest ? reading.illustrated : "")
          }
        >
          {d.intro && (
            <section className="border-b border-[var(--fm-border)] bg-[var(--fm-surface)]">
              <div className="mx-auto max-w-[1272px] px-5">
                <ReadingHero
                  visual={d.psyche?.art && render(d.psyche.art, 0)}
                  family={d.psyche ? "cognitive" : d.interest ? "riasec" : "eq"}
                  theme={d.interest ? "cognitive" : undefined}
                  illustration={
                    d.interest?.art?.split("/").at(-1)?.split(".")[0]
                  }
                >
                  {d.intro.map(render)}
                </ReadingHero>
              </div>
            </section>
          )}
          <div className="mx-auto max-w-[1272px] px-5 pb-12">
            <Chapters
              locale={locale}
              initialLinks={d.sections.map((s) => ({
                id: s.id!,
                title: s.title!,
              }))}
              resources={d.resources.map(render)}
            >
              <div className="space-y-8">{chapters}</div>
            </Chapters>
          </div>
        </main>
      ) : d.banner ? (
        <main className={reading.shell}>
          {render(d.banner.crumb, 0)}
          <section
            className={"banner " + reading.surface + " " + studio.banner}
            data-reader="detail"
          >
            <div className={"lead " + studio.lead}>
              {d.banner.lead.map(render)}
            </div>
            <div>{d.banner.figure.map(render)}</div>
          </section>
          <div className={reading.chapters + " gallery"}>{chapters}</div>
        </main>
      ) : (
        <main
          className={
            format === "functions" ||
            format === "gallery" ||
            format === "interests"
              ? catalogue.interactive + " " + catalogue.catalogue + " ocean gallery"
              : "ocean gallery"
          }
        >
          {d.intro?.map(render)}
          {chapters}
        </main>
      )}
      <Interactions
        psyche={d.psyche}
        interest={d.interest}
        quiz={d.quiz}
        locale={locale}
        format={format}
        stats={d.stats}
      />
    </div>
  );
}
type Props = { params: Promise<{ locale?: string; range?: string; slug?: string }> };
export function editionRoute(path: string, fixed?: "zh-TW") {
  async function read({ params }: Props) {
    const locale = fixed || (await params).locale;
    if (locale !== "zh" && locale !== "zh-TW" && locale !== "en") notFound();
    const load = editions[locale + path];
    if (!load) notFound();
    return {
      locale: locale as "zh" | "zh-TW" | "en",
      data: await load(),
      url: host + "/" + locale + path,
    };
  }
  return {
    async metadata(props: Props) {
      const { data, url } = await read(props);
      return {
        title: { absolute: data.title },
        description: data.lead,
        robots: { index: true, follow: true },
        alternates: { canonical: url, languages: addresses(path) },
      };
    },
    async page(props: Props) {
      const { data, url, locale } = await read(props);
      return (
        <>
          <JsonLd id="atlas-edition" data={{ ...data.schema, url }} />
          <Edition data={data} locale={locale} format={editionFormat(path)!} />
        </>
      );
    },
  };
}
export function rangeRoute(fixed?: "zh-TW") {
  async function match({ params }: Props) {
    const path = "/learn/iq/" + (await params).range;
    if (atlas[path]?.format !== "range") notFound();
    return editionRoute(path, fixed);
  }
  return {
    metadata: async (p: Props) => (await match(p)).metadata(p),
    page: async (p: Props) => (await match(p)).page(p),
  };
}
