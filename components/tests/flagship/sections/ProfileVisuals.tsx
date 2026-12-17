import fixedSample from "@/lib/reports/fixed-samples/zh-enneagram_likert_105.json";
import type { DisplayLocale } from "@/lib/i18n/locales";
import type { AxisValues, ProfileBlock } from "@/content/tests/flagship/schema";
import { AllocationChart, Plot, ProfileColumns, RadarOutline, ScoreStroke } from "./EditorialSvg";
import { FlagshipTextLink } from "../FlagshipHero";
import local from "../../career94-rebuild.module.css";
import plot from "./flagship-visuals.module.css";
import s from "./profile-visuals.module.css";

function chartCopy(locale: DisplayLocale) {
  return (zh: string, tw: string, en: string) => (locale === "en" ? en : locale === "zh-TW" ? tw : zh);
}
type Block<T extends ProfileBlock["type"]> = Extract<ProfileBlock, { type: T }>;
function points(scores: AxisValues<9>, focus: readonly number[]) {
  if (scores.length !== 9 || scores.some((n) => !Number.isFinite(n) || n < 0 || n > 100))
    throw new Error("Invalid nine-axis profile");
  return scores.map((value, i) => ({
    axis: String(i + 1),
    value,
    tone: focus.includes(i + 1)
      ? ("amber" as const)
      : value === Math.max(...scores)
        ? ("forest" as const)
        : ("mist" as const),
  }));
}

export function MultiAxisProfile({ block, midpoint }: { block: Block<"profilePreview">; midpoint?: boolean }) {
  const rows = points(block.scores, [1, 5]);
  return (
    <figure className={s.distribution} data-flagship-chart="multi-axis">
      <RadarOutline points={rows} />
      <ol>
        {rows.map(({ axis, value, tone }, i) => (
          <li key={axis}>
            <span>
              {axis} · {block.names[i]}
            </span>
            <ScoreStroke midpoint={midpoint} value={value} tone={tone === "mist" ? "slate" : tone} />
            <b>{value.toFixed(2)}</b>
          </li>
        ))}
      </ol>
      <figcaption>{midpoint ? "九项分别换算为 0–100 分，无需相加等于 100。50 分对应原始强度为零。按各题权重和方向计算后，高于 50 表示净贡献为正，低于 50 表示净贡献为负。分数不代表人格占比或人群百分位。" : block.caption}</figcaption>
    </figure>
  );
}

