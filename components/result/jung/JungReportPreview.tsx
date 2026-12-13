"use client";
import Image from "next/image";
import Link from "next/link";
import { type ReactNode, useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BriefcaseBusiness,
  Gauge,
  Wallet,
  Check,
  CheckCheck,
  Copy,
  Download,
  Leaf,
} from "lucide-react";
import {
  jungSampleScores,
  archetypeAssets,
  commonAssets,
  buildReportView,
  makePreviewScores,
  reportChapters,
  interpretJungScores,
  type JungPreviewDimension,
  type PreviewPattern,
} from "./jungReportAssets";
import styles from "./JungReportPreview.module.css";
function coordinates(index: number, count: number, radius: number) {
  const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
  return [210 + Math.cos(angle) * radius, 210 + Math.sin(angle) * radius].map(
    (value) => Number(value.toFixed(3)),
  );
}
const archetypeChartColors: Record<string, { fill: string; label: string }> = {
  hero: { fill: "#df8a50", label: "#82421e" },
  sage: { fill: "#9b80cf", label: "#62418f" },
  explorer: { fill: "#5baf85", label: "#286146" },
  creator: { fill: "#e07b9c", label: "#923654" },
  ruler: { fill: "#648fc0", label: "#345a84" },
  caregiver: { fill: "#ddad61", label: "#78531c" },
  magician: { fill: "#ae72ba", label: "#743980" },
  lover: { fill: "#dc7580", label: "#92353f" },
  jester: { fill: "#77b3b5", label: "#32666a" },
  everyperson: { fill: "#9cad65", label: "#53622d" },
  innocent: { fill: "#69a6cc", label: "#326484" },
  rebel: { fill: "#b68368", label: "#754730" },
};

type PublicCopy = typeof import("./assets/publicSample.en.json");
type LocalSample = { locale: "zh-TW" | "en"; copy: PublicCopy };

export function LocalizedJungSample({locale, copy, pdfHref}: LocalSample & {pdfHref?: string}) {
  return <JungReportContent mode="sample" scores={jungSampleScores} initialArchetype="sage" localized={{locale,copy}} pdfHref={pdfHref}/>;
}

