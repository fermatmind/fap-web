import {BigFiveReasons} from "../master/BigFiveReasons";
import { BigFiveChoiceEn, BigFiveChoiceTw } from "../master/BigFiveChoice";
import dimensionStyle from "../master/dimensions.module.css";
import enEntry from "@/content/tests/iq-master/opening.en.json";
import twEntry from "@/content/tests/iq-master/opening.zh-TW.json";
import openingStyle from "../master/opening.module.css";
import enNavigation from "@/content/tests/iq-master/big5-nav.en.json";
import twNavigation from "@/content/tests/iq-master/big5-nav.zh-TW.json";
import {BigFiveAccuracy} from "../master/BigFiveAccuracy";
import {Journey,SampleLink} from "../master/Journey";
import { HistoryCases } from "../master/HistoryCases";
import {BigFiveScale} from "../master/BigFiveScale";
import { BigFiveDefinition } from "../master/BigFiveDefinition";
import opening from "@/content/tests/iq-master/opening.zh.json";
import { Value } from "../master/Opening";
import { LocalizedAssessmentSchema } from "../LocalizedAssessmentSchema";
import {getLocalizedLanding} from "@/lib/tests/localized-landings";
import {copy,type Big5Locale} from "@/content/tests/flagship/big5/copy";
import { Big5Outcomes } from "./Big5Evidence";
import { Big5Application } from "./Big5Application";
import { Big5ProfileCases } from "./Big5ProfileCases";
import { Big5Measurement } from "./Big5Measurement";
import Image from "next/image";
import type { ChapterHeading, FlagshipPrimaryCta, Thirteen } from "@/content/tests/flagship/schema";
import { editorialSlots, type Slot } from "@/content/tests/flagship/editorial";
import { editions } from "@/content/tests/flagship/big5";
import { validateFlagshipVariants, validatePortraits } from "@/lib/tests/flagshipValidation";
import Link from "next/link";

import { findHistoryPerson, historyPeople } from "@/lib/entertainment/global-history/people";
import { globalHistoryPortraitPath, globalHistoryResultPath } from "@/lib/entertainment/global-history/config";
import { defineFlagshipLanding } from "./FlagshipLandingShell";
import { FlagshipFirstQuestionCard } from "./FlagshipFirstQuestionCard";
import { FlagshipFaqSchema } from "./FlagshipFaqSection";
import { FlagshipPrimaryLink } from "./FlagshipHero";
import { Big5ProfilePreview } from "./Big5ProfilePreview";
import { Big5FirstAnswer } from "./Big5FirstAnswer";
import { EditorialSlot } from "./sections/EditorialSlot";
import { Big5Scoring } from "./Big5Scoring";
import { BigFiveTwDecision, BigFiveEnDecision } from "../master/BigFiveDecision";
import { Big5Retest } from "./Big5Retest";
import base from "../holland-flagship.module.css";
import s from "./big5.module.css";

function landingFor(locale: Big5Locale){
const words=copy[locale];
const { chapterMeta, faq, more, slots, socialExperiment, stories, toolLinks, measurementLeads, dimensionGuide, traits }=editions[locale];
const leads = [
  words.theBigFiveDescribesHow,
  measurementLeads[2],
  measurementLeads[3],
  measurementLeads[4],
  words.eachTraitSummarizesSixFacets,
  words.theSampleShowsHowSomeone,
  words.fermatmindGroupsYourAnswersInto,
  words.ifYouTakeTheTest,
  words.whenAnotherTeamWantsRush,
  words.allowAboutMinutesForQuestions,
  words.onlineSelfReportCanHelp,
  words.onAverageHigherConscientiousnessIs,
  words.eightAnswersAboutTakingThe,
];
const big5Chapters = chapterMeta.map((meta,i) => {
  const slot = (i+1) as Slot;
  const block = slots[slot];
  return { ...meta, lead: leads[i], mode: editorialSlots[slot], blocks: block ? [block] : [] };
});
function Preview() {
  return <div id="scored-report-example" className={s.preview} role="group" aria-label={words.sampleBigFiveProfile}>
    <Big5ProfilePreview locale={locale} rows={slots[1].readings.map(({label,value})=>({label,value}))}
      cases={slots[5].cases.map(({baseline,facets})=>({baseline,facets}))}/>
  </div>;
}

function ReportValue() {
  const { readings } = slots[1];
  const work = slots[5].cases[1];
  const entry = locale === "zh" ? opening.big5 : locale === "en" ? enEntry.big5 : twEntry.big5;
  const rows = (items: readonly {label: string; value: number}[]) => (
    <dl>{items.map(({label, value}) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd><span aria-hidden="true"><i style={{width: value + "%"}} /></span><b>{value}</b></dd>
      </div>
    ))}</dl>
  );
  return <Value copy={entry}>
    <figure className={s.traitGuide}>
      <figcaption>{entry.caption}<small>{entry.source}</small></figcaption>
      <h3>{entry.traits}</h3>
      {rows(readings)}
      <h3>{entry.facets}</h3>
      {rows(work.facets)}
      <p>{entry.note}</p>
    </figure>
  </Value>;
}

