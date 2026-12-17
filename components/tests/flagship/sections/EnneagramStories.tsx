import { HistoryCases } from "../../master/HistoryCases";
import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import type { DisplayLocale } from "@/lib/i18n/locales";
import css from "./profile-visuals.module.css";
import { enneagramLanding } from "@/content/tests/flagship/enneagram-personality-test-nine-types";
import styles from "../../holland-flagship.module.css";
import { HistoryPortraitGrid } from "./HistoryPortraitGrid";

export function EnneagramStories({ locale }: { locale: DisplayLocale }) {
  const t = wording(locale);
  const chapter = enneagramLanding[locale].chapters[5];
  const [portraits, exercise] = chapter.blocks;
  const stories = (
    <div className={styles.zhRoleStories}>
      <p>{chapter.lead}</p>
      <p>{t("点开下面八张人物卡，可以查看每件事的出处。读到“换成今天的你”时，想想自己有没有做过类似的事，再用卡片末尾的问题区分两种可能的动机。", "點選下方八張人物卡可以查閱史料。讀到「換成是你」時，回想自己做過的類似選擇，再用卡片最後的問題比較兩種可能的動機。", "Select any portrait to check the source. Recall a similar choice of your own and use the question on the card to compare two possible reasons.")}</p>
      <HistoryPortraitGrid locale={locale} stories={portraits.items} />
      <h3>{exercise.title}</h3>
      <ol className={css.practiceStrip}>
        <li><strong>{t("记下行动", "記下行動", "Describe the action")}</strong>{t("上次交稿前，你又核对了哪一处？", "上次交稿前，你又核對了哪一處？", "What did you check once more before sending your last draft?")}</li>
        <li><strong>{t("列出两种理由", "列出兩種理由", "Name two reasons")}</strong>{t("你更想弄懂原理，还是担心漏掉错误？", "你更想弄懂原理，還是擔心漏掉錯誤？", "Did you want to understand the logic or catch an error?")}</li>
        <li><strong>{t("换个条件", "換個條件", "Change one condition")}</strong>{t("如果同事已确认无误，你还会继续查吗？", "如果同事已確認無誤，你還會繼續查嗎？", "If someone confirmed it was accurate, would you still check?")}</li>
      </ol>
      <p>{t("同一个行动可以有几种解释。问卷又怎样把一个回答计入不同类型？", "同一個行動可能出於不同動機。測驗怎麼把同一個回答分別計入不同類型？", "One action can have several explanations. How can a single response count toward different types? ")}<a className={styles.zhInlineLink} href="#trio-method">{t("看第 14 题的加权算例", "看第 14 題的加權計分範例", "Work through item 14")}</a>{locale === "en" ? "." : "。"}</p>
    </div>
  );
  if (locale === "zh-TW") return <HistoryCases intro={null} title="怎麼分辨兩種可能的動機？" topics={[
    ["找出自己在意的事","一再檢查時，你是在找一個說得通的解釋，還是想確定成果符合標準？",["對照九種動機","#trio-exploration"]],
    ["換個情境想想","寫給自己看的筆記，你也會逐字校對嗎？有人等你交稿時，你多了哪些顧慮？",["比較不同情境","#contexts"]],
    ["比較分數接近的類型","範例報告中，五號和一號只差 1.45 分。讀兩種解釋時，各找一個符合的例子，再找一個反例。",["對照報告範例","#profiles"]],
    ["確認對方的理由","聽到同事說「再看看」，可以先問他還需要哪些資訊，讓他自己說明考量。",["練習溝通","#enneagram-application"]],
    ["回想作答時的情境","如果每一題都只想到昨天那場爭執，答案能反映你平常的反應嗎？",["了解自評的限制","#why-choose"]],
    ["分清楚動機和習慣","「我為什麼總想多檢查一次？」問的是動機。「我平常做事有多仔細？」問的是習慣。",["選擇適合的測驗","#reading-choice"]],
  ]}>{stories}</HistoryCases>;
  if (locale === "en") return <HistoryCases intro={null} title="How can you tell two possible motives apart?" topics={[
    ["Notice what you’re looking for","When you check a draft again, do you want an explanation that makes sense or reassurance that the work meets a standard?",["Compare the nine motivations","#trio-exploration"]],
    ["Try a different setting","Do you proofread private notes word for word? What changes when someone is waiting for your draft?",["Compare situations","#contexts"]],
    ["Weigh two close scores","Type 5 leads Type 1 by just 1.45 points in the sample. For each description, find one example that fits and one that doesn’t.",["Check the sample report","#profiles"]],
    ["Test your assumption","When a colleague says “Let’s take another look,” ask what information they still need. Give them room to explain their reasons.",["Practice the conversation","#enneagram-application"]],
    ["Recall what shaped your answers","If you had yesterday’s argument in mind for every question, how well would your answers capture your usual reactions?",["Consider the limits of self-reports","#why-choose"]],
    ["Separate motives from habits","Why do you feel the need to check again? How thorough are you in general? The first question explores motivation and the second asks about a pattern of behavior.",["Choose an assessment","#reading-choice"]],
  ]}>{stories}</HistoryCases>;
  if (locale !== "zh") return stories;
  return <HistoryCases intro={null} title="怎样比较两种可能的动机？" topics={[
    ["找出自己在意的事","反复检查时，你在等一个说得通的解释，还是在找一条明确的合格标准？",["对照九种动机","#trio-exploration"]],
    ["找第二个场景","独自写笔记时还会逐字校对吗？看看有人等你交稿时，顾虑发生了什么变化。",["比较不同处境","#contexts"]],
    ["核对接近的候选","样张中，五号和一号相差 1.45 分。读两项解释时，各找一件符合的事和一个反例。",["对照报告","#profiles"]],
    ["留意自己的推断","听到同事说“再看看”，先问他还缺哪条信息，给他机会说出自己的理由。",["练习沟通","#enneagram-application"]],
    ["回看作答时的情境","如果每道题都想着昨天的一场争执，你的回答能代表平时的反应吗？",["了解自评局限","#why-choose"]],
    ["区分动机和习惯","想知道为什么总要多查一遍，和想了解自己平时有多细致，问的是两件事。",["选择合适的测评","#reading-choice"]],
  ]}>{stories}</HistoryCases>;
}
