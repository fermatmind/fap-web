import { useId, type ReactNode } from "react";
import s from "./flagship-visuals.module.css";

type Tone = "forest" | "teal" | "mist" | "amber" | "alert" | "slate";
type Point = { axis: string; value: number; tone?: Tone };
export type Interval = readonly [number, number];
const decimal = (value: number) => value.toFixed(2);

type PlotLayout = "compact" | "wide";

export function Plot({ width = 256, height, children, label, stretch, layout }: {
  width?: number; height: number; children: ReactNode; label?: string; stretch?: boolean; layout?: PlotLayout;
}) {
  return <svg className={s.svg} data-plot-layout={layout} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio={stretch ? "none" : undefined} role={label ? "img" : undefined}
    aria-label={label} aria-hidden={label ? undefined : true} focusable="false">{children}</svg>;
}

function Dot({ x, y, tone = "forest", radius = 4.5 }: { x: number; y: number; tone?: Tone; radius?: number }) {
  return <circle cx={x} cy={y} r={radius} className={s.dot} data-ink={tone} />;
}

function Pill({ x, y, width, children, tone = "amber" }: {
  x: number; y: number; width: number; children: ReactNode; tone?: Tone;
}) {
  return <g data-pill={tone}>
    <rect x={x - width / 2} y={y - 16} width={width} height="22" rx="11" />
    <text x={x} y={y - 1} textAnchor="middle">{children}</text>
  </g>;
}

function Whisker({ low, high, at, vertical = false }: { low: number; high: number; at: number; vertical?: boolean }) {
  const ends = [low, high];
  return <g className={s.whisker} data-confidence-interval>
    <line x1={vertical ? at : low} y1={vertical ? low : at} x2={vertical ? at : high} y2={vertical ? high : at} />
    {ends.map(end => <line key={end} x1={vertical ? at - 8 : end} y1={vertical ? end : at - 5}
      x2={vertical ? at + 8 : end} y2={vertical ? end : at + 5} />)}
  </g>;
}

export function RadarOutline({ points, compact }: { points: readonly Point[]; compact?: boolean }) {
  const gradient = useId();
  const xy = (index: number, fraction: number) => {
    const angle = index * 2 * Math.PI / points.length - Math.PI / 2;
    return [(compact ? 104 : 128) + Math.cos(angle) * 74 * fraction, 99 + Math.sin(angle) * 74 * fraction] as const;
  };
  const ring = (fraction: number) => points.map((_, index) => xy(index, fraction).join(",")).join(" ");
  return <Plot width={compact ? 208 : 256} height={198}>
    <defs><linearGradient id={gradient} x2="0" y2="1"><stop stopColor="#144235" stopOpacity=".14" /><stop offset="1" stopColor="#144235" stopOpacity="0" /></linearGradient></defs>
    {[.25, .5, .75, 1].map(fraction => <polygon key={fraction} points={ring(fraction)} className={s.grid} />)}
    {points.map(({ axis }, index) => {
      const [x, y] = xy(index, 1);
      const [labelX, labelY] = xy(index, compact ? 1.2 : 1.23);
      return <g key={axis}><line x1={compact ? 104 : 128} y1="99" x2={x} y2={y} className={s.grid} />
        {compact && <rect x={labelX-12} y={Math.max(12,labelY)-12} width="24" height="24" rx="6"
          fill={points[index].tone === "amber" ? "#c28522" : "#d3dcd7"} fillOpacity=".32"/>}
        <text x={labelX} y={Math.max(16, labelY + 4)} textAnchor="middle" className={s.em}>{axis}</text></g>;
    })}
    <polygon points={points.map((point, index) => xy(index, point.value / 100).join(",")).join(" ")} fill={compact ? "#1f5e4b" : `url(#${gradient})`} fillOpacity={compact ? .22 : undefined} className={s.outline} />
    {points.map(({ axis, value, tone }, index) => {
      const [x, y] = xy(index, value / 100);
      return <Dot key={axis} x={x} y={y} tone={tone} radius={tone === "mist" ? 3.5 : 4.5} />;
    })}
    {!compact && [25, 50, 75, 100].map(value => <text key={value} x={points.length > 6 ? 234 : 149} y={xy(0, value / 100)[1] + 3} textAnchor={points.length > 6 ? "middle" : "start"} className={s.tick}>{value}</text>)}
  </Plot>;
}

