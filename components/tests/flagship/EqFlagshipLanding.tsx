import {EqScience} from "../master/EqScience";
import {EqReasons} from "../master/EqReasons";
import { EqChoiceEn, EqChoiceTw } from "../master/EqChoice";
import {axes as enAxes} from "@/content/tests/flagship/eq60/sample.en";
import {axes as twAxes} from "@/content/tests/flagship/eq60/sample.zh-TW";
import enEntry from "@/content/tests/iq-master/opening.en.json";
import twEntry from "@/content/tests/iq-master/opening.zh-TW.json";
import openingStyle from "../master/opening.module.css";
import enNavigation from "@/content/tests/iq-master/eq-nav.en.json";
import twNavigation from "@/content/tests/iq-master/eq-nav.zh-TW.json";
import { EqScoring } from "../master/EqScoring";
import { EqDecisionTw, EqDecisionEn } from "../master/EqDecision";
import { EqSituations } from "../master/EqSituations";
import { axes } from "@/content/tests/flagship/eq60/sample";
import dimensions from "../master/dimensions.module.css";
import { EqDefinition } from "../master/EqDefinition";
import { defineFlagshipLanding } from "./FlagshipLandingShell";
import { FlagshipFirstQuestionCard } from "./FlagshipFirstQuestionCard";
import { FlagshipFaqSchema } from "./FlagshipFaqSection";
import opening from "@/content/tests/iq-master/opening.zh.json";
import { Value } from "../master/Opening";
import { StandardRows } from "./sections/SelfReportBlocks";
import { StructuredChapter } from "./sections/StructuredChapter";
import { EqPreview, EqFirstAnswer } from "./EqEntry";
import type { FlagshipPrimaryCta, SelfReportChapter, Thirteen } from "@/content/tests/flagship/schema";
import { eqUi, type EqLocale } from "@/content/tests/flagship/eq60/ui";
import { eqEditions } from "@/content/tests/flagship/eq60";
import { validateEqLanding } from "@/lib/tests/flagshipValidation";
import local from "../career94-rebuild.module.css";
import shared from "./big5.module.css";

