import { ArrowDown, ArrowRight, CalendarDays, Check, ClipboardList, FileChartColumn, GitCompareArrows, ListChecks, TriangleAlert, Workflow } from "lucide-react";
import { career94SyntheticInterest, career94SyntheticMethodExample, career94SyntheticProfile } from "@/lib/career/career94SyntheticSample";
import { careerAssets } from "@/components/career/result-v2/reportData";
import { certifiedTasks, freeSelection } from "@/components/career/result-v2/engine";
import { fromCareerProfile } from "@/components/career/result-v2/model";
import type { FlagshipBlock, Career94FlagshipContent, FlagshipPrimaryCta, Chapter } from "@/content/tests/flagship/schema";
import { FlagshipTextLink as TextLink, FlagshipPrimaryLink } from "../FlagshipHero";
import local from "@/components/tests/career94-rebuild.module.css";

type CardsBlock = Extract<FlagshipBlock, { type: "cards" }>;
type Card = CardsBlock["items"][number];
type Candidate = { slug: string; name: string; task?: string };

function Fields({ fields }: { fields: NonNullable<Card["fields"]> }) {
  return <dl className={local.fields}>{fields.map(({ label, text }) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>;
}

function CardContent({ item }: { item: Card }) {
  return <>
    {item.badge && <span className={local.badge}>{item.badge}</span>}
    {item.chips && <div className={local.chips}>{item.chips.map(chip => <span key={chip.label} data-tone={chip.tone}>{chip.label}</span>)}</div>}
    <h3>{item.title}</h3>
    {item.text && <p>{item.text}</p>}
    {item.fields && <Fields fields={item.fields} />}
    {item.link && <TextLink item={item.link} className={local.cardLink} />}
  </>;
}

const taskIcons = [Workflow, GitCompareArrows, ListChecks, FileChartColumn, ClipboardList, Workflow, ListChecks, ClipboardList];

function Cards({ block }: { block: CardsBlock }) {
  const { variant = "standard", columns, items } = block;
  const columnCount = variant === "steps" ? items.length : columns;
  const List = variant === "steps" || variant === "days" ? "ol" : "ul";
  return <div className={local.cardGroup} data-career-group={variant}>
    {block.title && <h3 className={local.groupHeading}>{block.title}</h3>}
    {block.caption && <p className={local.caption}>{block.caption}</p>}
    <List className={local.grid} data-columns={columnCount} data-variant={variant}>
      {items.map((item, index) => {
        const Icon = taskIcons[index % taskIcons.length];
        return <li key={item.title} className={local.card}>
          {variant === "jobs" && <div className={local.taskHeader}>
            <Icon className={local.taskIcon} size={24} aria-hidden="true" />
            {item.interestCode && <span className={local.interestBadge} data-career-interest-code title="RIASEC">{item.interestCode.join("·")}</span>}
          </div>}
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

function DeepPreview({ preview }: { preview: Extract<FlagshipBlock, { type: "sample" }>["deep"] }) {
  const { axes, context } = career94SyntheticProfile();
  return <article className={`${local.card} ${local.optionalCard}`} data-career-deep-preview>
    <h3>{preview.title}</h3>
    <div className={local.deepModules}>
      <div className={local.deepPanel}>
        <h4>{preview.style.title}</h4>
        <ul className={local.miniSpectra}>
          {preview.style.axes.map(({ axis, label, ends }) => {
            const { score } = axes.style[axis];
            return <li key={axis}>
              <p><span>{label}</span><strong>{score}</strong></p>
              <div className={local.spectrumTrack} aria-hidden="true"><span style={{ left: `${score}%` }} /></div>
              <div className={local.spectrumEnds}><span>{ends[0]}</span><span>{ends[1]}</span></div>
            </li>;
          })}
        </ul>
      </div>
      <div className={local.deepPanel}>
        <h4>{preview.conditions.title}</h4>
        <ul className={local.conditionChips}>
          {preview.conditions.axes.map(({ axis, label }) => <li key={axis} data-tone="preference">
            <Check size={15} strokeWidth={2.5} aria-hidden="true" />{label} <strong>{axes.value[axis].score}</strong>
          </li>)}
          {context.night_shifts === "cannot" && <li data-tone="constraint">
            <TriangleAlert size={15} aria-hidden="true" />{preview.conditions.constraint}
          </li>}
        </ul>
      </div>
      <div className={local.planPreview}>
        <CalendarDays size={19} aria-hidden="true" />
        <div><h4>{preview.plan.label}</h4><p>{preview.plan.text}</p></div>
      </div>
    </div>
  </article>;
}

function ChapterBlock({ block, copy, id, candidates, primaryCta }: {
  block: FlagshipBlock; copy: Career94FlagshipContent; id: string; candidates: readonly Candidate[]; primaryCta: FlagshipPrimaryCta;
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
      <ol className={local.funnel}>{block.items.map((item, index) => <li key={item.title}>
        <CardContent item={item} />
        {index < block.items.length - 1 && <span className={local.funnelArrow}><ArrowDown size={17} aria-hidden="true" /></span>}
      </li>)}</ol>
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
          <DeepPreview preview={block.deep} />
        </div>
      </div>;
    }
    case "start": return <div className={local.startRow}><FlagshipPrimaryLink cta={{ ...primaryCta, testId: "free-assessment-start-mid" }} /></div>;
  }
}

export function StructuredChapter({ chapter, copy, primaryCta }: {
  chapter: Chapter; copy: Career94FlagshipContent; primaryCta: FlagshipPrimaryCta;
}) {
  const { interest } = fromCareerProfile(career94SyntheticProfile());
  const candidates = chapter.blocks.some(block => block.type === "sample")
    ? freeSelection(interest, careerAssets).map(job => ({
      slug: job.slug, name: job.display_name_zh, task: certifiedTasks(job)[0],
    }))
    : [];
  return <div className={local.chapter}>
    <p className={local.lead}>{chapter.lead}</p>
    {chapter.blocks.map((block, index) => <ChapterBlock key={index} block={block} copy={copy}
      id={`${chapter.id}-${index}`} candidates={candidates} primaryCta={primaryCta} />)}
  </div>;
}
