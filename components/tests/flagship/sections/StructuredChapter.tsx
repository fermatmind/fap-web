import { DiscBlocks } from "./DiscBlocks";
import { Career94Blocks } from "./Career94Blocks";
import { ArrowRight, ClipboardList, FileChartColumn, GitCompareArrows, ListChecks, Workflow } from "lucide-react";
import type { FlagshipBlock, DiscBlock, DiscChapter, DiscFlagshipContent, Career94FlagshipContent, FlagshipPrimaryCta, Chapter } from "@/content/tests/flagship/schema";
import { FlagshipCardVisual, FlagshipScoreBands, FlagshipTrend } from "./FlagshipVisuals";
import { AllocationChart, ArchitectureIcon, CountScale, FlowConnector } from "./EditorialSvg";
import { HistoryPortraitGrid } from "./HistoryPortraitGrid";
import { FlagshipTextLink as TextLink, FlagshipPrimaryLink } from "../FlagshipHero";
import local from "@/components/tests/career94-rebuild.module.css";

type CardsBlock = Extract<FlagshipBlock, { type: "cards" }>;
type Card = CardsBlock["items"][number];
function Fields({ fields }: { fields: NonNullable<Card["fields"]> }) {
  return <dl className={local.fields}>{fields.map(({ label, text }) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>;
}

function CardContent({ item, activity = false }: { item: Card; activity?: boolean }) {
  const [axis, axisLabel] = activity ? item.badge?.split(" · ") ?? [] : [];
  return <>
    {item.visual && <FlagshipCardVisual visual={item.visual} />}
    {item.badge && (axis && axisLabel
      ? <span className={local.axisBadge}><b>{axis}</b>{axisLabel}</span>
      : <span className={local.badge}>{item.badge}</span>)}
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
  return <div id={variant === "jobs" ? "career-trial-jobs" : undefined} className={local.cardGroup} data-career-group={variant} tabIndex={variant === "jobs" ? 0 : undefined} role={variant === "jobs" ? "region" : undefined} aria-label={variant === "jobs" ? block.title : undefined}>
    {block.title && <h3 className={local.groupHeading}>{block.title}</h3>}
    {block.caption && <p className={local.caption}>{block.caption}</p>}
    <List className={local.grid} data-columns={columnCount} data-variant={variant}
      data-flagship-dimension-rail={variant === "activities" ? "activities" : undefined}
      tabIndex={variant === "activities" ? 0 : undefined} aria-label={variant === "activities" ? block.title : undefined}>
      {items.map((item, index) => {
        const Icon = taskIcons[index % taskIcons.length];
        return <li key={item.title} className={local.card}>
          {variant === "jobs" && <div className={local.taskHeader}>
            <Icon className={local.taskIcon} size={24} aria-hidden="true" />
            {item.interestCode && <span className={local.interestBadge} data-career-interest-code title="RIASEC">{item.interestCode.join("·")}</span>}
          </div>}
          {variant === "steps" && <span className={local.stepNumber} aria-hidden="true">{index + 1}</span>}
          <CardContent item={item} activity={variant === "activities"} />
        </li>;
      })}
    </List>
  </div>;
}

function ChapterBlock({ block, copy, id, primaryCta }: {
  block: FlagshipBlock | DiscBlock; copy: Career94FlagshipContent | DiscFlagshipContent; id: string; primaryCta: FlagshipPrimaryCta;
}) {
  switch (block.type) {
    case "sample":
    case "spectra":
    case "conditions":
    case "formula":
      if (!("heroSample" in copy)) throw new Error("Unexpected Career94 chapter");
      return <Career94Blocks block={block} copy={copy} />;
    case "profilePreview":
    case "profileCases":
    case "contextComparison":
    case "stepRuler":
    case "transformScore":
    case "readingList":
    case "evidenceScope": return <DiscBlocks block={block} locale={copy.locale} sample={copy.hero.secondaryCta} />;
    case "cards": return <Cards block={block} />;
    case "modules": return <figure className={local.modules} data-career-modules>
      <figcaption className={local.groupHeading}>{block.label}</figcaption>
      <AllocationChart counts={block.items.map(item => item.count)} groups={block.groups ?? [{ size: block.items.length, label: block.label }]} />
      <ul className={local.grid} data-columns="4" data-variant="modules">{block.items.map(item => <li key={item.title} className={local.card}>
        <strong className={local.moduleCount}>{item.countLabel}</strong><CardContent item={item} />
      </li>)}</ul>
    </figure>;
    case "funnel": return <div className={local.funnelLayout} data-career-funnel>
      <ol className={local.funnel}>{block.items.map((item, index) => <li key={item.title}>
        <div className={local.funnelIcon}><ArchitectureIcon kind={index === 0 ? "profile" : index === 1 ? "spectrum" : "target"} /></div>
        <div className={local.funnelContent}><CardContent item={item} /></div>
        {index < block.items.length - 1 && <span className={local.funnelArrow}><FlowConnector /></span>}
      </li>)}</ol>
      <ul className={local.sources}>{block.sources.map(item => <li className={local.card} key={item.title}><CardContent item={item} /></li>)}</ul>
    </div>;
    case "coverage": {
      const maximum = Math.max(...block.items.map(({ count }) => count));
      return <div className={local.coverage} data-career-coverage>
        <p className={local.caption}>{block.scaleLabel}</p>
        <ul className={local.grid} data-columns="3">{block.items.map((item, index) => <li key={item.title} className={local.card}>
          <CountScale value={item.count} maximum={maximum} tone={index === 0 ? "forest" : index === 1 ? "teal" : "slate"} />
          <strong className={local.moduleCount}>{new Intl.NumberFormat(copy.locale).format(item.count)}</strong>
          <CardContent item={item} />
        </li>)}</ul>
      </div>;
    }
    case "portraits": return <HistoryPortraitGrid locale={copy.locale} stories={block.items} />;
    case "trend": return <FlagshipTrend block={block} />;
    case "scoreBands": return <FlagshipScoreBands block={block} />;
    case "featureLink": return <aside className={local.featureLink}>
      <div><TextLink item={block.item} /><p>{block.description}</p></div><ArrowRight aria-hidden="true" size={22} />
    </aside>;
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
    case "start": return <div className={local.startRow}><FlagshipPrimaryLink cta={{ ...primaryCta, testId: primaryCta.testId === "disc-entry" ? "disc-entry-mid" : "free-assessment-start-mid" }} /></div>;
  }
}

export function StructuredChapter({ chapter, copy, primaryCta }: {
  chapter: Chapter | DiscChapter; copy: Career94FlagshipContent | DiscFlagshipContent; primaryCta: FlagshipPrimaryCta;
}) {
  return <div className={local.chapter}>
    <p className={local.lead}>{chapter.lead}</p>
    {chapter.blocks.map((block, index) => <ChapterBlock key={index} block={block} copy={copy}
      id={`${chapter.id}-${index}`} primaryCta={primaryCta} />)}
  </div>;
}
