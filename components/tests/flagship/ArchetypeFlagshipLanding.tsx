import { entry as localizedCopy } from "@/content/tests/iq-master/entries/archetypes";
import {ArchetypeReasons} from "../master/ArchetypeReasons";
import { ArchetypeDecisionTw, ArchetypeDecisionEn } from "../master/ArchetypeDecision";
import { ArchetypeChoiceEn, ArchetypeChoiceTw } from "../master/ArchetypeChoice";
import dimensionStyle from "../master/dimensions.module.css";
import { ArchetypeAccuracy } from "../master/ArchetypeAccuracy";
import {ArchetypeJourney} from "../master/ArchetypeJourney";
import { Value } from "../master/Opening";
import enEntry from "@/content/tests/iq-master/opening.en.json";
import twEntry from "@/content/tests/iq-master/opening.zh-TW.json";
import openingStyle from "../master/opening.module.css";
import opening from "@/content/tests/iq-master/opening.zh.json";
import { archetypeContent } from "@/content/tests/flagship/jung-test";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import { firstByLocale } from "@/lib/quiz/jungFirst";
import { defineFlagshipLanding } from "./FlagshipLandingShell";
import { FlagshipFirstQuestionCard } from "./FlagshipFirstQuestionCard";
import { FlagshipPrimaryLink } from "./FlagshipHero";
import { ArchetypeFirst } from "./ArchetypeInteraction";
import { StructuredChapter } from "./sections/StructuredChapter";
import { archetypeVisuals } from "./sections/ArchetypeVisuals";
import local from "../career94-rebuild.module.css";
import styles from "../holland-flagship.module.css";
import css from "./sections/profile-visuals.module.css";

