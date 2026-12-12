import { validateVisual, validateTrend, validateBands } from "@/lib/tests/flagshipValidation";
import type { FlagshipBlock, FlagshipVisual } from "@/content/tests/flagship/schema";
import { FlagshipTextLink } from "../FlagshipHero";
import { EffectPlot, LongitudinalChart, PrecisionRuler, ProfileColumns, QualitativeDumbbell } from "./EditorialSvg";
import styles from "./flagship-visuals.module.css";

export function FlagshipCardVisual({ visual }: { visual: FlagshipVisual }) {
  validateVisual(visual);
  return <figure className={styles.mini} data-flagship-chart={visual.kind}>
    <figcaption>{visual.label}</figcaption>
    {visual.kind === "bars" && <>
      <EffectPlot maximum={visual.maximum} values={visual.values} difference={visual.values.length === 2
        ? visual.values[1].value - visual.values[0].value : undefined} />
      <ul className={styles.effectLegend}>
        {visual.values.map(({ label, value, display, ci }) => <li key={label}>
          <span>{label}</span><strong>{display ?? value.toFixed(2)}</strong>
          {ci && <span> · 95% CI {ci[0].toFixed(2)}–{ci[1].toFixed(2)}</span>}
        </li>)}
      </ul>
    </>}
    {visual.kind === "profile" && <>
      <ProfileColumns points={visual.points.map(point => ({
        ...point, tone: visual.tie?.axes.includes(point.axis) ? "amber" : visual.tie && point.value > 50 ? "forest" : "mist",
      }))} tie={visual.tie} flat={visual.flat} />
      <ul className={styles.visuallyHidden}>{visual.points.map(({ axis, value }) => <li key={axis}>{axis}: {value}</li>)}</ul>
    </>}
    {visual.kind === "status" && <>
      {visual.diagram && <QualitativeDumbbell states={visual.diagram.rows} summary={visual.diagram.states} />}
      <ul className={styles.visuallyHidden}>{visual.items.map(({ text, tone }) => <li key={text} data-tone={tone}>{text}</li>)}</ul>
    </>}
  </figure>;
}

export function FlagshipTrend({ block }: { block: Extract<FlagshipBlock, { type: "trend" }> }) {
  validateTrend(block);
  return <figure className={styles.panel} data-flagship-chart="trend">
    <figcaption>{block.title}</figcaption>
    <div className={styles.trendGrid}>
      <div className={styles.trendData}>
        <strong>{block.researchTitle}</strong>
        <LongitudinalChart points={block.points} range={block.range ?? [0, 1]} ticks={block.ticks ?? [0, .5, 1]} highlight={block.highlight} />
        <ol className={styles.visuallyHidden}>{block.points.map(({ label, value }) => <li key={label}>{label}<span>{value.toFixed(2)}</span></li>)}</ol>
      </div>
      <div className={styles.scenario}>
        <strong>{block.scenarioTitle}</strong>
        <ol>{block.scenario.map(({ label, detail }) => <li key={label}><b>{label}</b><span>{detail}</span></li>)}</ol>
      </div>
    </div>
    <p>{block.caption}</p>
    <FlagshipTextLink item={block.source} />
  </figure>;
}

export function FlagshipScoreBands({ block }: { block: Extract<FlagshipBlock, { type: "scoreBands" }> }) {
  validateBands(block);
  const [first, second, third] = block.bands;
  return <figure className={styles.panel} data-flagship-chart="score-bands">
    <figcaption>{block.title}</figcaption>
    <div className={styles.rulerPlot}>
      <PrecisionRuler marker={block.marker} boundaries={[first.end, second.end, third.end]} focus={25}
        label={block.markerLabel} breakLabel={block.breakLabel ?? ""} />
    </div>
    <p className={styles.visuallyHidden}>{block.markerLabel}</p>
    <ul className={styles.bandLegend}>{block.bands.map(({ label, text }) => <li key={label}><strong>{label}</strong><span>{text}</span></li>)}</ul>
    <p>{block.caption}</p>
  </figure>;
}