export const EqFlagshipLanding = defineFlagshipLanding<{ primaryCta: FlagshipPrimaryCta; faqAllowed: boolean; locale?: EqLocale }>(
  ({ primaryCta, faqAllowed, locale = "zh" }) => {
    const { chapters, faq, hero } = eqEditions[locale];
    const ui = eqUi[locale];
    const valueEntry = locale==="en" ? enEntry.eq : twEntry.eq;
    const slots: Thirteen<SelfReportChapter> = chapters;
    validateEqLanding(slots, faq, locale);
    return {
      locale,
      brand: ui.brand,
      root: "div",
      className: local.landing + " " + shared.landing,
      attributes: { "data-eq-flagship": true },
      headContent: faqAllowed ? (
        <FlagshipFaqSchema faq={faq} id="test-faq-eq-test-emotional-intelligence-assessment" />
      ) : null,
      localized:locale!=="zh" ? {
        labels:locale==="en" ? enNavigation : twNavigation,
        finish:locale==="en"?{
          intro:"Timing, free results and score interpretation",links:[
            ["Explore the four emotional skills","#trio-exploration"],["Preview the full EQ report","/en/reports/samples/eq"],
            ["See how standard scores work","#eq-scoring"],["Explore the limits of self-reports","#eq-standardization"],
            ["Practice disagreeing constructively","#eq-application"],["Explore IQ test questions","/en/tests/iq-test-intelligence-quotient-assessment"],
            ["Try an emotion exercise","#eq-practice"],["Compare self-ratings and situational judgment","#reading-choice"]
          ]
        }:{
          intro:"作答時間、免費結果與分數解讀",links:[
            ["對照四個情緒環節","#trio-exploration"],["預覽完整情商報告","/zh-TW/reports/samples/eq"],
            ["查看標準分數怎麼換算","#eq-scoring"],["了解自評的準確性","#eq-standardization"],
            ["練習表達不同意見","#eq-application"],["看看智力測驗的題型","/zh-TW/tests/iq-test-intelligence-quotient-assessment"],
            ["試做一次情緒練習","#eq-practice"],["比較自評與情境判斷","#reading-choice"]
          ]
        },
        sections:body=>({
          "trio-insight":{title:chapters[4].title,question:chapters[4].question,lead:locale==="en"?"After answering 60 questions, check the response quality feedback first. If confidence is low, that feedback is all you’ll see. Otherwise, your free results include four scores and a brief interpretation. Follow the same sample report through three situations to see what happens between noticing a feeling and acting on it.":"答完 60 題，先看作答品質。可信度偏低時，報告只提供作答品質回饋。作答可信時，就能免費查看四個向度的分數與基本解讀。以下用同一份模擬報告，看看從察覺情緒到回應對方，哪一步值得多留意。",body:body["trio-insight"]},
          "eq-standardization":{title:chapters[10].title,question:chapters[10].question,lead:chapters[10].lead,body:body["eq-standardization"]},
          "eq-start":locale==="en" ? {title:"How do I take the EQ test?",question:"From everyday reactions to four scores",lead:"The 60-question EQ test takes about 10 minutes. No sign-up is required. Read each statement and choose one of five responses based on what you usually do.",body:body["eq-start"]} : {title:"情商測驗怎麼做？",question:"從日常反應到四個向度的分數",lead:"費馬情商測驗共 60 道自評題，約需 10 分鐘，免註冊。讀完每句話，想想它有多符合你平時的表現，再從五個選項中選一個。",body:body["eq-start"]},
          "eq-scoring":{
            title:locale==="en" ? "How is the EQ60 emotional intelligence test scored?" : "EQ60 情商測驗怎麼計分？",question:locale==="en" ? "From one answer to four scores" : "從一道題到四個向度的分數",
            lead:locale==="en" ? "In the sample report, a raw self-awareness score of 58 becomes a standard score of 109. The first number comes from adding 15 item scores. The second also depends on the reference mean and standard deviation." : "在模擬作答的報告範例中，自我覺察的原始分數是 58 分，報告上卻寫著 109 分。前者是 15 題的得分加總，後者還要用參考平均數和標準差來換算。",
            body:body["eq-scoring"],
          },
          "trio-exploration":{
            title:chapters[2].title,question:chapters[2].question,body:body["trio-exploration"],className:dimensions.section,
          },
          "eq-basics":{title:chapters[1].title,question:chapters[1].question,body:body["eq-basics"],className:openingStyle.opening},
          "how-it-works":{title:valueEntry.title,question:valueEntry.question,body:body["how-it-works"],className:openingStyle.opening},
          ...(locale==="en" ? {
          "reading-choice":{
            title:"Should I take a self-assessment or a situational judgment test?",question:"Choosing an EQ test",tone:"warm",
            lead:"A coworker challenges your proposal in a meeting. How do you usually respond? Which response would help most? An EQ self-assessment asks about your habits. A situational judgment test asks you to weigh how well different responses might work.",
            body:<EqChoiceEn/>,
          },
          "eq-application":{title:"How can I use my EQ results at work and in relationships?",question:chapters[8].question,lead:"Choose a conversation you’d like to revisit. Recall what happened, then look for an EQ60 score that suggests a next step. Even if you score high on empathy, check your impression of how the other person felt by asking them.",body:body["eq-application"]},
          "trio-method":{title:chapters[3].title,question:chapters[3].question,lead:"FermatMind’s EQ60 draws on emotional intelligence research to explore self-awareness, emotion regulation, empathy and relationship management. For all 60 statements, you rate how closely each fits your usual behavior. When reading your scores, compare that impression with what you actually did in a recent conversation.",body:<EqScience locale="en"/>},
          "reading-fermat":{
            title:"Why choose the FermatMind EQ test?",question:"Four scores, one conversation",tone:"warm",
            lead:"Answer 60 questions across four areas without signing up. If your responses pass the quality checks, you get four scores and basic feedback for free. If confidence is low, you receive feedback on response quality only. You can buy the full report with practical exercises for a one-time fee.",
            body:<EqReasons locale="en"/>,
          },
        } : {
          "reading-choice":{
            title:"情商自評和情境判斷測驗怎麼選？",question:"線上 EQ 測驗有哪些題型？",tone:"warm",
            lead:"同事當眾質疑你的提案，你平常會怎麼回？如果改問「哪一種回應最合適」，你的答案會一樣嗎？情商自評請你回想自己的習慣，情境判斷題則請你評估不同做法的效果。",
            body:<EqChoiceTw/>,
          },
          "eq-application":{title:chapters[8].title,question:chapters[8].question,lead:"先挑一段你想重新談一次的對話。回想當時發生了什麼，再看 EQ60 報告裡哪個向度能幫你找到下一步。即使共情理解的分數很高，你對別人心情的猜測仍需要向本人確認。",body:body["eq-application"]},
          "trio-method":{title:chapters[3].title,question:chapters[3].question,lead:"費馬 EQ60 參考情緒智力研究，從自我覺察、情緒調節、共情理解和關係管理四個向度描述日常反應。60 題都請你根據平時的表現選擇同意程度。解讀分數時，先分清楚你怎麼看自己的反應，以及當時實際做了什麼。",body:<EqScience locale="zh-TW"/>},
          "reading-fermat":{
            title:"為什麼選擇費馬情商測驗？",question:"從四個向度回看一通電話",tone:"warm",
            lead:"費馬情商測驗把 60 題分成四組。免註冊，作答結果可信時，可免費查看四個向度的分數和基本解讀。可信度低時，只提供作答品質回饋。想找具體的練習方法，也可以單次選購附有行動建議的完整報告。",
            body:<EqReasons locale="zh-TW"/>,
          },
          }),
        }),
      }:undefined,
      hero:locale==="zh-TW" ? {...hero,trustBadges:["四向度分數免費看","約 10 分鐘","免註冊"]} :
        locale==="en" ? {
          ...hero,
          titleSuffix:hero.titleSuffix && {...hero.titleSuffix,prefix:" "},
          trustBadges:["Four free scores","About 10 minutes","No sign-up"],
        } : hero,
      heroOptions: { headerAttributes: { id: "what-it-is" } },
      heroPreview: <EqPreview locale={locale} />,
      primaryCta,
      firstQuestion: primaryCta.href ? (
        <FlagshipFirstQuestionCard interaction={EqFirstAnswer} handoff={{ cta: primaryCta, locale }} />
      ) : null,
      toc: ui.toc,
      sections: ui.sections,
      chapters: slots,
      renderChapters: (closing) =>
        Object.fromEntries(
          slots.map((ch) => [
            ch.id,
            <div key={ch.id}>
              {((locale !== "zh" && ch.id!=="eq-application") || ch.id === "how-it-works" || ch.id === "eq-basics" || ch.id === "trio-exploration") && ch.aliases?.map((id) => (
                ch.id === "eq-standardization" && id === "eq-quality" ? null : (
                  <span key={id} id={id} className={shared.anchor} />
                )
              ))}
              {ch.id === "how-it-works" && ch.blocks[0]?.type === "reportLayers" ? (
                <Value copy={locale==="zh" ? opening.eq : valueEntry}>
                  <figure className={local.instrument}>
                    <h3>{locale==="zh" ? "觉察到情绪后，能平静下来吗？" : valueEntry.caption}</h3>
                    <p>{ui.range}</p>
                    <StandardRows axes={ch.blocks[0].axes} locale={locale} dark />
                    <figcaption>{locale==="zh" ? "中线标出标准分 100。图中四项分数反映这位答题者对自己日常反应的评价，不能当作答对题目的百分比。" : valueEntry.note}</figcaption>
                  </figure>
                </Value>
              ) : ch.id === "eq-basics" ? <EqDefinition locale={locale}/> :
                ch.id==="eq-scoring" ? <EqScoring locale={locale}/> :
                ch.id==="eq-practice" && locale==="zh-TW" ? <EqDecisionTw/> :
                ch.id==="eq-practice" && locale==="en" ? <EqDecisionEn/> :
                ch.id==="trio-exploration" ? <EqExamples chapter={ch} locale={locale}/> : (
                <StructuredChapter
                  chapter={ch}
                  primaryCta={primaryCta}
                  copy={{ locale, hero, swipe: ui.swipe }}
                />
              )}
              {ch.id === "faq" && closing}
            </div>,
          ]),
        ),
      faq,
      faqAnchorPrefix: "eq-faq",
      closingId: "eq-finish",
      closingCtaTestId: "free-assessment-start-closing",
      closing: locale==="en"?{
        title:ui.title,
        subtitle:"Answer 60 questions in about 10 minutes. If your responses pass the quality checks, you’ll see all four scores and basic interpretations for free. Pick one situation to practice how you’ll respond next time.",
        trustBadges:["60 questions","Free basic results","No sign-up"]
      }:locale==="zh-TW"?{
        title:ui.title,
        subtitle:"花約 10 分鐘回答 60 題。作答結果可信時，可免費查看四個向度的分數與基本解讀，再選一個情境，練習下次怎麼回應。",
        trustBadges:["60 題","基本結果免費","免註冊"]
      }:{
        title: ui.title,
        subtitle: ui.subtitle,
        trustBadges: hero.trustBadges,
      },
    };
  },
);