function FrameworkDiagram({ block, locale }: { locale: DisplayLocale; block: Block<"relationshipMap"> }) {
  const t = chartCopy(locale);
  const xy = (n: number, r = 89) => [
    128 + r * Math.sin((n * Math.PI * 2) / 9),
    126 - r * Math.cos((n * Math.PI * 2) / 9),
  ];
  const path = (seq: number[]) => seq.map((n) => xy(n).join(",")).join(" ");
  return (
    <div className={s.framework} data-flagship-chart={block.type}>
      <Plot
        height={252}
        label={t(
          "九型关系。五号邻接四号、六号，内部连向七号、八号。",
          "第五型與第四型、第六型相鄰，內部連線通往第七型、第八型。",
          "Type 5 sits between 4 and 6. The inner lines connect 5 to 7 and 8.",
        )}
      >
        <circle cx="128" cy="126" r="89" className={plot.ring} />
        <polyline points={path([9, 3, 6, 9])} className={plot.comparison} />
        <polyline points={path([5, 7, 1, 4, 2, 8, 5])} className={plot.comparison} />
        <polyline points={path([7, 5, 8])} className={plot.outline} />
        {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => {
          const [x, y] = xy(n);
          return (
            <g key={n}>
              <circle
                cx={x}
                cy={y}
                r="14"
                stroke={n === 4 || n === 6 ? "#b77716" : "#174637"}
                strokeWidth="1.6"
                fill={n === 5 ? "#174637" : n === 4 || n === 6 ? "#fff1d3" : "#fff"}
              />
              <text x={x} y={y + 5} className={n === 5 ? s.inverse : plot.em} textAnchor="middle">
                {n}
              </text>
            </g>
          );
        })}
      </Plot>
      <div>
        {block.notes.map((n) => (
          <article key={n.label}>
            <h3>{n.label}</h3>
            <p>{n.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

// Plot the sample's actual intensities. Centering only enters candidate ranking.
const scoring = fixedSample.report.scoring;
const benchmark = (["T1", "T5"] as const).map((key) => ({
  name: key === "T1" ? "一号" : "五号",
  color: key === "T1" ? "#a66a11" : "#195541",
  sum: scoring.weighted_sum[key],
  weight: scoring.weight_sum[key],
  raw: scoring.raw[key],
}));

function NormalizationExample() {
  return <>
    <text x="60" y="14" textAnchor="middle">累计分 ÷ 总权重</text>
    <text x="198" y="14" textAnchor="middle">原始强度 R</text>
    {benchmark.map(({ name, color, sum, weight, raw }, i) => {
      const left = 34 + i * 34, right = 68 - i * 34;
      return <g key={name}>
        <text x="5" y={left + 4}>{name} {sum.toFixed(2)}</text>
        <path d={`M119 ${left}H128L169 ${right}H179`} stroke={color} strokeWidth="2" fill="none" />
        <circle cx="119" cy={left} r="3" fill={color} />
        <circle cx="179" cy={right} r="3" fill={color} />
        <text x="68" y={left + 4}>÷ {weight.toFixed(2)}</text>
        <text x="184" y={right+4}>{name} {raw.toFixed(3)}</text>
      </g>;
    })}
  </>;
}

function DisplayScaleExample() {
  return <>
    <path d="M14 42H242" className={plot.outline} />
    {["−2", "0", "+2"].map((value, k) => (
      <g key={value}>
        <text x={14 + k * 114} y="33" textAnchor="middle">{value}</text>
        <circle cx={14 + k * 114} cy="42" r="3" fill="#195541" />
        <text x={14 + k * 114} y="60" textAnchor="middle">{k * 50}</text>
      </g>
    ))}
    {benchmark.map(({ name, color, raw }, i) => {
      const score = 25 * (raw + 2);
      const x = 14 + 2.28 * score;
      return <g key={name}>
        <path d={i ? `M${x} 42V19H243` : `M${x} 42V66H10`} stroke={color} strokeWidth="1.6" fill="none" />
        <circle cx={x} cy="42" r="1.6" fill={color} />
        <text x={i ? 250 : 6} textAnchor={i ? "end" : "start"} y={i ? 14 : 81}>{name} {raw.toFixed(3)} → {score.toFixed(2)}</text>
      </g>;
    })}
  </>;
}

function ScoreTransformDiagram({ block, locale }: { locale: DisplayLocale; block: Block<"signedWeights"> }) {
  const t = chartCopy(locale);
  return (
    <div className={s.calculation} data-flagship-chart={block.type}>
      <div className={local.grid} data-columns="3">
        {block.steps.map(({ label, text, formula }, i) => (
          <article key={label} className={local.card}>
            <Plot
              height={84}
              label={
                [
                  t(
                    "第14题，九号加2，八号减0.70",
                    "第 14 題，第九型加 2，第八型減 0.70",
                    "Item 14 adds 2 to Type 9 and subtracts 0.70 from Type 8.",
                  ),
                  t(
                    "一号累计分较高，除以各自总权重后五号原始强度较高",
                    "九項各自減去相同的平均值，算出相對突出程度",
                    "Subtract the same mean from each of the nine raw scores.",
                  ),
                  t(
                    "五号显示分 58.30，一号 56.85，50 对应原始强度零",
                    "原始分數從負二到二，對應零到一百分",
                    "Raw scores from −2 to 2 map to 0 through 100.",
                  ),
                ][i]
              }
            >
              {i === 0 ? (
                <>
                  <path d="M128 8V76" className={plot.base} />
                  <rect x="128" y="17" width="92" height="12" rx="3" fill="#195541" />
                  <rect x="95.8" y="49" width="32.2" height="12" rx="3" fill="#b44d37" />
                  <text x="119" y="28" textAnchor="end">
                    {t("九号 +2.00", "第九型 +2.00", "T9 +2.00")}
                  </text>
                  <text x="137" y="60">
                    {t("八号 −0.70", "第八型 −0.70", "T8 −0.70")}
                  </text>
                </>
              ) : locale === "zh" ? (i === 1 ? <NormalizationExample /> : <DisplayScaleExample />) : i === 1 ? (
                <>
                  <path d="M20 41H236" className={plot.base} />
                  <path d="M110 18V69" className={plot.tie} />
                  <text x="110" y="14" textAnchor="middle">
                    {locale === "en" ? "Mean −0.069" : "平均 −0.069"}
                  </text>
                  <path d="M110 41H211" className={plot.outline} />
                  <circle cx="211" cy="41" r="5" fill="#144235" />
                  <text x="160" y="66" textAnchor="middle">
                    {locale === "en" ? "T5 D ≈ 0.401" : "第五型 D ≈ 0.401"}
                  </text>
                </>
              ) : (
                <>
                  <path d="M24 40H232" className={plot.outline} />
                  {["−2", "0", "+2"].map((t, k) => (
                    <g key={t}>
                      <text x={24 + k * 104} y="25" textAnchor="middle">
                        {t}
                      </text>
                      <circle cx={24 + k * 104} cy="40" r="4" fill="#195541" />
                      <text x={24 + k * 104} y="65" textAnchor="middle">
                        {50 * k}
                      </text>
                    </g>
                  ))}
                </>
              )}
            </Plot>
            <h3>{label}</h3>
            {formula && <strong className={s.equation}>{formula}</strong>}
            <p>{text}</p>
          </article>
        ))}
      </div>
      <div className={s.proofs}>
        {block.examples.map((x) => (
          <div key={x.label}>
            {x.label}
            <strong>{x.text}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContextComparison({ block }: { block: Block<"contextComparison"> }) {
  return (
    <div className={s.context} data-flagship-chart={block.type}>
      {block.states.map((name, i) => (
        <article key={name}>
          <h3>{name}</h3>
          <dl>
            {block.rows.map((row) => (
              <div key={row[0]}>
                <dt>
                  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                    {i ? (
                      <rect x="4" y="4" width="10" height="10" fill="#64746e" />
                    ) : (
                      <circle cx="9" cy="9" r="5" fill="#195541" />
                    )}
                  </svg>
                  {row[0]}
                </dt>
                <dd>{row[i + 1]}</dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </div>
  );
}

function LinearInterpretationBands({ block, locale }: { locale: DisplayLocale; block: Block<"rawGapBands"> }) {
  const t = chartCopy(locale);
  return (
    <>
    {block.questions && <div className={local.grid} data-columns="3">
      {block.questions.map(q => <article className={local.card} key={q.label}>
        <h3>{q.label}</h3><p>{q.text}</p>
      </article>)}
    </div>}
    <figure className={s.bands} data-flagship-chart={block.type}>
      <figcaption>
        {t(
          "样张原始强度差 0.057933，对应显示分差 1.45 分。两个量尺端点相距 4。为看清 0.15 和 0.30 两处分界，这里只放大 0–0.45，箭头表示第三段继续向右延伸。",
          "原始分數差 ΔR · 放大顯示 0–0.45，第三段延伸至理論上限 4",
          "Raw gap ΔR · Detail from 0 to 0.45. The last band extends to a theoretical maximum of 4.",
        )}
      </figcaption>
      <Plot
        height={77}
        width={320}
        label={t(
          "样张差值 0.057933，低于 0.15。分界为 0.15、0.30。",
          "範例分差 0.057933，低於 0.15。分界為 0.15、0.30。",
          "The sample gap of 0.057933 is below 0.15. Thresholds are 0.15 and 0.30.",
        )}
      >
        {["#f1d49e", "#dbe5df", "#22614d"].map((color, i) => (
          <rect key={color} x={10 + i * 100} y="31" width="99" height="14" fill={color} />
        ))}
        <path d="M310 31L318 38L310 45Z" fill="#22614d" />
        {[0, 0.15, 0.3, 0.45].map((v, i) => (
          <text key={i} x={10 + 100 * i} y="64" textAnchor={i === 3 ? "end" : "middle"}>
            {v.toFixed(i ? 2 : 0)}
          </text>
        ))}
        <g transform={`translate(${10 + (block.marker * 300) / 0.45} 0)`}>
          <path d="M0 22V48" className={plot.outline} />
          <text x="0" y="15" className={plot.em}>
            {locale === "zh" ? "本样张差值 ≈ " + block.marker.toFixed(2) : block.marker}
          </text>
        </g>
      </Plot>
      <div className={local.grid} data-columns="3">
        {block.bands.map((b) => (
          <article key={b.label} className={local.card}>
            <h3>{b.label}</h3>
            {b.equivalent && <strong className={s.equation}>{b.equivalent}</strong>}
            <p>{b.text}</p>
          </article>
        ))}
      </div>
    </figure>
    </>
  );
}

function EvidenceScopeDiagram({ block, locale }: { locale: DisplayLocale; block: Block<"evidenceScope"> }) {
  const t = chartCopy(locale);
  return (
    <>
    {locale === "zh" && <div className={s.key}>
      <span>有支持的发现</span><span>证据有分歧</span><span>研究局限与外推边界</span>
    </div>}
    <div className={local.grid} data-columns="2">
      {block.studies.map((study) => (
        <article className={local.card} key={study.scope} data-flagship-chart="evidenceScope">
          <FlagshipTextLink item={study.citation} className={local.cardLink} />
          {locale === "zh" ? <>
            <small className={s.journal}>{study.journal}</small>
            <a className={s.doi} href={study.citation.href}>DOI: {study.citation.href.replace("https://doi.org/", "")}</a>
            <p>{study.scope}</p>
            <Plot height={10} label="依次表示研究支持、存在分歧和适用边界，长度不代表证据强度">
              <path d="M0 5H80" stroke="#195541" strokeWidth="5" />
              <path d="M86 5H166" stroke="#b7ccc2" strokeWidth="5" />
              <path d="M172 5H252" stroke="#b54d38" strokeWidth="5" />
            </Plot>
            <dl className={s.evidence}>
              <div><dt>研究支持什么</dt><dd>{study.finding}</dd></div>
              <div><dt>哪里有分歧</dt><dd>{study.mixed}</dd></div>
              <div><dt>不能推出什么</dt><dd>{study.limit}</dd></div>
            </dl>
          </> : <>
          <h3>{study.scope}</h3>
          <Plot
            height={48}
            label={t(
              "研究材料、可支持的解释和适用边界",
              "研究資料、可以支持的解讀與適用範圍",
              "Study sample, measures and limits of interpretation",
            )}
          >
            <path d="M36 13H220" className={plot.base} />
            <circle cx="36" cy="13" r="5" fill="#64746e" />
            <circle cx="128" cy="13" r="6" fill="#144235" />
            <path d="M220 3V23" strokeWidth="3" stroke="#b54d38" />
            <text x="36" y="42" textAnchor="middle" style={{ fontSize: locale === "en" ? 10.5 : 12 }}>
              {study.nodes[0]}
            </text>
            <text x="128" y="42" textAnchor="middle" style={{ fontSize: 12 }}>
              {study.nodes[1]}
            </text>
            <text x="220" y="42" textAnchor="middle" style={{ fontSize: 12 }}>
              {study.nodes[2]}
            </text>
          </Plot>
          <p>{study.finding}</p>
          <p className={s.limit}>{study.limit}</p>
          </>}
        </article>
      ))}
    </div>
    </>
  );
}

export function ProfileVisual({ block, locale }: { locale: DisplayLocale; block: ProfileBlock }) {
  const t = chartCopy(locale);
  switch (block.type) {
    case "profilePreview":
      return <MultiAxisProfile block={block} midpoint={locale === "zh"} />;
    case "allocation":
      return (
        <figure className={s.allocation}>
          <figcaption>
            {t("105 题 · 按主归属计数", "105 題 · 依主要類型計算題數", "105 items by primary type")}
          </figcaption>
          <AllocationChart
            unit={t("题", "題", "items")}
            counts={block.counts}
            groups={block.labels.map((n, i) => ({ size: 1, label: i + 1 + " · " + n }))}
          />
        </figure>
      );
    case "categoryGrid":
        return (
          <>
            <div className={s.atlas}>
              {block.items.map((item, i) => (
                <article key={item.title}>
                  <h3>
                    <b>{i + 1}{t(" 号", " 號", " ")}</b>
                    {item.title}
                    <small>{item.center}{t(" · 主归属 ",  " · 主歸屬 ", " · Primary ")}{block.counts[i]}{t(" 题", " 題", " items")}</small>
                  </h3>
                  <p><strong>{t("驱动与顾虑", "動機與顧慮", "Drive and fear")}</strong>{item.drive}</p>
                  <p><strong>{t("日常表现", "日常表現", "In daily life")}</strong>{item.text}</p>
                  <p><strong>{t("容易混淆", "容易混淆", "Often confused")}</strong>{item.distinction}</p>
                  <p><strong>{t("问问自己", "問問自己", "Ask yourself")}</strong>{item.question}</p>
                  <FlagshipTextLink item={item.link} className={s.typeLink} />
                </article>
              ))}
            </div>
            {locale!=="zh" && <p className={s.atlasEnd}>{t("若有", "若有", "When ")}<a href="#profiles">{t("两项分数接近", "兩項分數接近", "two scores are close")}</a>{t("，可以各找一次符合的经历和一次反例，再看", "，可以各找一次符合的經歷和一次反例，再看", ", find an example and an exception for each. Compare ")}<a href="#enneagram-model">{t("核心型与侧翼的区别", "核心型與側翼的區別", "core type and wings")}</a>{t("。卡片上的题数按主归属统计，", "。卡片上的題數按主歸屬統計，", ". The counts above list primary items. In ")}<a href="#trio-method">{t("实际计分", "實際計分", "scoring")}</a>{t("时一道题可以影响多项，题数多的类型不会自动排在前面。", "時一道題可以影響多項，題數多的類型不會自動排在前面。", ", one item can affect several types. More items don’t guarantee a higher score.")}</p>}
          </>
        );
    case "relationshipMap":
      return <FrameworkDiagram block={block} locale={locale} />;
    case "profileCases":
      return (
        <div className={local.grid} data-columns="3">
          {block.cases.map((c, i) => (
            <article key={c.title} className={local.card} data-flagship-chart="profile">
              <span className={local.badge}>{c.source}</span>
              <h3>{c.title}</h3>
              <ProfileColumns
                decimals={i === 0 ? 2 : undefined}
                points={points(c.scores, i === 0 ? [1, 5] : [])}
                flat={i === 2 ? "59–63" : undefined}
              />
              <div className={s.readouts}>
                {c.scores.map((v, j) => (
                  <span key={j}>
                    {locale === "en" ? `T${j + 1}` : locale === "zh-TW" ? `${j + 1}型` : `${j + 1}号`}{" "}
                    <b>{i === 0 ? v.toFixed(2) : v}</b>
                  </span>
                ))}
              </div>
              <p>{c.reading}</p>
              <strong>{c.action}</strong>
            </article>
          ))}
        </div>
      );
    case "signedWeights":
      return <ScoreTransformDiagram block={block} locale={locale} />;
    case "contextComparison":
      return <ContextComparison block={block} />;
    case "rawGapBands":
      return <LinearInterpretationBands block={block} locale={locale} />;
    case "evidenceScope":
      return <EvidenceScopeDiagram block={block} locale={locale} />;
  }
}