export function ScoreStroke({ value, tone, showScale, inverse, midpoint }: { value: number; tone?: Tone; showScale?: boolean; inverse?: boolean; midpoint?: boolean }) {
  const track = <>
    <rect x="4" y="5" width="112" height="3" rx="1.5" className={s.rail} />
    <rect x="4" y="5" width={112 * value / 100} height="3" rx="1.5" className={s.fill} data-ink={tone} />
    {midpoint && <path data-midpoint="50" d="M60 0V13" stroke="#64746e" strokeWidth=".8" strokeDasharray="2 1.5" />}
    <Dot x={4 + 112 * value / 100} y={6.5} tone={tone} radius={3} />
  </>;
  if (!showScale) return <Plot width={120} height={13}>{track}</Plot>;
  return <Plot width={120} height={29}>
    {[0, 50, 100].map(tick => <text key={tick} x={4 + 112 * tick / 100} y="11"
      textAnchor={tick === 0 ? "start" : tick === 100 ? "end" : "middle"}
      className={s.tick} style={{ fontSize: inverse ? "var(--scale-label, 10px)" : 10, fill: inverse ? "#d3dcd7" : "#64746e" }}>{tick}</text>)}
    <g transform="translate(0 16)">{track}</g>
  </Plot>;
}

export function DivergingSpectrum({ value, ticks = true }: { value?: number | null; ticks?: boolean }) {
  if (value == null) return null;
  const x = 12 + 232 * value / 100;
  return <Plot height={ticks ? 43 : 22}>
    <path d="M12 13H244" className={s.base} />
    <path d="M128 1V26" className={s.grid} />
    {x !== 128 && <rect x={Math.min(x, 128)} y="9.5" width={Math.abs(x - 128)} height="7" rx="3.5" className={s.fill} data-ink={value < 50 ? "slate" : "forest"} />}
    {x === 128 && <circle cx="128" cy="13" r="7" className={s.ring} />}
    <Dot x={x} y={13} tone={value < 50 ? "slate" : "forest"} />
    {ticks && [0, 50, 100].map((tick, index) => <g key={tick}><path d={`M${12 + index * 116} 18v4`} className={s.base} />
      <text x={12 + index * 116} y="36" textAnchor="middle" className={s.tick}>{tick}</text></g>)}
  </Plot>;
}

export function SegmentedMeter({ value, ticks = true }: { value?: number | null; ticks?: boolean }) {
  if (value == null) return null;
  const tone: Tone = value > 75 ? "forest" : value > 50 ? "teal" : "slate";
  return <Plot height={ticks ? 37 : 12}>
    {[0, 1, 2, 3].map(index => {
      const x = 12 + index * 59;
      const fraction = Math.min(1, Math.max(0, value / 25 - index));
      return <g key={index}><rect x={x} y="2" width="55" height="8" rx="3" className={s.rail} />
        <rect x={x} y="2" width={55 * fraction} height="8" rx="3" className={s.fill} data-ink={tone} /></g>;
    })}
    {ticks && [0, 50, 100].map((tick, index) => <text key={tick} x={12 + 116 * index} y="29" textAnchor="middle" className={s.tick}>{tick}</text>)}
  </Plot>;
}

