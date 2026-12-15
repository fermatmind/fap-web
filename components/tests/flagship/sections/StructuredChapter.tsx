import { FrequencyChapter, type FrequencyChapterProps } from "./FrequencyChapter";
import type {SelfReportBlock,SelfReportChapter} from "@/content/tests/flagship/schema";
import { SelfReportBlocks } from "./SelfReportBlocks";
import { EvidenceTimelineFigure } from "./MeasurementSections";
type ReportCopy = Pick<DiscFlagshipContent,"locale"|"hero"|"swipe">;
import { DiscBlocks } from "./DiscBlocks";
import type { ArchetypeChapter, ArchetypeLandingContent, ArchetypePlot, ProfileBlock, ProfileChapters, ProfileLandingContent } from "@/content/tests/flagship/schema";
import { Career94Blocks } from "./Career94Blocks";
import { ArrowRight, ClipboardList, FileChartColumn, GitCompareArrows, ListChecks, Workflow } from "lucide-react";
import type { FlagshipBlock, DiscBlock, DiscChapter, DiscFlagshipContent, Career94FlagshipContent, FlagshipPrimaryCta, Chapter } from "@/content/tests/flagship/schema";
import { FlagshipCardVisual, FlagshipScoreBands, FlagshipTrend } from "./FlagshipVisuals";
import { AllocationChart, ArchitectureIcon, CountScale, FlowConnector } from "./EditorialSvg";
import { HistoryPortraitGrid } from "./HistoryPortraitGrid";
import { FlagshipTextLink as TextLink, FlagshipPrimaryLink } from "../FlagshipHero";
import flow from "@/components/tests/holland-flagship.module.css";
import local from "@/components/tests/career94-rebuild.module.css";

type ProfileRenderer = (block: ProfileBlock) => React.ReactNode;

type CardsBlock = Extract<FlagshipBlock, { type: "cards" }>;
type Card = CardsBlock["items"][number];
function Fields({ fields }: { fields: NonNullable<Card["fields"]> }) {
  return <dl className={local.fields}>{fields.map(({ label, text, tag }) => <div key={label}><dt>{label}</dt><dd>{text}{tag && <small data-observation>{tag}</small>}</dd></div>)}</dl>;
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
  if (block.variant === "steps" && block.columns === 3 && block.layout === "takingFlow") {
    return <ol className={flow.zhFlowSteps}>
      {block.items.map((item, index) => (
        <li key={item.title}>
          <span className={flow.zhFlowStepNumber} aria-hidden="true">{index + 1}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          {item.fields?.map(({ label, text }) => (
            <div key={label} className={flow.zhFlowExample}><span>{label}</span><p>{text}</p></div>
          ))}
        </li>
      ))}
    </ol>;
  }
  const columnCount = variant === "steps" ? items.length : columns;
  const List = variant === "steps" || variant === "days" ? "ol" : "ul";
  return <div id={variant === "jobs" ? "career-trial-jobs" : "anchor" in block ? block.anchor : undefined} className={local.cardGroup} data-career-group={variant} tabIndex={variant === "jobs" ? 0 : undefined} role={variant === "jobs" ? "region" : undefined} aria-label={variant === "jobs" ? block.title : undefined}>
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
          {variant === "scoreReadings" ? (
            <>
              <h3><b>{item.badge}</b>{item.title}</h3>
              <p>{item.text}</p>
            </>
          ) : <CardContent item={item} activity={variant === "activities"} />}
        </li>;
      })}
    </List>
  </div>;
}

