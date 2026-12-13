import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import type { ChapterHeading, FlagshipPrimaryCta, Thirteen } from "@/content/tests/flagship/schema";
import { enneagramLanding } from "@/content/tests/flagship/enneagram-personality-test-nine-types";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { defineFlagshipLanding } from "./FlagshipLandingShell";
import { FlagshipFirstQuestionCard } from "./FlagshipFirstQuestionCard";
import { EnneagramScoring } from "./sections/EnneagramScoring";
import { EnneagramApplication } from "./sections/EnneagramApplication";
import { EnneagramTakingFlow } from "./sections/EnneagramTakingFlow";
import { EnneagramAccuracy, EnneagramResearch } from "./sections/EnneagramEvidence";
import { EnneagramContexts } from "./sections/EnneagramContexts";
import { EnneagramStories } from "./sections/EnneagramStories";
import { EnneagramProfiles } from "./sections/EnneagramProfiles";
import { EnneagramTheory } from "./sections/EnneagramTheory";
import { HistoryTimeline } from "./sections/FlagshipHistory";
import { ProfileVisual } from "./sections/ProfileVisuals";
import { StructuredChapter } from "./sections/StructuredChapter";
import { EnneagramFirstAnswer, ProfileHighlights } from "./EnneagramInteraction";
import { FlagshipPrimaryLink } from "./FlagshipHero";
import { Plot, RadarOutline } from "./sections/EditorialSvg";
import styles from "../holland-flagship.module.css";
import visuals from "./sections/profile-visuals.module.css";
import local from "../career94-rebuild.module.css";

export const EnneagramFlagshipLanding = defineFlagshipLanding(function configure({
  primaryCta,
  locale = "zh",
}: {
  locale?: DisplayLocale;
  primaryCta: FlagshipPrimaryCta;
}) {
  const t = wording(locale);
  const copy = enneagramLanding[locale];
  // Keep shared layout and SVG styles on the server side of the interactive controls.
  const cases = copy.chapters[4].blocks[0].cases.map((item, index) => {
    return {
      title: index === 0 ? t("两项咬紧", "兩項接近", "Close pair") : item.title,
      source: item.source,
      panel: <MotivationPreview locale={locale} source={item.source} scores={item.scores} index={index} />,
    };
  });
  const groups: Record<number, string> = {
    0: t("看懂价值与九型", "認識九型", "The test and the types"), 3: t("懂结构与防误判", "解讀測驗結果", "Reading your profile"), 6: t("看算法与真实应用", "計分與日常應用", "Scoring and everyday use"), 10: t("核证据与答疑惑", "研究與常見問題", "Evidence and FAQs"),
  };
  const chapters = copy.chapters.map((ch, i) => ({
    id: ch.id,
    group: groups[i],
    title: ch.title,
    question: ch.label,
    number: String(i + 1).padStart(2, "0"),
    tone: ch.variant === "start" ? "dark" : "tone" in ch ? ch.tone : undefined,
  })) as unknown as Thirteen<ChapterHeading>;
  return {
    root: "div",
    locale: copy.locale,
    headContent: <link rel="preload" as="image" href="/brand/mark-20261013.png" />,
    brand: locale === "en" ? "Enneagram" : "九型人格",
    className: local.landing + " " + visuals.guide,
    attributes: { "data-profile-landing": "enneagram" },
    hero: copy.hero,
    primaryCta,
    heroPreview: <ProfileHighlights locale={locale} cases={cases} className={visuals.skyline} />,
    firstQuestion: primaryCta.href ? (
      <FlagshipFirstQuestionCard
        interaction={EnneagramFirstAnswer}
        handoff={{
          cta: primaryCta,
          locale,
          className: styles.practice,
          resumeLink: (
            <FlagshipPrimaryLink
              cta={{
                ...primaryCta,
                label:
                  locale === "en"
                    ? "Continue your Enneagram test"
                    : locale === "zh-TW"
                      ? "繼續上次的九型人格測驗"
                      : "继续上次的九型人格测试",
                testId: "enneagram-resume",
              }}
            />
          ),
        }}
      />
    ) : undefined,
    toc: locale === "en" ? "On this page" : locale === "zh-TW" ? "本頁目錄" : "本页目录",
    sections: locale === "en" ? "chapters" : "章",
    chapters,
    renderChapters: (closing) =>
      Object.fromEntries(
        copy.chapters.map((chapter) => [
          chapter.id,
          <>
            {chapter.variant === "profilePreview" ? <ValueChapter locale={locale} /> :
              chapter.variant === "allocation" ? <HistoryChapter locale={locale} /> :
              chapter.variant === "relationshipMap" ? <EnneagramTheory locale={locale} /> :
              chapter.variant === "profileCases" ? <EnneagramProfiles locale={locale} /> :
              chapter.variant === "portraits" ? <EnneagramStories locale={locale} /> :
              chapter.variant === "signedWeights" ? <EnneagramScoring locale={locale} /> :
              chapter.variant === "contextComparison" ? <EnneagramContexts locale={locale} /> :
              chapter.id === "enneagram-application" ? <EnneagramApplication locale={locale} /> :
              chapter.variant === "start" ? <EnneagramTakingFlow locale={locale} primaryCta={primaryCta} /> :
              chapter.variant === "rawGapBands" ? <EnneagramAccuracy locale={locale} /> :
              chapter.variant === "evidenceScope" ? <EnneagramResearch locale={locale} /> :
              <StructuredChapter chapter={chapter} copy={copy} primaryCta={primaryCta}
              renderProfile={(block) => <ProfileVisual block={block} locale={locale} />} />}
            {chapter.variant === "faq" && closing}
          </>,
        ]),
      ),
    faq: copy.faq,
    faqAnchorPrefix: "enneagram-faq",
    closing: copy.closing,
    closingCtaTestId: "enneagram-start-closing",
  };
});