export const ArchetypeFlagshipLanding = defineFlagshipLanding<{ locale?: DisplayLocale }>(
  ({ locale = "zh" }) => {
    const t = wording(locale);
    const entry = locale==="en" ? enEntry.archetypes : twEntry.archetypes;
    const { jung, answerExamples, take } = archetypeContent[locale];
    const { ArchetypeVisual, RoleHero, Wheel } = archetypeVisuals(locale);
    const primaryCta = {
      href: take,
      label: t("免费开始 48 题十二原型测试", "免費開始 48 題十二原型測驗", "Start the free 48-item archetype test"),
      testId: "free-assessment-start-archetypes",
      unavailableLabel: t("暂时无法开始测试", "暫時無法開始測驗", "Test temporarily unavailable"),
      switchLink: {
        href: `/${locale}/tests/jung-cognitive-functions-test`,
        label: t("找的是荣格八维认知功能？去测八维 →", "想測八種認知功能？前往榮格八維測驗 →", "Looking for the eight cognitive functions? Take the test →"),
      },
      eventProperties: {
        test_slug: "jung-archetypes",
        landing_path: `/${locale}/tests/jung-test`,
        entry_surface: "test_detail",
      },
    };
    const edition = locale==="en" ? localizedCopy.en : localizedCopy["zh-TW"];
    return {
      locale,
      brand: t("荣格十二原型", "榮格十二原型", "Jungian 12 Archetypes"),
      root: "div",
      className: local.landing + " " + css.guide + " " + css.roles,
      attributes: { "data-profile-landing": "archetypes" },
      localized:locale!=="zh" ? {
        labels: edition.navigation,
        finish:edition.guide,
        sections:body=>({
          profiles:locale==="en"?{title:edition.sections["profiles"].title,question:edition.sections["profiles"].question,lead:edition.sections["profiles"].lead,body:body.profiles}:{title:edition.sections["profiles"].title,question:edition.sections["profiles"].question,lead:edition.sections["profiles"].lead,body:body.profiles},
          "why-choose":{title:jung.chapters[10].title,question:jung.chapters[10].question,lead:jung.chapters[10].lead,body:body["why-choose"]},
          "choose-version":locale==="en" ? {title:edition.sections["choose-version"].title,question:edition.sections["choose-version"].question,lead:edition.sections["choose-version"].lead,body:body["choose-version"]} : {title:edition.sections["choose-version"].title,question:edition.sections["choose-version"].question,lead:edition.sections["choose-version"].lead,body:body["choose-version"]},
          "trio-method":{
            title:edition.sections["trio-method"].title,question:edition.sections["trio-method"].question,
            lead:edition.sections["trio-method"].lead,
            body:body["trio-method"],
          },
          "trio-exploration":{
            title:jung.chapters[2].title,question:jung.chapters[2].question,body:body["trio-exploration"],className:dimensionStyle.section,
          },
          "what-is-jung":{title:jung.chapters[1].title,question:jung.chapters[1].question,body:body["what-is-jung"],className:openingStyle.opening},
          "trio-results":{title:entry.title,question:entry.question,body:body["trio-results"],className:openingStyle.opening},
          ...(locale==="en" ? {
          "reading-choice":{
            title:"Should I take the archetype test or the cognitive functions test?",question:"Choosing a Jungian test",tone:"warm",
            lead:"Your community market is changing how vendors sign up. You volunteer to organize a trial of the new form. The 12 archetypes can help you explore what draws you to that role. The cognitive functions test looks at how you gather information, compare options and make decisions.",
            body:<ArchetypeChoiceEn/>,
          },
          "jung-application":{title:"How can I use Jungian archetypes at work and in relationships?",question:"Everyday applications",lead:"One action can have several motives. Think of a recent experience and compare it with your highest archetype scores. What mattered most to you at the time? Try putting it into words the other person can respond to.",body:body["jung-application"]},
          "jung-evidence":{
            title:"Can Jungian archetypes predict job performance or satisfaction?",question:"From role preferences to research evidence",
            lead:"Current evidence is too limited to predict how well you’ll perform or how satisfied you’ll be at work from your archetype scores. Confidence in finding work, enjoying a job and doing it well each require different evidence. Start by considering why two people might choose the same task.",
            body:body["jung-evidence"],
          },
          "reading-fermat":{
            title:"Why choose the FermatMind Jungian archetype test?",question:"From your leading archetypes to a new activity",tone:"warm",
            lead:"Rate 48 statements to see how closely you identify with each of twelve roles. You get all twelve scores, a chart and the ranking for free without signing up. The optional full report includes practice scenarios for a one-time fee.",
            body:<ArchetypeReasons locale="en"/>,
          },
        } : {
          "reading-choice":{
            title:"榮格十二原型和榮格八維測驗有什麼不同？",question:"同樣叫榮格測驗，分別在問什麼？",tone:"warm",
            lead:"社團打算換一套市集報名流程，你主動找夥伴試填攤商報名表。想知道自己為什麼常接下這樣的角色，可以做榮格十二原型測驗。想了解自己怎麼蒐集資訊、比較方案和做決定，可以選榮格八維測驗。",
            body:<ArchetypeChoiceTw/>,
          },
          "jung-application":{title:"如何把榮格原型用在人際關係、工作和自我介紹上？",question:"十二原型的日常應用",lead:"同一個動作可能有好幾種理由。回想一段親身經歷，對照榮格十二原型測驗中分數較高的幾項，找出自己當時最在意的事，再試著說成一句對方能回應的話。",body:body["jung-application"]},
          "jung-evidence":{
            title:"榮格原型能預測工作表現和工作滿意度嗎？",question:"從角色動機到研究證據",
            lead:"目前的研究還不足以用榮格原型分數預測個人的工作表現或工作滿意度。覺得自己有能力找到工作、喜歡現在的工作、實際把工作做好，這三件事各自需要不同的證據。想理解十二原型，可以先看看同一個動作背後可能有哪些動機。",
            body:body["jung-evidence"],
          },
          "reading-fermat":{
            title:"為什麼選擇費馬榮格十二原型測驗？",question:"從分數較高的原型出發，試一件新鮮事",tone:"warm",
            lead:"費馬用 48 道自評題，幫你比較自己對十二種角色的認同程度。免註冊，答完免費查看十二項分數、整體輪廓和排序。單次選購的完整報告另附情境練習。",
            body:<ArchetypeReasons locale="zh-TW"/>,
          },
        }),
        }),
      }:undefined,
      hero: jung.hero,
      heroOptions: { headerAttributes: { id: "what-it-is" } },
      heroPreview: <RoleHero />,
      primaryCta,
      firstQuestion: (
        <FlagshipFirstQuestionCard
          interaction={ArchetypeFirst}
          handoff={{
            locale,
            question: firstByLocale[locale],
            cta: primaryCta,
            className: styles.practice,
            resumeLink: (
              <FlagshipPrimaryLink
                cta={{
                  ...primaryCta,
                  label: t("继续上次的十二原型测试", "繼續上次的十二原型測驗", "Resume the Jungian Archetypes Test"),
                  testId: "jung-resume",
                }}
              />
            ),
          }}
        />
      ),
      toc: t("本页导览", "本頁導覽", "On this page"),
      sections: t("个章节", "個章節", "chapters"),
      chapters: jung.chapters,
      faq: jung.faq,
      closing: jung.closing,
      renderChapters: (closing) =>
        Object.fromEntries(
          jung.chapters.map((chapter) => [
            chapter.id,
            <>
              {chapter.id === "trio-results" ? (
                <>
                  {chapter.aliases.map(id => <span key={id} id={id} className="absolute" />)}
                  <Value copy={locale==="zh" ? opening.archetypes : entry}><Wheel /></Value>
                </>
              ) : locale!=="zh" && chapter.id==="trio-insight" ? (
                <>{chapter.aliases.map(id => <span key={id} id={id} className="absolute" />)}{locale==="en"?<ArchetypeDecisionEn/>:<ArchetypeDecisionTw/>}</>
              ) : chapter.id==="why-choose" ? (
                <>{locale!=="zh"&&chapter.aliases.map(id=><span key={id} id={id} className="absolute"/>)}<ArchetypeAccuracy locale={locale} action={<FlagshipPrimaryLink cta={{...primaryCta,testId:"archetype-accuracy-start"}}/>}/></>
              ) : chapter.id==="choose-version" ? (
                <ArchetypeJourney locale={locale} action={<FlagshipPrimaryLink cta={{...primaryCta,testId:"free-assessment-start-mid"}}/>}
                  examples={<details><summary>{locale==="en"?"Unsure how to answer? See examples for all 12 archetypes":locale==="zh"?"拿不准怎么选？看 12 个原型的作答示例":"不知道怎麼選？看看 12 個原型的作答範例"}</summary>
                    <p>{locale==="en"?"Use these situations to recall your own experiences. The actual questions use different wording. Each example allows different answers, so there’s no need to guess which option goes with a particular role.":locale==="zh"?"这些生活片段帮你回想经历，正式题目另有表述。每个例子都可以有不同答案。":"以下情境幫你回想自己的經歷，正式題目的寫法會有所不同。每個例子都可能有不同答案，無須猜哪個選項代表哪個原型。"}</p>
                    {answerExamples.map(([role,title,text])=><article key={role} data-example-role={role}>
                      <h4>{role} · {title}</h4><p>{text}</p>
                    </article>)}
                  </details>}/>
              ) : (
                <StructuredChapter
                  chapter={chapter}
                  copy={jung}
                  primaryCta={primaryCta}
                  renderPlot={(plot,readings) => <ArchetypeVisual {...plot} readings={readings} />}
                />
              )}
              {chapter.id === "faq" && closing}
            </>,
          ]),
        ),
    };
  },
);