function DimensionGuide() {
  const [order, , discipline] = slots[5].cases[1].facets;
  const { intro, examples, sample } = dimensionGuide;
  return <>
    {locale==="zh" ? <>
      <p>大五人格的五个维度各有一条刻度。费马报告用<a href="#big5-standardization">参考百分位</a>表示你在相应维度上的位置。0–30 标为偏低，31–69 标为中间，70–100 标为偏高。两端各有适合的场合。假如你正和同学筹备一场活动，看看哪些做法更像你。</p>
      <BigFiveScale points={slots[1].readings} bands={slots[11].bands}/>
    </> : locale==="zh-TW" ? <>
      <p>五大人格的每項特質都有自己的刻度。費馬報告用<a href="#big5-standardization">參考百分位</a>標示你在各項特質上的相對位置。0–30 為偏低，31–69 為中間，70–100 為偏高。兩端的做法各有適合的場合。想像你正和同學籌辦活動，看看哪種做法比較像你。</p>
      <BigFiveScale caption="公開報告範例 · 五項特質的參考百分位" points={slots[1].readings} bands={slots[11].bands}/>
    </> : <>
    <p>
      {intro.lead}<a href="#big5-standardization">{intro.bands}</a>{intro.explanation}
      <a href="#trio-insight">{intro.facets}</a>{intro.closing}
    </p>
    <BigFiveScale caption="Sample report · Percentile ranks for the five traits" points={slots[1].readings} bands={slots[11].bands}/>
    </>}
    <div className={s.dimensionGrid} data-dimension-guide="">
      {traits.map(([axis, name, english], index) => {
        const [question, contrast, check] = examples[axis];
        return <article key={axis}>
          <h3><span>{axis}</span><a href={slots[3].groups[index].href}>{name} ↗</a>{locale!=="en" && <small>{english}</small>}</h3>
          <strong>{question}</strong>
          <p>{contrast}</p>
          <footer>{check}</footer>
        </article>;
      })}
      <article>
        <h3><span aria-hidden="true">↳</span>{words.facetComparison}<small>{words.sampleReport}</small></h3>
        <strong>{sample[0]}</strong>
        <p>{words.inThisExample}{order.label}{words.at}{order.value}{locale==="en"?" and ":words.comma}{discipline.label}{words.at}{discipline.value}{words.period}{sample[1]}</p>
        <footer>{sample[2]}</footer>
      </article>
    </div>
    {locale==="zh" && <div>
      <h3>外向性在第 30 百分位，为什么还会主动主持讨论？</h3>
      <p><strong>提出主张和追求刺激是外向性的两个不同侧面。</strong>在<a href="#trio-insight">这份报告样张</a>中，主张表达为 {slots[5].cases[0].facets[1].value}，刺激寻求为 {slots[5].cases[0].facets[2].value}。筹备会上主动提出预算方案，团建时却想避开高空项目，这两种表现可以同时出现。</p>
      <p>回想上一次集体活动，分别记下你在哪些环节主动开口，什么时候想退到一旁。再<a href={more[3][0].href}>查阅全部 30 个侧面的解释</a>，看看能否找到比「我不够外向」更贴切的描述。</p>
    </div>}
    {locale==="zh-TW" && <div>
      <h3>外向性落在第 30 百分位，為什麼還會主動主持討論？</h3>
      <p><strong>自信主張和刺激追求是外向性的兩個不同面向。</strong>在<a href="#trio-insight">這份報告範例</a>中，自信主張的參考百分位是 {slots[5].cases[0].facets[1].value}，刺激追求則是 {slots[5].cases[0].facets[2].value}。同一個人可以在籌備會議上主動提出預算方案，到了社團出遊時，卻想跳過高空繩索活動。</p>
      <p>回想上次參加團體活動的經驗。哪些時候你會主動發言？什麼情況下你比較想在旁邊觀察？對照<a href={more[3][0].href}>30 個人格面向的說明</a>，試著把「我不夠外向」換成更貼近自己經驗的描述。</p>
    </div>}
    {locale==="en" && <div>
      <h3>Can someone at the {slots[5].cases[0].baseline.value}th percentile for extraversion still lead a meeting?</h3>
      <p><strong>Speaking up and seeking excitement are two different facets of extraversion.</strong> In the <a href="#trio-insight">sample report</a>, the same person ranks at the {slots[5].cases[0].facets[1].value}th percentile for assertiveness and the {slots[5].cases[0].facets[2].value}th for excitement seeking. They might be the first to propose a budget at a planning meeting and happily sit out the high ropes course at the group retreat.</p>
      <p>Think about the last group event you attended. When did you volunteer an idea? When did you prefer to watch? Look through <a href={more[3][0].href}>all 30 facets</a> for a description that says more about you than “I’m not very outgoing.”</p>
    </div>}
    <details className={s.dimensionDetails}>
      <summary><span>{words.compareHigherAndLowerScores}<small>{words.sixHighlightedExamplesIncludeE}</small></span></summary>
      <EditorialSlot chapters={big5Chapters} slot={3} plan={editorialSlots}/>
    </details>
  </>;
}