function MotivationPreview({ scores, index, source, locale }: { locale: DisplayLocale;
  scores: readonly number[]; index: number; source: string;
}) {
  const t = wording(locale);
  const motivationNames = enneagramLanding[locale].chapters[0].blocks[0].names;

  const readings = [
    {
      title: t("领先候选 · 5 号 / 1 号", "前兩名 · 五號與一號", "Top pair · 5 & 1"), metric: t("前二差值", "前二差值", "Gap"),
      rows: [
        [t("5 号·理解（观察型）", "5 號·理解（理智型）", "5 · Insight"), t("怕精力被掏空 → 先退回角落理清逻辑", "擔心心力不夠，想先自己理清思緒。", "A need to conserve energy may lead you to step back and think.")],
        [t("1 号·改进（完美型）", "1 號·改進（完美型）", "1 · Standards"), t("怕违背准则 → 盯着细节非改对不可", "怕違背原則，看到小錯就想修正。", "A mistake can feel hard to leave alone, even when nobody else sees it.")],
      ],
    },
    {
      title: t("单项主峰 · 2 号", "單項主峰 · 2 號", "Clear lead · 2"), metric: t("领先次高", "領先次高", "Lead"),
      rows: [
        [t("2 号·支持（助人型）", "2 號·支持（助人型）", "2 · Care"), t("怕被冷落或不被需要 → 透支时仍顺手接过别人的难处", "怕別人不再需要自己，明明很累還是會接手。", "Wanting to feel needed can make you say yes when you’re exhausted.")],
        [t("防误判自查", "防誤判自查", "A quick check"), t("卸下照顾角色独自休假一周，还会下意识操心谁需要帮忙吗？", "卸下照顧角色獨自休假一週，還會下意識操心誰需要幫忙嗎？", "A week off, with no one relying on you. Are you still looking for ways to help?")],
      ],
    },
    {
      title: t("九项分布区间", "九項分佈區間", "All nine scores"), metric: t("全项极差", "全項極差", "Range"),
      rows: [
        [t("为何全高于 50？", "為何全高於 50？", "All above 50?"), t("可能对多种合理表述都偏“同意”，也可能混用了职场和私下两套标准。", "可能對多種合理表述都偏「同意」，也可能混用了職場和私下兩套標準。", "You may agree readily or have pictured different roles at work and home.")],
        [t("反向破局法", "換個角度想", "Try this"), t("先遮住分数，挑出最让你心里发紧、最想反驳的 2 种动机。", "先遮住分數，挑出最讓你心裡發緊、最想反駁的 2 種動機。", "Hide the scores. Which two descriptions do you most want to argue with?")],
      ],
    },
  ];

  const { title, metric, rows } = readings[index];
  const [first, second] = [...scores].sort((a, b) => b - a);
  const track = locale === "en" ? 103 : 130;
  const low = Math.min(...scores);
  const gap = index === 2 ? first - low : first - second;
  const lead = [5, 2, 0][index];
  const rounded = (value: number) => Math.round(value * 10) / 10;
  return (
    <>
      <header>
        <div>
          {title}
          <strong>
            {index === 2 ? `${low} — ${first}` : <b>{rounded(first)}</b>}
            {index === 0 && <><i> / </i><em>{rounded(second)}</em></>}
          </strong>
        </div>
        <div>
          {metric}
          <strong><em>{index === 0 ? gap.toFixed(2) : index === 1 ? `+${gap}` : gap}</em>{t(" 分", " 分", "")}</strong>
        </div>
        <span>{source}</span>
      </header>
      <Plot width={370} height={locale === "zh" ? 218 : 264} label={`${t("50 中立线，","50 中立線，","Midpoint 50. ")}${scores.map((v, i) => `${i + 1}${t(" 号"," 型"," ")}${motivationNames[i]} ${v}`).join(locale === "en" ? ", " : "、")}`}>
        <text x="190" y={locale === "zh" ? 13 : 20} textAnchor="middle">{t("50 中立线", "50 中立線", "Midpoint 50")}</text>
        <path d={locale === "zh" ? "M190 19V199" : "M190 27V237"} stroke="currentColor" strokeOpacity=".55" strokeDasharray="2 3" />
        {scores.map((value, i) => {
          const n = i + 1;
          const amber = index === 0 && n === 1;
          const focus = n === lead || amber;
          const opacity = focus ? 1 : index === 2 ? .85 : index === 0 && n === 9 ? .7 : .36;
          // Both marks share a signed displacement along the same track for all nine types.
          const scale = (value - 50) / 50;
          return (
            <g key={n} transform={`translate(190 ${locale === "zh" ? 29 + i * 20 : 41 + i * 23})`}
              color={n === lead ? "#5FD3A2" : amber ? "#E8A85A" : "#e1f4eb"}
              fontWeight={focus ? 700 : 500}>
              <text x="-189" y="5">{n} {motivationNames[i]}</text>
              <path d={`M-${track} 0H${track}`} stroke="white" strokeOpacity=".16" />
              <g opacity={opacity}>
                <path d={`M0 0H${track}`} stroke="currentColor" strokeWidth="4.5" strokeLinecap="round"
                  style={{ transform: `scaleX(${scale})` }} />
                <circle r="4.5" fill="currentColor" stroke="#1b3a32" strokeWidth="1.5"
                  style={{ transform: `translateX(${track * scale}px)` }} />
              </g>
              <text x="179" y="5" textAnchor="end">{rounded(value).toFixed(1)}</text>
            </g>
          );
        })}
        {[0, 25, 50, 75, 100].map(tick => (
          <text key={tick} x={190 - track + tick * track / 50} y={locale === "zh" ? 214 : 255} textAnchor="middle">{tick}</text>
        ))}
      </Plot>
      <article>
        {rows.map(([name, text], i) => (
          <dl key={name}>
            <dt data-tone={i === (index === 2 ? 1 : 0) ? "forest" : "amber"}>{name}</dt>
            <dd>{text}</dd>
          </dl>
        ))}
      </article>
      <footer>
        <span>{t("0–100 独立强度分 · 非占比或百分位", "0–100 分 · 非占比或百分位", "0–100 · No percentiles")}</span>
        <a href="#profiles">{t("看分布拆解 ↓", "看分數分布 ↓", "See profile guide ↓")}</a>
      </footer>
    </>
  );
}