export function AllocationChart({ counts, groups, unit = "题" }: {
  unit?: string;
  counts: readonly number[]; groups: readonly { size: number; label: string; patterned?: boolean }[];
}) {
  const hatch = useId();
  const total = counts.reduce((sum, count) => sum + count, 0);
  const dense = counts.length > 4;
  const gap = dense ? 2 : 3, blockGap = dense ? 0 : 9;
  const px = (244 - (counts.length - 1) * gap - (groups.length - 1) * blockGap) / total;
  const totalWidth = (count: number) => count * px + gap;
  const layout = groups.map(({ size, label, patterned }, index) => {
    const offset = groups.slice(0, index).reduce((sum, group) => sum + group.size, 0);
    const start = 6 + index * blockGap + counts.slice(0, offset).reduce((sum, count) => sum + totalWidth(count), 0);
    const values = counts.slice(offset, offset + size);
    const segments = values.map((count, i) => ({
      x: start + values.slice(0, i).reduce((sum, prior) => sum + totalWidth(prior), 0),
      width: count * px,
    }));
    const last = segments[segments.length - 1];
    return { label, patterned, start, end: last.x + last.width, segments };
  });
  return <div className={s.allocation}>
    {!dense && <div className={s.allocationLabels}>{groups.map(group => <span key={group.label}>{group.label}</span>)}</div>}
    <Plot height={26} stretch>
      <defs><pattern id={hatch} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="5" height="5" fill="#fdf6e7" /><path d="M0 0V5" stroke="#c28522" strokeOpacity=".6" />
      </pattern></defs>
      {layout.map(({ label, patterned, start, end, segments }, groupIndex) => <g key={label}>
        {segments.map(({ x, width }, index) => patterned
          ? <rect key={x} x={x} y="8" width={width} height="14" rx="2" fill={`url(#${hatch})`} className={s.patternEdge} />
          : <rect key={x} x={x} y="8" width={width} height="14" rx="2" data-ink={dense ? (groupIndex % 2 ? "mist" : "forest") : index === 0 ? "forest" : index === 1 ? "teal" : "slate"} className={s.fill} />)}
        {!dense && <path d={`M${start} 6V3H${end}v3`} className={s.base} />}
      </g>)}
    </Plot>
    {dense && <ol>{groups.map(({label},i)=><li key={label}>{label}<b>{counts[i]} {unit}</b></li>)}</ol>}
  </div>;
}

export function ProfileColumns({ points, tie, flat, baseline, decimals, labeledAxes }: {
  baseline?: { label: string; value: number; labelY?: number };
  labeledAxes?: readonly string[];
  decimals?: 2;
  points: readonly Point[]; tie?: { axes: readonly [string, string]; label: string }; flat?: string;
}) {
  const dense = points.length > 6;
  const step = 216 / points.length;
  const x = (i: number) => baseline || dense ? 29 + (i + .5) * step : 47 + i * 36;
  const y = (value: number) => 101 - value * .68;
  const values = points.map(p => p.value);
  const low = Math.min(...values), high = Math.max(...values);
  const a = tie ? points.findIndex(p => p.axis === tie.axes[0]) : -1;
  const b = tie ? points.findIndex(p => p.axis === tie.axes[1]) : -1;
  return <Plot height={132} label={labeledAxes ? points.map(p => p.axis + "号 " + p.value).join("，") : undefined}>
    {[0, 50, 100].map(tick => <g key={tick}>
      <path d={`M29 ${y(tick)}H245`} className={tick === 0 ? s.base : s.grid} />
      <text textAnchor="end" x="25" y={y(tick) + 4} className={s.tick}>{tick}</text>
    </g>)}
    {flat && <rect x="29" y={y(high)} width="216" height={y(low) - y(high)} className={s.band} />}
    {baseline && <g>
      <text x="137" y={baseline.labelY ?? 13} textAnchor="middle" className={s.em}>{baseline.label} {baseline.value}</text>
      <path d={`M29 ${y(baseline.value)}H245`} className={s.tie} strokeWidth="2" />
    </g>}
    {points.map(({ axis, value, tone }, i) => <g key={axis}>
      <rect x={x(i) - (dense ? step*.30 : 8)} y={y(value)} height={101 - y(value)} width={dense ? step*.60 : 16} rx="2" className={s.fill} data-ink={tone ?? "mist"} />
      {(labeledAxes ? labeledAxes.includes(axis) : !dense || value === high) && <text x={x(i)} y={y(value) - 6} textAnchor="middle" style={baseline ? { stroke: "white", strokeWidth: 3, paintOrder: "stroke" } : undefined} className={s.em}>{decimals ? value.toFixed(decimals) : value}</text>}
      <text x={x(i)} y="122" textAnchor="middle" className={s.tick}>{axis}</text>
    </g>)}
    {labeledAxes && <path data-midpoint="50" d={`M29 ${y(50)}H245`} stroke="#64746e" strokeDasharray="3 3" opacity=".72" />}
    {tie && a >= 0 && b >= 0 && <g>
      <path d={`M${x(a)} ${y(points[a].value) + 4}H${x(b)}`} className={s.tie} />
      <Pill x={182} y={23} width={76}>{tie.label}</Pill>
    </g>}
    {flat && dense && <path d={`M29 ${y(high)}H245 M29 ${y(low)}H245`} className={s.tie} />}
    {flat && !dense && <Pill x={186} y={24} width={100}>{flat}</Pill>}
  </Plot>;
}