function EqExamples({chapter,locale}:{chapter:SelfReportChapter;locale:EqLocale}){
  const series=locale==="zh-TW"?twAxes:locale==="en"?enAxes:axes;
  const [cards,note]=chapter.blocks;
  if(cards.type!=="cards"||note.type!=="note")throw Error("EQ examples missing");
  return <div className={dimensions.body}>
    {locale!=="zh"?<p>{chapter.lead}</p>:<p>自我觉察是辨认自己的感受，情绪调节是调整自己的反应。共情理解关心你怎样理解别人的处境，关系管理则看你怎样表达需要、处理分歧。费马 EQ60 分别报告这四项自评分数。下面的 12 个情境例子帮助你理解各项含义，不单独计分。</p>}
    <EqSituations locale={locale} names={series.map(axis=>axis.name)}/>
    {series.map(axis=><div key={axis.code}>
      <h3>{axis.name}</h3>
      <div className={dimensions.examples}>
        {cards.items.filter(item=>item.badge===axis.name).map(item=>
          <article key={item.title}><h4>{item.title}</h4><p>{item.text}</p></article>)}
      </div>
    </div>)}
    <h3>{note.title}</h3>
    {locale==="en"?<>
      <p><strong>Understanding a friend’s dilemma and speaking up for yourself take different skills.</strong> {note.text}</p>
      <p>In the <a href="#trio-insight">sample report</a>, self-awareness scores {series[0].score} and emotion regulation scores {series[1].score}. You might recognize that you’re angry and still send a sarcastic reply. Next time, save a draft. Try replacing “You always do this” with a specific request like “Can we confirm before I leave home?”</p>
      <details><summary>How can a self-awareness score be higher than 100?</summary>
        <p>The <a href="#eq-scoring">standard score scale</a> runs from 55 to 145. Its reference point is 100, so 109 is nine points above that mark. It describes how you rated your own behavior. There’s no tally of correct answers.</p>
      </details>
    </>:locale==="zh-TW"?<>
      <p><strong>體諒朋友的難處和說清楚自己的需要，是兩件不同的事。</strong>{note.text}</p>
      <p><a href="#trio-insight">公開報告範例</a>裡，自我覺察是 {series[0].score} 分，情緒調節是 {series[1].score} 分。你可能很清楚自己在生氣，回訊息時卻還是忍不住挖苦對方。先把回覆存成草稿，把指責換成具體的請求，例如請對方下次在你出門前確認時間。</p>
      <details><summary>自我覺察得 109 分，超過滿分了嗎？</summary>
        <p>四個向度都用<a href="#eq-scoring">標準分數</a>表示，範圍是 55 到 145 分，參考中心是 100 分。109 分比參考中心高 9 分。這是自評結果，無法換算成答對的題數。</p>
      </details>
    </>:<>
    <p><strong>理解朋友的难处和说清自己的需要，考验的是两种做法。</strong>{note.text}</p>
    <p><a href="#trio-insight">公开报告样张</a>里，自我觉察为 {axes[0].score} 分，情绪调节为 {axes[1].score} 分。一个人可能已经知道自己在生气，回复时仍会忍不住挖苦对方。下次遇到类似的事，可以把想发的话先存成草稿，再试着把指责改成一个具体请求。</p>
    <details><summary>觉察得 109 分，超过满分了吗？</summary>
      <p>四项都用<a href="#eq-scoring">标准分</a>表示，刻度从 55 到 145，100 是参考中心。109 表示这项自评在中心以上 9 分，不能据此推算答对了多少题。</p>
    </details>
    </>}
  </div>;
}
