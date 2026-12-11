import { ArrowRight, ArrowUpRight, Check, ClipboardList, FileChartColumn, GitCompareArrows, ListChecks, Workflow } from "lucide-react";
import Link from "next/link";
import { TrackedEntryCtaLink } from "@/components/analytics/TrackedEntryCtaLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import { buildBreadcrumbJsonLd, buildFAQPageJsonLd, buildOrganizationJsonLd } from "@/lib/seo/generateSchema";
import { canonicalUrl } from "@/lib/site";
import { FOOTER_SOCIAL_ITEMS } from "@/lib/ui/footerSocialIcons";
import type { Career94Block, Career94FlagshipContent, Career94Link } from "@/lib/tests/career94Flagship";
import { career94SyntheticInterest, career94SyntheticMethodExample, career94SyntheticProfile } from "@/lib/career/career94SyntheticSample";
import type { Career94FirstQuestion } from "@/lib/career/career94FirstQuestion";
import { AssessmentEditorialSlots } from "./AssessmentEditorialSlots";
import { Career94FirstAnswer } from "./Career94FirstAnswer";
import { HollandFlagshipSticky } from "./HollandFlagshipInteraction";
import iq from "./trio/iq-an-landing.module.css";
import styles from "./holland-flagship.module.css";
import local from "./career94-rebuild.module.css";

type CardsBlock = Extract<Career94Block, { type: "cards" }>;
type Card = CardsBlock["items"][number];
type Candidate = ReturnType<Career94FlagshipContent["sampleCandidates"]>[number];

function TextLink({ item, className }: { item: Career94Link; className?: string }) {
  return item.href.startsWith("/")
    ? <Link className={className} href={item.href} prefetch={false}>{item.label}</Link>
    : <a className={className} href={item.href}>{item.label}</a>;
}

function Start({ item, position = "" }: { item: Career94Link; position?: string }) {
  return <TrackedEntryCtaLink href={item.href} className={styles.primary} data-testid={`free-assessment-start${position}`} eventProperties={{}}>
    {item.label}<ArrowRight size={18} aria-hidden="true" />
  </TrackedEntryCtaLink>;
}