export function QualitativeDumbbell({ states, summary }: { states: readonly string[]; summary: readonly [string, string] }) {
  return <Plot height={132}>
    <text x="12" y="16" className={s.em}>{states[0]}</text>
    <path d="M18 35H61" className={s.outline} />
    <circle cx="18" cy="35" r="5" className={s.fill} />
    <Dot x={61} y={35} tone="teal" />
    <Pill x={189} y={39} width={114} tone="teal">{summary[0]}</Pill>
    <text x="12" y="72" className={s.em}>{states[1]}</text>
    <path d="M18 92H61" className={s.conflict} />
    <circle cx="18" cy="92" r="5" className={s.fill} />
    <Dot x={61} y={92} tone="alert" />
    <Pill x={189} y={96} width={114} tone="alert">{summary[1]}</Pill>
    <text x="12" y="124" className={s.tick}>{states[2]}</text>
  </Plot>;
}

type TrendProps = {
  points: readonly { label: string; axisLabel?: string; value: number; ci?: Interval }[];
  range: Interval;
  ticks: readonly number[];
  highlight?: { index: number; label: string };
};

export function LongitudinalChart(props: TrendProps) {
  return <><TrendPlot {...props} layout="compact" /><TrendPlot {...props} layout="wide" /></>;
}

function TrendPlot({ points, range, ticks, highlight, layout }: TrendProps & { layout: PlotLayout }) {
  const gradient = useId();
  const wide = layout === "wide";
  const width = wide ? 500 : 256;
  const right = width - 12;
  const x = (index: number) => 54 + index * (width - 84) / (points.length - 1);
  const y = (value: number) => 146 - (value - range[0]) * 112 / (range[1] - range[0]);
  const readoutY = (point: TrendProps["points"][number]) => y(point.ci?.[1] ?? point.value) - 10;
  const line = points.slice(1).reduce((path, point, offset) => {
    const startX = x(offset), endX = x(offset + 1);
    const midX = (startX + endX) / 2;
    return `${path} C ${midX},${y(points[offset].value)} ${midX},${y(point.value)} ${endX},${y(point.value)}`;
  }, `M${x(0)},${y(points[0].value)}`);
  const marked = highlight && {
    x: x(highlight.index),
    labelY: readoutY(points[highlight.index]),
    label: highlight.label,
  };
  return <Plot width={width} height={185} layout={layout}>
    <defs><linearGradient id={gradient} x2="0" y2="1"><stop stopColor="#144235" stopOpacity=".14" /><stop offset="1" stopColor="#144235" stopOpacity="0" /></linearGradient></defs>
    {ticks.map(t => <g key={t}>
      <path d={`M42 ${y(t)}H${right}`} className={t === range[0] ? s.base : s.grid} />
      <text x="36" y={y(t) + 4} textAnchor="end" className={s.tick}>{decimal(t)}</text>
    </g>)}
    <path d={`${line} L${x(points.length - 1)},146 H${x(0)} Z`} fill={`url(#${gradient})`} />
    {marked && <path d={`M${marked.x} ${marked.labelY + 7}V146`} className={s.tie} />}
    <path d={line} className={s.outline} />
    {points.map((point, index) => <g key={point.label}>
      {point.ci && <Whisker low={y(point.ci[0])} high={y(point.ci[1])} at={x(index)} vertical />}
      <Dot x={x(index)} y={y(point.value)} tone={index === highlight?.index ? "amber" : "forest"} />
      <text x={x(index)} y={readoutY(point)} textAnchor="middle" className={s.em}>{decimal(point.value)}</text>
      <text x={x(index)} y="174" textAnchor="middle" className={s.tick}>{point.axisLabel ?? point.label}</text>
    </g>)}
    {marked && <Pill x={marked.x} y={23} width={wide ? 128 : 140}>{marked.label}</Pill>}
  </Plot>;
}