function Portraits({ lead }: { lead: string }) {
  validatePortraits(stories);
  const intro = <>
    <p>{lead}{words.mandelaAddressedACrowdIn}<a className={base.zhInlineLink} href="#trio-insight">{words.assertivenessAlt}</a>{words.neitherTellsUsHowMuch}</p>
    <p>{words.theseEightExamplesComeFrom}{historyPeople.length}{words.historicalFiguresOpenACard}</p>
  </>;
  const cards = (
    <ul className={base.zhRoleGrid}>{stories.map(({personId,shortName,sourceTitle,evidenceId,activity,interest}) => {
      const fullName = findHistoryPerson(personId)!.name[locale] ?? shortName;
      const id = "source-" + personId;
      return <li key={personId} data-flagship-portrait={personId} className={s.person}>
        <div className={base.zhRolePortrait}>
          <Image src={globalHistoryPortraitPath(personId)} alt="" width={108} height={108}/>
          <h3><button type="button" popoverTarget={id} aria-label={shortName+words.viewTheHistoricalSource}>{shortName}</button></h3>
        </div>
        <div className={base.zhRoleCardCopy}><strong>{words.observation}{interest}</strong><p>{activity}</p></div>
        <div popover="auto" id={id} className={s.source} aria-labelledby={id+"-name"}>
          <h3 id={id+"-name"}>{fullName}</h3><strong>{sourceTitle}</strong><p>{activity.split(words.period)[0]}{words.period}</p>
          <Link prefetch={false} href={globalHistoryResultPath(locale,personId)+"#"+evidenceId}>{words.readTheSourceRecord}</Link>
          <button type="button" popoverTarget={id} popoverTargetAction="hide">{words.close}</button>
        </div>
      </li>;
    })}</ul>
  );
  const practice = (
    <ol className={s.selfCheck}>
      <li><strong>{words.nameTheBehavior}</strong>{locale === "en" && " "}{words.lastTimeWeSplitThe}</li>
      <li><strong>{words.findAnException}</strong>{locale === "en" && " "}{words.whenElseCouldIHave}</li>
      <li><strong>{words.compareConditions}</strong>{locale === "en" && " "}{words.didTimeExperienceOrResponsibilities}</li>
    </ol>
  );
  if (locale === "zh") return <HistoryCases intro={intro} title={words.howDoesThisCompareWith} practice={practice} topics={[
    ["分清不同侧面","当众发言和享受聚会都与外向性有关，但你可能只喜欢其中一件事。",["对照侧面分数","#trio-insight"]],
    ["观察平时的习惯","你会像洛夫莱斯那样先把步骤列好，还是更擅长每天坚持完成一点？",["看尽责性的侧面","#trio-exploration"]],
    ["看懂分数差异","经常主动开口的人，在不同群体里可能显得健谈，也可能更安静。",["理解参照组","#big5-scoring"]],
    ["换一个场合","在朋友面前常讲故事，在陌生人面前却很少开口。换了环境，哪些习惯仍然在？",["了解重测差异","#big5-retest"]],
    ["把观察用在合作中","同伴遇到困难时，先听他讲完和主动帮忙，都可以表达关心。对方更需要哪种？",["练习处理分歧","#big5-action"]],
    ["检查自己的判断","日记能记下当时的感受。要判断这种反应是否经常出现，还需要哪些证据？",["了解自评的局限","#big5-standardization"]],
  ]}>{cards}</HistoryCases>;
  if (locale === "zh-TW") return <HistoryCases intro={intro} title={words.howDoesThisCompareWith} practice={practice} topics={[
    ["分辨不同面向","在眾人面前表達主張和享受聚會都跟外向性有關，你可能只喜歡其中一件事。",["對照不同面向的分數","#trio-insight"]],
    ["觀察平常的習慣","你會像洛夫萊斯一樣先列出步驟，還是比較擅長每天按進度完成一部分？",["認識盡責性的不同面向","#trio-exploration"]],
    ["讀懂分數差異","同樣常主動開口，跟一群人相比可能算健談，換個群體卻顯得安靜。分數是跟誰比的？",["了解參照群體","#big5-scoring"]],
    ["換個場合想想","跟朋友在一起時常說故事，遇到陌生人卻很少開口。換了場合，哪些習慣仍然一樣？",["了解重測差異","#big5-retest"]],
    ["把觀察用在合作上","同事遇到困難時，聽他說完和主動幫忙都能表達關心。他現在比較需要哪一種？",["練習處理意見分歧","#big5-action"]],
    ["檢查自己的判斷","日記可以記下當時的感受。想知道自己是否經常這樣反應，還需要哪些紀錄？",["了解自我評量的限制","#big5-standardization"]],
  ]}>{cards}</HistoryCases>;
  return <HistoryCases intro={intro} title={words.howDoesThisCompareWith} practice={practice} topics={[
    ["Distinguish facets","Speaking up in a group and enjoying a party both relate to Extraversion. You might enjoy only one of them.",["Compare facet scores","#trio-insight"]],
    ["Notice everyday habits","Do you map out the steps first, as Lovelace did? Or is your strength making steady progress each day?",["Explore facets of Conscientiousness","#trio-exploration"]],
    ["Check the comparison group","You might be one of the more talkative people in one group and one of the quieter ones in another, even if you speak up just as often.",["How reference groups work","#big5-scoring"]],
    ["Change the setting","You tell stories with friends but rarely speak up around strangers. Which habits stay the same across both settings?",["Understand retest differences","#big5-retest"]],
    ["Use what you notice at work","Listening to a colleague or offering practical help can both show concern. Which would they appreciate more right now?",["Work through a disagreement","#big5-action"]],
    ["Check your interpretation","A diary entry captures how you felt that day. What else would you need to know to tell whether you often respond that way?",["Understand the limits of self-reports","#big5-standardization"]],
  ]}>{cards}</HistoryCases>;
}