function ProfileChart({
  locale,
  dimensions,
  selectedId,
  onSelect,
}: {
  locale?: "en" | "zh-TW";
  dimensions: JungPreviewDimension[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const count = dimensions.length;
  const polygon = (radius: number) =>
    dimensions.map((_, i) => coordinates(i, count, radius).join(",")).join(" ");
  const values = dimensions
    .map((row, i) => coordinates(i, count, row.score * 1.34).join(","))
    .join(" ");
  return (
    <figure className={styles.chart}>
      <svg
        viewBox="0 0 420 420"
        role="img"
        aria-label={dimensions
          .map((row) => row.name + " " + row.score + (locale === "en" ? " points" : " 分"))
          .join(locale==="en"?", ":"，")}
      >
        {[25, 50, 75, 100].map((tick) => (
          <polygon
            key={tick}
            points={polygon(tick * 1.34)}
            fill="none"
            stroke="#d3e3df"
          />
        ))}
        {dimensions.map((row, i) => {
          const radius = Number((row.score * 1.34).toFixed(3));
          const [ax, ay] = coordinates(i - 0.46, count, radius);
          const [bx, by] = coordinates(i + 0.46, count, radius);
          return (
            <path
              key={row.id}
              data-color-sector={row.id}
              d={`M210 210 L${ax} ${ay} A${radius} ${radius} 0 0 1 ${bx} ${by} Z`}
              fill={archetypeChartColors[row.id].fill}
              fillOpacity={selectedId === row.id ? 0.88 : 0.65}
              stroke={archetypeChartColors[row.id].fill}
              strokeOpacity=".45"
              strokeWidth="0.8"
            />
          );
        })}
        {dimensions.map((row, i) => {
          const [x, y] = coordinates(i, count, 134);
          const [lx, ly] = coordinates(i, count, 167);
          return (
            <g key={row.id}>
              <path d={`M210 210 L${x} ${y}`} stroke="#d3e3df" />
              <text
                x={lx}
                y={ly}
                textAnchor="middle"
                dominantBaseline="central"
                style={{ fill: archetypeChartColors[row.id].label }}
              >
                {row.name}
              </text>
            </g>
          );
        })}
        <polygon
          points={values}
          fill="none"
          stroke="#ffffff"
          strokeOpacity=".65"
          strokeWidth="1.3"
        />
        {dimensions.map((row, i) => {
          const [cx, cy] = coordinates(i, count, row.score * 1.34);
          return (
            <circle
              key={row.id}
              cx={cx}
              cy={cy}
              r={selectedId === row.id ? 6 : 4}
              fill={archetypeChartColors[row.id].fill}
              stroke="white"
              strokeWidth="2"
            />
          );
        })}
        <g aria-hidden="true">
          {dimensions.map((row, i) => {
            const [ax, ay] = coordinates(i - 0.5, count, 190);
            const [bx, by] = coordinates(i + 0.5, count, 190);
            return (
              <path
                key={row.id}
                data-dimension={row.id}
                d={`M210 210 L${ax} ${ay} A190 190 0 0 1 ${bx} ${by} Z`}
                fill="transparent"
                style={{ cursor: "pointer" }}
                onPointerEnter={(event) => {
                  if (event.pointerType !== "touch") onSelect(row.id);
                }}
                onClick={() => onSelect(row.id)}
              />
            );
          })}
        </g>
      </svg>
      <figcaption>{locale==="en"?"Score · 0–100":locale==="zh-TW"?"向度分數 · 0–100":"维度分 · 0–100"}</figcaption>
    </figure>
  );
}
export function JungReportPreview({
  initialArchetype = "sage",
  initialPattern = "clear",
}: {
  initialArchetype?: string;
  initialPattern?: PreviewPattern;
}) {
  return (
    <JungReportContent
      mode="preview"
      initialArchetype={initialArchetype}
      initialPattern={initialPattern}
    />
  );
}

export function JungReport({
  scores,
  mode,
  referenceId,
  pdfHref,
  pdfAction,
}: {
  scores: Record<string, number>;
  mode: "result" | "sample";
  referenceId?: string;
  pdfHref?: string;
  pdfAction?: ReactNode;
}) {
  // Never replace an unavailable real result with demonstration scores.
  try {
    const result = interpretJungScores(scores);
    const reference = referenceId ?? result.primary[0] ?? "sage";
    if (!archetypeAssets.some((asset) => asset.id === reference))
      throw new Error("Unknown reference");
    return (
      <JungReportContent
        key={mode + JSON.stringify(scores)}
        mode={mode}
        scores={scores}
        initialArchetype={reference}
        pdfHref={pdfHref}
        pdfAction={pdfAction}
      />
    );
  } catch {
    return <p role="status">当前无法读取报告，请刷新重试。</p>;
  }
}

type ReportContentProps =
  | {
      mode: "preview";
      initialArchetype: string;
      initialPattern: PreviewPattern;
    }
  | {
      mode: "result" | "sample";
      scores: Record<string, number>;
      localized?: LocalSample;
      initialArchetype: string;
      pdfHref?: string;
      pdfAction?: ReactNode;
    };

function JungReportContent(props: ReportContentProps) {
  const { mode, initialArchetype } = props;
  const [previewId, setPreviewId] = useState(initialArchetype);
  const [previewPattern, setPreviewPattern] = useState<PreviewPattern>(
    props.mode === "preview" ? props.initialPattern : "clear",
  );
  const scores =
    props.mode === "preview"
      ? makePreviewScores(previewId, previewPattern)
      : props.scores;
  const view = buildReportView(scores, previewId, mode);
  const localized = props.mode === "sample" ? props.localized : undefined;
  const locale = localized?.locale;
  const copy = localized?.copy;
  const t = (zh:string, tw:string,en:string) => locale === "en" ? en : locale === "zh-TW" ? tw : zh;
  const chapters = copy ? copy.chapters : reportChapters;
  const dimensions = copy ? view.dimensions.map((row) => {
    const translated = copy.dimensions.find(item => item.id === row.id);
    if (!translated) throw new Error("Missing public sample archetype: "+row.id);
    return {...row,...translated};
  }) : view.dimensions;
  const [selectedId, setSelectedId] = useState(initialArchetype);
  const [chapter, setChapter] = useState("profile");
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [completed, setCompleted] = useState<number[]>([]);
  const selected =
    dimensions.find((row) => row.id === selectedId) ?? dimensions[0];
  const title = t("荣格十二原型报告","榮格十二原型報告","Jungian Archetypes Report");
  const profile = copy ? copy.profile : view.profile;
  const archetypeDeepReadings = copy ? copy.deepReadings : view.deepReadings;
  const archetypeCareerPreview = copy ? copy.careers : view.careers;
  const archetypeApplicationSections = copy ? copy.sections : view.sections;
  const resultState = copy ? copy.state : commonAssets.states[view.result.state];
  const hasSingleLeader = view.result.primary.length === 1;
  const topThree =
    view.result.state === "flat"
      ? []
      : dimensions.filter((row) => view.result.readingIds.includes(row.id));
  const chartOrder = [
    "hero",
    "sage",
    "explorer",
    "creator",
    "ruler",
    "caregiver",
    "magician",
    "lover",
    "jester",
    "everyperson",
    "innocent",
    "rebel",
  ];
  const chartDimensions = chartOrder.map((id) =>
    dimensions.find((row) => row.id === id)!,
  );
  const prompt = copy ? copy.prompt : view.prompt;
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setChapter(visible[0].target.id);
      },
      { rootMargin: "-12% 0px -65% 0px" },
    );
    reportChapters.forEach(([id]) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);
  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setCopyFailed(false);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  }
  const actionItems = copy ? copy.actions : view.actions;
  const ReportRoot = mode === "result" ? "article" : "main";
  return (
    <ReportRoot
      className={styles.page}
      data-testid={mode === "result" ? "jung-report-shell" : undefined}
      data-result-visible-root
      data-report-mode={mode} data-sample-language={locale}
    >
      {mode === "preview" ? (
        <div className={styles.previewBar}>
          <p>本地示例报告 · 固定虚构分数</p>
          <div className={styles.previewControls}>
            <label>
              阅读原型
              <select
                aria-label="阅读原型"
                value={previewId}
                onChange={(event) => {
                  setPreviewId(event.target.value);
                  setSelectedId(event.target.value);
                  setCompleted([]);
                  setCopied(false);
                  setCopyFailed(false);
                }}
              >
                {archetypeAssets.map((asset) => (
                  <option key={asset.id} value={asset.id}>
                    {asset.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              结果状态
              <select
                aria-label="结果状态"
                value={previewPattern}
                onChange={(event) => {
                  setPreviewPattern(event.target.value as PreviewPattern);
                  setCompleted([]);
                  setCopied(false);
                  setCopyFailed(false);
                }}
              >
                {Object.entries(commonAssets.states).map(([key, state]) => (
                  <option key={key} value={key}>
                    {state.label}
                  </option>
                ))}
              </select>
            </label>
            <span>{t("十二原型 · 48 题","十二原型 · 48 題","12 archetypes · 48 items")}</span>
          </div>
        </div>
      ) : (
        <div className={styles.previewBar}>
          <p>
            {mode === "sample"
              ? t("示例报告 · 固定虚构分数，所有人看到相同示例；你的报告将按自己的作答生成。","報告範例 · 這是一組固定的虛構分數，每個人看到的範例都相同。你的報告會依實際作答產生。","Sample report · Everyone sees the same fictional scores here. Your own report reflects your answers.")
              : "你的荣格十二原型报告 · 根据本次作答生成"}
          </p>
          <span>{t("十二原型 · 48 题","十二原型 · 48 題","12 archetypes · 48 items")}</span>
        </div>
      )}

      <section
        id="profile"
        data-result-state={view.result.state}
        className={styles.hero}
        aria-labelledby="jung-report-title"
      >
        <div className={styles.heroHeader}>
          <h1 id="jung-report-title">{title}</h1>
          {props.mode !== "preview" && props.pdfAction !== undefined ? props.pdfAction : props.mode !== "preview" && props.pdfHref ? (
            <a href={props.pdfHref} download><Download size={16} /> {t("下载 PDF","下載 PDF","Download PDF")}</a>
          ) : (
            <button onClick={() => window.print()}><Download size={16} /> {t("保存为 PDF","儲存為 PDF","Save as PDF")}</button>
          )}
        </div>
        <div className={styles.heroGrid}>
          <div className={styles.portrait}>
            <p>
              {view.result.state === "flat" ? "本次分布" : t("本次更突出的原型","這次最突出的原型","Leading archetype")}
            </p>
            <h2>
              {hasSingleLeader
                ? profile.name
                : view.result.state === "flat"
                  ? "分布接近"
                  : view.result.primary
                      .map(
                        (id) =>
                          archetypeAssets.find((asset) => asset.id === id)!
                            .name,
                      )
                      .join("、")}
            </h2>
            <span>{hasSingleLeader ? profile.tagline : resultState.label}</span>
            <Image
              src={
                hasSingleLeader
                  ? view.asset.illustration
                  : commonAssets.ai.illustration
              }
              width={480}
              height={480}
              priority
              alt={
                hasSingleLeader
                  ? t(`${profile.name}原型原创角色插画`,`${profile.name}原型原創插畫`,`Original illustration of the ${profile.name} archetype`)
                  : "原型动机参考插画"
              }
            />
          </div>
          <div className={styles.heroReading}>
            <p className={styles.eyebrow}>
              {view.result.state === "flat"
                ? "十二维分布接近"
                : t("本次较高分：","這次分數較高的原型為 ","Highest scores · ")+topThree.map(row=>row.name).join(locale==="en"?", ":"、")}
            </p>
            <h3>{hasSingleLeader ? profile.headline : resultState.title}</h3>
            <p>{hasSingleLeader ? profile.introduction : resultState.body}</p>
            <div className={styles.topScores}>
              {topThree.map((row) => (
                <div key={row.id}>
                  <span>{row.name}</span>
                  <strong>{row.score}</strong>
                </div>
              ))}
            </div>
            <a className={styles.heroContinue} href="#dimensions">
              {t("看看这些线索怎样组合起来","看看這些線索如何串聯","See how these roles fit together")} <ArrowDown size={17} />
            </a>
          </div>
        </div>

        {hasSingleLeader && (
          <p className={styles.resultState}>
            <strong>{resultState.label}</strong>　{resultState.body}
          </p>
        )}
        {hasSingleLeader && (
          <>
            <div className={styles.profileStory}>
              <div className={styles.profileMotivation}>
                {profile.motivation.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <h3 className={styles.profileSubheading}>{t("核心特质","核心特質","Key characteristics")}</h3>
              <ul className={styles.profileTraits}>
                {profile.traits.map((trait) => (
                  <li key={trait}>
                    <Check size={18} />
                    <span>{trait}</span>
                  </li>
                ))}
              </ul>
              <h3 className={styles.profileSubheading}>
                {t("这份投入，可以带来什么","這份投入能帶來什麼？","What this effort can bring")}
              </h3>
              <div className={styles.profileSignature}>
                <h4>{profile.signature.title}</h4>
                <p>{profile.signature.body}</p>
                <p>{profile.signature.nextStep}</p>
              </div>
            </div>
            <div className={styles.profileGrowth}>
              <p className={styles.eyebrow}>{profile.growth.label}</p>
              <h3>{profile.growth.title}</h3>
              <p>{profile.growth.body}</p>
              <div>
                <Leaf size={19} />
                <p>{profile.growth.practice}</p>
              </div>
            </div>
          </>
        )}
      </section>

      <div className={styles.reportGrid}>
        <div className={styles.chapters}>
          <section
            id="dimensions"
            className={styles.section}
            aria-labelledby="dimension-title"
          >
            <div className={styles.sectionHeading}>
              <div>
                <p className={styles.eyebrow}>{t("完整分数","完整分數","All scores")}</p>
                <h2 id="dimension-title">{t("你的十二原型分布","你的十二原型分布","Your twelve archetype scores")}</h2>
              </div>
              <span>{t("悬停或点击维度，查看解读","移動游標或點選原型，查看解讀","Hover over or select an archetype to read more")}</span>
            </div>
            <p className={styles.lead}>
              {view.result.state === "flat"
                ? commonAssets.distribution.flatLead
                : view.result.state === "tied"
                  ? commonAssets.distribution.tiedLead
                  : view.result.state === "near"
                    ? commonAssets.distribution.nearLead
                    : copy ? copy.lead : commonAssets.distribution.lead}
            </p>
            <div className={styles.scoreGrid}>
              <ProfileChart locale={locale}
                dimensions={chartDimensions}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />
              <div className={styles.scoreList}>
                {dimensions.map((row) => (
                  <button
                    key={row.id}
                    onClick={() => setSelectedId(row.id)}
                    onPointerEnter={(event) => {
                      if (event.pointerType !== "touch") setSelectedId(row.id);
                    }}
                    onFocus={() => setSelectedId(row.id)}
                    aria-pressed={selected.id === row.id}
                    className={styles.scoreRow}
                  >
                    <span>{row.name}</span>
                    <div className={styles.bar}>
                      <i style={{ width: row.score + "%" }} />
                    </div>
                    <b>{row.score}</b>
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.selectedReading}>
              <span>{selected.name}</span>
              <p className={styles.scoreContext}>{selected.scoreContext}</p>
              <p>{selected.reading}</p>
            </div>
          </section>

          <section
            id="reading"
            className={styles.section}
            aria-label={t("原型解读","原型解讀","Archetype readings")}
          >
            <div className={styles.readingCards}>
              {archetypeDeepReadings.map((asset, index) => {
                const dimension = dimensions.find(
                  (row) => row.id === asset.id,
                )!;
                return (
                  <article
                    key={asset.id}
                    className={styles.archetypeCard}
                    data-archetype={asset.id}
                  >
                    <header className={styles.archetypeHeader}>
                      <div>
                        <span className={styles.readingIndex}>
                          0{index + 1}
                        </span>
                        <div>
                          <h3>{dimension.name}</h3>
                        </div>
                      </div>
                      <div className={styles.readingScore}>
                        <strong>{dimension.score}</strong>
                        <span>{t("本次维度分 · 0–100","本次向度分數 · 0–100","Score · 0–100")}</span>
                      </div>
                    </header>
                    <div className={styles.archetypeBody}>
                      <h4 className={styles.archetypeRole}>{asset.role}</h4>
                      <p className={styles.readingText}>
                        {asset.definition}
                        {asset.narrative}
                      </p>
                      <p className={styles.readingMotive}>
                        <strong>{t("核心追求：","核心追求　","What matters most · ")}</strong>
                        {asset.pursuit}{locale==="en"?".":"。"}
                      </p>
                      <div className={styles.readingSection}>
                        <h4>{t("可能让你有共鸣的地方","你可能有共鳴的地方","What might feel familiar")}</h4>
                        <ul className={styles.readingTraits}>
                          {asset.traits.map((trait) => (
                            <li key={trait}>
                              <Check size={16} />
                              <span>{trait}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className={styles.readingSection}>
                        <h4>{t("这种动机怎样表现","這種動機如何表現？","How it can show up")}</h4>
                        <p className={styles.readingText}>
                          <strong>{asset.sceneTitle}{locale==="en"?". ":"。"}</strong>
                          {asset.scene}
                          {locale==="en"?" ":""}{asset.balanced}
                        </p>
                      </div>
                      <div className={styles.readingSection}>
                        <h4>{t("成长方向","成長方向","Ways to grow")}</h4>
                        <ul className={styles.readingTraits}>
                          {asset.growth.map((direction) => (
                            <li key={direction}>
                              <ArrowRight size={16} />
                              <span>{direction}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section
            id="careers"
            className={styles.applicationSection}
            aria-labelledby="careers-title"
          >
            <header className={styles.applicationHeader}>
              <span className={styles.readingIndex}>04</span>
              <h2 id="careers-title">{t("职业匹配","職業關聯","Career connections")}</h2>
            </header>
            <div className={styles.applicationBody}>
              <div className={styles.matchOverview}>
                <h3>{t("职业匹配一览","職業關聯一覽","Career connections at a glance")}</h3>
                <ul>
                  {archetypeCareerPreview.map((career) => (
                    <li key={career.slug}>
                      <Link href={`/${locale??"zh"}/career/jobs/${career.slug}`}>
                        <span>{career.name}</span>
                        <span className={styles.matchBadge}>
                          {view.result.state === "flat"
                            ? "原型参考"
                            : t("动机关联","動機關聯","Related motive")}{" "}
                          <ArrowRight size={13} />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <p>
                  {view.result.state === "flat"
                    ? `以下按当前阅读的「${view.asset.name}」整理职业任务参考；本次结果不指定主导原型。`
                    : t("这些职业包含与本次较突出动机有联系的任务，由编辑整理，不是职业适合度排名。先看哪种日常工作吸引你，再了解训练要求与工作条件。","編輯依這次較突出的動機整理了相關工作任務。這份清單不代表職業適合度排名。先看看哪些日常工作吸引你，再了解訓練要求與工作條件。","Our editors selected tasks related to your leading motives. The list does not rank job suitability. Look at which everyday tasks appeal to you, then check training requirements and working conditions.")}
                </p>
                <Link className={styles.careerLibraryLink} href={`/${locale??"zh"}/career`}>
                  {t("浏览全部 1046 个职业","瀏覽全部 1046 種職業","Browse all 1,046 careers")} <ArrowRight size={14} />
                </Link>
              </div>
              <div className={styles.careerMatches}>
                {archetypeCareerPreview.map((career) => (
                  <article key={career.slug}>
                    <div className={styles.careerMatchHeading}>
                      <h4>
                        <Link href={`/${locale??"zh"}/career/jobs/${career.slug}`}>
                          {career.name}
                        </Link>
                      </h4>
                      <span>{career.focus}</span>
                    </div>
                    <p className={styles.readingText}>{career.task}</p>
                    <p className={styles.readingText}>{career.connection}</p>
                    <p className={styles.careerCheck}>
                      <strong>{t("进一步了解：","進一步了解　","Explore further · ")}</strong>
                      {career.check}
                    </p>
                    <div className={styles.careerMatchLinks}>
                      <Link href={`/${locale??"zh"}/career/jobs/${career.slug}`}>
                        {t("查看职业详情","查看職業介紹","View career details")} <ArrowRight size={14} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {!hasSingleLeader && (
            <p className={styles.referenceNotice}>
              以下工作、关系与行动内容按当前选择的「{view.asset.name}
              」提供参考，不把它指定为主导原型。
              {mode === "preview"
                ? "可以使用页首“阅读原型”切换了解其他动机。"
                : "可以先对照上方原型解读，选择与经历相符的部分。"}
            </p>
          )}
          {archetypeApplicationSections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className={styles.applicationSection}
              aria-labelledby={`${section.id}-title`}
            >
              <header className={styles.applicationHeader}>
                <span className={styles.readingIndex}>{section.number}</span>
                <h2 id={`${section.id}-title`}>{section.label}</h2>
              </header>
              <div className={styles.applicationBody}>
                <h3
                  className={
                    section.id === "work" ? styles.workIntroTitle : undefined
                  }
                >
                  {section.id === "work" && (
                    <span className={styles.workIntroIcon} aria-hidden="true">
                      <BriefcaseBusiness size={22} />
                    </span>
                  )}
                  {section.title}
                </h3>
                <p className={styles.readingText}>{section.intro}</p>
                {section.paragraphs.map((paragraph) => (
                  <div
                    className={styles.readingSection}
                    key={paragraph.heading}
                  >
                    <h4
                      className={
                        section.id === "work"
                          ? styles.workTopicHeading
                          : undefined
                      }
                    >
                      {section.id === "work" &&
                        (paragraph.heading.startsWith(t("工作中","工作中","At work")) ? (
                          <BriefcaseBusiness size={17} aria-hidden="true" />
                        ) : paragraph.heading.startsWith(t("压力之下","面對壓力","Under pressure")) ? (
                          <Gauge size={17} aria-hidden="true" />
                        ) : (
                          <Wallet size={17} aria-hidden="true" />
                        ))}
                      {paragraph.heading}
                    </h4>
                    <p className={styles.readingText}>{paragraph.body}</p>
                  </div>
                ))}
                <div className={styles.applicationLists}>
                  <div>
                    <h4>{t("值得保留的部分","值得保留的部分","What to keep")}</h4>
                    <ul className={styles.readingTraits}>
                      {section.strengths.map((text) => (
                        <li key={text}>
                          <Check size={16} />
                          <span>{text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>{t("成长空间","成長空間","Room to grow")}</h4>
                    <ul className={styles.readingTraits}>
                      {section.growth.map((text) => (
                        <li key={text}>
                          <ArrowRight size={16} />
                          <span>{text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                {section.id === "work" && (
                  <Link
                    className={styles.applicationCareerLink}
                    href={`/${locale??"zh"}/career`}
                  >
                    {t("带着任务、训练要求和工作条件，继续了解真实职业","從工作任務、訓練要求與工作條件進一步了解各種職業","Explore careers by task, training and working conditions")}{" "}
                    <ArrowRight size={15} />
                  </Link>
                )}
              </div>
            </section>
          ))}

          <section
            id="actions"
            className={styles.section}
            aria-labelledby="actions-title"
          >
            <h2 id="actions-title">{t("行动计划","行動計畫","Action plan")}</h2>
            <p className={styles.lead}>{copy ? copy.actionIntro : view.asset.actionIntro}</p>
            <div className={styles.actionList}>
              {actionItems.map(([time, heading, body], index) => (
                <label
                  key={heading}
                  className={completed.includes(index) ? styles.completed : ""}
                >
                  <input
                    type="checkbox"
                    checked={completed.includes(index)}
                    onChange={() =>
                      setCompleted((current) =>
                        current.includes(index)
                          ? current.filter((i) => i !== index)
                          : [...current, index],
                      )
                    }
                  />
                  <div>
                    <span>{time}</span>
                    <h3>{heading}</h3>
                    <p>{body}</p>
                  </div>
                </label>
              ))}
            </div>
            <p className={styles.completion} role="status">
              <CheckCheck size={16} />
              {t("已完成 ","已完成 ","Completed ")}{completed.length} / {actionItems.length}{t(" 项"," 項","")}
            </p>
          </section>

          <section
            id="method"
            className={styles.section}
            aria-labelledby="method-title"
          >
            <h2 id="method-title">{t("科学依据","科學依據","Research and evidence")}</h2>
            <div className={styles.scienceCopy}>
              {(copy ? copy.science : commonAssets.science).map((item) => (
                <div key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
              <p className={styles.sources}>
                {(copy ? copy.sources : commonAssets.sources).map((source) => (
                  <a
                    key={source.url}
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {source.title} <ArrowRight size={14} />
                  </a>
                ))}
                <Link href={`/${locale??"zh"}/science`}>
                  {t("费马测评方法","費馬測驗方法","FermatMind methods")} <ArrowRight size={14} />
                </Link>
              </p>
            </div>
          </section>

          <section
            id="ai"
            className={styles.aiSection}
            aria-labelledby="ai-title"
          >
            <div className={styles.aiLayout}>
              <Image
                className={styles.aiIllustration}
                src={commonAssets.ai.illustration}
                width={960}
                height={640}
                sizes="(max-width: 760px) 180px, 220px"
                alt=""
              />
              <div>
                <h2 id="ai-title">{copy ? copy.ai.title : commonAssets.ai.title}</h2>
                <p>{copy ? copy.ai.intro : commonAssets.ai.intro}</p>
                <pre className={styles.visiblePrompt}>{prompt}</pre>
                <button onClick={() => void copyPrompt()}>
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                  {copied ? t("已复制提示词","已複製提示詞","Prompt copied") : t("复制提示词","複製提示詞","Copy prompt")}
                </button>
                <span role="status" className={styles.copyStatus}>
                  {copied
                    ? t("可以粘贴到你常用的 AI 对话中。","可以貼到你常用的 AI 對話中。","Paste it into your preferred AI chat.")
                    : copyFailed
                      ? t("复制失败，请选中上方提示词手动复制。","複製失敗，請選取上方提示詞並手動複製。","Couldn’t copy the prompt. Select the text above and copy it manually.")
                      : ""}
                </span>
              </div>
            </div>
          </section>
        </div>

        <aside className={styles.sidebar} aria-label={t("报告导航","報告導覽","Report navigation")}>
          <div className={styles.sideInner}>
            <div className={styles.sideInsight}>
              <p>{selected.name}</p>
              <strong>{selected.score}</strong>
              <span>{t("本次维度分","本次向度分數","Score")}</span>
              <p className={styles.sideScoreContext}>{selected.scoreContext}</p>
              <h3>{selected.question}</h3>
              <p>{selected.practice}</p>
            </div>
            <nav aria-label={t("报告章节","報告章節","Report chapters")}>
              {chapters.map(([id, label]) => (
                <a
                  href={"#" + id}
                  key={id}
                  aria-current={chapter === id ? "location" : undefined}
                  onClick={() => setChapter(id)}
                >
                  {label}
                  <ArrowRight size={14} />
                </a>
              ))}
            </nav>
            <p className={styles.sideNote}>
              {t("从一个具体经历开始，看看哪些解读与你吻合。","從一次具體經歷開始，看看哪些解讀符合你的情況。","Start with one experience and see which interpretations fit.")}
            </p>
          </div>
        </aside>
      </div>
    </ReportRoot>
  );
}