type EffectProps = {
  maximum: number;
  values: readonly { label: string; shortLabel?: string; value: number; ci?: Interval }[];
  difference?: number;
};

export function EffectPlot(props: EffectProps) {
  return <><EffectPlotLayout {...props} layout="compact" /><EffectPlotLayout {...props} layout="wide" /></>;
}

function EffectPlotLayout({ maximum, values, difference, layout }: EffectProps & { layout: PlotLayout }) {
  const gradient = useId();
  const wide = layout === "wide";
  const width = wide ? 480 : 256;
  const row = 60;
  const left = 22, right = width - 22;
  const x = (value: number) => left + (right - left) * value / maximum;
  const axisY = 108;
  const ticks = [0, 1, 2, 3, 4, 5].map(i => i * maximum / 5);
  return <Plot width={width} height={134} layout={layout}>
    {difference !== undefined && <defs><linearGradient id={gradient} gradientUnits="userSpaceOnUse" x1={x(values[0].value)} y1={row} x2={x(values[1].value)} y2={row}><stop stopColor="#d3dcd7" /><stop offset="1" stopColor="#144235" /></linearGradient></defs>}
    {ticks.map(tick => <g key={tick}>
      <path d={`M${x(tick)} 31V${axisY}`} className={tick === 0 ? s.base : s.grid} />
      <text x={x(tick)} y="126" textAnchor="middle" className={s.tick}>{decimal(tick)}</text>
    </g>)}
    <path d={`M${left} ${axisY}H${right}`} className={s.base} />
    {difference !== undefined && <g>
      <path d={`M${x(values[0].value)} ${row}H${x(values[1].value)}`} stroke={`url(#${gradient})`} strokeWidth="3" />
      <Pill x={(x(values[0].value) + x(values[1].value)) / 2} y={23} width={64}>+{decimal(difference)}</Pill>
    </g>}
    {values.map(({ label, shortLabel, value, ci }, index) => <g key={label}>
      {ci ? <>
        <Whisker low={x(ci[0])} high={x(ci[1])} at={row} />
        <path d={`M${x(value)} ${row - 7}l7 7 -7 7 -7 -7Z`} className={s.fill} />
      </> : index === 0 ? <Dot x={x(value)} y={row} tone="slate" /> : <circle cx={x(value)} cy={row} r="5.5" className={s.fill} />}
      <text x={x(value)} y={ci ? 25 : 79} textAnchor={!wide && shortLabel ? (index === 0 ? "end" : "start") : "middle"} className={s.em}>
        {ci ? `ρ = ${decimal(value)}` : decimal(value)}
      </text>
      {shortLabel && <text x={x(value)} y="99" textAnchor={wide ? "middle" : index === 0 ? "end" : "start"} className={s.tick}>{shortLabel}</text>}
    </g>)}
  </Plot>;
}

