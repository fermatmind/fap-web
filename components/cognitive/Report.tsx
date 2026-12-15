"use client";
import { useEffect, useState, type ReactNode } from "react";
import {
  Check,
  Leaf,
  BriefcaseBusiness,
  Wallet,
  Heart,
  Gauge,
} from "lucide-react";
import workshop from "./workshop.json";
import overview from "./overview.json";
import type { ReportDocument } from "./document";
import Image from "next/image";
import { ArrowDown, ArrowRight, Copy, Download } from "lucide-react";
import type { DisplayLocale } from "@/lib/i18n/locales";
import type { Summary } from "./Profile";
import { cognitivePath } from "@/lib/tests/cognitiveRoutes";
import { pick, processCopy } from "./process";
import readings from "./readings.json";
import s from "@/components/result/jung/JungReportPreview.module.css";
import c from "./report.module.css";

type Code = keyof typeof processCopy;
const codes = Object.keys(processCopy) as Code[];
const anchors = [
  "profile",
  "dimensions",
  "reading",
  "careers",
  "work",
  "relationships",
  "actions",
  "method",
  "ai",
];
function point(n: number, r: number) {
  const a = (Math.PI * n) / 4;
  return [160 + Math.sin(a) * r, 160 - Math.cos(a) * r].map((x) =>
    Number(x.toFixed(3)),
  );
}
export function CognitiveReport({
  locale,
  summary: p,
  mode,
  model,
  pdfAction,
  embedded,
}: {
  locale: DisplayLocale;
  summary: Summary;
  mode: "sample" | "full" | "free";
  model?: ReportDocument;
  pdfAction?: ReactNode;
  embedded: boolean;
}) {
  const t = pick(locale),
    i = locale === "en" ? 0 : locale === "zh" ? 1 : 2,
    free = mode === "free",
    sample = mode === "sample";
  const prefix = embedded ? "jcf-preview-" : "",
    id = (k: string) => prefix + k;
  const sorted = [...codes].sort((a, b) => p.scores[b] - p.scores[a]),
    lead = sorted[0],
    tie = sorted.filter((k) => p.scores[k] === p.scores[lead]),
    flat = p.scores[lead] - p.scores[sorted[7]] <= 3.125;
  const [focus, setFocus] = useState(lead),
    [done, setDone] = useState<number[]>([]),
    [copy, setCopy] = useState(0),
    [active, activate] = useState("profile");
  const nextStep = (k: Code) =>
    locale === "en"
      ? content[k].next[0].toUpperCase() + content[k].next.slice(1)
      : content[k].next;
  const name = (k: Code) => processCopy[k][i],
    desc = (k: Code) => processCopy[k][3 + i],
    read = (k: Code) => readings[k.toLowerCase() as keyof typeof readings][i],
    link = (k: string) => cognitivePath(locale, k);
  const titles = [
    t("Overview", "结果总览", "結果總覽"),
    t("All scores", "完整分数", "完整分數"),
    t("Function readings", "功能解读", "功能解讀"),
    t("Career matches", "职业匹配", "職涯探索"),
    t("Work and life", "工作与生活", "工作與生活"),
    t("Relationships", "人际关系", "人際關係"),
    t("Action plan", "行动计划", "行動計畫"),
    t("Method and evidence", "科学依据", "科學依據"),
    t("Explore with AI", "AI 继续探索", "AI 繼續探索"),
  ];
  const entry = "/" + locale + "/tests/jung-cognitive-functions-test";
  const state = flat
    ? t("Similar scores", "分布接近", "分數接近")
    : tie.length > 1
      ? t("Joint leaders", "最高分并列", "最高分並列")
      : p.scores[lead] - p.scores[sorted[1]] <= 3.125
        ? t("Close scores", "高分接近", "高分接近")
        : t("Single leader", "单一领先", "單一領先");
  const language = locale === "zh" ? "zh-CN" : locale,
    content = overview[language];
  const prompt = model?.ai ?? "";
  const rank = (k: Code) =>
    sorted.findIndex((x) => p.scores[x] === p.scores[k]) + 1;
  const context = (k: Code) =>
    flat
      ? t(
          "Browsing a flat profile",
          "平行浏览，不指定主导",
          "平行瀏覽，不指定主導",
        )
      : t("Rank ", "第 ", "第 ") +
        rank(k) +
        t("", " 名", " 名") +
        (sorted.filter((x) => p.scores[k] === p.scores[x]).length > 1
          ? t(" · tied", " · 并列", " · 並列")
          : p.scores[lead] - p.scores[k] <= 3.125
            ? t(" · leading group", " · 领先组", " · 領先組")
            : "");
  const absolute = (suffix: string) =>
    "https://fermatmind.com/" + locale + suffix;
  const current = anchors.slice(0, free ? 3 : 9);
  useEffect(() => {
    const visible = anchors.slice(0, free ? 3 : 9);
    const nodes = visible.map((a) => document.getElementById(prefix + a));
    const frame = embedded ? nodes[0]?.closest("[data-mobile]") : null;
    const update = () => {
      const top = (frame?.getBoundingClientRect().top ?? 0) + 128;
      let pos = 0;
      nodes.forEach((node, n) => {
        if (node && node.getBoundingClientRect().top <= top) pos = n;
      });
      const last = nodes[nodes.length - 1];
      if (last && last.getBoundingClientRect().bottom < window.innerHeight)
        pos = nodes.length - 1;
      activate(visible[pos]);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    frame?.addEventListener("scroll", update);
    return () => {
      window.removeEventListener("scroll", update);
      frame?.removeEventListener("scroll", update);
    };
  }, [embedded, free, prefix]);
  const nav = (
    <nav aria-label={t("Report chapters", "报告章节", "報告章節")}>
      {current.map((a, n) => (
        <a
          key={a}
          href={"#" + id(a)}
          aria-current={active === a ? "location" : undefined}
          onClick={() => activate(a)}
        >
          {titles[n]}
          <ArrowRight size={14} />
        </a>
      ))}
    </nav>
  );
  const Subheading = embedded ? "h3" : "h2";
  const title = (n: number) => (
    <div className={s.applicationHeader}>
      <span className={s.readingIndex}>0{n + 1}</span>
      <Subheading>{titles[n]}</Subheading>
    </div>
  );
  const moon = flat || tie.length > 1;
  const group = flat
    ? codes
    : sorted.filter((k) => p.scores[k] >= p.scores[sorted[free ? 1 : 2]]);
  const radar = () => (
    <svg
      viewBox="0 0 320 320"
      role="group"
      aria-label={codes.map((k) => k + " " + p.scores[k]).join(", ")}
      className={c.dial}
    >
      {[25, 50, 75, 100].map((r) => (
        <polygon
          key={r}
          points={codes.map((_, n) => point(n, r * 1.18).join(",")).join(" ")}
          fill="none"
          stroke="#73978b"
          strokeOpacity={0.55}
        />
      ))}
      {codes.map((k, n) => {
        const r = p.scores[k] * 1.18,
          [x, y] = point(n, 140);
        return (
          <g
            role="button"
            tabIndex={0}
            aria-label={k + " " + name(k) + " " + p.scores[k]}
            aria-pressed={focus === k}
            onFocus={() => setFocus(k)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setFocus(k);
              }
            }}
            key={k}
            onPointerEnter={() => setFocus(k)}
            onClick={() => setFocus(k)}
          >
            <path
              d={`M160 160 L${point(n - 0.46, r)} A${r} ${r} 0 0 1 ${point(n + 0.46, r)} Z`}
              fill={
                k === focus
                  ? "#edb563"
                  : [
                      "#66aeab",
                      "#81bdb6",
                      "#97b1db",
                      "#a697d0",
                      "#d28c89",
                      "#deab84",
                      "#97b584",
                      "#a7c9a9",
                    ][n]
              }
            />
            <circle
              cx={point(n, r)[0]}
              cy={point(n, r)[1]}
              r={focus === k ? 5 : 3}
              fill="#18483e"
              stroke="white"
              strokeWidth={1.5}
            />
            <circle cx={x} cy={y} r={18} fill="transparent" />
            <text
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={"#173c39"}
              fontWeight="bold"
            >
              {k}
            </text>
          </g>
        );
      })}
    </svg>
  );
  const ReportTitle = embedded ? "h3" : !sample ? "h2" : "h1";
  return (
    <article className={s.page + " " + c.report} data-report-mode={mode}>
      <div className={s.previewBar}>
        <p>
          {sample
            ? t(
                "Sample report · Fictional scores shared by all visitors",
                "示例报告 · 固定虚构分数，个人结果根据作答生成",
                "報告範例 · 固定虛構分數，個人結果依作答產生",
              )
            : free
              ? t("Free results", "免费基础结果", "免費基本結果")
              : t("Your complete report", "你的完整报告", "你的完整報告")}
        </p>
        <span>
          {t(
            "Eight functions · 64 items",
            "荣格八维 · 64 题",
            "榮格八維 · 64 題",
          )}
        </span>
      </div>
      <section className={s.hero} id={id("profile")}>
        <div className={s.heroHeader + " " + c.head}>
          <ReportTitle>
            {t(
              "Jungian cognitive functions report",
              "荣格八维认知功能报告",
              "榮格八維認知功能報告",
            )}
          </ReportTitle>
          {pdfAction ??
            (sample && !embedded ? (
              <a download href={`/reports/cognitive/${locale}.pdf`}>
                <Download size={16} />
                {t("Download PDF", "下载 PDF", "下載 PDF")}
              </a>
            ) : null)}
        </div>
        <div className={s.heroGrid + " " + c.cover}>
          <div className={s.portrait}>
            <p>{t("Your score pattern", "本次功能分布", "本次功能分布")}</p>
            <Subheading>{moon ? state : lead}</Subheading>
            <span>
              {flat
                ? t("All eight in view", "八项一起看", "八項一起看")
                : moon
                  ? tie.join(" · ")
                  : name(lead) + " · " + content[lead].start}
            </span>
            <Image
              unoptimized
              priority
              width={360}
              height={310}
              src={`/images/jung/functions/${flat ? "flat" : moon ? "tied" : lead}.svg`}
              alt={
                flat
                  ? t("Eight equal petals", "八片等大的花瓣", "八片等大的花瓣")
                  : moon
                    ? t("Overlapping circles", "两个相交的圆", "兩個交疊的圓")
                    : content[lead].alt
              }
            />
          </div>
          <div className={s.heroReading}>
            <p className={s.eyebrow}>
              {state} ·{" "}
              {(flat
                ? codes
                : sorted.filter((k) => p.scores[k] >= p.scores[sorted[2]])
              ).join(" / ")}
            </p>
            <h3>
              {moon
                ? t(
                    "Read these processes together",
                    "把几项放在一起读",
                    "把幾項放在一起看",
                  )
                : read(lead)[0]}
            </h3>
            <p>
              {moon
                ? t(
                    "Compare situations before picking a label. Equal totals can come from different answers.",
                    "同分可能来自不同回答。先对照情境，不指定唯一主导。",
                    "相同分數可能來自不同作答。先比對情境，不指定唯一主導。",
                  )
                : desc(lead)}
            </p>
            {!flat && (
              <div className={s.topScores + " " + c.scores}>
                {sorted
                  .filter((k) => p.scores[k] >= p.scores[sorted[2]])
                  .map((k) => (
                    <div key={k}>
                      <span>
                        {k} · {name(k)}
                      </span>
                      <strong>{p.scores[k]}</strong>
                    </div>
                  ))}
              </div>
            )}
            <a href={"#" + id("dimensions")} className={s.heroContinue}>
              {titles[1]} <ArrowDown size={17} />
            </a>
          </div>
        </div>
        <p className={s.resultState}>
          <strong>{state}</strong>　
          {t(
            "Scores reflect frequency, not skill. A difference of 3.125 points is one response step.",
            "分数反映使用频率，不能衡量能力。3.125 分对应一道题的一档差距。",
            "分數反映使用頻率，無法衡量能力。3.125 分相當於一題差一個選項。",
          )}
        </p>
        <div className={s.profileStory}>
          <div className={s.profileMotivation + " " + c.pair}>
            <p>
              {moon
                ? t(
                    "Look for differences between situations rather than a single winner.",
                    "逐个比较情境，看看同分背后的做法有何不同。",
                    "逐一比對情境，看看同分背後的做法有何不同。",
                  )
                : read(lead)[4]}
            </p>
            <p>
              {moon
                ? t(
                    "Choose one example for each process.",
                    "为每个过程各找一个例子。",
                    "替每個歷程各找一個例子。",
                  )
                : p.scores[sorted[1]] === p.scores[sorted[2]]
                  ? t(
                      "Compare the next group on the same task. Which step came first?",
                      "把第二名的同分项放回同一件事，看看哪一步先出现。",
                      "回想同一件事，並列第二的幾種做法哪個先出現？",
                    )
                  : t(
                      `If you started with ${lead}, what would ${sorted[1]} add? Try this next move. ${nextStep(sorted[1])}.`,
                      `从 ${lead} 出发，试着加上 ${sorted[1]} 这一步，${content[sorted[1]].next}。看看原先的判断有没有变化。`,
                      `先用 ${lead} 想一遍，再試試 ${sorted[1]} 的做法，${content[sorted[1]].next}。回頭看看原來的想法有沒有改變。`,
                    )}
            </p>
          </div>
          <h3 className={s.profileSubheading}>
            {t("Core tendencies", "核心特质", "核心特質")}
          </h3>
          <ul className={s.profileTraits}>
            {(moon
              ? [
                  t(
                    "What caught your attention?",
                    "最先留意什么？",
                    "最先注意什麼？",
                  ),
                  t(
                    "What did you compare?",
                    "你比较了什么？",
                    "你比較了什麼？",
                  ),
                  t("Who else was involved?", "谁参与了决定？", "誰參與決定？"),
                  t(
                    "What changed your mind?",
                    "什么让你改主意？",
                    "什麼讓你改變心意？",
                  ),
                ]
              : content[lead].signals
            ).map((v) => (
              <li key={v}>
                <Check size={18} />
                <span>{v}</span>
              </li>
            ))}
          </ul>
          <h3 className={s.profileSubheading}>
            {t(
              "Where this helps",
              "这份投入，可以带来什么",
              "這份投入能帶來什麼？",
            )}
          </h3>
          <div className={s.profileSignature}>
            <h4>{moon ? state : content[lead].title}</h4>
            <p>
              {moon
                ? t(
                    "Compare the steps in two recent decisions and mark what changed.",
                    "比较最近两次决定，标出哪一步随着情境变化了。",
                    "比較最近兩次決定，標出哪一步隨著情境改變。",
                  )
                : read(lead)[1]}
            </p>
          </div>
        </div>
        <div className={s.profileGrowth}>
          <p className={s.eyebrow}>
            {t("Growth direction", "成长方向", "成長方向")}
          </p>
          <h3>
            {moon
              ? t("Change the order once", "试着换个顺序", "試著換個順序")
              : content[lead].check}
          </h3>
          <p>
            {moon
              ? t(
                  "Check what happens when the same task starts differently.",
                  "同一件事换个起点，留意结果有什么不同。",
                  "同一件事換個起點，留意結果有何不同。",
                )
              : read(lead)[2]}
          </p>
          <div>
            <Leaf size={19} />
            <p>
              {moon
                ? t(
                    "Record two first steps.",
                    "记下两种不同的第一步。",
                    "記下兩種不同的第一步。",
                  )
                : read(lead)[3]}
            </p>
          </div>
        </div>
      </section>
      <details className={c.mobileNav}>
        <summary>
          {titles[Math.max(0, anchors.indexOf(active))]} ·{" "}
          {t("Contents", "目录", "目錄")}
        </summary>
        {nav}
      </details>
      <div className={s.reportGrid + " " + c.grid}>
        <div className={s.chapters}>
          <section id={id("dimensions")} className={s.section}>
            <div className={s.sectionHeading}>
              <div>
                <p className={s.eyebrow}>{titles[1]}</p>
                <Subheading>
                  {t(
                    "Your eight cognitive functions",
                    "你的八维认知功能分布",
                    "你的八維認知功能分布",
                  )}
                </Subheading>
              </div>
              <span>
                {t(
                  "Select a process to explore",
                  "悬停或点击维度查看解读",
                  "移動游標或點選功能查看解讀",
                )}
              </span>
            </div>
            <p className={s.lead}>
              {t(
                "The scale runs from 0 to 100 with a midpoint of 50. Two processes can both be frequent.",
                "每项 0–100 分，50 为量尺中点。高分项可以同时出现。先看排序，再点开两项比较。",
                "各項 0–100 分，50 為量尺中點。可以同時有幾項高分。先看排序，再點選兩項比較。",
              )}
            </p>
            <div className={s.scoreGrid}>
              {radar()}
              <div className={s.scoreList}>
                {sorted.map((k) => (
                  <button
                    type="button"
                    key={k}
                    className={s.scoreRow}
                    aria-pressed={focus === k}
                    onClick={() => setFocus(k)}
                    onFocus={() => setFocus(k)}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== "touch") setFocus(k);
                    }}
                  >
                    <span>
                      {flat ? "" : rank(k) + " "}
                      {k}
                    </span>
                    <div className={s.bar}>
                      <i style={{ width: p.scores[k] + "%" }} />
                    </div>
                    <b>{p.scores[k]}</b>
                  </button>
                ))}
              </div>
            </div>
            <div className={s.selectedReading} aria-live="polite">
              <strong>
                <a href={link(focus)}>
                  {focus} · {name(focus)}　{p.scores[focus]} →
                </a>
              </strong>
              <p>
                {context(focus)} · {desc(focus)} {content[focus].signals[1]}
              </p>
            </div>
            <h3>{t("Four pairs", "四对功能", "四對功能")}</h3>
            <p>
              {t(
                "Left minus right. Gaps up to 3.125 are close.",
                "用左侧减右侧，差距不超过 3.125 视为接近。",
                "左側減右側，差距在 3.125 以內視為接近。",
              )}
            </p>
            {["Ni Se", "Ne Si", "Ti Fe", "Te Fi"].map((pair) => {
              const [a, b] = pair.split(" ") as Code[];
              const gap = p.scores[a] - p.scores[b];
              return (
                <p key={pair}>
                  {a} / {b}　Δ {gap}　
                  {Math.abs(gap) <= 3.125
                    ? t("Close", "相近", "接近")
                    : gap > 0
                      ? a
                      : b}
                </p>
              );
            })}
            <h3>{t("Three balances", "三组平衡", "三組平衡")}</h3>
            {["N/S", "T/F", "I/E"].map((k) => (
              <p key={k}>
                {k}　{p.balance[k].left} / {p.balance[k].right}　Δ{" "}
                {p.balance[k].difference}{" "}
                {p.balance[k].close ? t("Close", "相近", "接近") : ""}
              </p>
            ))}
            <h3>{t("Reference stacks", "参考功能栈", "參考功能順序")}</h3>
            <p>
              {t(
                "Dominant → auxiliary → tertiary → inferior. Score rank can differ.",
                "主导 → 辅助 → 第三 → 劣势。实测排序可与理论位置不同。",
                "主導 → 輔助 → 第三 → 劣勢。分數排名跟理論位置可能不同。",
              )}
            </p>
            {p.candidates.map((v) => (
              <p key={v.type}>
                <a href={link(v.type)}>
                  {v.type}　{v.stack.join(" → ")} ↗
                </a>
              </p>
            ))}
            {!p.candidates.length && (
              <p>
                {t(
                  "No clear candidate",
                  "区分不足，暂不分型",
                  "差距不足，暫不分型",
                )}
              </p>
            )}
            {p.stability === "unstable" && (
              <p>
                {t(
                  "Close candidates. Compare several possibilities.",
                  "候选接近，请对照多种可能。",
                  "候選相近，請對照幾種可能。",
                )}
              </p>
            )}
            {model && (
              <p>
                {model.dimensions.limit}{" "}
                {t(
                  "Four letters summarize preferences. The model compares 16 possible orders with your independent frequencies.",
                  "四字母概括偏好。这里用八项自报频率对照 16 种参考顺序，结果可能与 MBTI 不同。",
                  "四個字母概括偏好。這裡將八項自評頻率和 16 種參考順序比對，結果可能與 MBTI 不同。",
                )}
              </p>
            )}
          </section>
          <section className={s.section} id={id("reading")}>
            <Subheading>{titles[2]}</Subheading>
            <div className={s.readingCards}>
              {group.map((k) => (
                <article className={s.archetypeCard} key={k}>
                  <header className={s.archetypeHeader}>
                    <div>
                      <span className={s.readingIndex}>
                        {flat
                          ? "·"
                          : "0" +
                            (sorted.findIndex(
                              (x) => p.scores[k] === p.scores[x],
                            ) +
                              1)}
                      </span>
                      <h3>
                        <a href={link(k)}>
                          {k} · {name(k)}
                        </a>
                      </h3>
                    </div>
                    <div className={s.readingScore}>
                      <strong>{p.scores[k]}</strong>
                      <span>0–100</span>
                    </div>
                  </header>
                  <div className={s.archetypeBody}>
                    <h4 className={s.archetypeRole}>
                      {model?.reading.cards[k]?.title ?? read(k)[0]}
                    </h4>
                    {!model && <p>{desc(k)}</p>}
                    {model?.reading.cards[k] && (
                      <Deep card={model.reading.cards[k]} locale={locale} />
                    )}
                  </div>
                </article>
              ))}
            </div>
            {free && (
              <div className={c.lab} data-workshop="free">
                <h3>
                  {t(
                    "A community class has few returning learners",
                    "社区课的学员很少回来，先查什么？",
                    "社區課程很少有人再來，先查什麼？",
                  )}
                </h3>
                <p>
                  {t(
                    "Compare the approaches in the same situation. Notice what you would do before anyone asked you to help.",
                    "把前面读到的做法放进同一个情境。没有人分派任务时，你会先做哪一步？",
                    "把剛讀過的做法放在同一個情境。沒有人分派工作時，你會先做哪一步？",
                  )}
                </p>
                {group.map((k) => (
                  <p key={k}>
                    <b>
                      {k} · {name(k)}
                    </b>
                    　{workshop.moves[k][i]}
                  </p>
                ))}
              </div>
            )}
            {model && <p className={s.lead}>{model.reading.shadow}</p>}
          </section>
          {model && (
            <>
              <section id={id("careers")} className={s.applicationSection}>
                {title(3)}
                <div className={s.applicationBody}>
                  <h3>
                    {t(
                      "Career tasks at a glance",
                      "职业匹配一览",
                      "職涯任務一覽",
                    )}
                  </h3>
                  <ul className={s.matchOverview}>
                    {model.careers.map((j) => (
                      <li key={j.slug}>
                        <a href={absolute("/career/jobs/" + j.slug)}>
                          <span>{j.name}</span>
                          <span className={s.matchBadge}>
                            {flat
                              ? t("Example", "探索示例", "探索範例")
                              : j.keys.slice(0, 2).join(" + ")}{" "}
                            <ArrowRight size={13} />
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p>
                    {flat
                      ? t(
                          "Try one task from two jobs. Which would you repeat? Similar scores leave the choice open.",
                          "从两个职业中各试一项任务，看看更愿意重复哪一项。分数接近时，职业仅供探索。",
                          "找兩份工作各試一項任務，看看比較想再做哪一項。分數接近時，職業範例只供探索。",
                        )
                      : t(
                          "Shared tags show where these tasks draw on your higher-scoring processes. Ask where the other processes come in. Compare skills, training and working conditions before judging fit.",
                          "“高分重合”列出任务标签和本次靠前功能的交集。“待核实”提醒你面谈时询问其他做法有没有用武之地。判断是否适合，还要考虑技能、培训和工作条件。",
                          "「高分重疊」列出任務標籤和本次分數靠前的功能有哪些相同之處。「待確認」提醒你面談時問問其他做法用在哪裡。評估適不適合，還要考慮技能、訓練和工作條件。",
                        )}
                  </p>
                  <a className={s.careerLibraryLink} href={absolute("/career")}>
                    {t("Explore the directory", "浏览职业库", "瀏覽職業庫")} →
                  </a>
                  <div className={s.careerMatches}>
                    {model.careers.map((j) => (
                      <article key={j.slug}>
                        <h4 className={s.careerMatchHeading}>{j.name}</h4>
                        <p>{j.task}</p>
                        <p>{j.why}</p>
                        {j.evidence && <p>{j.evidence}</p>}
                        <p className={s.careerCheck}>{j.trial}</p>
                        {j.interview && (
                          <div className={c.lab}>
                            <b>
                              {t(
                                "Ask someone doing this job",
                                "向从业者追问",
                                "問問實際從事這份工作的人",
                              )}
                            </b>
                            <p>{j.interview}</p>
                          </div>
                        )}
                        <a href={absolute("/career/jobs/" + j.slug)}>
                          {t("View occupation", "查看职业详情", "查看職業內容")}{" "}
                          →
                        </a>
                      </article>
                    ))}
                  </div>
                </div>
              </section>
              {[model.work, model.relationships].map((x, j) => (
                <section
                  key={j}
                  id={id(anchors[4 + j])}
                  className={s.applicationSection}
                >
                  {title(4 + j)}
                  <div className={s.applicationBody}>
                    <h3 className={s.workIntroTitle}>
                      {j ? <Heart /> : <BriefcaseBusiness />}
                      {x.title}
                    </h3>
                    <p>
                      {j
                        ? t(
                            "Compare what someone said with what you thought they meant.",
                            "把听到的话和自己理解的意思分开，给对方补充的机会。",
                            "把聽到的話跟自己的解讀分開，留機會讓對方補充。",
                          )
                        : t(
                            "Pick one recent shared task and retrace the decisions.",
                            "选一件最近共同完成的事，回看每次决定怎样影响下一位伙伴。",
                            "選一件最近一起完成的事，回想每個決定怎麼影響下一位夥伴。",
                          )}
                    </p>
                    {Object.entries(x.items).map(([h, text], n) => (
                      <div key={h} className={s.readingSection}>
                        <h4 className={s.workTopicHeading}>
                          {j ? (
                            <Heart size={16} />
                          ) : n < 2 || n >= 6 ? (
                            <BriefcaseBusiness size={16} />
                          ) : n < 4 ? (
                            <Gauge size={16} />
                          ) : (
                            <Wallet size={16} />
                          )}
                          {h}
                        </h4>
                        <p>{text}</p>
                      </div>
                    ))}
                    <div className={s.applicationLists}>
                      {[x.keep, x.grow].map((list, n) => (
                        <div key={n}>
                          <h4>
                            {n
                              ? t("Growth", "成长空间", "成長空間")
                              : t("Keep", "值得保留的部分", "值得保留的部分")}
                          </h4>
                          <ul className={s.readingTraits}>
                            {list.map((v) => (
                              <li key={v}>
                                {n ? (
                                  <ArrowRight size={15} />
                                ) : (
                                  <Check size={15} />
                                )}
                                <span>{v}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    {!j && (
                      <a
                        className={s.applicationCareerLink}
                        href={absolute("/career")}
                      >
                        {t(
                          "Explore work settings",
                          "继续了解真实工作环境",
                          "繼續認識實際工作環境",
                        )}{" "}
                        →
                      </a>
                    )}
                  </div>
                </section>
              ))}
              <section id={id("actions")} className={s.section}>
                <Subheading>{titles[6]}</Subheading>
                <p className={s.lead}>
                  {t(
                    "Choose one recurring situation. Check each step after trying it.",
                    "选一个会反复遇到的情境。每做完一步，就勾选并记下结果。",
                    "找一個常碰到的情境。每做完一步就勾選並記下結果。",
                  )}
                </p>
                <div className={s.actionList}>
                  {model.actions.map(([period, heading, step, check], n) => (
                    <label
                      key={period}
                      className={done.includes(n) ? s.completed : ""}
                    >
                      <input
                        type="checkbox"
                        checked={done.includes(n)}
                        onChange={() =>
                          setDone((v) =>
                            v.includes(n)
                              ? v.filter((x) => x !== n)
                              : [...v, n],
                          )
                        }
                      />
                      <div>
                        <span>{period}</span>
                        <h3>{heading}</h3>
                        <p>
                          {step} {check}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
                <p className={s.completion} aria-live="polite">
                  {t("Completed", "已完成", "已完成")} {done.length} / 5
                </p>
              </section>
              <section id={id("method")} className={s.section}>
                <Subheading>{titles[7]}</Subheading>
                <div className={s.scienceCopy}>
                  {Object.entries(model.method).map(([h, v]) => (
                    <div key={h}>
                      <h3>{h}</h3>
                      <p>{v}</p>
                    </div>
                  ))}
                </div>
                <div className={s.sources}>
                  <a
                    href="https://www.myersbriggs.org/unique-features-of-myers-briggs/type-dynamics-processes/"
                    referrerPolicy="no-referrer"
                  >
                    {t(
                      "Type dynamics",
                      "功能顺序的理论说明",
                      "功能順序的理論說明",
                    )}{" "}
                    ↗
                  </a>
                  <a href={entry}>
                    {t("Test guide", "题本说明", "測驗說明")} →
                  </a>
                  <a href={absolute("/science")}>
                    {t("FermatMind methods", "费马测评方法", "費馬測驗方法")} →
                  </a>
                </div>
              </section>
              <section id={id("ai")} className={s.aiSection}>
                <div className={s.aiLayout}>
                  <Image
                    src="/images/jung/archetypes/shared-reflection.webp"
                    width={960}
                    height={640}
                    alt=""
                    className={s.aiIllustration}
                  />
                  <div>
                    <Subheading>
                      {t(
                        "Explore a real decision with AI",
                        "带着具体决定，和 AI 探索八维",
                        "帶著實際決定，和 AI 探索八維",
                      )}
                    </Subheading>
                    <p>
                      {t(
                        "Copy only what you want to share. Nothing is sent automatically.",
                        "只复制愿意分享的信息。此处不会自动发送结果。",
                        "只複製願意分享的資訊。這裡不會自動傳送結果。",
                      )}
                    </p>
                    <pre className={s.visiblePrompt}>{prompt}</pre>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(prompt);
                          setCopy(1);
                        } catch {
                          setCopy(-1);
                        }
                      }}
                    >
                      <Copy size={16} />
                      {t("Copy prompt", "复制提示词", "複製提示詞")}
                    </button>
                    <span role="status">
                      {copy === 1
                        ? t("Copied", "已复制", "已複製")
                        : copy === -1
                          ? t(
                              "Select the text to copy manually",
                              "请手动选中文字复制",
                              "請手動選取文字複製",
                            )
                          : ""}
                    </span>
                  </div>
                </div>
              </section>
            </>
          )}
          <a href={entry}>
            {t(
              "Explore all functions or take the test",
              "查看全部功能或开始测试",
              "查看所有功能或開始測驗",
            )}{" "}
            →
          </a>
        </div>
        <aside className={s.sidebar}>
          <div className={s.sideInner}>
            <div className={s.sideInsight}>
              <p>
                {focus} · {name(focus)}
              </p>
              <strong>{p.scores[focus]}</strong>
              <p>
                {t("Score · 0–100", "本次维度分 · 0–100", "本次分數 · 0–100")}
              </p>
              <p className={s.sideScoreContext}>{context(focus)}</p>
              <h3>{content[focus].check}</h3>
              <p>
                {t(
                  "Recall the last time you tried this step.",
                  "回想上一次用到这个做法的场景。",
                  "回想上次用到這個做法的情境。",
                )}{" "}
                {nextStep(focus)}
                {t(
                  ". What changed?",
                  "。后来发生了什么？",
                  "。後來有什麼改變？",
                )}
              </p>
            </div>
            {nav}
          </div>
        </aside>
      </div>
    </article>
  );
}

function Deep({
  card: x,
  locale,
}: {
  card: ReportDocument["reading"]["cards"][string];
  locale: DisplayLocale;
}) {
  const t = pick(locale);
  return (
    <>
      <p className={s.readingText}>
        {x.role} {x.benefit}
      </p>
      <p className={s.readingMotive}>
        <b>{t("Core focus", "核心关注", "核心關注")}</b> · {x.start}
      </p>
      <div className={s.readingSection}>
        <h4>
          {t(
            "What might feel familiar",
            "可能让你有共鸣的地方",
            "可能讓你有共鳴的地方",
          )}
        </h4>
        <ul className={s.readingTraits}>
          {x.signals.map((v) => (
            <li key={v}>
              <Check size={16} />
              <span>{v}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={s.readingSection}>
        <h4>{t("In practice", "这种过程怎样表现", "這個歷程如何出現")}</h4>
        <p>{x.scene}</p>
        <p>
          {x.risk} {x.check}
        </p>
      </div>
      {x.pressureCase && (
        <div className={c.lab}>
          <h4>
            {t(
              "A pressure pattern to check",
              "压力下可能出现的变化",
              "壓力下可能出現的變化",
            )}
          </h4>
          <p>{x.pressureCase}</p>
        </div>
      )}
      <div className={s.readingSection}>
        <h4>{t("Growth direction", "成长方向", "成長方向")}</h4>
        <ul className={s.readingTraits}>
          {x.practice.map((v) => (
            <li key={v}>
              <ArrowRight size={16} />
              <span>{v}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
