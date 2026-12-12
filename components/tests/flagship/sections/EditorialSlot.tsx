import type { ChapterInput, EditorialBlock, Slot, SlotPlan } from "@/content/tests/flagship/editorial";
import { editorialSlots } from "@/content/tests/flagship/editorial";
import { validateFlagshipVariants } from "@/lib/tests/flagshipValidation";
import { Plot, ProfileColumns, ScoreStroke } from "./EditorialSvg";
import styles from "./editorial-slot.module.css";

function Table({ headers, rows }: { headers: readonly string[]; rows: readonly string[][] }) {
  return <div className={styles.scroll} tabIndex={0} role="region" aria-label={headers.join(" · ")}>
    <table><thead><tr>{headers.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{rows.map(([title, ...cells], i) => <tr key={i}><th scope="row">{title}</th>
        {cells.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody></table>
  </div>;
}

function BandRuler({ data }: { data: Extract<EditorialBlock, { type: "interpretationBands" }> }) {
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

function Body({ block: b }: { block: EditorialBlock }) {
  switch (b.type) {
    case "layeredReport": return <>
      {b.readings.map(r => <div key={r.label} className={styles.row}>
        <strong>{r.label} {r.value}</strong><ScoreStroke value={r.value} /><p>{r.behavior}</p>
      </div>)}
      <div className={styles.grid}>{[b.free, b.paid].map(card => <article key={card.title}>
        <h3>{card.title}</h3><ul>{card.items.map(item => <li key={item}>{item}</li>)}</ul>
      </article>)}</div><a href={b.next.href}>{b.next.label}</a>
    </>;
    case "groupedDimensions": return <>{b.groups.map(g => <section key={g.title}>
      <h3>{g.title}</h3><Table headers={b.headers} rows={g.rows.map(r => [r.label, r.high, r.low])} />
    </section>)}</>;
    case "profileCases": return <div className={styles.grid}>{b.cases.map(c => <article key={c.title}>
      <h3>{c.title}</h3><figure><ProfileColumns baseline={c.baseline} points={c.facets} />
        <figcaption><span className="sr-only">{c.baseline.label} {c.baseline.value}</span>
          {c.facets.map(p => <span key={p.axis}> {p.axis} {p.label}<span className="sr-only"> {p.value}</span> </span>)}
        </figcaption></figure>
      <p>{c.misconception}</p><p><strong>{c.truth}</strong></p><p>{c.scene}</p><p>{c.question}</p>
    </article>)}</div>;
    case "behaviorComparison": {
      const columns = ["tool", "question", "difference", "use"] as const;
      return <><div className={styles.grid}>{b.scenes.map(s => <article key={s.dilemma}>
        <h3>{s.dilemma}</h3><p>{s.explanation}</p><p>{s.boundary}</p><strong>{s.action}</strong>
      </article>)}</div><Table headers={columns.map(k => b.headers[k])} rows={b.tools.map(r => columns.map(k => r[k]))} /></>;
    }
    case "interpretationBands": return <>
      <p>{b.accuracy}</p><BandRuler data={b} />
      <div className={styles.grid}><article><h3>{b.sample.title}</h3><p>{b.sample.text}</p></article>
        <article><h3>{b.limits.title}</h3><ul>{b.limits.items.map(t => <li key={t}>{t}</li>)}</ul></article></div>
    </>;
    case "effectChart": return <>
      <div className={styles.grid}>{b.studies.map(study => <article key={study.source.href}><h3>{study.summary}</h3>
        <figure className={styles.bar}>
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
        </figure>
        <p>{study.interpretation}</p><a href={study.source.href}>{study.source.label}</a>
      </article>)}</div>
      <article><h3>{b.experiment.action}</h3><blockquote>{b.experiment.example}</blockquote><p>{b.experiment.output}</p><p>{b.experiment.check}</p></article>
    </>;
  }
}

// Opt-in renderer, with slot position taken from the full chapter sequence.
export function EditorialSlot({ chapters, slot, plan }: {
  chapters: readonly ChapterInput[]; slot: Slot; plan?: SlotPlan;
}) {
  validateFlagshipVariants(chapters, { ...plan, [slot]: editorialSlots[slot] });
  const chapter = chapters[slot - 1];
  return <div className={styles.slot}><p>{chapter.lead}</p><Body block={chapter.blocks[0] as EditorialBlock} /></div>;
}
