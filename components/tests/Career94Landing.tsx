import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { TrackedEntryCtaLink } from "@/components/analytics/TrackedEntryCtaLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import { buildBreadcrumbJsonLd, buildFAQPageJsonLd, buildOrganizationJsonLd } from "@/lib/seo/generateSchema";
import { canonicalUrl } from "@/lib/site";
import { FOOTER_SOCIAL_ITEMS } from "@/lib/ui/footerSocialIcons";
import type { Career94Block, Career94Card, Career94Cell, Career94FlagshipContent, Career94Link } from "@/lib/tests/career94Flagship";
import { career94SyntheticInterest } from "@/lib/career/career94SyntheticSample";
import type { Career94FirstQuestion } from "@/lib/career/career94FirstQuestion";
import { Career94FirstAnswer } from "./Career94FirstAnswer";
import { Career94SampleScores } from "./Career94SyntheticReport";
import { Career94Sticky } from "./Career94LandingInteractions";
import ui from "./career94-flagship.module.css";

function TextLink({ item }: { item: Career94Link }) {
  return item.href.startsWith("/") ? <Link href={item.href} prefetch={false}>{item.label}</Link> : <a href={item.href}>{item.label}</a>;
}

function Start({ item, position = "" }: { item: Career94Link; position?: string }) {
  return <TrackedEntryCtaLink href={item.href} className={ui.primary} data-testid={`free-assessment-start${position}`} eventProperties={{}}>
    {item.label}<ArrowRight size={18} aria-hidden="true" />
  </TrackedEntryCtaLink>;
}

function Card({ item, number }: { item: Career94Card; number?: number }) {
  return <article className={ui.card}>
    {number !== undefined && <span className={ui.stepNumber} aria-hidden="true">{number}</span>}
    {item.note && <p className={ui.note}>{item.note}</p>}
    <h3>{item.title}</h3><p>{item.text}</p>
    {item.link && <TextLink item={item.link} />}
  </article>;
}

function Cell({ item }: { item: Career94Cell }) {
  return typeof item === "string" ? item : <TextLink item={item} />;
}

function ScoreScale({ label, points }: { label: string; points: readonly { value: number; label: string }[] }) {
  return <figure className={ui.numberFigure}>
    <div className={ui.numberAxis} aria-hidden="true">
      {points.map(({ value }) => <span key={value} style={{ left: `${value}%` }}>{value}</span>)}
    </div>
    <figcaption>{label} · {points.map(({ value, label }) => `${label} ${value}`).join(" / ")}</figcaption>
  </figure>;
}

function ChapterBlock({ block, copy, id }: { block: Career94Block; copy: Career94FlagshipContent; id: string }) {
  switch (block.type) {
    case "cards": {
      const columns = { 2: ui.two, 3: ui.three, 4: ui.four }[block.columns];
      return <div className={[ui.cards, columns, block.tone === "steps" && ui.steps, block.tone === "jobs" && ui.jobs, block.tone === "dark" && ui.dark].filter(Boolean).join(" ")}>
        {block.items.map((item, i) => <Card key={item.title} item={item} number={block.tone === "steps" ? i + 1 : undefined} />)}
      </div>;
    }
    case "rail":
    case "table": {
      const hint = block.type === "table" ? copy.swipe.table : copy.swipe.cards;
      return <figure className={ui.figure}>
        {block.type === "rail" && <figcaption id={`${id}-title`}><h3>{block.title}</h3></figcaption>}
        <div className={ui.scrollFrame}>
          <div className={ui.scroll} role="region" aria-labelledby={`${id}-title`} aria-describedby={`${id}-hint`} tabIndex={0} data-career-scroll>
            {block.type === "table" ? <table className={block.wide ? ui.wideTable : undefined}>
              <caption id={`${id}-title`}>{block.title}</caption>
              <thead><tr>{block.columns.map(col => <th scope="col" key={col}>{col}</th>)}</tr></thead>
              <tbody>{block.rows.map((row, index) => <tr key={index}>{row.map((cell, col) => col === 0
                ? <th key={col} scope="row"><Cell item={cell} /></th> : <td key={col}><Cell item={cell} /></td>)}</tr>)}</tbody>
            </table> : <div className={`${ui.rail} ${ui[block.width]} ${block.tone === "dark" ? ui.dark : ""}`} style={{ "--items": block.items.length } as React.CSSProperties}>
              {block.items.map(item => <Card key={item.title} item={item} />)}
            </div>}
          </div>
          <p className={ui.swipe} id={`${id}-hint`}>{hint}<span aria-hidden="true">↔</span></p>
        </div>
        {block.type === "rail" && block.note && <p className={ui.note}>{block.note}</p>}
      </figure>;
    }
    case "formula":
      return <div className={ui.dark}><h3>{block.title}</h3><p className={ui.formula}>{block.formula}</p>
        {block.scale && <ScoreScale {...block.scale} />}<p>{block.text}</p>
      </div>;
    case "scale":
      return <div className={ui.dark}><h3>{block.title}</h3><ScoreScale label={block.label} points={block.points} /><p>{block.text}</p></div>;
    case "links":
      return <ul className={ui.linkList}>{block.items.map(item => <li key={item.href}><TextLink item={item} /></li>)}</ul>;
    case "sample":
      return <div className={ui.split}>
        <ul className={ui.checks}>{block.checklist.map(item => <li key={item}><Check aria-hidden="true" /><span>{item}</span></li>)}</ul>
        <div className={ui.dark}><h3>{block.title}</h3><p>{copy.sampleCaption}</p>
          <div className={ui.code}><strong>{career94SyntheticInterest().code}</strong><span>{copy.sampleCodeNote}</span></div>
          <Career94SampleScores labels={copy.sampleLabels} /><TextLink item={copy.sample} />
        </div>
      </div>;
    case "start":
      return <div className={`${ui.dark} ${ui.closing}`}><Start item={copy.start} position="-mid" /></div>;
    case "faq":
      return <div className={ui.faq}>{copy.faq.map(item => <details key={item.question} open>
        <summary>{item.question}</summary><p>{item.answer}</p>
      </details>)}</div>;
  }
}

