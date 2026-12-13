import type { ReactNode } from "react";
import type { ChapterInput, EditorialBlock, Slot, SlotPlan } from "@/content/tests/flagship/editorial";
import { editorialSlots } from "@/content/tests/flagship/editorial";
import { validateFlagshipVariants } from "@/lib/tests/flagshipValidation";
import { Plot, ProfileColumns, ScoreStroke } from "./EditorialSvg";
import { EvidenceTimelineFigure, MeasurementHierarchyCards } from "./MeasurementSections";
import styles from "./editorial-slot.module.css";

function Table({ headers, rows }: { headers: readonly string[]; rows: readonly ReactNode[][] }) {
  return <div className={styles.scroll} tabIndex={0} role="region" aria-label={headers.join(" · ")}>
    <table><thead><tr>{headers.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{rows.map(([title, ...cells], i) => <tr key={i}><th scope="row">{title}</th>
        {cells.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody></table>
  </div>;
}

export function BandRuler({ data }: { data: Extract<EditorialBlock, { type: "interpretationBands" }> }) {
  const { points, focus, bands } = data;
  const y = 26 * points.length + 4;
  return <figure className={styles.ruler}>
    <Plot width={320} height={y + 28}>
      {points.map(({ label, value }, i) => {
        const row = 15 + 26 * i, x = 18 + 2.84 * value;
        const ink = label === focus ? "#c28522" : "#d3dcd7";
        return <g key={label}>
          <path d={`M18 ${row}H302`} stroke="#d3dcd7" />
          <circle cx={x} cy={row} r={label === focus ? 6 : 4} fill={ink} stroke="#144235" />
          <text x={x + (value > 50 ? -10 : 10)} y={row + 4} textAnchor={value > 50 ? "end" : "start"}
            fontWeight={label === focus ? 700 : 400}>{label} {value}</text>
        </g>;
      })}
      <path d={`M18 ${y}H302`} stroke="#144235" strokeWidth="3" />
      {[0, ...bands.map(b => b.end)].map(n => <g key={n}>
        <path d={`M${18 + 2.84 * n} ${y - 4}v8`} stroke="#144235" />
        <text x={18 + 2.84 * n} y={y + 20} textAnchor="middle">{n}</text>
      </g>)}
    </Plot>
    <figcaption><span className="sr-only">{points.map(p => p.label + " " + p.value).join(" · ")}</span>
      {bands.map(b => <p key={b.end}><strong>{b.label}</strong> {b.meaning}</p>)}
      <p>{data.critical}</p></figcaption>
  </figure>;
}

type PercentileGuide = {
  focus: string; title: string; unit: string; explanation: string; note: string; source: string;
  link: { href: string; label: string };
};

function ReportGuide({ readings, guide, lead }: {
  readings: Extract<EditorialBlock, { type: "layeredReport" }>["readings"];
  guide: PercentileGuide; lead?: string;
}) {
  const focus = readings.find(r => r.label === guide.focus);
  if (!focus || !Number.isInteger(focus.value) || focus.value < 0 || focus.value > 100) {
    throw Error("A hundred-dot illustration needs an integer reference percentile");
  }
  return <div data-report-guide="">
    <div>
      {lead && <p>{lead}</p>}
      <p>{guide.explanation}</p>
      <ul>{readings.map(r => <li key={r.label}><strong>{r.label} {r.value}</strong>{r.behavior}</li>)}</ul>
      <a href={guide.link.href}>{guide.link.label}</a>
    </div>
    <figure data-percentile-card="">
      <figcaption><b>{guide.title}</b><span>{guide.unit}</span></figcaption>
      <div data-percentile-example="">
        <Plot width={100} height={100}>
          {Array.from({ length: 100 }, (_, i) => <circle key={i}
            cx={5 + (i % 10) * 10} cy={5 + Math.floor(i / 10) * 10} r="3.25"
            fill={i < focus.value ? "#fdf6e7" : "#d3dcd7"} opacity={i < focus.value ? 1 : .24}/>)}
        </Plot>
        <div><b>{focus.label}　{focus.value}</b><p>{guide.note}</p></div>
      </div>
      <dl>{readings.map((r, i) => <div key={r.label} data-focus={r === focus || undefined}>
        <dt>{r.label}</dt><dd><ScoreStroke value={r.value} inverse showScale={i===0}/><b>{r.value}</b></dd>
      </div>)}</dl>
      <small>{guide.source}</small>
    </figure>
  </div>;
}

export function EffectFigure({ study }: { study: Extract<EditorialBlock, { type: "effectChart" }>["studies"][number] }) {
  return <figure className={styles.bar}>
    {study.values.map(({ label, value }) => <div key={label}>
      <strong>{label} · {study.statistic} = {value.toFixed(2)}</strong>
      <Plot width={300} height={42}>
        <rect x="18" y="5" width="264" height="8" fill="#d3dcd7" />
        <rect x="18" y="5" width={528 * value} height="8" fill="#144235" />
        <circle cx={18 + 528 * value} cy="9" r="5" fill="#c28522" />
        {[0, .1, .2, .3, .4, .5].map(n =>
          <text key={n} x={18 + 528 * n} y="33" textAnchor="middle">{n.toFixed(2)}</text>)}
      </Plot>
    </div>)}
    <figcaption>{study.scope}</figcaption>
  </figure>;
}

type Extras = {
  percentile?: PercentileGuide;
  toolLinks?: readonly string[];
  secondExperiment?: Extract<EditorialBlock, { type: "effectChart" }>["experiment"];
};
function Body({ block: b, toolLinks, secondExperiment, percentile, lead }: { block: EditorialBlock; lead?: string } & Extras) {
  switch (b.type) {
    case "timeline": return <EvidenceTimelineFigure data={b}/>;
    case "measurementHierarchy": return <MeasurementHierarchyCards data={b}/>;
    case "layeredReport": return <>
      {percentile ? <ReportGuide readings={b.readings} guide={percentile} lead={lead}/> : b.readings.map((r, index) => <div key={r.label} className={styles.row}>
        <strong>{r.label} {r.value}</strong><ScoreStroke value={r.value} showScale={index === 0} /><p>{r.behavior}</p>
      </div>)}
      <div className={styles.grid}>{[b.free, b.paid].map(card => <article key={card.title}>
        <h3>{card.title}</h3><ul>{card.items.map(item => <li key={item}>{item}</li>)}</ul>
      </article>)}</div><a href={b.next.href}>{b.next.label}</a>
    </>;
    // 公共 03 以同一情境下的两端行为解释分项，分组保留层级。
    // IQ 简中预览另走 IqLandingReading → IqScoreExplorer。复用先读参照、再看例子、
    // 最后核对报告的顺序。分布和百分位仅适用于有相应依据的量尺。
    // 详见旗舰落地页 Skill → chapters.md「03 分数区间与结果解读」。
    case "groupedDimensions": return <>{b.groups.map(g => <section key={g.title}>
      <h3>{g.href ? <a href={g.href}>{g.title} ↗</a> : g.title}</h3>
      {g.overview && <p>{g.overview}</p>}
      <Table headers={b.headers} rows={g.rows.map(r => [
        <span key={r.id} data-facet={r.id}>{r.mark ? <a href="#trio-insight" data-case-link>{r.label} ↘</a> : r.label}</span>,
        r.high, r.low])} />
    </section>)}</>;
    case "profileCases": return <div className={styles.grid}>{b.cases.map(c => <article key={c.title}>
      <h3>{c.title}</h3><figure data-flagship-chart="profile"><ProfileColumns baseline={c.baseline} points={c.facets.map(p => ({
        ...p, tone: p.value > c.baseline.value ? "forest" : "mist",
      }))} />
        <figcaption><span className="sr-only">{c.baseline.label} {c.baseline.value}</span>
          {c.facets.map(p => <span key={p.axis}> {p.axis} {p.label}<span className="sr-only"> {p.value}</span> </span>)}
        </figcaption></figure>
      <p>{c.misconception}</p><p><strong>{c.truth}</strong></p><p>{c.scene}</p><p>{c.question}</p>
    </article>)}</div>;
    // 同类测评对比与选择（旗舰 Skill → chapters.md / visual-system.md）。
    // 公共 09 保留场景与工具表。按同一读者任务核对问题、差异和用途，
    // 仅借鉴 IQ 专页的选型逻辑，不照搬目录第 04 项、四卡或年龄字段。
    case "behaviorComparison": {
      const columns = ["tool", "question", "difference", "use"] as const;
      return <><div className={styles.grid}>{b.scenes.map(s => <article key={s.dilemma}>
        <h3>{s.dilemma}</h3><p>{s.explanation}</p><p>{s.boundary}</p><strong>{s.action}</strong>
      </article>)}</div><Table headers={columns.map(k => b.headers[k])} rows={b.tools.map((r,i) => columns.map(k =>
        k === "tool" && toolLinks?.[i] ? <a key={k} href={toolLinks[i]}>{r.tool}</a> : r[k]))} /></>;
    }
    case "interpretationBands": return <>
      <p>{b.accuracy}</p><BandRuler data={b} />
      <div className={styles.grid}><article><h3>{b.sample.title}</h3><p>{b.sample.text}</p></article>
        <article><h3>{b.limits.title}</h3><ul>{b.limits.items.map(t => <li key={t}>{t}</li>)}</ul></article></div>
    </>;
    case "effectChart": return <>
      <div className={styles.grid}>{b.studies.map(study => <article key={study.source.href}><h3>{study.summary}</h3>
        <EffectFigure study={study}/>
        <p>{study.interpretation}</p><a href={study.source.href}>{study.source.label}</a>
      </article>)}</div>
      <div className={styles.grid}>{[b.experiment, secondExperiment].map(e => e &&
        <article key={e.action}><h3>{e.action}</h3><blockquote>{e.example}</blockquote><p>{e.output}</p><p>{e.check}</p></article>)}</div>
    </>;
  }
}

// Opt-in renderer, with slot position taken from the full chapter sequence.
export function EditorialSlot({ chapters, slot, plan, ...extras }: Extras & {
  chapters: readonly ChapterInput[]; slot: Slot; plan?: SlotPlan;
}) {
  validateFlagshipVariants(chapters, { ...plan, [slot]: editorialSlots[slot] });
  const chapter = chapters[slot - 1];
  const block = chapter.blocks[0] as EditorialBlock;
  return <div className={styles.slot}>
    {!(block.type === "layeredReport" && extras.percentile) && <p>{chapter.lead}</p>}
    <Body {...extras} lead={chapter.lead} block={block} />
  </div>;
}
