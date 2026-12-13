import { eqUi, type EqLocale } from "@/content/tests/flagship/eq60/ui";
import type { SelfReportBlock, SelfReportAxis } from "@/content/tests/flagship/schema";
import { Plot } from "./EditorialSvg";
import { FlagshipTextLink } from "../FlagshipHero";
import styles from "../../career94-rebuild.module.css";

export function StandardRows({ axes, locale = "zh", dark = false }: { locale?: EqLocale; axes: readonly SelfReportAxis[]; dark?: boolean }) {
  const ink = dark ? "#fff" : "#123e34",
    accent = dark ? "#ffc37e" : "#aa560d";
  const stacked = locale === "en";
  const width = stacked ? 260 : 310;
  const left = stacked ? 14 : 80;
  const span = stacked ? 230 : 188;
  const step = stacked ? 52 : 36;
  const labelOffset = stacked ? -14 : 5;
  return (
    <Plot width={width} height={axes.length * step + 30} label={axes.map((a) => a.name + " " + a.score).join(stacked ? ", " : "，")}>
      {[55, 100, 145].map((n, i) => (
        <g key={n}>
          <text x={left + i * span / 2} y={15} textAnchor="middle" style={stacked ? { fontSize: 14 } : undefined} fontSize="13" fill={ink}>
            {n}
          </text>
          {!stacked && <path
            d={`M${left + i * span / 2} 22v${axes.length * step}`}
            stroke={ink}
            opacity={i === 1 ? 0.55 : 0.18}
            strokeDasharray="3 3"
          />}
        </g>
      ))}
      {axes.map((a, i) => (
        <g key={a.code} transform={`translate(0 ${(stacked ? 62 : 40) + i * step})`}>
          <text x={stacked ? left : 0} y={labelOffset} fill={ink} style={stacked ? { fontSize: 14.5 } : undefined} fontSize="15">{a.name}</text>
          <path d={`M${left} 0h${span}`} stroke={ink} opacity=".23" strokeWidth="5" strokeLinecap="round" />
          {stacked && <path d={`M${left + span / 2} -6v12`} stroke={ink} opacity=".65" />}
          <circle cx={left + ((a.score - 55) * span) / 90} r={6} fill={accent} />
          <text x={stacked ? left + span : width - 1} y={labelOffset} textAnchor="end" fill={ink} fontWeight="700" style={stacked ? { fontSize: 15 } : undefined} fontSize="15">
            {a.score}
          </text>
        </g>
      ))}
    </Plot>
  );
}

type Illustrated = Extract<
  SelfReportBlock,
  {
    type:
      | "reportLayers"
      | "keyBalance"
      | "pairedReading"
      | "referenceScale"
      | "evidenceIntervals"
      | "scorePaths"
      | "guidance"
      | "trust";
  }