function TakingFlow({ cta }: { cta: FlagshipPrimaryCta }) {
  const { baseline, facets } = slots[5].cases[0];
  if(locale==="zh-TW")return <Journey label={words.threeStepsFromAnsweringTo} action={<FlagshipPrimaryLink cta={cta}/>} facts={["90 題","約 11 分鐘","免註冊"]}
    titles={["依平常的表現作答","從 90 題算出五項分數","對照整體特質和個別面向"]}
    paragraphs={[
      "回想近幾個月幾次類似的經驗。讀到和擔憂有關的句子時，除了考試前一晚，也想想平常上課或上班時的心情。",
      "系統會先將反向題的分數反轉，讓計分方向一致。每個面向有 3 題，先算出這 3 題的平均分數，再將同一項特質的 6 個面向取平均。",
      "挑一個讓你意外的分數，想想什麼時候會有例外。你可能不愛湊熱鬧，開會時卻會主動提出意見。想比較全部 30 個面向，可以單次購買完整報告。"
    ]}
    practice={{prompt:"模擬作答 · 我經常感到焦慮或莫名擔憂。",hint:"試選一項，看看哪種情況比較像你。練習不計分。",choices:[
      ["不同意","如果只有大考前會緊張，平常很少擔心，這句話可能不太符合你。"],
      ["同意","如果平常遇到不少小事也會擔心，這句話可能比較符合你。"]
    ]}}
    handoff="正式測驗有五個選項，從「非常不同意」到「非常同意」。請選最符合平常情況的一項。"
    calculation={{title:"題目如何分組？",rows:[["90 題 ÷ 3","30 個面向"],["30 個面向 ÷ 6","5 項特質"]],note:"這裡只示範分組。範例的百分等級以中國大陸的中文作答資料為參照，並非臺灣常模。",link:["查看完整計分規則","#big5-scoring"]}}
    sample={{title:"公開報告範例 · 參考百分等級",detail:"外向性為 PR "+baseline.value+"，"+facets[1].label+"為 PR "+facets[1].value+"。",rows:[["外向性",baseline.value,100],[facets[1].label,facets[1].value,100]],note:facets[1].label+"只是外向性的六個面向之一。",link:<SampleLink href="/zh-TW/reports/samples/big5" label={words.openTheSampleReport}/>}}/>;
  if(locale==="zh")return <Journey label={words.threeStepsFromAnsweringTo} action={<FlagshipPrimaryLink cta={cta}/>} facts={["90 题","约 11 分钟","免注册"]}
    titles={["按平常表现选一档","从题目算到五个维度","对照总分和具体侧面"]}
    paragraphs={[
      "回想近几个月的几次相似经历。读到关于担忧的描述时，除了考试前一晚，也想想普通日子里自己会不会这样。",
      "系统先统一正向题和反向题的计分方向，每三题求一次平均，得到一个侧面的均分。再把六个侧面的均分取平均，得到一个维度的均分。",
      "先看哪项结果出乎意料。完整报告可按次购买，能进一步对照 30 个侧面。比如，一个人不爱热闹，开会时却常主动提意见。"
    ]}
    practice={{prompt:"模拟作答 · 我经常感到焦虑或莫名担忧。",choices:[
      ["不同意","如果只在大考前担心，平日很少如此，这句话可能不太符合你。"],
      ["同意","如果平时遇到很多小事也会担心，这句话可能比较符合你。"]
    ]}}
    handoff="正式作答从「非常不同意」到「非常同意」共五档，按符合自己的程度选。"
    calculation={{title:"90 题怎样组成五维？",rows:[["90 题 ÷ 3","30 个侧面"],["30 个侧面 ÷ 6","5 个维度"]],note:"这里演示题目分组。报告中的参考百分位还要结合参照样本来读。",link:["查看完整计分规则","#big5-scoring"]}}
    sample={{title:"公开样张 · 参考百分位",detail:"外向性在第 "+baseline.value+" 百分位，"+facets[1].label+"在第 "+facets[1].value+" 百分位。",rows:[["外向性",baseline.value,100],[facets[1].label,facets[1].value,100]],note:"主张表达只占外向性的一个侧面。",link:<SampleLink href="/zh/reports/samples/big5" label="打开大五报告样张"/>}}/>;
  return <Journey label={words.threeStepsFromAnsweringTo} action={<FlagshipPrimaryLink cta={cta}/>} facts={["90 questions","About 11 minutes","No account"]}
    titles={[words.chooseWhatUsuallyFits,"From 90 answers to five scores","Compare a trait with its facets"]}
    paragraphs={[
      "Think of several similar situations over the past few months. For a question about worry, consider how you feel on ordinary days as well as the night before an exam.",
      "We reverse the ratings for questions worded in the opposite direction. We then average three ratings for each facet and six facet scores for each trait.",
      "Pick a score that surprises you. You might avoid crowded parties but often speak up in meetings. A one-time purchase unlocks the full report with scores and explanations for all 30 facets."
    ]}
    practice={{prompt:"Try it · I tend to worry a lot.",hint:"Choose an answer to see an example. This practice item doesn’t count.",choices:[
      ["Disagree","This may fit if you worry before a major exam but rarely feel that way on a typical day."],
      ["Agree","This may fit if you often find yourself worrying about everyday things, even small ones."]
    ]}}
    handoff="The test has five options from Strongly Disagree to Strongly Agree. Choose the one that best describes you most of the time."
    calculation={{title:"How the questions fit together",rows:[["90 items ÷ 3","30 facets"],["30 facets ÷ 6","5 traits"]],note:"These counts show how items are grouped. A percentile tells you where your score falls in a reference group.",link:[words.seeTheScoringRules,"#big5-scoring"]}}
    sample={{title:"Sample report · Percentiles",detail:"Extraversion ranks at percentile "+baseline.value+" and "+facets[1].label+" at percentile "+facets[1].value+".",rows:[["Extraversion",baseline.value,100],[facets[1].label,facets[1].value,100]],note:facets[1].label+" is just one of six facets of Extraversion.",link:<SampleLink href="/en/reports/samples/big5" label={words.openTheSampleReport}/>}}/>;
}

