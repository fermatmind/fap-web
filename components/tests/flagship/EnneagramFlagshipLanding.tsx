import {EnneagramReasons} from "../master/EnneagramReasons";
import { EnneagramChoiceEn, EnneagramChoiceTw } from "../master/EnneagramChoice";
import enEntry from "@/content/tests/iq-master/opening.en.json";
import twEntry from "@/content/tests/iq-master/opening.zh-TW.json";
import openingStyle from "../master/opening.module.css";
import enNavigation from "@/content/tests/iq-master/enneagram-nav.en.json";
import twNavigation from "@/content/tests/iq-master/enneagram-nav.zh-TW.json";
import { MotivationPair } from "../master/MotivationPair";
import dimensions from "../master/dimensions.module.css";
import opening from "@/content/tests/iq-master/opening.zh.json";
import { Value } from "../master/Opening";
import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import type { ChapterHeading, FlagshipPrimaryCta, Thirteen } from "@/content/tests/flagship/schema";
import { enneagramLanding } from "@/content/tests/flagship/enneagram-personality-test-nine-types";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { defineFlagshipLanding } from "./FlagshipLandingShell";
import { FlagshipFirstQuestionCard } from "./FlagshipFirstQuestionCard";
import { EnneagramScoring } from "./sections/EnneagramScoring";
import { EnneagramApplication } from "./sections/EnneagramApplication";
import { EnneagramTakingFlow } from "./sections/EnneagramTakingFlow";
import { EnneagramTwDecision, EnneagramEnDecision } from "../master/EnneagramDecision";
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
  const valueEntry = locale==="en" ? enEntry.enneagram : twEntry.enneagram;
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
    localized: locale!=="zh" ? {
      labels:locale==="en" ? enNavigation : twNavigation,
      finish:locale==="en"?{
        intro:"Motivation scores, possible types and wings",links:[
          ["Compare the nine motivations","#trio-exploration"],["Preview the Enneagram report","/en/reports/samples/enneagram"],
          ["Review the two studies","#enneagram-science"],["See how each score is calculated","#trio-method"],
          ["Compare three score patterns","#profiles"],["Explore wings and core types","#enneagram-model"],
          ["Compare three personality tests","#reading-choice"],["See why scores can change","#contexts"]
        ]
      }:{
        intro:"動機分數、候選類型與側翼",links:[
          ["比較九種動機","#trio-exploration"],["預覽九型人格報告","/zh-TW/reports/samples/enneagram"],
          ["查看兩項研究","#enneagram-science"],["了解各項分數怎麼算","#trio-method"],
          ["對照三種分數分布","#profiles"],["了解側翼與核心型的關係","#enneagram-model"],
          ["比較三種人格測驗","#reading-choice"],["了解重測差異","#contexts"]
        ]
      },
      sections:body=>({
        profiles:{title:copy.chapters[4].title,question:copy.chapters[4].label,lead:locale==="en"?"After 105 questions, your free results show all nine motivation scores, the leading candidate and any close contenders. Compare the top two scores, then check the spread across all nine on the same 0–100 scale. Start with the public sample report and try the two illustrative profiles.":"答完 105 題，免費報告會列出九項動機分數、標出領先的候選類型，並提醒你留意分數接近的項目。先看公開報告範例，再切換兩組教學示例，對照同一個 0～100 分的量尺，看看九項分數相差多少。",body:body.profiles},
        "why-choose":{title:copy.chapters[10].title,question:copy.chapters[10].label,lead:copy.chapters[10].lead,body:body["why-choose"]},
        "choose-version":locale==="en" ? {title:"How do I take the Enneagram test?",question:"From your first answer to your report",lead:"Allow about 12 minutes for 105 statements. You don’t need an account or email address. Think about your typical reactions over the past six to twelve months.",body:body["choose-version"]} : {title:"九型人格測驗怎麼做？",question:"從作答到九項動機報告",lead:"費馬九型人格測驗共 105 題，約需 12 分鐘，免註冊，也不用填電子信箱。回想過去半年到一年的經驗，依平常的反應作答。",body:body["choose-version"]},
        "trio-method":{
          title:locale==="en" ? "How are the nine Enneagram scores calculated?" : "九型人格測驗的九項分數怎麼算？",question:locale==="en" ? "Can a higher total rank lower?" : "累計分數較高，為什麼排名反而在後面？",
          lead:locale==="en" ? "FermatMind weights your answers to 105 questions. Each type draws on a different mix of questions and weights. To compare the nine motivations, the test converts each weighted total to a common scale called raw intensity." : "費馬九型人格測驗將 105 題的回答分別加權。各型採計的題目和權重不同，先把累計分數換算成原始強度，才能比較九種動機的相對高低。",
          body:body["trio-method"],
        },
        "trio-exploration":{
          title:copy.chapters[2].title,question:copy.chapters[2].label,
          body:body["trio-exploration"],className:dimensions.section,
        },
        "what-it-is":{title:copy.chapters[1].title,question:copy.chapters[1].label,body:body["what-it-is"],className:openingStyle.opening},
        "trio-results":{title:valueEntry.title,question:valueEntry.question,body:body["trio-results"],className:openingStyle.opening},
        ...(locale==="en" ? {
        "reading-choice":{
          title:"Should I take the Enneagram, Big Five or DISC test?",question:"Why do I keep double-checking?",tone:"warm",
          lead:"A teammate edits a proposal and you review the whole draft again. The Enneagram can help you explore what’s worrying you. The Big Five can show how consistently careful you are. If reviews keep sparking arguments in meetings, DISC can help you talk about how to share the work.",
          body:<EnneagramChoiceEn/>,
        },
        "enneagram-application":{title:copy.chapters[8].title,question:"What bothered you about that exchange?",lead:"Use your Enneagram results to revisit a recent disagreement. Name what worried you most, then imagine changing just one thing. What would put you at ease? What do you still need to ask the other person?",body:body["enneagram-application"]},
        "enneagram-model":{title:copy.chapters[3].title,question:"How are the nine types connected?",lead:"In Enneagram theory, your core type describes a recurring motive. The two types next to it are possible wings. The lines inside the circle suggest how your behavior might change under stress or as you grow. These are hypotheses you can check against experience.",body:body["enneagram-model"]},
        "reading-fermat":{
          title:"Why choose the FermatMind Enneagram test?",question:"One action, several possible motives",tone:"warm",
          lead:"Rate 105 statements to see all nine scores, your leading candidates and tips for comparing close results for free. No sign-up is required. Each scale has a neutral midpoint of 50. The scores don’t need to add up to 100. A one-time purchase adds exercises on relationships, work and stress.",
          body:<EnneagramReasons locale="en"/>,
        },
      } : {
        "reading-choice":{
          title:"九型人格、五大人格和 DISC 該怎麼選？",question:"同樣是反覆檢查，你想弄清楚什麼？",tone:"warm",
          lead:"同事臨時改了提案，你從頭到尾又檢查了一遍。想知道自己為什麼放不下心，可以先看九型人格。想了解自己平常做事有多仔細，可以看五大人格。若你常和同事為了檢查進度起爭執，可以用 DISC 討論分工。",
          body:<EnneagramChoiceTw/>,
        },
        "enneagram-application":{title:copy.chapters[8].title,question:"從一次摩擦看自己的顧慮",lead:"用九型人格測驗結果回想最近一次爭執。先找出當時最擔心的事，再試著改變一個條件。什麼變化讓你鬆了一口氣？哪些事還得開口問對方？",body:body["enneagram-application"]},
        "enneagram-model":{title:copy.chapters[3].title,question:"九個類型之間有什麼關聯？",lead:"九型人格理論用核心型描述反覆出現的動機，用圓周上相鄰的兩型討論側翼，再用內部連線探索壓力大或放鬆時可能出現的變化。從同一個編號出發，分別沿著圓周和內部連線走一遍，就能看出差別。",body:body["enneagram-model"]},
        "reading-fermat":{
          title:"為什麼選擇費馬九型人格測驗？",question:"同樣的行為，背後有哪些動機？",tone:"warm",
          lead:"答完 105 題，免註冊就能免費查看九項動機分數、候選類型和近分提示。各型獨立計分，以 50 分為中立點，九項加起來不必等於 100。單次選購的完整報告還會比較你在人際關係、工作和壓力下的反應。",
          body:<EnneagramReasons locale="zh-TW"/>,
        },
        }),
      }),
    }:undefined,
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
            {chapter.variant==="categoryGrid" ? <MotivationGuide locale={locale}/> :
              chapter.variant === "profilePreview" ? <ValueChapter locale={locale} /> :
              chapter.variant === "allocation" ? <HistoryChapter locale={locale} /> :
              chapter.variant === "relationshipMap" ? <EnneagramTheory locale={locale} /> :
              chapter.variant === "profileCases" ? <EnneagramProfiles locale={locale} /> :
              chapter.variant === "portraits" ? <EnneagramStories locale={locale} /> :
              chapter.variant === "signedWeights" ? <EnneagramScoring locale={locale} /> :
              chapter.variant === "contextComparison" ? <EnneagramContexts locale={locale} /> :
              chapter.id === "enneagram-application" ? <EnneagramApplication locale={locale} /> :
              chapter.variant === "start" ? <EnneagramTakingFlow locale={locale} primaryCta={primaryCta} /> :
              chapter.variant === "rawGapBands" ? <EnneagramAccuracy locale={locale} action={<FlagshipPrimaryLink cta={{...primaryCta, testId: "enneagram-accuracy-start"}}/>}/> :
              chapter.variant === "evidenceScope" && locale==="zh-TW" ? <EnneagramTwDecision/> :
              chapter.variant === "evidenceScope" && locale==="en" ? <EnneagramEnDecision/> :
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

function MotivationGuide({locale}:{locale:DisplayLocale}){
  const chapters=enneagramLanding[locale].chapters;
  const sample=chapters[0].blocks[0];
  const block=chapters[2].blocks[0];
  return <div className={dimensions.body}>
    {chapters[2].aliases.map(id=><span key={id} id={id} className="absolute"/>)}
    {locale!=="zh"?<p>{chapters[2].lead}</p>:<p>同事把一份急活推过来，你明明想拒绝，开口却是「我来吧」。你担心他觉得你冷漠，怕当面拒绝让气氛变僵，还是不愿让人觉得你做不来？九型人格分别用二号、九号和三号描述这三种顾虑。同一个人也可能同时在意几件事。</p>}
    <MotivationPair locale={locale} entries={block.items.map((item,i)=>({label:locale==="en"?"Type "+(i+1)+" · "+sample.names[i]:(i+1)+(locale==="zh"?" 号 · ":" 號 · ")+sample.names[i],
      score:sample.scores[i],drive:item.drive,question:item.question}))}/>
    <div><ProfileVisual block={block} locale={locale}/></div>
    {locale==="en"?<>
      <h3>Types 2 and 9 both say yes. What made you offer to help?</h3>
      <p><strong>Change one detail and notice your reaction.</strong> Your colleague finds someone else, and everyone understands why you’re busy. If you feel relieved, were you dreading the awkward moment of saying no? If you feel let down, did you want to know they still needed you?</p>
      <p>When <a href="#profiles">two scores are close</a>, look for a memory that fits each explanation and one that challenges it. Have you turned down a close friend? Have you spoken up to settle who should do what, even when it meant disagreeing? Keep those exceptions in mind as you compare <a href="#enneagram-model">a core type and a wing</a>.</p>
      <details><summary>Do types with more questions automatically score higher?</summary>
        <p>No. Each card counts the questions assigned primarily to that type. Under <a href="#trio-method">FermatMind’s scoring rules</a>, one answer can affect several scores. The cards appear in type number order. Your report shows how your scores rank.</p>
      </details>
    </>:locale==="zh-TW"?<>
      <h3>二號和九號都願意幫忙，怎麼分辨自己的動機？</h3>
      <p><strong>換個條件，看看自己的反應。</strong>如果同事已經找到幫手，大家也能體諒你，你會怎麼想？如果鬆了一口氣，回想剛才最怕的是不是開口拒絕時的尷尬。如果有些失落，想想這份失落跟「對方還需不需要我」有沒有關係。</p>
      <p>當<a href="#profiles">兩項分數很接近</a>時，替兩種解釋各找一個例子和一個反例。你曾經拒絕過很要好的朋友嗎？有沒有為了釐清分工，主動提出不同意見？對照這些經驗，再看看<a href="#enneagram-model">核心型和側翼有什麼不同</a>。</p>
      <details><summary>各型的題數不同，題目多就容易排在前面嗎？</summary>
        <p>卡片依型號排列，題數只計入主要歸給該型的題目。依照費馬的<a href="#trio-method">計分方式</a>，一道題的作答可能影響好幾型的分數。題數較多不代表排名一定較前面。</p>
      </details>
    </>:<>
    <h3>二号和九号都会帮忙，怎么分清自己的动机？</h3>
    <p><strong>试着改变一个条件，再看自己的反应。</strong>同事说已经找到帮手，大家也都很体谅你。如果你松了一口气，回想刚才是不是最怕开口拒绝的那一刻。如果你还有些失落，想想那份失落和「对方还需不需要我」有没有关系。</p>
    <p>当<a href="#profiles">两项分数接近</a>时，各找一次符合的经历和一次反例。你有没有拒绝过关系很好的朋友？又有没有为了明确分工主动提出异议？把这些例外放在一起看，再了解<a href="#enneagram-model">核心型与侧翼的区别</a>。</p>
    <details><summary>每种类型对应的题数不同，题多就容易排在前面吗？</summary>
      <p>卡片上的题数按主归属统计。按费马的<a href="#trio-method">计分规则</a>，一道题可以影响多项，题数多的类型不会自动排在前面。卡片按编号排列，查分时要看自己的报告。</p>
    </details>
    </>}
  </div>;
}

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
  const chapter = enneagramLanding[locale].chapters[0];
  const [sample] = chapter.blocks;
  const points = sample.scores.map((value, i) => ({
    axis: String(i + 1), value,
    tone: i === 4 || i === 0 ? "amber" as const : "mist" as const,
  }));
  const leaders = [...points].sort((a, b) => b.value - a.value).slice(0, 3);
  const entry = locale === "zh" ? opening.enneagram : locale==="zh-TW" ? twEntry.enneagram : enEntry.enneagram;
  const gap = (leaders[0].value - leaders[1].value).toFixed(2);
  return <>
    {chapter.aliases.map(id => <span key={id} id={id} className="absolute" />)}
    <Value copy={entry}>
      <figure className={visuals.valueRadar + " " + visuals.scoreGap} data-flagship-chart="multi-axis">
        <figcaption>{entry.caption}<small>{entry.legend}</small></figcaption>
        <strong>{gap}{locale==="en" ? " points" : " 分"}</strong>
        <RadarOutline points={points} />
        <ol>
          {points.map(({axis, value, tone}, i) => (
            <li key={axis} data-tone={tone}>
              <span>{locale==="zh" ? axis+" 号" : locale==="en" ? axis : "第"+axis+"型"} · {sample.names[i]}</span><b>{value.toFixed(2)}</b>
            </li>
          ))}
        </ol>
        <p>{entry.note}</p>
      </figure>
    </Value>
  </>;
}