export function Career94Landing({ copy, question }: { copy: Career94FlagshipContent; question?: Career94FirstQuestion }) {
  const path = `/${copy.locale}${CAREER_ASSESSMENT_LANDING_PATH}`;
  const publisher = buildOrganizationJsonLd({ path: "/", ...copy.publisher, locale: copy.locale === "en" ? "en" : "zh" });
  const sameAs = FOOTER_SOCIAL_ITEMS.flatMap(({ key, href }) => {
    if (!href || !["x", "yt", "ig"].includes(key)) return [];
    const { origin, pathname } = new URL(href);
    return [origin + pathname];
  });
  return <main className={ui.page} data-career94-landing>
    <JsonLd id="free-assessment-page" data={{
      "@context": "https://schema.org", "@type": "WebPage", url: canonicalUrl(path),
      name: copy.heading.join(""), description: copy.description, inLanguage: copy.language, isAccessibleForFree: true, publisher: { "@id": publisher["@id"] },
    }} />
    <JsonLd id="free-assessment-breadcrumb" data={buildBreadcrumbJsonLd([
      ...[copy.breadcrumb.home, copy.breadcrumb.tests].map(item => ({ name: item.label, path: item.href })),
      { name: copy.brand, path },
    ])} />
    <JsonLd id="career94-organization" data={{ ...publisher, alternateName: copy.brand, sameAs }} />
    <JsonLd id="free-assessment-faq" data={buildFAQPageJsonLd([...copy.faq])} />
    <header className={ui.hero} data-career-hero>
      <div className={ui.wrap}>
        <nav className={ui.breadcrumb} aria-label={copy.brand}><TextLink item={copy.breadcrumb.home} /> <span aria-hidden="true">/</span> <TextLink item={copy.breadcrumb.tests} /> <span aria-hidden="true">/</span> <span aria-current="page">{copy.brand}</span></nav>
        <div className={ui.heroGrid}>
          <div>
            <p className={ui.eyebrow}>{copy.eyebrow}</p>
            <h1>{copy.heading.map(part => <span key={part}>{part}</span>)}</h1><p className={ui.lead}>{copy.intro}</p>
            <div className={ui.actions}><Start item={copy.start} /><TextLink item={copy.sample} /></div>
            <p className={ui.promises}>{copy.promises.join(" · ")}</p>
            {copy.entryNote && <p className={ui.promises}>{copy.entryNote}</p>}
          </div>
          {question && <Career94FirstAnswer question={question} href={copy.start.href} {...copy.first} resume={copy.resume} />}
        </div>
      </div>
    </header>
    <nav className={`${ui.wrap} ${ui.toc}`} aria-label={copy.toc}>
      <p>{copy.toc}</p>
      <ol>{copy.chapters.map((chapter, index) => <li key={chapter.id}><a href={`#${chapter.id}`}>
        <span>{String(index + 1).padStart(2, "0")}</span>{chapter.title}
      </a></li>)}</ol>
    </nav>
    <Career94Sticky locale={copy.locale} href={copy.start.href} label={copy.start.label} />
    {copy.chapters.map((chapter, index) => <section key={chapter.id} className={ui.band} aria-labelledby={chapter.id}>
      <div className={`${ui.wrap} ${ui.section}`} data-career-chapter={index + 1}>
        <h2 id={chapter.id}>{chapter.title}</h2><p className={ui.lead}>{chapter.lead}</p>
        {chapter.blocks.map((block, i) => <ChapterBlock key={i} block={block} id={`${chapter.id}-${i}`} copy={copy} />)}
      </div>
    </section>)}
    <div className={`${ui.wrap} ${ui.section}`}>
      <div className={`${ui.dark} ${ui.closing}`}>
        <p>{copy.closing}</p><Start item={copy.start} position="-closing" />
        <ul>{[...copy.promises].sort((a, b) => a.length - b.length).map(promise => <li key={promise}><Check size={16} aria-hidden="true" />{promise}</li>)}</ul>
      </div>
      <aside className={ui.editorial} data-career94-editorial>
        <p>{copy.editorial.team}</p><p>{copy.editorial.version} · <time dateTime={copy.editorial.reviewed}>{copy.editorial.reviewed}</time></p>
        <ul className={ui.linkList}>{copy.editorial.links.map(item => <li key={item.href}><TextLink item={item} /></li>)}</ul>
      </aside>
    </div>
  </main>;
}