const Big5FlagshipLanding = defineFlagshipLanding(function configure({primaryCta,faqAllowed}:{
  primaryCta:FlagshipPrimaryCta; faqAllowed:boolean;
}) {
  const localizedValue = locale==="en" ? enEntry.big5 : twEntry.big5;
  validateFlagshipVariants(big5Chapters,editorialSlots);
  const headings = big5Chapters.map(({id,title,label},i):ChapterHeading => ({
    id,title,question:label,number:String(i+1).padStart(2,"0"),tone:i===9?"dark":i===3||i===5?"warm":undefined,
  })) as unknown as Thirteen<ChapterHeading>;
  return {
    locale,root:"div",className:s.landing,attributes:{"data-big5-flagship":true,...(locale==="zh"?{}:{"data-big5-edition":locale})},
    brand:words.bigFive,primaryCta,toc:words.onThisPage,sections:words.sections,
    localized:locale!=="zh" ? {
      labels:locale==="en" ? enNavigation : twNavigation,
      finish:locale==="en"?{
        intro:"Traits, facets and percentile ranks",links:[
          ["See three contrasting facet profiles","#trio-insight"],["Preview the Big Five report","/en/reports/samples/big5"],
          ["Compare the five traits","#trio-exploration"],["Explore the global reference sample","#big5-standardization"],
          ["Understand changes between tests","#big5-retest"],["See how traits play out at work","#big5-application"],
          ["Compare the six facets of Extraversion","#big5-model"],["Compare questionnaires and versions","#reading-choice"]
        ]
      }:{
        intro:"五項特質、面向與百分等級",links:[
          ["看三組面向的差異","#trio-insight"],["免費預覽五大人格報告","/zh-TW/reports/samples/big5"],
          ["對照五項特質","#trio-exploration"],["了解中文參照樣本","#big5-standardization"],
          ["了解重測差異","#big5-retest"],["對照工作情境","#big5-application"],
          ["比較外向性的六個面向","#big5-model"],["比較人格問卷與版本","#reading-choice"]
        ]
      },
      sections:body=>({
        "trio-insight":{...headings.find(h=>h.id==="trio-insight")!,lead:locale==="en"?"Answer 90 questions to see all five trait scores and a brief interpretation for free. If a score surprises you, the optional full report breaks each trait down into six facets. Follow one sample report to see how a single facet can explain a specific moment better than the overall score.":"答完 90 題，就能免費查看五項特質的分數和基本解讀。哪一項跟你認識的自己不太一樣？選購完整報告後，可以把這項特質拆成六個面向來看。以下用同一份公開報告範例，看看總分可能漏掉哪些細節。",body:body["trio-insight"]},
        "big5-standardization":{...headings[10],
          lead:locale==="en" ? "An online Big Five test can help you spot patterns in how you feel and behave. When reading your 90-question report, check who you’re compared with and which situations you had in mind. How much you can rely on the scores depends on evidence for this questionnaire, the people taking it and the decision at hand." : "線上五大人格測驗能幫你整理平常的行為和感受。讀費馬 90 題報告時，先確認跟誰比較，再回想哪些情境影響了作答。分數有多穩定、能用來做哪些判斷，還要看這份問卷針對哪些族群和用途做過研究。",
          body:body["big5-standardization"]},
        "big5-start":{...headings[9],lead:big5Chapters[9].lead,body:body["big5-start"]},
        "big5-scoring":{
          title:locale==="en" ? "How are Big Five scores calculated?" : "五大人格測驗的分數怎麼算？",question:locale==="en" ? "From mean to percentile" : "平均分數怎麼換算成百分等級？",
          lead:locale==="en" ? "FermatMind groups your 90 answers into 30 facets. It averages six facet scores for each of the five traits. How that average appears in your report depends on whether a suitable reference group is available." : "費馬五大人格測驗先用 90 題算出 30 個面向的平均分數，再將每個維度下的六個面向取平均。報告會依有沒有合適的參照樣本，採用不同的換算方式。",
          body:body["big5-scoring"],
        },
        "trio-exploration":{
          title:locale==="en"?"What do the Big Five trait scores mean?":"五大人格各維度的分數代表什麼？",question:locale==="en"?"Is higher better?":"分數越高越好嗎？",
          body:body["trio-exploration"],className:dimensionStyle.section,
        },
        ...(locale==="en" ? {
        "big5-application":{question:"After the report",title:"How can you use the Big Five at work and in relationships?",lead:"Your Big Five results can help you spot familiar habits. Think of the last time a team asked for a rush job, a project stalled or chores caused friction. Separate your first reaction from practical constraints, then try one change you can observe.",body:body["big5-application"]},
        "big5-model":{question:"How do five traits relate to 30 facets?",title:"What theory underlies the Big Five personality test?",lead:"FermatMind’s 90-item test uses the Five-Factor Model. People who enjoy meeting new friends may also seek out group activities. The model groups related tendencies into five broad traits. Each trait is a continuum. Facets describe more specific differences within it.",body:body["big5-model"]},
        "why-choose":{title:"Why is the Big Five personality test also called the OCEAN personality test?",question:"Why five traits?",body:body["why-choose"],className:openingStyle.opening},
        "how-it-works":{title:localizedValue.title,question:localizedValue.question,body:body["how-it-works"],className:openingStyle.opening},
        "reading-choice":{
          title:"Should I take the Big Five, MBTI, DISC or the Enneagram?",question:"Why do personality tests give different results?",tone:"warm",
          lead:"“I rarely speak up in meetings, but I love talking to friends.” The Big Five can show how strongly each tendency comes through. MBTI explores how you prefer to sort out ideas. For team communication, consider DISC. To explore why you hesitate, try the Enneagram.",
          body:<BigFiveChoiceEn links={toolLinks}/>,
        },
        "reading-fermat":{
          title:"Why choose the FermatMind Big Five personality test?",question:"From five traits to 30 facets",tone:"warm",
          lead:"Answer 90 questions without signing up to see your five trait scores and a brief interpretation for free. The optional full report is a one-time purchase. It breaks each trait down into six facets so you can see how different habits contribute to your overall profile.",
          body:<BigFiveReasons locale="en"/>,
        },
      } : {
        "big5-application":{question:"看完報告，下一步怎麼做？",title:"如何把五大人格測驗結果用在工作和人際關係上？",lead:"五大人格報告能幫你從平常的習慣裡找線索。回想最近一次臨時加單、工作拖延或家事分工談不攏的經驗，先分清楚自己的反應和當時的限制，再試一個看得出成效的做法。",body:body["big5-application"]},
        "big5-model":{question:"五項特質和 30 個面向有什麼關係？",title:"五大人格測驗的理論基礎是什麼？",lead:"五大人格測驗採用五因素模型。喜歡認識新朋友的人，也可能比較常參加團體活動。研究人員用五項特質概括這些彼此相關的傾向，再用面向描述更細緻的差異。每個人在各項特質的量尺上都有自己的位置。",body:body["big5-model"]},
        "why-choose":{title:"什麼是五大人格測驗？",question:"為什麼是五項特質？",body:body["why-choose"],className:openingStyle.opening},
        "how-it-works":{title:localizedValue.title,question:localizedValue.question,body:body["how-it-works"],className:openingStyle.opening},
        "reading-choice":{
          title:"五大人格、MBTI、DISC 和九型人格怎麼選？",question:"同一個人，為什麼測出不同的結果？",tone:"warm",
          lead:"「我開會時不太發言，卻很喜歡和朋友聊天。」想知道兩種傾向各有多明顯，可以先看五大人格。想了解自己習慣怎麼整理想法，可以看 MBTI。若你更在意開會時怎麼配合，或想知道自己為什麼猶豫，可以分別參考 DISC 和九型人格。",
          body:<BigFiveChoiceTw links={toolLinks}/>,
        },
        "reading-fermat":{
          title:"為什麼選擇費馬五大人格測驗？",question:"從五項人格特質到 30 個面向",tone:"warm",
          lead:"費馬五大人格測驗用 90 題描繪你的五項人格特質。免註冊，答完可免費查看五項分數和基本解讀。單次選購的完整報告會把每項特質分成六個面向，讓你看出同一項特質下有哪些不同的習慣。",
          body:<BigFiveReasons locale="zh-TW"/>,
        },
      }),
      }),
    }:undefined,
    hero:{ breadcrumb:{home:{label:words.home,href:locale==="zh"?"/":"/"+locale},tests:{label:words.tests,href:"/"+locale+"/tests"},label:words.breadcrumb},
      eyebrow:null,title:words.freeBigFiveTest,titleSuffix:{prefix:"",text:words.discoverYourComplete},
      subtitle:words.oceanTraitProfile,subtitlePlacement:"inside",
      intro:words.theBigFivePersonalityTest,
      secondaryCta:{label:words.viewSampleReport,href:"/"+locale+"/reports/samples/big5"},
      trustBadges:[locale==="zh" ? words.itemsReverseKeyed : words.fiveFreeScores,words.aboutMinutes,words.noAccountNeeded] },
    heroPreview:<Preview/>,
    headContent:<><link rel="preload" as="image" href="/brand/mark-20261013.png" />{faqAllowed && (locale==="zh" ? <FlagshipFaqSchema faq={faq} id="big5-questions"/> :
      <LocalizedAssessmentSchema locale={locale} kind="big5" hasEntry={Boolean(primaryCta.href)}
        profile={{ ...getLocalizedLanding(locale,"big5"), faq:faq.map(({question,answer})=>[question,answer]) }}/> )}<span className={s.anchor} id="what-it-is"/><span className={s.anchor} id="choose-version"/></>,
    firstQuestion:<FlagshipFirstQuestionCard interaction={Big5FirstAnswer} handoff={{locale,cta:primaryCta,practiceClass:base.practice+" "+s.rating}}/>,
    chapters:headings,
    renderChapters:closing => Object.fromEntries(big5Chapters.map((chapter,i) => {
      const n=i+1, links=more[n as keyof typeof more];
      if (n === 11) return [chapter.id,<BigFiveAccuracy locale={locale} key={chapter.id} action={<FlagshipPrimaryLink cta={primaryCta}/>}/>];
      if (n === 12 && locale==="zh-TW") return [chapter.id, <BigFiveTwDecision key={chapter.id}/>];
      if (n === 12 && locale==="en") return [chapter.id, <BigFiveEnDecision key={chapter.id}/>];
      if (n === 12) return [chapter.id, <Big5Outcomes locale={locale} key={chapter.id} lead={chapter.lead}/>];
      if (n === 10) return [chapter.id, <TakingFlow key={chapter.id} cta={primaryCta}/>];
      if (n === 9) return [chapter.id, <div key={chapter.id}>
        <Big5Application locale={locale}/>
      </div>];
      if (n === 8) return [chapter.id, <Big5Retest locale={locale} key={chapter.id} lead={chapter.lead}/>];
      if (n === 7) return [chapter.id, <div key={chapter.id}>
        {chapter.aliases.map(id=><span className={s.anchor} id={id} key={id}/>)}
        <Big5Scoring locale={locale}/>
      </div>];
      if (n === 6) return [chapter.id, <Portraits key={chapter.id} lead={chapter.lead}/>];
      if (n === 5) return [chapter.id, <div key={chapter.id}>
        {chapter.aliases.map(id=><span className={s.anchor} id={id} key={id}/>)}
        <Big5ProfileCases locale={locale}/>
      </div>];
      if (n === 4) return [chapter.id, <div key={chapter.id}>
        {chapter.aliases.map(id=><span className={s.anchor} id={id} key={id}/>)}
        <Big5Measurement locale={locale}/>
      </div>];
      if (n === 2) return [chapter.id,<div key={chapter.id}>
        {chapter.aliases.map(id=><span className={s.anchor} id={id} key={id}/>)}
        <BigFiveDefinition locale={locale}/>
      </div>];
      return [chapter.id,<div key={chapter.id} className={s.content}>
        {chapter.aliases.map(id=><span className={s.anchor} id={id} key={id}/>)}
        {n===1 ? <ReportValue/> : n===3 ? <DimensionGuide/> : chapter.mode ? <EditorialSlot chapters={big5Chapters} slot={n as Slot} plan={editorialSlots}
          toolLinks={toolLinks} secondExperiment={socialExperiment}/> :
          <><p>{chapter.lead}</p>{n===13 && <>{closing}</>}</>}
        {links && n!==3 && <div className={s.links}>{links.map(link=><a key={link.href} href={link.href}>{link.label} ↗</a>)}</div>}
      </div>];
    })),
    faq,faqAnchorPrefix:"big5-faq",closingCtaTestId:"free-assessment-start-closing",
    closingId:"big5-finish",closing:locale==="en"?{
      title:"Do your Big Five scores match your everyday habits?",
      subtitle:"Answer 90 questions in about 11 minutes to see your five scores and basic interpretations for free. Pick one result that surprises you and think of a recent situation where that trait came into play.",
      trustBadges:["90 questions","Free basic results","No sign-up"]
    }:locale==="zh-TW"?{
      title:"五項特質的分數和你平常的表現一致嗎？",
      subtitle:"花約 11 分鐘回答 90 題，免費查看五項特質分數與基本解讀。挑一項讓你意外的結果，回想最近一次遇到類似情境時，你是怎麼做的。",
      trustBadges:["90 題","基本結果免費","免註冊"]
    }:{title:words.discoverTheContrastsInYour,subtitle:words.thinkBackToEverydaySituations,trustBadges:[words.noAccountNeeded,words.aboutMinutes,words.fiveFreeScores]},
  };
});

return {big5Chapters,Big5FlagshipLanding};
}
export const {big5Chapters,Big5FlagshipLanding}=landingFor("zh");
export const big5Localized = {en:landingFor("en").Big5FlagshipLanding,"zh-TW":landingFor("zh-TW").Big5FlagshipLanding};