export function ArchitectureIcon({ kind }: { kind: "profile" | "spectrum" | "target" }) {
  return <Plot width={32} height={32}>
    <g className={s.icon} data-ink={kind === "target" ? "amber" : kind === "spectrum" ? "teal" : "forest"}>
      {kind === "profile" && <><path d="M16 3 27 9.5v13L16 29 5 22.5v-13Z M16 10l5 3v6l-5 3-5-3v-6Z" /><path d="M16 3v7m0 12v7M5 9.5l6 3.5m10 6 6 3.5M5 22.5l6-3.5m10-6 6-3.5" /></>}
      {kind === "spectrum" && <><path d="M4 8h24M4 16h24M4 24h24" /><circle cx="12" cy="8" r="3" /><circle cx="21" cy="16" r="3" /><circle cx="15" cy="24" r="3" /></>}
      {kind === "target" && <><circle cx="12" cy="17" r="8" /><circle cx="12" cy="17" r="4" /><circle cx="23" cy="11" r="6" /><circle cx="23" cy="11" r="2.5" /></>}
    </g>
  </Plot>;
}

export function FlowConnector() {
  return <Plot width={18} height={30}>
    <circle cx="9" cy="4" r="2" className={s.fill} />
    <path d="M9 6v17" className={s.base} /><path d="m5 21 4 6 4-6Z" className={s.fill} />
  </Plot>;
}

type ReversalProps = { raw: number; corrected: number } & (
  | { labels: readonly [string]; mean?: never; score?: never }
  | { labels: readonly [string, string, string]; mean: number; score: number }
);

export function ReversalChart({ raw, corrected, mean, score, labels }: ReversalProps) {
  const span = 205;
  const x = (value: number) => 27 + (value - 1) * span / 4;
  return <Plot height={mean === undefined ? 84 : 128}>
    <text x="12" y="17" className={s.em}>{labels[0]}</text>
    <path d={`M${x(raw)} 49 Q128 17 ${x(corrected) - 1} 49`} className={s.tie} />
    <path d={`M${x(corrected) - 7} 41l6 8-10 1`} className={s.tie} />
    <path d="M27 54H232" className={s.base} />
    {[1, 2, 3, 4, 5].map(tick => <g key={tick}><path d={`M${x(tick)} 54v7`} className={s.base} />
      <text x={x(tick)} y="75" textAnchor="middle" className={s.tick}>{tick}</text></g>)}
    <Dot x={x(raw)} y={54} tone="amber" /><Dot x={x(corrected)} y={54} />
    {mean !== undefined && <>
      <path d="M27 100H232" className={s.grid} />
      <Dot x={x(mean)} y={100} />
      <text x="27" y="121" className={s.em}>{labels[1]} {mean.toFixed(1)}</text>
      <text textAnchor="end" x="232" y="121" className={s.em}>{labels[2]} {score}</text>
    </>}
  </Plot>;
}

export function ProfileOverlay({ axes, series, labels, bottomInset = 0 }: {
  bottomInset?: number;
  axes: readonly string[]; series: readonly [readonly number[], readonly number[]]; labels: readonly [string, string];
}) {
  const x = (i: number) => 36 + i * 39;
  const y = (value: number) => 65 - value * 38;
  return <div className={s.overlay}>
    <Plot height={128 + bottomInset} label={series.map((values, i) => `${labels[i]}：${values.map((v, j) => `${axes[j]} ${decimal(v)}`).join("，")}`).join("。")}>
      {[-1, 0, 1].map(tick => <g key={tick}><path d={`M30 ${y(tick)}H238`} className={tick === 0 ? s.base : s.grid} />
        <text textAnchor="end" x="26" y={y(tick) + 4} className={s.tick}>{tick}</text></g>)}
      {series.map((values, index) => <g key={index}>
        <polyline points={values.map((value, i) => `${x(i)},${y(value)}`).join(" ")} className={index === 0 ? s.outline : s.comparison} />
        {values.map((value, i) => <Dot key={axes[i]} x={x(i)} y={y(value)} tone={index === 0 ? "forest" : "slate"} radius={3} />)}
      </g>)}
      {axes.map((axis, i) => <text key={axis} x={x(i)} y="124" textAnchor="middle" className={s.tick}>{axis}</text>)}
    </Plot>
    <ul className={s.overlayLegend}>{labels.map(label => <li key={label}>{label}</li>)}</ul>
  </div>;
}