function ChapterBlock({ block, copy, id, primaryCta, renderProfile }: {
  renderProfile?: ProfileRenderer;
  block: FlagshipBlock | DiscBlock | ProfileBlock | SelfReportBlock; copy: Career94FlagshipContent | DiscFlagshipContent | ProfileLandingContent | ArchetypeLandingContent | ReportCopy; id: string; primaryCta: FlagshipPrimaryCta;
}) {
  switch (block.type) {
    case "timeline":
      return "counts" in block
        ? <DiscBlocks block={block} locale={copy.locale} sample={copy.hero.secondaryCta} />
        : <EvidenceTimelineFigure data={block}/>;
    case "reportLayers": case "keyBalance": case "pairedReading": case "referenceScale":
    case "evidenceIntervals": case "scorePaths": case "guidance": case "trust":
      return <SelfReportBlocks block={block} locale={copy.locale}/>;
    case "sample":
    case "spectra":
    case "conditions":
    case "formula":
      if (!("heroSample" in copy)) throw new Error("Unexpected Career94 chapter");
      return <Career94Blocks block={block} copy={copy} />;
    case "discDimensions":
    case "profilePreview":
    case "profileCases":
    case "contextComparison":
    case "stepRuler":
    case "transformScore":
    case "readingList":
    case "evidenceScope":
      if ("scores" in block || "cases" in block || "states" in block || "studies" in block) {
        if (!renderProfile) throw new Error("Missing renderer for " + block.type);
        return renderProfile(block);
      }
      return <DiscBlocks block={block} locale={copy.locale} sample={copy.hero.secondaryCta} />;
    case "cards":
      if (id.startsWith("jung-evidence-") && block.variant === "days") {
        return <details data-jung-journal><summary>{copy.locale === "en" ? "View the seven-day journal · Fictional example" : copy.locale === "zh-TW" ? "查看七天觀察紀錄 · 虛構練習範例" : "查看七天观察记录 · 虚构练习示范"}</summary><Cards block={block} /></details>;
      }
      return "disclosure" in block && block.disclosure ? (
        <details className={local.cardDisclosure}>
          <summary>{block.disclosure}</summary>
          <Cards block={block} />
        </details>
      ) : <Cards block={block} />;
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
    case "portraits": return <HistoryPortraitGrid locale={copy.locale} stories={block.items} layout={block.layout} />;
    case "trend": return <FlagshipTrend block={block} />;
    case "scoreBands": return <FlagshipScoreBands block={block} />;
    case "featureLink": return <aside className={local.featureLink}>
      <div><TextLink item={block.item} /><p>{block.description}</p></div><ArrowRight aria-hidden="true" size={22} />
    </aside>;
    case "table": {
      const table = <div className={local.tableFrame}>
      <div className={local.scroll} tabIndex={0} role="region" aria-labelledby={id} aria-describedby={`${id}-hint`} data-career-scroll>
        <table>
          <caption id={id}>{block.title}</caption>
          <thead><tr>{block.columns.map(col => <th key={col} scope="col">{col}</th>)}</tr></thead>
          <tbody>{block.rows.map((row, index) => <tr key={index}>{row.map((cell, col) => {
            const Tag = col === 0 ? "th" : "td";
            return <Tag key={col} data-heading={"examples" in copy && col > 0 ? block.columns[col] : undefined} scope={col === 0 ? "row" : undefined}>{typeof cell === "string" ? cell : <TextLink item={cell} />}</Tag>;
          })}</tr>)}</tbody>
        </table>
      </div>
      <p className={local.swipe} id={`${id}-hint`}>{copy.swipe}<span aria-hidden="true">↔</span></p>
    </div>;
      return block.collapsible ? <details data-scenario-table><summary>{block.title}</summary>{table}</details> : table;
    }
    case "note": return <aside className={local.note}><strong>{block.title}</strong><p>{block.text}</p></aside>;
    case "links": return <ul className={local.links}>{block.items.map(item => <li key={item.href}><TextLink item={item} /></li>)}</ul>;
    case "start": return <div className={local.startRow}><FlagshipPrimaryLink cta={{ ...primaryCta, testId: primaryCta.testId === "disc-entry" ? "disc-entry-mid" : "free-assessment-start-mid" }} />{block.reassurance && primaryCta.href && <small data-start-note>{block.reassurance}</small>}</div>;
    default:
      if (!renderProfile) throw new Error("Missing renderer for " + block.type);
      return renderProfile(block);
  }
}

type ChapterProps = { primaryCta: FlagshipPrimaryCta } & (
  | { chapter: ArchetypeChapter; copy: ArchetypeLandingContent; renderPlot: (plot: ArchetypePlot) => React.ReactNode; renderProfile?: never }
  | { chapter: SelfReportChapter; copy: ReportCopy; renderProfile?: never }
  | { chapter: DiscChapter; copy: DiscFlagshipContent; renderProfile?: never }
  | { chapter: Chapter; copy: Career94FlagshipContent; renderProfile?: never }
  | { chapter: ProfileChapters[number]; copy: ProfileLandingContent; renderProfile: ProfileRenderer }
);

export function StructuredChapter(props: ChapterProps | FrequencyChapterProps) {
  if ("cognitive" in props) return <FrequencyChapter {...props} />;
  const { chapter, copy, primaryCta, renderProfile } = props;
  return <div className={local.chapter}>
    {"aliases" in chapter && chapter.aliases?.map(id=><span key={id} id={id} className="absolute" />)}
    <p className={local.lead}>{chapter.lead}</p>
    {chapter.blocks.map((block, index) => {
      if (block.type === "archetypePlot") {
        if (!("renderPlot" in props)) throw new Error("Missing archetype plot renderer");
        return <div key={block.view} data-flagship-chart={block.view}>{props.renderPlot(block)}</div>;
      }
      return <ChapterBlock key={index} renderProfile={renderProfile} block={block} copy={copy}
        id={`${chapter.id}-${index}`} primaryCta={primaryCta} />;
    })}
  </div>;
}