function HistoryChapter({ locale }: { locale: DisplayLocale }) {
  const chapter = enneagramLanding[locale].chapters[1];
  return (
    <>
      {chapter.aliases.map(id => <span key={id} id={id} className="absolute" />)}
      <HistoryTimeline allocation={chapter.blocks[0]} history={chapter.blocks[0].history} lead={chapter.lead} locale={locale} />
    </>
  );
}

function ValueChapter({ locale }: { locale: DisplayLocale }) {
  const t = wording(locale);
  const chapter = enneagramLanding[locale].chapters[0];
  const [sample, benefits] = chapter.blocks;
  const points = sample.scores.map((value, i) => ({
    axis: String(i + 1), value,
    tone: i === 4 || i === 0 ? "amber" as const : "mist" as const,
  }));
  const leaders = [...points].sort((a, b) => b.value - a.value).slice(0, 3);
  return (
    <div className={local.chapter}>
      {chapter.aliases.map(id => <span key={id} id={id} className="absolute" />)}
      <div className={visuals.valueSplit}>
        <div className={visuals.benefits}>
          <p>{chapter.lead}</p>
          <p>{benefits.caption}</p>
          <ol>
            {benefits.items.map(item => (
              <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>
            ))}
          </ol>
        </div>
        <figure className={visuals.valueRadar} data-flagship-chart="multi-axis">
          <h3>{t("同一个人的九项动机轮廓", "同一個人的九項動機輪廓", "One person’s nine scores")}</h3>
          <RadarOutline points={points} />
          <ol className="sr-only">
            {points.map(({ axis, value }, i) => (
              <li key={axis}>{axis}{t(" 号", " 號", " ")}{sample.names[i]} <b>{value.toFixed(2)}</b></li>
            ))}
          </ol>
          <div>
            <strong>{t("免注册免费 · 九项独立分数、轮廓与领先候选", "免註冊免費查看 · 九項分數、輪廓與候選類型", "Free without signing up · Nine scores, a profile and leading types")}</strong>
            <p>{t("沿九条轴看分布。琥珀色两点离中心几乎一样远，提醒你同时保留两种解释。", "沿九條軸看分佈。琥珀色兩點離中心幾乎一樣遠，提醒你同時保留兩種解釋。", "Follow the nine axes. The two amber points sit almost equally far from the center. Keep both explanations in mind.")}</p>
            <ul>{leaders.map(({ axis, value }) => (
              <li key={axis}>{axis}{t(" 号 ", " 號 ", " ")}<b>{value.toFixed(2)}</b></li>
            ))}</ul>
          </div>
          <div>
            <strong>{t("可选按次购买 · 完整报告，无需订阅", "完整報告可單次選購，不需訂閱", "Optional full report · One payment, no subscription")}</strong>
            <p>{t("比较前三项的关键差异，结合关系、工作和压力情境做反思练习。本题本不测量本能亚型或健康层级。", "比較前三項的差異，透過感情、工作與壓力情境練習自我觀察。這份問卷不測量本能亞型或健康層級。", "Compare your top three in relationships, at work and under stress, with exercises. This form doesn’t measure instinctual subtypes or levels of development.")}</p>
          </div>
          <figcaption>{t("固定公开样张 · 0–100 独立强度分（50 为中立基线，非占比或百分位）", "固定公開範例 · 0–100 獨立強度分（50 為中立基線，非佔比或百分位）", "Fixed sample · Each scale runs from 0 to 100. The midpoint is 50. Scores are neither percentages nor percentiles.")}</figcaption>
        </figure>
      </div>

    </div>
  );
}
