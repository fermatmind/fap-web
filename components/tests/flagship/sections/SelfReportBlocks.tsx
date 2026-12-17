import {ReportGuide,SampleLink} from "../../master/ReportGuide";import r from "../../master/reading.module.css";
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

export function EqReading({block,locale}:{locale:EqLocale;block:Extract<SelfReportBlock,{type:"pairedReading"}>}){
  const en=locale==="en",tw=locale==="zh-TW";
  function example(index:number){
    const pair=block.pairs[index],axes=pair.axes.map(i=>block.axes[i]);
    const gap=Math.abs(axes[0].score-axes[1].score);
    return {label:pair.tab,question:en?["Why do I rush others when I know I’m anxious?","How do I ask for quiet when my roommate needs to study?","Does leaving early mean my friend is upset?"][index]:tw?["已經知道自己在著急，為什麼還會催人？","體諒室友的難處，怎麼說出自己的需要？","朋友想先回家，是因為不開心嗎？"][index]:["知道自己着急，为什么还会催人？","理解室友的难处，怎么说自己的需要？","别人想先走，是因为不开心吗？"][index],
      custom:<figure className={r.emotion}>
        <figcaption>{en?`Gap of ${gap} points`:`相差 ${gap} 分`}<span>{en?"Sample report · Standard scores":tw?"模擬範例 · 虛線代表參考中心 100":"模拟样张 · 虚线为参考中心 100"}</span></figcaption>
        <StandardRows axes={axes} locale={locale}/>
        <dl>{pair.readings.map(item=><div key={item.label}><dt>{item.label}</dt><dd>{item.text}</dd></div>)}</dl>
      </figure>};
  }
  if(en)return <ReportGuide locale={locale} summary={[
    ["Free results","What does a 22-point gap mean?","Awareness 109","Regulation 87",<>In the sample, the person finds it easier to recognize feelings than to change how they respond. The gap between these <a href="#eq-scoring">standard scores</a> suggests a skill to practice. It can’t tell you that one ability is 22% weaker or where you rank.</>],
    ["Full report","What could I say next?","Empathy 101","Relationships 89",<>You can understand why your roommate needs to study and still ask for a quiet room. The optional paid report draws on <a href="#trio-exploration">all four scores</a> to suggest actions. Try one request and listen to the response.</>]
  ]} title="How do these scores play out in everyday life?" hint={block.caption} scale="Standard scores"
    pairs={[example(0),example(1),example(2)]}
    end={["When did you react differently?",<>“Awareness-first” is the heading in this sample report. Recall a time you quickly softened your tone. How well did you know the other person, and how rushed were you? Without <a href="#eq-standardization">an estimate of error in the difference</a>, these scores alone can’t establish statistical significance.</>]}
    sample={<SampleLink href="/en/reports/samples/eq">Explore the full EQ sample report</SampleLink>}/>;
  if(tw)return <ReportGuide locale={locale} summary={[
    ["免費四向度結果","相差 22 分，代表什麼？","覺察 109","調節 87",<>範例中的填答者覺得自己很快就能察覺情緒，調整反應卻比較費力。兩項<a href="#eq-scoring">標準分數</a>的落差可以幫你選擇練習方向。相差 22 分，不能解讀成能力相差 22%，也無法推算排名。</>],
    ["完整報告","理解對方後，怎麼開口？","共情 101","關係管理 89",<>體諒室友要準備考試，也可以說「我明天得早起，十點後能不能到交誼廳練習？」可選購的完整報告會根據<a href="#trio-exploration">四個向度的分數</a>提供行動建議。先試一次，看看對方怎麼回應。</>]
  ]} title="從三個生活情境讀懂同一份自評" hint={block.caption} scale="標準分數"
    pairs={[example(0),example(1),example(2)]}
    end={["哪一次經驗和報告描述不同？",<>「覺察先行型」是這份範例的解讀標題。回想一次你很快就調整語氣的經驗，比較當時的時間壓力和彼此的關係。少了<a href="#eq-standardization">分差的誤差估計</a>，光看這幾個數字，無法判斷差異是否顯著。</>]}
    sample={<SampleLink href="/zh-TW/reports/samples/eq">查看完整情商測驗報告範例</SampleLink>}/>;
  return <ReportGuide summary={[
    ["免费四维结果","这 22 分意味着什么？","觉察 109","调节 87",<>样张里，答题者自评能较早识别情绪，改变反应却更费力。两项<a href="#eq-scoring">标准分</a>的差值可以提示练习方向，不能解释成调节能力低了 22%。</>],
    ["完整报告","怎样把理解变成一句话？","共情 101","关系管理 89",<>看懂别人的难处后，还要表达自己的需要。可选购的完整报告会结合<a href="#trio-exploration">四项分数</a>给出行动建议。先从一个具体场景试起，观察对方怎样回应。</>]
  ]} title="同一份自评，放在三个场景里看" hint={block.caption} scale="标准分"
    pairs={[example(0),example(1),example(2)]}
    end={["哪次经历和报告不同？",<>“觉察先行型”是样张的解读标题。再找一次你很快就调整了语气的经历，比较当时的时间压力和关系。缺少<a href="#eq-standardization">分差的误差估计</a>，仅凭这几个数字无法判断差异是否显著。</>]}
    sample={<SampleLink href="/zh/reports/samples/eq">查看完整情商报告样张</SampleLink>}/>;
}