function Fields({ fields }: { fields: NonNullable<Card["fields"]> }) {
  return <dl className={local.fields}>{fields.map(({ label, text }) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>;
}

function CardContent({ item }: { item: Card }) {
  return <>
    {item.badge && <span className={local.badge}>{item.badge}</span>}
    {item.chips && <div className={local.chips}>{item.chips.map(chip => <span key={chip}>{chip}</span>)}</div>}
    <h3>{item.title}</h3>
    {item.text && <p>{item.text}</p>}
    {item.fields && <Fields fields={item.fields} />}
    {item.link && <TextLink item={item.link} className={local.cardLink} />}
  </>;
}

const taskIcons = [Workflow, GitCompareArrows, ListChecks, FileChartColumn, ClipboardList, Workflow, ListChecks, ClipboardList];

function Cards({ block }: { block: CardsBlock }) {
  const { variant = "standard", columns, items } = block;
  const List = variant === "steps" || variant === "days" ? "ol" : "ul";
  return <div className={local.cardGroup} data-career-group={variant}>
    {block.title && <h3 className={local.groupHeading}>{block.title}</h3>}
    {block.caption && <p className={local.caption}>{block.caption}</p>}
    <List className={local.grid} data-columns={columns} data-variant={variant}>
      {items.map((item, index) => {
        const Icon = taskIcons[index % taskIcons.length];
        return <li key={item.title} className={local.card}>
          {variant === "jobs" && <Icon className={local.taskIcon} size={24} aria-hidden="true" />}
          {variant === "steps" && <span className={local.stepNumber} aria-hidden="true">{index + 1}</span>}
          <CardContent item={item} />
        </li>;
      })}
    </List>
  </div>;
}

function Scores({ scores, labels }: {
  scores: ReturnType<typeof career94SyntheticInterest>["scores"];
  labels: readonly string[];
}) {
  const axes = ["R", "I", "A", "S", "E", "C"];
  return <ul className={local.scoreList}>{scores.map(({ axis, score }) => <li key={axis} data-letter={axis}>
    <span><i>{axis}</i>{labels[axes.indexOf(axis)]}</span>
    <span className={local.track} aria-hidden="true"><span style={{ width: `${score}%` }} /></span>
    <b>{score}</b>
  </li>)}</ul>;
}

function CandidateCards({ candidates }: { candidates: readonly Candidate[] }) {
  return <ul className={local.candidates}>{candidates.map(candidate => <li key={candidate.slug}>
    <strong>{candidate.name}</strong>{candidate.task && <span>{candidate.task}</span>}
  </li>)}</ul>;
}

function HeroReport({ copy, candidates }: { copy: Career94FlagshipContent; candidates: readonly Candidate[] }) {
  const labels = copy.samplePreview;
  const { code, tie, scores } = career94SyntheticInterest();
  const ranked = [...scores].sort((a, b) => b.score - a.score);
  return <aside className={local.heroReport} aria-label={labels.title} data-career-hero-report>
    <p className={local.reportTitle}>{labels.title}</p>
    <div className={local.reportIdentity}>
      <strong>{copy.sampleCaption}</strong>
      <span className={local.code} aria-label={code}>{[...code].map(letter => <b aria-hidden="true" key={letter} data-letter={letter}>{letter}</b>)}</span>
      <span>{tie.join("/")} {labels.tie}</span><span className={local.badge}>{labels.example}</span>
    </div>
    <div className={local.heroFree}>
      <h3>{labels.free}</h3>
      <p>{labels.candidates}</p>
      <CandidateCards candidates={candidates} />
      <p>{labels.top}</p>
      <Scores scores={ranked.slice(0, 3)} labels={copy.sampleLabels} />
      <p className={local.remaining}>{labels.remaining}{ranked.slice(3).map(({ axis, score }) => `${axis} ${score}`).join(" · ")}</p>
    </div>
    <div className={local.reportDeep}>
      <header><h3>{labels.deep}</h3><p>{labels.source}</p></header>
      <Fields fields={labels.fields} />
    </div>
  </aside>;
}

function ChapterBlock({ block, copy, id, candidates }: {
  block: Career94Block; copy: Career94FlagshipContent; id: string; candidates: readonly Candidate[];
}) {
  switch (block.type) {
    case "cards": return <Cards block={block} />;
    case "modules": return <figure className={local.modules} data-career-modules>
      <figcaption className={local.groupHeading}>{block.label}</figcaption>
      <div className={local.proportions} aria-hidden="true">{block.items.map(item => <span key={item.title} style={{ flex: item.count }} />)}</div>
      <ul className={local.grid} data-columns="4" data-variant="modules">{block.items.map(item => <li key={item.title} className={local.card}>
        <strong className={local.moduleCount}>{item.countLabel}</strong><CardContent item={item} />
      </li>)}</ul>
    </figure>;
    case "spectra": {
      const { style } = career94SyntheticProfile().axes;
      return <div data-career-spectra>
        <p className={local.caption}>{block.scale}</p>
        <ul className={local.spectra}>{block.items.map(item => {
          const score = style[item.axis].score;
          return <li key={item.axis} className={local.card}>
            <header><h3>{item.title}</h3><strong>{score}</strong></header>
            <div className={local.spectrumEnds}><span>{item.ends[0]}</span><span>{item.ends[1]}</span></div>
            <div className={local.spectrumTrack} aria-hidden="true"><span style={{ left: `${score}%` }} /></div>
            <div className={local.scale} aria-hidden="true"><span>0</span><span>50</span><span>100</span></div>
            <p>{item.text}</p>
          </li>;
        })}</ul>
      </div>;
    }
    case "funnel": return <div className={local.funnelLayout} data-career-funnel>
      <ol className={local.funnel}>{block.items.map(item => <li key={item.title}><CardContent item={item} /></li>)}</ol>
      <ul className={local.sources}>{block.sources.map(item => <li className={local.card} key={item.title}><CardContent item={item} /></li>)}</ul>
    </div>;
    case "formula": {
      const { answers, mean, score } = career94SyntheticMethodExample();
      return <figure className={local.formulaCard} data-career-formula>
        <figcaption className={local.groupHeading}>{block.title}</figcaption>
        <p className={local.formula}>{block.formula}</p>
        <ol className={local.grid} data-columns="4" data-variant="formula">{answers.map(({ id: question, reverse, raw, value }) => <li key={question} className={local.calculationItem}>
          <span>{question.slice(-3)} · {reverse ? block.reverse : block.direct}</span>
          <strong>{reverse ? `6 − ${raw} = ${value}` : `${raw} → ${value}`}</strong>
        </li>)}</ol>
        <p className={local.formulaResult}>{block.mean} <b>{mean}</b><ArrowRight aria-hidden="true" size={19} />{block.unit} <b>{score}</b></p>
      </figure>;
    }
    case "table": return <div className={local.tableFrame}>
      <div className={local.scroll} tabIndex={0} role="region" aria-labelledby={id} aria-describedby={`${id}-hint`} data-career-scroll>
        <table>
          <caption id={id}>{block.title}</caption>
          <thead><tr>{block.columns.map(col => <th key={col} scope="col">{col}</th>)}</tr></thead>
          <tbody>{block.rows.map((row, index) => <tr key={index}>{row.map((cell, col) => {
            const Tag = col === 0 ? "th" : "td";
            return <Tag key={col} scope={col === 0 ? "row" : undefined}>{typeof cell === "string" ? cell : <TextLink item={cell} />}</Tag>;
          })}</tr>)}</tbody>
        </table>
      </div>
      <p className={local.swipe} id={`${id}-hint`}>{copy.swipe}<span aria-hidden="true">↔</span></p>
    </div>;
    case "note": return <aside className={local.note}><strong>{block.title}</strong><p>{block.text}</p></aside>;
    case "links": return <ul className={local.links}>{block.items.map(item => <li key={item.href}><TextLink item={item} /></li>)}</ul>;
    case "sample": {
      const { scores, code, tie } = career94SyntheticInterest();
      return <div data-career-result-overview>
        <p className={local.sampleIdentity}>{copy.samplePreview.example} · {copy.sampleCaption}</p>
        <div className={local.grid} data-columns="2">
          <article className={local.card}>
            <h3>{block.free.title}</h3><p><strong>{code} · {tie.join("/")} {copy.samplePreview.tie}</strong></p>
            <Scores scores={scores} labels={copy.sampleLabels} />
            <p>{block.free.text}</p>
            <strong className={local.candidateLabel}>{copy.samplePreview.candidates}</strong>
            <CandidateCards candidates={candidates} />
          </article>
          <article className={`${local.card} ${local.optionalCard}`}><CardContent item={block.deep} /></article>
        </div>
      </div>;
    }
    case "start": return <div className={local.startRow}><Start item={copy.start} position="-mid" /></div>;
    case "faq": return <>
      <div className={iq.faqGroup}>{copy.faq.map((item, index) => <details key={item.question} id={`career-faq-${index + 1}`} open>
        <summary>{item.question}</summary><p>{item.answer}</p>
      </details>)}</div>
      <div className={styles.zhFinish}>
        <h3>{copy.closing}</h3><Start item={copy.start} position="-closing" />
        <ul>{[...copy.promises].sort((a, b) => a.length - b.length).map(promise => <li key={promise}><Check size={17} aria-hidden="true" />{promise}</li>)}</ul>
        <TextLink item={copy.sample} className={local.cardLink} />
      </div>
    </>;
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
  const candidates = copy.sampleCandidates();
  const slots = copy.chapters.map((chapter, i) => ({
    id: chapter.id, title: chapter.title, question: chapter.label, tone: chapter.tone,
    number: String(i + 1).padStart(2, "0"),
  }));
  const content = Object.fromEntries(copy.chapters.map(chapter => [chapter.id, <div className={local.chapter} key={chapter.id}>
    <p className={local.lead}>{chapter.lead}</p>
    {chapter.blocks.map((block, index) => <ChapterBlock key={index} block={block} copy={copy} id={`${chapter.id}-${index}`} candidates={candidates} />)}
  </div>]));
  return <main className={`${iq.page} ${styles.page} ${local.landing}`} data-career94-landing data-landing-locale={copy.locale}>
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
    <header className={`${iq.hero} ${styles.hero}`} data-career-hero>
      <div className={iq.wrap}>
        <nav aria-label={copy.brand}><TextLink item={copy.breadcrumb.home} /><span aria-hidden="true">/</span><TextLink item={copy.breadcrumb.tests} /><span aria-hidden="true">/</span><span aria-current="page">{copy.brand}</span></nav>
        <div className={iq.heroGrid}>
          <div className={styles.heroCopy}>
            <h1>{copy.heading[0]}<span className={styles.heroSubtitle}>{copy.heading.slice(1).join("")}</span></h1>
            <p className={iq.heroIntro}>{copy.intro}</p>
            <div className={styles.actions}><Start item={copy.start} />
              <Link href={copy.sample.href} className={styles.heroLink} prefetch={false}>{copy.sample.label}<ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
            <div className={iq.trust}>{copy.trust.map(item => <span key={item}><Check size={15} aria-hidden="true" />{item}</span>)}</div>
          </div>
          <HeroReport copy={copy} candidates={candidates} />
        </div>
      </div>
    </header>
    {question && <Career94FirstAnswer question={question} href={copy.start.href} {...copy.first} resume={copy.resume} />}
    <AssessmentEditorialSlots slots={slots} content={content} labels={{
      navigation: copy.toc, sectionCount: count => `${count} ${copy.sections}`,
    }} />
    <div className={`${iq.wrap} ${local.editorial}`}>
      <aside data-career94-editorial>
        <p>{copy.editorial.team}</p><p>{copy.editorial.version} · <time dateTime={copy.editorial.reviewed}>{copy.editorial.reviewed}</time></p>
        <ul className={styles.zhCalloutLinks}>{copy.editorial.links.map(item => <li key={item.href}><TextLink item={item} /></li>)}</ul>
      </aside>
    </div>
    <HollandFlagshipSticky href={copy.start.href} label={copy.start.label} name={copy.brand} eventProperties={{}} />
  </main>;
}