export function CountScale({ value, maximum, tone }: { value: number; maximum: number; tone: Tone }) {
  return <Plot width={180} height={16} stretch>
    <path d="M9 7H168" className={s.grid} />
    <rect x="9" y="5" width={159 * value / maximum} height="4" rx="2" className={s.fill} data-ink={tone} />
    <path d="M9 2V13M168 2V13" className={s.base} />
  </Plot>;
}

type RulerProps = {
  marker: number; boundaries: readonly [number, number, number]; focus: number; label: string; breakLabel: string;
};

export function PrecisionRuler(props: RulerProps) {
  return <><RulerPlot {...props} layout="compact" /><RulerPlot {...props} layout="wide" /></>;
}

function RulerPlot({ marker, boundaries, focus, label, breakLabel, layout }: RulerProps & { layout: PlotLayout }) {
  const hatch = useId();
  const [first, second, maximum] = boundaries;
  const wide = layout === "wide";
  const [start, splitOne, splitTwo, breakAt, end] = wide ? [13, 287, 564, 843, 1005] : [10, 66, 131, 202, 243];
  const segments = [[0, start], [first, splitOne], [second, splitTwo], [focus, breakAt], [maximum, end]] as const;
  const x = (value: number) => {
    const right = segments.findIndex(([end], index) => index > 0 && value <= end);
    const [startValue, startX] = segments[right - 1], [endValue, endX] = segments[right];
    return startX + (value - startValue) * (endX - startX) / (endValue - startValue);
  };
  const at = x(marker);
  return <Plot width={wide ? 1024 : 256} height={116} layout={layout}>
    <defs><pattern id={hatch} patternUnits="userSpaceOnUse" width="5" height="5" patternTransform="rotate(45)">
      <rect width="5" height="5" fill="#eef3f0" /><path d="M0 0V5" stroke="#aabbb3" />
    </pattern></defs>
    <rect x={start} y="44" width={splitOne - start} height="15" fill={`url(#${hatch})`} />
    <rect x={splitOne} y="44" width={splitTwo - splitOne} height="15" fill="#f6e9cd" />
    <path d={`M${splitTwo} 44H${breakAt + 10}l-6 15H${splitTwo}ZM${breakAt + 22} 44H${end}v15H${breakAt + 16}Z`} fill="#dceadf" />
    <path d={`M${start} 59H${breakAt + 4}m12 0H${end}M${breakAt + 8} 63l9-24m-4 24 9-24`} className={s.base} />
    {[0, 1, 2, 3, 4, first, 7, 9, 11, second, 15, 18, 21, focus, maximum].filter((v, i, all) => i === all.indexOf(v)).map(tick => {
      const major = segments.some(([value]) => value === tick);
      return <g key={tick}><path d={`M${x(tick)} 59v${major ? 9 : 4}`} className={s.base} />
        {major && <text x={x(tick)} y="84" textAnchor="middle" className={s.tick}>{tick}</text>}</g>;
    })}
    <path d={`M${at} 27V56`} className={s.outline} />
    <Dot x={at} y={55} />
    <Pill x={Math.min(end - 69, Math.max(start + 72, at))} y={21} width={wide ? 142 : 160} tone="teal">{label}</Pill>
    <text x={end + 1} y="109" textAnchor="end" className={s.tick}>{breakLabel}</text>
  </Plot>;
}