>;
export function SelfReportBlocks({ block: b, locale }: { block: Illustrated; locale: EqLocale }) {
  const ui = eqUi[locale];
  switch (b.type) {
    case "reportLayers":
      return (
        <div className={styles.grid} data-columns="2">
          <div className="grid content-evenly gap-5">
            {b.items.map((item, i) => (
              <article key={item.title} className="flex gap-4">
                <b className="text-amber-800">0{i + 1}</b>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className={styles.instrument}>
            <h3>{b.title}</h3>
            <StandardRows locale={locale} axes={b.axes} dark />
            <p>{ui.range}</p>
            <hr />
            <strong>{b.free}</strong>
            <p>{b.optional}</p>
          </div>
        </div>
      );
    case "keyBalance":
      return (
        <article>
          <figure className={styles.card}>
            <h3>{b.title}</h3>
            <div className={styles.grid} data-columns="2">
              {b.axes.map((a) => (
                <div key={a.name}>
                  <strong>
                    {a.name}{" · " + ui.direct}{15 - a.reverse}{ui.reverse}{a.reverse}{ui.items}
                  </strong>
                  <Plot width={300} height={25}>
                    {Array.from({ length: 15 }, (_, i) => (
                      <rect
                        key={i}
                        x={i * 20}
                        y={4}
                        width={16}
                        height={15}
                        rx={3}
                        fill={i < 15 - a.reverse ? "#1d6250" : "#c47721"}
                      />
                    ))}
                  </Plot>
                </div>
              ))}
            </div>
            <figcaption>
              {b.caption} <FlagshipTextLink item={b.source} />
            </figcaption>
          </figure>
        </article>
      );
    case "pairedReading":
      return (
        <div className={styles.readingGrid}>
          {b.pairs.map((pair) => {
            const scores = pair.axes.map((i) => b.axes[i]);
            const gap = Math.abs(scores[0].score - scores[1].score);
            return (
              <div key={pair.tab} role="group" aria-label={pair.tab}>
                <figure className={styles.instrument}>
                  <h3>{pair.tab}</h3>
                  <StandardRows locale={locale} dark axes={scores} />
                  <figcaption>{ui.gap}{gap}{ui.points}</figcaption>
                </figure>
                {pair.readings.map((item, i) => (
                  <article key={item.label} className={styles.card}>
                    <small>{[ui.reading, ui.scene, ui.another, ui.try][i]}</small>
                    <h4>{item.label}</h4>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
            );
          })}
          <p>{b.caption}</p>
        </div>
      );
    case "referenceScale":
      return (
        <figure className={styles.card}>
          <h3>{b.title}</h3>
          <div className={styles.grid} data-columns="2">
            <StandardRows locale={locale} axes={b.axes} />
            <div className="grid content-center gap-2">
              {b.bands.map(({ min, label }, i) => (
                <div key={min} className="grid grid-cols-[1fr_auto] items-center gap-x-3 border-b pb-2">
                  <strong className="shrink-0 text-sm">
                    {min}
                    {b.bands[i + 1] ? ui.below + b.bands[i + 1].min : "–145"}
                  </strong>
                  <span>{label}</span>
                  <small className="col-span-2 empty:hidden">
                    {b.axes
                      .filter((a) => a.band === label)
                      .map((a) => a.name + " " + a.score)
                      .join(locale === "en" ? ", " : "、")}
                  </small>
                </div>
              ))}
            </div>
          </div>
          <figcaption>{b.caption}</figcaption>
        </figure>
      );
    case "evidenceIntervals": {
      const tick = Math.max(1, Math.ceil(Math.max(...b.data.map(row => row.high)) * 10 / 4)) / 10;
      const x = (value: number) => 16 + (value / tick) * 72;
      return (
        <figure className={styles.instrument}>
          <h3>{b.title}</h3>
          <div className={styles.grid} data-columns="2">
            {b.data.map((row) => (
              <div key={row.label}>
                <strong>{row.label}</strong>
                <p>
                  SMD {row.value.toFixed(2)}　95% CI [{row.low.toFixed(2)}, {row.high.toFixed(2)}]
                </p>
                <Plot width={320} height={59} label={row.label + ui.ci}>
                  {[0, tick, tick * 2, tick * 3, tick * 4].map((n, i) => (
                    <g key={n}>
                      <text x={16 + i * 72} y={53} textAnchor="middle" fill="white" fontSize={13}>
                        {n.toFixed(1)}
                      </text>
                      <path d={`M${16 + i * 72} 5v29`} stroke="white" opacity=".25" />
                    </g>
                  ))}
                  <path
                    d={`M${x(row.low)} 20H${x(row.high)}`}
                    stroke="#b0d9ce"
                    strokeWidth={4}
                    strokeLinecap="round"
                  />
                  <circle cx={x(row.value)} cy={20} r={7} fill="#ffc47a" />
                </Plot>
              </div>
            ))}
          </div>
          <figcaption>
            {b.caption} <FlagshipTextLink item={b.source} />
          </figcaption>
        </figure>
      );
    }
    case "scorePaths":
      return (
        <figure className={styles.instrument}>
          <h3>{b.title}</h3>
          <div className="mx-auto w-full max-w-lg">
            <Plot width={320} height={82} label={ui.raw + b.raw + ui.position}>
              <path d="M20 36H300" stroke="#acd2c6" strokeWidth={6} strokeLinecap="round" />
              <g transform={`translate(${20 + ((b.raw - 15) * 280) / 60},36)`}>
                <circle r={7} fill="#ffc47a" />
                <text y={-15} textAnchor="middle" fill="white" fontSize={14}>
                  {b.raw}
                </text>
              </g>
              {[15, 30, 45, 60, 75].map((n, i) => (
                <text key={n} x={20 + i * 70} y={64} textAnchor="middle" fill="white" fontSize={13}>
                  {n}
                </text>
              ))}
            </Plot>
          </div>
          <div className={styles.grid} data-columns="3">
            {b.paths.map((p) => (
              <div key={p.title}>
                <strong>{p.title}</strong>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </figure>
      );
    case "guidance":
      return (
        <aside className={styles.note}>
          <strong>{b.title}</strong>
          <ol className={styles.grid} data-columns="3">
            {b.items.map((v, i) => (
              <li key={v}>
                <strong>0{i + 1}　</strong>
                {v}
              </li>
            ))}
          </ol>
        </aside>
      );
    case "trust":
      return <div className="text-center text-sm">{b.text}</div>;
  }
}
