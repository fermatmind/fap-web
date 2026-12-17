import enOpening from "@/content/tests/iq-master/opening.en.json";
import twOpening from "@/content/tests/iq-master/opening.zh-TW.json";
import {CognitivePracticeTw,CognitivePracticeEn} from "../../master/LocalizedCognitivePractice";
import {CognitivePractice} from "../../master/CognitivePractice";
import { Science } from "../../master/Science";
import {CognitiveAccuracy} from "../../master/CognitiveAccuracy";
import {ReportGuide,EmbeddedSample,SampleLink as FullExample} from "../../master/ReportGuide";
import {Journey,SampleLink} from "../../master/Journey";
import { ChangeGuide, PairedScores } from "../../master/ChangeGuide";
import { HistoryCases } from "../../master/HistoryCases";
import { CognitiveScoring, CognitiveScoringTw, CognitiveScoringEn } from "../../master/CognitiveScoring";
import { ToolComparison } from "../../master/ToolComparison";
import { ScanSearch, Split, Drama, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { FunctionPairs } from "../../master/FunctionPairs";
import matrix from "../../master/dimensions.module.css";
import opening from "@/content/tests/iq-master/opening.zh.json";
import {CognitiveDefinition, LocalizedCognitiveDefinition} from "../../master/CognitiveDefinition";
import {Value} from "../../master/Opening";
import type {
  CognitiveGuide,
  FlagshipPrimaryCta,
} from "@/content/tests/flagship/schema";
import { pick, processCopy } from "@/components/cognitive/process";
import { ReportPreview } from "@/components/cognitive/Interactive";
import sample from "@/components/cognitive/sample.json";
import stacks from "@/lib/tests/cognitiveStacks.json";
import { cognitivePath } from "@/lib/tests/cognitiveRoutes";
import { HistoryPortraitGrid } from "./HistoryPortraitGrid";
import { FlagshipPrimaryLink } from "../FlagshipHero";
import { StepRuler } from "./FrequencyPreview";
import s from "./frequency.module.css";

type Key = keyof typeof processCopy;
export type FrequencyChapterProps = {
  cognitive: CognitiveGuide;
  chapter: CognitiveGuide["chapters"][number];
  primaryCta: FlagshipPrimaryCta;
};
const names = Object.keys(processCopy) as Key[];
const source =
  "https://www.myersbriggs.org/unique-features-of-myers-briggs/type-dynamics-processes/";
const pairs = [
  ["Ni", "Se"],
  ["Ne", "Si"],
  ["Ti", "Fe"],
  ["Te", "Fi"],
] as const;
const profile = sample.profile;
const means = [
  ["N/S", "Ni + Ne", "Si + Se"],
  ["T/F", "Ti + Te", "Fi + Fe"],
  ["I/E", "Ni + Si + Ti + Fi", "Ne + Se + Te + Fe"],
] as const;
export function FrequencyChapter({
  cognitive,
  chapter,
  primaryCta,
}: FrequencyChapterProps) {
  const { locale: l } = cognitive,
    t = pick(l),
    i = l === "en" ? 0 : l === "zh" ? 1 : 2;
  const link = (id: string) => cognitivePath(l, id);
  const preview = "/" + l + "/reports/samples/cognitive";
  if(chapter.variant==="stepRuler")return <div data-frequency-view={chapter.variant}>
    <CognitiveAccuracy locale={l} ruler={<StepRuler locale={l}/>} action={<FlagshipPrimaryLink cta={primaryCta}/>}/>
  </div>;
  if(l==="zh-TW" && chapter.variant==="threeSteps")return <div data-frequency-view={chapter.variant}>
    <Journey action={<FlagshipPrimaryLink cta={primaryCta}/>} facts={["64 道情境題","約 13 分鐘","免註冊"]}
      titles={["回想幾次臨時變動","看頻率怎麼換算成分數","對照兩種常用的做法"]}
      paragraphs={[
        "回想一次會議改期或出遊行程臨時更動的經驗。遇到類似情況時，你通常會怎麼做？依實際發生的頻率選答，沒有標準答案。",
        "八項認知功能各有 8 題。把同一項功能的 8 題分數加總，再換算成 0–100 分。每項分開計算，所以兩項都常用，分數就可以同時很高。",
        "範例中，內向直覺和外向思考排在前兩名。上次會議改期，你怎麼推想哪些進度會受影響？接著又怎麼調整分工和時程？"
      ]}
      practice={{prompt:"試選看看 · 計畫有變時，我會推想接下來可能發生什麼事。",hint:"點選一項看例子。這裡是練習，不計分。",choices:[
        ["很少","只有少數幾次，你會主動想到後續的影響。"],
        ["有時","有時你會想想接下來的變化，有時直接照新安排走。"],
        ["經常","大多數時候，你都會先想想這次變動會影響哪些事。"]
      ]}}
      handoff="正式測驗從「從不」到「幾乎每次」有五個選項。想稍後繼續，請保留目前的瀏覽器資料。"
      calculation={{title:"報告範例 · 每項原始分數為 8–40 分",rows:[["Ni 合計 36 分","87.5 分"],["Te 合計 32 分","75 分"]],note:"分數反映你自評的使用頻率，無法用來推算判斷的正確率。",link:["查看八維計分方式","#scoring"]}}
      sample={{title:"虛構範例 · 排名前兩項",detail:"依自評使用頻率排序，滿分 100 分",rows:[["內向直覺",87.5,100],["外向思考",75,100]],note:"送出後可免費查看八項分數、排序和圖表。需要完整報告和 PDF，可單次購買。",link:<SampleLink href={preview} label="查看完整報告範例"/>}}/>
  </div>;
  if(chapter.variant==="threeSteps" && l==="en")return <div data-frequency-view={chapter.variant}>
    <Journey action={<FlagshipPrimaryLink cta={primaryCta}/>} facts={["64 questions","About 13 minutes","No sign-up"]}
      titles={["Recall a change of plans","See how ratings add up","Compare two habits"]}
      paragraphs={[
        "Think of a meeting that got moved or a trip that changed at the last minute. How often did you respond the same way in similar situations? There’s no right answer.",
        "Each function has eight questions. We add the eight ratings and convert the total to a score from 0 to 100. The functions are scored independently, so you can score high on both.",
        "Introverted intuition (Ni) and extraverted thinking (Te) lead in the sample. When your meeting moved, how did you anticipate the knock-on effects? How did you reassign tasks and adjust deadlines?"
      ]}
      practice={{prompt:"Try it · When plans change, I think ahead to what might happen next.",hint:"Choose a frequency to see an example. This practice item isn’t scored.",choices:[
        ["Rarely","You can recall only a few occasions when you considered what might happen next."],
        ["Sometimes","You sometimes think ahead and sometimes just go along with the new plan."],
        ["Often","Most times a plan changes, you pause to work out what else might change as a result."]
      ]}}
      handoff="The test has five choices from Never to Almost always. To resume later, keep your data in the same browser."
      calculation={{title:"Sample totals · Range of 8–40",rows:[["Ni total: 36","87.5 / 100"],["Te total: 32","75 / 100"]],note:"Scores show how often you say you use a function. They can’t tell you how often your judgments are correct.",link:["How scoring works","#scoring"]}}
      sample={{title:"Sample report · Top two",detail:"Self-reported frequency, 0–100",rows:[["Ni",87.5,100],["Te",75,100]],note:"See all eight scores, the ranking and the chart for free. The full report and PDF are available as a one-time purchase.",link:<SampleLink href={preview} label="View the full sample report"/>}}/>
  </div>;
  if(chapter.variant==="threeSteps")return <div data-frequency-view={chapter.variant}>
    <Journey action={<FlagshipPrimaryLink cta={primaryCta}/>} facts={["64 道情境题","约 13 分钟","免注册"]}
      titles={["想起几次真实经历","看看频率怎样计分","对照两项常用做法"]}
      paragraphs={[
        "先想一次开会或出行计划有变的经历。回顾类似情况时，你通常会怎么做？按实际发生的频率选一档，题目没有标准答案。",
        "八项功能各有 8 道题。把同一项的八个答案相加，再换成 0–100 分。即使两项都很高，它们也不会分走彼此的分数。",
        "样张里，内倾直觉和外倾思维排在前两位。可以回想一次改期，你怎样预想后续影响，又怎样重新安排人手和时间？"
      ]}
      practice={{prompt:"频率练习 · 计划有变时，我会推想接下来会发生什么。",choices:[
        ["很少","只有个别几次会想到后续影响，可以选这一档。"],
        ["有时","有些时候会这样做，有些时候直接照新安排走。"],
        ["经常","在多数类似经历里，你都会主动想一想接下来的变化。"]
      ]}}
      handoff="正式作答从「从不」到「几乎每次」共五档。中途暂停时，请保留当前浏览器数据。"
      calculation={{title:"样张换算 · 每项原始分 8–40",rows:[["Ni 合计 36","87.5 分"],["Te 合计 32","75 分"]],note:"分数描述自报使用频率，无法告诉你有多少次判断正确。",link:["查看八维计分方法","#scoring"]}}
      sample={{title:"虚构样张 · 领先两项",detail:"按自报频率排序，满分 100",rows:[["内倾直觉",87.5,100],["外倾思维",75,100]],note:"交卷后免费查看八项分数、排序和图谱。完整报告和 PDF 可单次购买。",link:<SampleLink href={preview}/>}}/>
  </div>;
  const codeName = (k: Key) => processCopy[k][i];
  const sampleLabel = t(
    "Fictional report · self-reported frequency, 0–100",
    "虚构样张 · 自报使用频率，0–100 分",
    "虛構範例 · 自評使用頻率，0–100 分",
  );
  const paths = [
    "#cognitive-entry",
    "/" + l + "/tests/mbti-personality-test-16-personality-types",
    "/" + l + "/tests/jung-test",
  ];
  function functionsGrid(){
    return (<div className={s.grid} data-flagship-chart="moduleBreakdown">
              {chapter.cards.map((row, n) => (
                <article key={row.title}>
                  <small>
                    {n < 2
                      ? t("Taking in information", "接收信息", "接收資訊")
                      : t("Making judgments", "作出判断", "做判斷")}
                  </small>
                  <h3>{row.title}</h3>
                  <p>{row.text}</p>
                  <div className={s.links}>
                    {names
                      .filter((k) => k[0] === "SNTF"[n])
                      .map((k) => (
                        <a key={k} href={"#" + k.toLowerCase()}>
                          {k} · {codeName(k)} ↓
                        </a>
                      ))}
                  </div>
                </article>
              ))}
            </div>);
  }
  if (l === "en" && chapter.variant === "contextComparison") {
    const [plan,visit,compare]=chapter.cards;
    return <div data-frequency-view={chapter.variant}>
      <ChangeGuide intro={<>When two scores are close, a few changes in how often you report using each function can reverse their order. {chapter.lead}</>}
        chart={<PairedScores title="Why did Si and Se switch places for the same person?" kind={chapter.variant}
          labels={["First test · Planning visits","Retest · Leading tours"]} values={[["Si",62.5,62.5],["Se",56.25,68.75]]}
          note={<>This example shows self-reported frequency on a 0–100 scale. The eight Si responses total 28 both times. The Se total rises from 26 to 30. Under the <a href="#scoring">scoring rules</a>, that raises Se by 12.5 points, enough to put it ahead of Si.</>} />}
        examples={[
          [plan.title,plan.text],
          [visit.title,<>{visit.text} Of the <a href="#functions">eight cognitive functions</a>, Se best describes how you used an immediate cue here.</>],
        ]} question="How long should I wait before retaking the test?" caption="How similar were the situations?" rows={[
          ["Time frame","Three months before each test"],["Role","Planner or tour leader"],["Available information","Past records or live observations"],["Response","Estimate travel time or redirect the group"],
        ]} note="You can use both approaches on the same trip. Rerouting a group once tells you what you did that day. Think of several occasions to judge how often you do it.">
        <p><strong>{compare.title}.</strong> {compare.text} If you moved from scheduling trips at a desk to leading tours every day, you had more chances to react on the spot. Your ranking alone can’t tell you whether your habits changed.</p>
        <p>All 64 questions ask about the past three months. Retake the test a few days later and you’ll probably recall many of the same events. Wait until you’ve had several more chances to do similar tasks, then use the same test. The three months define what to recall. They don’t establish <a href="#validity">test-retest reliability</a>.</p>
      </ChangeGuide>
    </div>;
  }
  if (l === "zh-TW" && chapter.variant === "contextComparison") {
    const [plan,visit,compare]=chapter.cards;
    return <div data-frequency-view={chapter.variant}>
      <ChangeGuide intro={<>兩項功能分數接近時，只要有幾題選了不同的使用頻率，排名就可能對調。{chapter.lead}</>}
        chart={<PairedScores title="同一個人，Si 和 Se 的排名怎麼對調了？" kind={chapter.variant}
          labels={["第一次 · 主要負責籌備","第二次 · 經常在現場帶隊"]} values={[["Si 內向感覺",62.5,62.5],["Se 外向感覺",56.25,68.75]]}
          note={<>模擬兩次作答，以 0–100 分呈現自評的使用頻率。Si 的八題合計都是 28 分。Se 從 26 分升到 30 分，依<a href="#scoring">八維計分方式</a>換算後增加 12.5 分，超過 Si。這只是排名可能改變的一個例子。</>} />}
        examples={[
          [plan.title+"時，哪筆舊紀錄派上用場？",plan.text],
          [visit.title+"時，什麼讓你改變計畫？",<>{visit.text}對照<a href="#functions">八項認知功能</a>，這次你先注意到的是眼前的狀況。</>],
        ]} question="隔多久重測，才看得出習慣有沒有變？" caption="兩次想到的經驗適合放在一起比嗎？" rows={[
          ["回想的期間","每次作答前的三個月"],["負責的工作","籌備行程或帶隊"],["能取得的資訊","舊紀錄、現場狀況"],["實際做法","依經驗估算時間、當場分流"],
        ]} note="同一場參訪可能用到兩種做法。臨時改道只能說明當下的選擇，想知道自己有多常這樣做，還要回想其他場合。">
        <p><strong>{compare.title}。</strong>{compare.text}如果上次都在辦公室排行程，這次卻天天在外帶隊，自然有更多機會觀察現場。光看排名，很難判斷習慣有沒有改變。</p>
        <p>這 64 題都請你回想過去三個月的經驗。只隔幾天就重測，想到的可能還是同幾件事。等你又做過幾次類似的工作，再用同一份題本比較。三個月是回想的範圍，無法據此推算<a href="#validity">重測信度</a>。</p>
      </ChangeGuide>
    </div>;
  }
  if (l === "zh" && chapter.variant === "contextComparison") {
    const [plan,visit,compare]=chapter.cards;
    return <div data-frequency-view={chapter.variant}>
      <ChangeGuide intro={<>两项功能分数接近时，只要其中一项比上次多用几次，你选的频率档位就可能改变。{chapter.lead}</>}
        chart={<PairedScores title="同一个人，Si 和 Se 的顺序为什么对调了？" kind={chapter.variant}
          labels={["第一次 · 主要负责筹备","第二次 · 经常现场带队"]} values={[["Si 内倾感觉",62.5,62.5],["Se 外倾感觉",56.25,68.75]]}
          note={<>模拟作答，按 0–100 分展示两项自报频率。Si 的八题合计始终是 28 分。Se 从 26 分变成 30 分，按<a href="#scoring">八维计分方法</a>换算后增加了 12.5 分，越过了 Si。这里只演示一种可能的变化。</>} />}
        examples={[
          [plan.title+"时，先翻了哪一页旧记录？",<>{plan.text}比如，去年从车站走到入口用了二十分钟。新路线要多过两个路口，你照着上次的用时把集合时间提前了。这是借助过往经验作判断的例子。</>],
          [visit.title+"时，什么让你临时改了计划？",<>{visit.text}比如，看到闸机前已经排起长队，你立刻请后面的同学改走另一侧。对照<a href="#functions">八项认知功能</a>，这一次你先用到了眼前的线索。</>],
        ]} question="重测隔多久，才看得出习惯有没有变？" caption="两次回想的经历可比吗？" rows={[
          ["回想范围","各自近三个月"],["承担的角色","筹备者或领队"],["能看到的信息","旧记录、现场情况"],["实际做法","按经验估时、当场分流"],
        ]} note={<>同一场参观可以用到两种做法。一次临时改道只能说明当时的选择，要估计常用程度还得回顾其他场合。</>}>
        <p><strong>{compare.title}。</strong>{compare.text}如果第一次全在办公室排日程，第二次每天在外带队，观察现场的机会自然多了。这时只看名次，很难分清变化来自哪里。</p>
        <p>64 道题都请你回顾近三个月。隔几天再做，两次想到的多半还是同一批事。等你又经历几次相似的任务，再用同一题本复测。三个月是回忆范围，不能据此推算<a href="#validity">重测信度</a>。</p>
      </ChangeGuide>
    </div>;
  }
  if (l !== "zh" && chapter.variant === "documentedActivity") {
    return <div data-frequency-view={chapter.variant}>
      <HistoryCases intro={<>
        <p>{chapter.lead}</p>
        <p>{l === "en" ? "Select a portrait to check the historical record. Use the question on the card to recall a decision of your own. Write down what you saw or heard. On the next line, write what you concluded." : "點選人物卡查閱史料，再用卡片上的問題回想自己的經驗。先寫下當時看到或聽到的線索，另起一行，記下你根據這些線索做了什麼判斷。"}</p>
      </>} title={l === "en" ? "Connect one observation to your results" : "從一次觀察讀懂自己的榮格八維結果"} topics={l === "en" ? [
        ["Separate facts from predictions","You can check whether the last two deliveries arrived late. Expecting the next one to be late is a prediction.",["Compare sensing and intuition","#functions"]],
        ["Trace a decision","Before reassigning work, do you check the handoff rules first or ask what made the task difficult for a colleague?",["Explore how you make judgments","#compare"]],
        ["Look for approaches you use together","You might check past records and often anticipate trends, too. How does the report show two similar scores?",["Read tied scores","#sample"]],
        ["Check how often it happened","Think back over the last three months. Did you regularly take that step, or does one vivid example come to mind?",["Check the scoring method","#scoring"]],
        ["Change the setting","Compare the notes you take when leading a meeting with those you take when listening. What changes?",["Understand retest differences","#retest"]],
        ["Choose your question","How do you gather information? Why do you take on a certain role? Those questions call for different assessments.",["Choose a test by the question it answers","#apply"]],
      ] : [
        ["分辨觀察與預測","「前兩次都延遲交件」可以查紀錄。「下次也會延遲」則是根據紀錄做的預測。",["分辨感覺與直覺","#functions"]],
        ["找出判斷的依據","調整分工時，你會先確認交接規定，還是先了解同事遇到什麼困難？",["了解判斷方式","#compare"]],
        ["兩種做法都很常用","你可能既重視過去的紀錄，也常推測未來的趨勢。兩項分數相近時，報告會怎麼呈現？",["看懂並列分數","#sample"]],
        ["確認使用頻率","回想過去三個月，你經常這麼做，還是只有一次經驗讓你印象特別深？",["查看計分方式","#scoring"]],
        ["換個情境想想","同樣是開會，擔任主持人和在一旁聆聽時，你記下的重點有什麼不同？",["了解重測差異","#retest"]],
        ["釐清想問的問題","你想了解自己平常怎麼蒐集線索，還是想知道自己為什麼願意扮演某個角色？這兩個問題適合用不同的測驗探索。",["依問題選擇測驗","#apply"]],
      ]}>
        <HistoryPortraitGrid locale={l} stories={cognitive.portraits} />
      </HistoryCases>
    </div>;
  }
  if (l === "zh" && chapter.variant === "documentedActivity") {
    return <div data-frequency-view={chapter.variant}>
      <HistoryCases intro={<>
        <p>{chapter.lead}</p>
        <p>点开人物卡核对史料，再用卡上的问题回想自己的做法。先写下当时看到或听到的线索，另起一行写你据此作出的判断。</p>
      </>} title="从一条观察读懂自己的八维结果" topics={[
        ["看见了什么","“两次交付都迟了”可以查记录。“下次还会迟”是根据记录作出的预测。",["区分感觉与直觉","#functions"]],
        ["凭什么作决定","调整分工时，你先检查交接规则，还是先了解同事遇到了什么困难？",["理解判断方式","#compare"]],
        ["两种做法都常用","你可以既重视记录，也常推想趋势。看看两项得分接近时，报告怎样呈现。",["读并列分数","#sample"]],
        ["核对使用频率","回想近三个月，这一步是经常做，还是只有一次让你印象特别深？",["核对计分","#scoring"]],
        ["换个情境再看","同样是开会，主持时和旁听时，你记下的内容有什么不同？",["理解重测差异","#retest"]],
        ["分清自己想问什么","想了解平时怎样收集线索，和想知道自己为什么愿意承担某个角色，适合问不同的问题。",["按问题选择合适的测评","#apply"]],
      ]}>
        <HistoryPortraitGrid locale={l} stories={cognitive.portraits} />
      </HistoryCases>
    </div>;
  }
  if(chapter.variant==="assessmentBoundary" && l!=="zh"){
    const [functions, preferences, roles] = chapter.cards;
    return <div data-frequency-view={chapter.variant}>
      {l==="en" ? <ToolComparison tools={[
        [ScanSearch,"Clues",functions.title,"Retrace a decision",functions.text,"Compare the eight functions","#functions"],
        [Split,"MBTI",preferences.title,"Look for patterns across situations",preferences.text,"Explore the MBTI test",paths[1]],
        [Drama,"Roles",roles.title,"Consider why you take on a role",roles.text,"Explore the 12 archetypes",paths[2]],
        [SlidersHorizontal,"Traits","Big Five personality test","Look at different facets of a trait",
          "You speak up when you disagree in a meeting but rarely join the small talk afterward. Calling yourself an introvert or an extravert leaves something out. Big Five facets let you examine assertiveness and sociability separately.",
          "Meet the five traits","/en/tests/big-five-personality-test-ocean-model"],
      ]} choices={[
        ["How would functions and archetypes explain the same disagreement?",
          <><strong>Describe a time you stepped in to help. Use two sentences.</strong> In the first, say what you noticed. A colleague went quiet after a shift change, so you asked what problems the new hours might cause. That illustrates Extraverted Feeling (Fe).</>,
          "In the second, say why you stayed to help. Did you want your colleague to get to school pickup on time, or did you want a shift policy everyone could use? Either motive could lead you to ask the same question."],
        ["What if my function scores and MBTI result seem to disagree?",
          "You might prefer Thinking on an MBTI assessment and still say you often consider how decisions affect other people. You could listen to each colleague’s concerns and then apply the same rule to every shift request.",
          <>Check <a href="#scoring">how the eight functions are scored</a> and recall how often you did each of those things in the past three months. Each score tracks a separate frequency. A high score on one function doesn’t push another down, and the scores don’t convert directly to four letters.</>],
      ]} closing="Answer 64 scenario questions without signing up. You’ll get all eight scores, their ranking and a chart for free. Think back to a memorable discussion. Which of your lower-ranked approaches did you also use?"
      href={paths[0]} action="Start or resume the test" /> : <ToolComparison tools={[
        [ScanSearch,"八維",functions.title,"回想做判斷時採用的線索",functions.text,"對照八項認知功能","#functions"],
        [Split,"MBTI",preferences.title,"比較不同情境下的偏好",preferences.text,"查看 MBTI 測驗",paths[1]],
        [Drama,"原型",roles.title,"了解自己經常扮演的角色",roles.text,"認識十二原型",paths[2]],
        [SlidersHorizontal,"五大","五大人格測驗","從不同面向了解同一項特質",
          "開會時你敢提出不同意見，散會後卻很少主動加入閒聊。只說自己外向或內向，似乎都不太貼切。五大人格測驗把外向性分成幾個面向，可以分開看你表達主張和參與社交活動的傾向。",
          "認識五項人格特質","/zh-TW/tests/big-five-personality-test-ocean-model"],
      ]} choices={[
        ["同一次意見不合，八維和原型會怎麼看？",
          <><strong>試著用兩句話寫下你出面協調的經過。</strong>第一句寫你注意到什麼。例如，剛換班的同事突然安靜下來，你先問他新班表讓他遇到哪些困難。這個例子能幫你理解外向情感（Fe）。</>,
          "第二句寫你為什麼願意留下來幫忙。你希望同事能準時去接孩子，還是想訂出一套大家都能用的換班辦法？兩種動機都可能讓你問出同一個問題。"],
        ["八維結果和 MBTI 看起來不一致，怎麼辦？",
          "假設你的 MBTI 結果偏向思考，做八維測驗時，卻也常勾選「留意決定對別人的影響」。你可以先聽取同事的意見，再依同一套規則審核每個人的換班申請。",
          <>對照<a href="#scoring">八維計分方式</a>，想想過去三個月你有多常這麼做。八項分數分別記錄使用頻率，一項得分高不會讓另一項自動變低，也無法把分數直接換算成四個字母。</>],
      ]} closing="想知道自己通常先注意哪些線索，可以免註冊回答 64 道情境題。交卷後可免費查看八項分數、排序和圖譜。回想一次印象深刻的討論，看看你當時還用到了哪些排名較後面的做法。"
      href={paths[0]} action="開始或繼續作答" />}
    </div>;
  }
  if(chapter.variant==="assessmentBoundary"){
    const [functions, preferences, roles] = chapter.cards;
    return <div data-frequency-view={chapter.variant}>
      <ToolComparison tools={[
        [ScanSearch,"八维",functions.title,"回看做判断时用到的线索",functions.text,"对照八项功能","#functions"],
        [Split,"MBTI",preferences.title,"比较不同场景里的偏好",preferences.text,"查看 MBTI 测试",paths[1]],
        [Drama,"原型",roles.title,"理解自己反复承担的角色",roles.text,"查看十二原型",paths[2]],
        [SlidersHorizontal,"大五","大五人格测试","细看同一种特质的不同表现",
          "如果你在会上敢于表达异议，散会后却很少主动加入闲聊，单说自己外向或内向都显得笼统。大五把外向性分成更具体的侧面，让你分别观察表达主张和参与社交的倾向。",
          "认识大五的五个维度","/zh/tests/big-five-personality-test-ocean-model"],
      ]} choices={[
        ["同一次分歧，八维和原型会怎样解释？",
          <><strong>试着把“我在协调”拆成两句话。</strong>第一句写你注意到了什么。比如，刚换班的同事没再发言，你先问他新安排会带来哪些困难。这段经历可以帮助你理解外倾情感（Fe）。</>,
          "第二句写你为什么愿意留下来帮忙。你想让他有时间接孩子，还是想定下一套以后谁都能用的换班办法？两种理由都可能让你开口问同一个问题。"],
        ["八维结果和 MBTI 看起来不一致怎么办？",
          "假设你在 MBTI 中偏向思考，同时在八维中也常选“留意决定对别人的影响”。你完全可以先听取意见，再按同一条规则处理每个人的申请。",
          <>对照<a href="#scoring">八维计分方法</a>，回忆近三个月里你多常这样做。八项分数分别记录频率，一项高分不会自动压低另一项，也无法直接换算成四个字母。</>],
      ]} closing="想知道自己通常先看什么线索，可以免注册完成 64 道情境题。交卷后免费查看八项分数、排序和图谱。挑一次印象深刻的讨论，看看你还用到了哪项分数靠后的做法。"
      href={paths[0]} action="开始或继续作答" />
    </div>;
  }
  if(chapter.variant==="layeredReport"){
    const introCopy = l==="zh" ? opening.cognitive : l==="zh-TW" ? twOpening.cognitive : enOpening.cognitive;
    return <div className={s.chapter} data-frequency-view={chapter.variant}>
      <Value copy={introCopy}>
        <figure className={s.functionProfile}>
          <figcaption>{introCopy.chartTitle}<small>{sampleLabel}</small></figcaption>
          {([["Ni", "Ne", "Si", "Se"], ["Te", "Ti", "Fe", "Fi"]] as const).map((group, index) => (
            <div key={group[0]}>
              <h3>{introCopy.groupLabels[index]}</h3>
              <dl>{group.map(key => (
                <div key={key}>
                  <dt><b>{key}</b>{codeName(key)}</dt>
                  <dd>
                    <span aria-hidden="true"><i style={{width: profile.scores[key] + "%"}} /></span>
                    <strong>{profile.scores[key]}</strong>
                  </dd>
                </div>
              ))}</dl>
            </div>
          ))}
          <p>{introCopy.chartNote}</p>
        </figure>
      </Value>
    </div>;
  }
  if(chapter.variant==="transformScore")return <div data-frequency-view={chapter.variant}>
    {l==="zh" ? <CognitiveScoring /> : l==="zh-TW" ? <CognitiveScoringTw /> : <CognitiveScoringEn />}
  </div>;

  if(l!=="zh" && chapter.variant==="moduleBreakdown"){
    return <div className={s.chapter} data-frequency-view={chapter.variant}>
      <LocalizedCognitiveDefinition locale={l} source={source}>{functionsGrid()}</LocalizedCognitiveDefinition>
    </div>;
  }
  if(l==="zh" && chapter.variant==="moduleBreakdown"){
    return <div className={s.chapter} data-frequency-view={chapter.variant}>
      <CognitiveDefinition source={source}>{functionsGrid()}</CognitiveDefinition>
    </div>;
  }
  if(l!=="zh" && chapter.variant==="groupedDimensions"){
    const choice=(key:Key)=>({key,name:codeName(key),score:profile.scores[key],
      definition:processCopy[key][i+3],example:cognitive.examples[key],href:link(key)});
    return <div className={matrix.body} data-frequency-view={chapter.variant}>
      <p>{l==="en"?"Start with two functions that share a capital letter. Ni and Ne both work with clues. Ni draws them together to anticipate a likely outcome. Ne uses them to generate alternatives. ":"看榮格八維的結果時，可以先把大寫字母相同的兩項放在一起。Ni 和 Ne 都從線索出發，Ni 會推想事情可能往哪個方向發展，Ne 會找出其他可能。"}{chapter.lead}</p>
      <FunctionPairs locale={l} pairs={[[choice("Ni"),choice("Ne")],[choice("Si"),choice("Se")],
        [choice("Ti"),choice("Te")],[choice("Fi"),choice("Fe")]]}/>
      {l==="en"?<>
        <h3>Why do Ne and Fe look so different if both score 50?</h3>
        <p><strong>The same score can describe two different actions.</strong> In this <Link href={preview} prefetch={false}>sample report</Link>, the person rated both actions equally frequent. When a project slips, “Could we deliver it in stages?” opens up another option. “Who would have to do extra work if we did that?” shifts the focus to the people affected.</p>
        <p>Think back to a recent discussion and write down the first two things you said. What options did you suggest? How did you check the impact on others? Your own words can show the difference more clearly than a ranking can.</p>
        <details><summary>Do two scores of 50 mean I spend half my time on each?</summary>
          <p>No. Each function has its own questions and a separate <a href="#scoring">frequency score</a>. You can suggest an alternative and listen to a colleague’s concerns in the same conversation. The eight scores don’t divide up your time.</p>
        </details>
      </>:<>
      <h3>Ne 和 Fe 都是 50 分，為什麼做法差這麼多？</h3>
      <p><strong>兩種做法出現得一樣頻繁，關注的事卻不同。</strong>在<Link href={preview} prefetch={false}>這份八維報告範例</Link>中，兩項的自評頻率相同。聽到專案要延期，問「能不能先交付一部分？」是在找替代方案。接著問「分批交付會讓誰多做一次工？」就把注意力轉向受影響的人。</p>
      <p>回想最近一次討論，寫下你最先說的兩句話。你提出了哪些選擇？又怎麼確認對別人的影響？把原話放回當時的情境，比只看功能排名更容易分辨這兩種做法。</p>
      <details><summary>兩項都得 50 分，代表各占一半的時間嗎？</summary>
        <p>每項功能都有自己的題目，各自依<a href="#scoring">頻率選項換算分數</a>。同一場討論裡，你可以提出方案，也可以聽取意見。八項分數無須加總成 100%。</p>
      </details>
      </>}
    </div>;
  }
  if(l==="zh" && chapter.variant==="groupedDimensions"){
    const choice=(key:Key)=>({key,name:codeName(key),score:profile.scores[key],
      definition:processCopy[key][4],example:cognitive.examples[key],href:link(key)});
    return <div className={matrix.body} data-frequency-view={chapter.variant}>
      <p>读荣格八维时，可以先把大写字母相同的两项放在一起。Ni 和 Ne 都从线索出发，前者推想事情可能往哪里发展，后者寻找还有哪些可能。{chapter.lead}</p>
      <FunctionPairs pairs={[[choice("Ni"),choice("Ne")],[choice("Si"),choice("Se")],
        [choice("Ti"),choice("Te")],[choice("Fi"),choice("Fe")]]}/>
      <h3>Ne 和 Fe 都是 50 分，为什么看起来很不一样？</h3>
      <p><strong>相同的分数可以对应完全不同的行动。</strong>在<Link href={preview} prefetch={false}>这份八维报告</Link>里，两项的自报频率相同。听说项目延期，问「能不能先交付一部分」是在找备选方案。追问「分批交付会给谁添麻烦」则把注意力转向了其他人的处境。</p>
      <p>回想一次你参与的讨论，记下自己最先说的两句话。你提出了什么选择，又怎样核对它对别人的影响？把原话放回当时的场景，比单看两个字母的排名更容易分清自己的做法。</p>
      <details><summary>两项都得 50 分，说明各占一半时间吗？</summary>
        <p>每项都有各自的题目，分别按<a href="#scoring">频率选项换算</a>。同一次讨论里可以既提方案又听取意见，八个分数并不分摊同一段时间。</p>
      </details>
    </div>;
  }
  if(chapter.variant==="relationshipMap"){
    const pairChart=(<div key="pairs"><small>{sampleLabel}</small>{pairs.map(([a,b])=><div key={a} className={s.pair}><span>{a}　{profile.scores[a]}</span><b>↔</b><span>{b}　{profile.scores[b]}</span></div>)}</div>);
    const meanChart=(<div key="means"><small>{sampleLabel}</small>{means.map(([k,a,b])=>{
          const v=profile.balance[k],n=k==="I/E"?4:2;
          return <div key={k} className={s.mean}><b>{k}　{v.left} − {v.right} = {v.difference}</b><br/><small>({a}) ÷ {n}　/　({b}) ÷ {n}</small></div>;
        })}</div>);
    const orderChart=(<div className={s.stack}>
              {Object.entries(stacks).map(([id, seq]) => (
                <a key={id} href={link(id)}>
                  <b>{id.toUpperCase()}</b>
                  <span>{seq.join(" → ")}</span>
                </a>
              ))}
            </div>);
    if(l==="en")return <div data-frequency-view={chapter.variant}>
      <Science intro={["Can you look for patterns and check the details too?",
        "Customers have started arriving later at your shop. You wonder if the nearby school has changed its hours. Then you step outside to see which way people are coming from. You’ve gone from a hunch about a trend to a check on the ground.",
        <>In <strong>type dynamics</strong>, introverted Intuition (Ni) and extraverted Sensing (Se) offer two ways to describe those steps. Pairing them on a function axis helps you think about how you move between interpreting a pattern and observing what’s happening.</>,
        <>FermatMind <a href="#scoring">scores each function separately</a>. You can score high on both. Their scores don’t have to add up to 100. All the figures below come from one fictional report.</>,
        <a key="source" href={source}>Myers &amp; Briggs Foundation · Type dynamics</a>
      ]} model={{title:"Three ways to read one report",instruction:"Choose a comparison to see an example.",root:["Eight frequency scores","Fictional example · 0–100 each"],branches:[
        ["1","Pair","Ni and Se","Inferences and observations","87.5 vs. 12.5","This person often infers a trend and less often checks it on the spot. Next time the rush starts late, they could jot down what they see before explaining why."],
        ["2","Gap","N and S","Intuition and Sensing","50 points apart","The two Intuition scores average 68.75. The two Sensing scores average 18.75. Subtracting them shows the gap in reported frequency between the two groups."],
        ["3","Order","Ni and Te","Compare possible types","INTJ example","After forming a hunch, do you plan how to test it or ask how coworkers feel about the change? Compare a real decision with the auxiliary functions in the INTJ and INFJ rows."]
      ],caption:"The first two comparisons use your scores. The third uses a theoretical order to suggest a question you can check against experience."}}
      comparison={[
        ["How can the two sides of an axis work together?",chapter.cards[0].text,<>Look at the third row. Ti helps you check whether your explanation holds together. Fe prompts you to ask whether the staff understand the new plan. <a href="#functions">Compare all eight functions</a>.</>,pairChart],
        ["Can similar averages hide a large gap?",chapter.cards[1].text,"Both averages can be high. Here, the introverted and extraverted groups are only 6.25 points apart, but Ni and Se differ by 75 points. Check individual scores to see which approaches you use often.",meanChart]
      ]} supplement={<div><h3>How do I read the 16 function stacks?</h3><p>Read each row from left to right for the dominant, auxiliary, tertiary and inferior functions. Interpretations differ on the orientation of the third function. Find two rows with the same first function, compare the second and open both examples.</p>{orderChart}</div>}
      heading="How far can we go from a score to a type?" studies={[
        ["Do the scores divide people into distinct groups?","468 people","Participants aged 19 to 93","McCrae and Costa compared the MBTI with a five-factor personality inventory. Their results favored four continuous dimensions over sharp divisions between types. The study examined the MBTI. It can’t establish how precisely FermatMind measures eight frequencies.",<a key="mc" href="https://doi.org/10.1111/j.1467-6494.1989.tb00759.x">McCrae and Costa (1989) · Types and dimensions</a>],
        ["Does a familiar description confirm the order?","3 criteria","Ways to evaluate a theory","Stein and Swan asked whether type theory fits known facts, can be tested and is internally consistent. When a description rings true, recall a time you used the same functions in reverse order. Which explanation accounts for both experiences?",<a key="stein" href="https://swanpsych.com/publications/SteinSwanMBTITheory_2019.pdf">Stein and Swan (2019) · Review of type theory</a>]
      ]} note={["Why might my report show no type?",<>FermatMind compares your eight scores with 16 reference orders. Close matches leave several possibilities open. A very flat profile gets no type label. You can still <a href="#sample">use the sample report to interpret the scores</a>.</>]}/>
    </div>;
    if(l==="zh-TW")return <div data-frequency-view={chapter.variant}>
      <Science intro={["推想趨勢和觀察現場，可以兩種都常用嗎？",
        "這幾天，店裡的人潮都比平常晚到。你猜附近學校改了放學時間，於是走到門口，看看客人從哪個方向過來。你先從變化推想原因，再到現場找線索。",
        <>從<strong>類型動力學</strong>來看，可以用內向直覺（Ni）和外向感覺（Se）理解這兩個步驟。把它們放在同一條功能軸上，方便你回想自己如何在推測和觀察之間來回核對。</>,
        <>費馬將兩項功能<a href="#scoring">分開計分</a>。兩項都可能高，加起來也不必等於 100 分。下圖沿用同一份虛構範例。</>,
        <a key="source" href={source}>邁爾斯與布里格斯基金會 · 類型動力學</a>
      ]} model={{title:"同一份答卷的三種讀法",instruction:"點選一項看範例",root:["八項自評頻率","虛構範例 · 每項 0–100 分"],branches:[
        ["軸","對照做法","Ni 和 Se","推測與觀察","87.5 和 12.5","這位填答者常推想趨勢，比較少到現場確認。下次發現人潮變化時，可以先記錄現場看到的情況，再解釋原因。"],
        ["差","比較平均","N 和 S","直覺與感覺","相差 50 分","兩項直覺的平均是 68.75 分，兩項感覺的平均是 18.75 分。兩者相減，就能比較這兩組做法的自評頻率。"],
        ["序","核對順序","Ni 和 Te","比較可能的類型","以 INTJ 為例","推想原因後，你會先安排查證步驟，還是先聽聽同事的感受？回想一次實際經驗，再比較 INTJ 和 INFJ 的輔助功能。"]
      ],caption:"前兩種讀法用的是作答分數。第三種借用理論上的順序提出問題，需要回到實際情境中核對。"}}
      comparison={[
        ["功能軸兩端怎麼配合？",chapter.cards[0].text,<>看第三列。Ti 幫你檢查解釋是否前後一致，Fe 提醒你確認店員是否理解新安排。<a href="#functions">對照八項認知功能的例子</a></>,pairChart],
        ["兩組平均接近，單項也會接近嗎？",chapter.cards[1].text,"範例裡，內向和外向兩組平均只差 6.25 分，Ni 和 Se 卻差了 75 分。想知道自己常用哪一種做法，還是要回頭看單項分數。",meanChart]
      ]} supplement={<div><h3>怎麼查 16 型的參考順序？</h3><p>由左到右依序是主導、輔助、第三和劣勢功能。第三功能的內外向仍有不同解讀。先找出第一項相同的兩列，比較第二項，再點開各自的例子。</p>{orderChart}</div>}
      heading="從分數推論類型，研究支持到哪一步？" studies={[
        ["分數能把人明確分成兩類嗎？","468 人","受測者年齡介於 19 至 93 歲","McCrae 與 Costa 比較 MBTI 和五因素人格測驗的結果，發現四項指標更適合看成連續向度，無法劃出截然不同的類型。研究用的是 MBTI，無法據此判斷費馬八項分數的精確度。",<a key="mc" href="https://doi.org/10.1111/j.1467-6494.1989.tb00759.x">McCrae 與 Costa（1989）· 類型與向度</a>],
        ["描述很像自己，就能證明功能順序嗎？","3 項","評估理論的標準","Stein 與 Swan 從是否符合已知事實、能否檢驗和內部是否一致來評析類型理論。看到符合自己的描述時，試著找一次順序相反的經驗，再看哪個解釋更說得通。",<a key="stein" href="https://swanpsych.com/publications/SteinSwanMBTITheory_2019.pdf">Stein 與 Swan（2019）· 類型理論評析</a>]
      ]} note={["為什麼有時看不到參考類型？",<>費馬會將八項結果與 16 種順序比較。幾個類型都很接近時，報告會保留多種可能。分數太平均時，就不指定類型。即使沒有類型標籤，也能<a href="#sample">用報告範例練習解讀分數</a>。</>]}/>
    </div>;
    return <div data-frequency-view={chapter.variant}>
    <Science intro={["推想趋势和核对现场，能同时常用吗？",
      "一家店的客流连续几天往后推迟。你猜附近学校换了放学时间，又到门口看看人群从哪里来。前一步从变化推想原因，后一步核对眼前的细节。",
      <>在<strong>类型动力学</strong>里，可以把这两步分别放在内倾直觉（Ni）和外倾感觉（Se）下理解。把它们放在同一条轴上，方便来回追问自己的推测和观察怎样配合。</>,
      <>费马对两项<a href="#scoring">分别计分</a>，两项都可以高，总和也不必等于 100。图中的数字来自同一份虚构样张。</>,
      <a key="source" href={source}>迈尔斯与布里格斯基金会 · 类型动力学</a>
    ]} model={{title:"同一份答卷的三种读法",root:["八项自报频率","虚构样张 · 每项 0–100 分"],branches:[
      ["轴","对照做法","Ni 和 Se","推测与观察","87.5 和 12.5","这个人常推想趋势，较少当场核对。下一次发现客流变化，可以先记下现场证据，再解释原因。"],
      ["差","比较均值","N 和 S","直觉与感觉","相差 50 分","把两项直觉分平均得到 68.75，两项感觉分平均得到 18.75。差值概括两组做法的频率差异。"],
      ["序","核对顺序","Ni 和 Te","查找候选","以 INTJ 为例","推想原因后，是先安排验证步骤，还是先听同事的感受？可把实际经历与 INTJ 和 INFJ 的辅助功能对照。"]
    ],caption:"前两种读法用答卷中的数值。第三种读法借用理论顺序来提出问题，还要回到具体情境中核实。"}}
    comparison={[
      ["功能轴两端怎样配合？",chapter.cards[0].text,
        <>试着读第三行。Ti 帮你检查解释能否自圆其说，Fe 提醒你确认店员是否理解新安排。<a href="#functions">逐项对照八种做法</a>。</>,
        pairChart],
      ["均值接近，代表各项都接近吗？",chapter.cards[1].text,
        "样张中，内倾和外倾两组均值只差 6.25 分，单看 Ni 和 Se 却差了 75 分。要找出常用的具体做法，仍要看单项。",
        meanChart]
    ]} supplement={<div><h3>16 型参考顺序怎样查？</h3><p>从左到右依次为主导、辅助、第三和劣势功能。第三功能的内外倾方向有不同解释。先找首项相同的两行，比较第二项，再点开各自的例子。</p>
            {orderChart}
    </div>} heading="从分数到类型，研究支持哪一步？" studies={[
      ["分数能把人清楚分成两类吗？","468 人","19 至 93 岁的受测者","McCrae 和 Costa 将 MBTI 与五因素人格测量作比较，结果更支持把四项指标看成连续维度，没有支持泾渭分明的类型划分。研究使用的是 MBTI，不能据此判断费马八项分数的精度。",
        <a key="mc" href="https://doi.org/10.1111/j.1467-6494.1989.tb00759.x">McCrae 与 Costa（1989）· 类型与维度</a>],
      ["觉得描述很像自己，能证明顺序吗？","3 项","评估理论的标准","Stein 和 Swan 从已有事实、能否检验和内部一致性三个角度评析类型理论。读到符合经历的描述时，也可以找一次顺序相反的经历，看看哪种解释更经得起比较。",
        <a key="stein" href="https://swanpsych.com/publications/SteinSwanMBTITheory_2019.pdf">Stein 与 Swan（2019）· 类型理论评析</a>]
    ]} note={["为什么有时看不到参考类型？",<>费马会把八项结果与 16 种顺序比较。候选接近时保留多种解释，分布太平时不指定类型。即使没有类型标签，也可以<a href="#sample">用样张练习读分</a>。</>]}/>
  </div>;
  }
  function body() {
    switch (chapter.variant) {
      case "evidenceScope":
      case "partiallyOpen":
        return null;
    }
  }
  if(chapter.variant==="distributionCases"){
    return <div data-frequency-view={chapter.variant}>
      {l==="en"?<ReportGuide locale={l} summary={[
        ["Free chart","Which approaches come first?","Ni 87.5","Te 75",<>This person often anticipates what might happen next, then organizes the work. The 12.5-point gap reflects <a href="#scoring">how often they report using each approach</a>. It tells us nothing about how accurate their predictions are.</>],
        ["Reference type","Why are there two orders?","Score: Ti","INTJ: Fi",<>This sample lists INTJ as a possible match. Check <a href="#balance">how each order is determined</a>. The score ranking comes from the answers. The reference order comes from the type model.</>]
      ]} title="What do these three comparisons tell you?" hint="Select a pair and recall a similar moment from the past three months." scale="Self-reported frequency · 0–100"
      pairs={[
        {label:"Top two scores",question:"When plans change, what do you do first?",rows:[["Ni","Introverted Intuition","87.5",87.5],["Te","Extraverted Thinking","75",75]],title:"One action can follow the other",note:"A deadline moves up. You realize the team may run out of time for testing, then ask a colleague to take on some checks. Which step do you usually take first?"},
        {label:"A tie at 50",question:"Do equal scores mean the same thing?",rows:[["Ne","Extraverted Intuition","50",50],["Fe","Extraverted Feeling","50",50]],title:"The same frequency, different cues",note:"In a meeting, you might suggest another approach or notice a quiet colleague and invite them to speak. Can you recall a time you did each of those things?"},
        {label:"Third in each order",question:"Why does Ti come third in one list and Fi in the other?",rows:[["Ti","Introverted Thinking","62.5",62.5],["Fi","Introverted Feeling","37.5",37.5]],title:"Both scores come from the same answers",note:"Ti ranks third by score. Fi comes third in the INTJ reference order and still scores 37.5. When did you stop to check a definition? When did a personal commitment guide a decision?"}
      ]} end={["What should I compare next time?",<>Write down your first reaction to a change of plan this week. When you <a href="#retest">take the test again</a>, check whether your work or your opportunities to use each approach have changed. The optional paid report includes examples of responses to stress and ways to communicate.</>]}
       sample={<FullExample href={preview}>Explore the full sample report</FullExample>}/>:l==="zh-TW"?<ReportGuide locale={l} summary={[
        ["免費圖譜","我最常用哪些做法？","Ni 87.5","Te 75",<>這位填答者常先推想事情會怎麼發展，再安排分工。依<a href="#scoring">使用頻率計分</a>，兩項相差 12.5 分。光看分數，無法判斷預測有多準。</>],
        ["參考類型","為什麼有兩種排序？","自評 Ti","參考 Fi",<>這份範例列出 INTJ 作為參考。讀到第三個功能時，先確認<a href="#balance">排序的依據</a>。一份依照這次作答的分數排列，另一份依照類型模型排列。</>]
      ]} title="同一張圖譜，能看出哪三種分數關係？" hint="切換下方的分數組合，想想近三個月有沒有類似的經驗。" scale="自評使用頻率 · 0～100 分"
      pairs={[
        {label:"排名前兩項",question:"計畫臨時有變，先想影響還是先分工？",rows:[["Ni","內向直覺","87.5",87.5],["Te","外向思考","75",75]],title:"兩個動作可以接著發生",note:"交件日提前了，你先想到測試時間可能不夠，接著請同事分擔檢查工作。回想最近一次趕著交件，你習慣先做哪一步？"},
        {label:"兩項同分",question:"同樣是 50 分，代表同一件事嗎？",rows:[["Ne","外向直覺","50",50],["Fe","外向情感","50",50]],title:"使用頻率相同，留意的線索不同",note:"開會時，你可能會提出另一套方案，也會留意誰還沒發言，邀請對方說說看。試著替這兩種做法各找一個例子。"},
        {label:"兩種排序",question:"為什麼排第三的功能不一樣？",rows:[["Ti","內向思考","62.5",62.5],["Fi","內向情感","37.5",37.5]],title:"兩個分數都來自這次作答",note:"依分數排序，Ti 排第三。INTJ 參考順序的第三項是 Fi，分數仍是 37.5。想想哪一次你先釐清定義，哪一次你依照對別人的承諾做決定。"}
      ]} end={["下次測驗時，先比較什麼？",<>記下這週計畫有變時的第一個反應。等到<a href="#retest">再次作答</a>，看看工作情境和運用這些做法的機會有沒有改變。想進一步了解壓力下的反應和溝通範例，可以單次選購完整報告。</>]}
       sample={<FullExample href={preview}>查看完整八維報告範例</FullExample>}/>:<ReportGuide summary={[
        ["免费图谱","哪些做法最常用？","Ni 87.5","Te 75",<>这位答题者常先推想事情的发展方向，再安排分工。按<a href="#scoring">频率计分</a>，两项相差 12.5 分，不能据此判断他预测得有多准。</>],
        ["参考类型","两种顺序从哪里来？","实测 Ti","参考 Fi",<>这份样张还给出了 INTJ 作为参考。读到第三位时，先认清<a href="#balance">两种排列依据</a>。实测顺序取自回答，参考顺序取自类型模型。</>]
      ]} title="同一份图谱，怎样读出三种关系？" hint="切换一组分数，想想最近三个月有没有类似经历。" scale="自报使用频率 · 0–100 分"
      pairs={[
        {label:"前两项",question:"计划临时有变，先想方向还是先排分工？",rows:[["Ni","内倾直觉","87.5",87.5],["Te","外倾思维","75",75]],title:"两个动作可以接连发生",note:"比如交付日提前，先想到测试时间可能不够，再请同事接手一部分检查。可以回想自己通常从哪一步开始。"},
        {label:"得分相同",question:"两个 50 分说的是同一件事吗？",rows:[["Ne","外倾直觉","50",50],["Fe","外倾情感","50",50]],title:"频率相同，关注的线索不同",note:"会上提出另一套方案，和留意谁还没说话、邀请对方参与，都可能经常发生。同分时可以分别找例子。"},
        {label:"两种第三位",question:"为什么排第三的功能变了？",rows:[["Ti","内倾思维","62.5",62.5],["Fi","内倾情感","37.5",37.5]],title:"两个数都来自这次作答",note:"按分数排，Ti 位列第三。INTJ 参考序列第三位的 Fi 仍保留原分。可以分别回想自己何时核对定义，何时依据个人承诺作决定。"}
      ]} end={["下次再测，先看哪一项？",<>先记下这周一次计划变更时的第一反应。等到<a href="#retest">再次作答</a>，核对工作情境和使用机会有没有改变。需要进一步看压力下的表现和沟通示例，可选购完整报告。</>]}
       sample={<FullExample href={preview}>查看完整八维报告样张</FullExample>}/>}
      <EmbeddedSample className={s.embedded}><ReportPreview locale={l} /></EmbeddedSample>
    </div>;
  }
  if (chapter.variant === "evidenceScope") {
    return <div data-frequency-view={chapter.variant}>{l==="zh"?<CognitivePractice />:l==="en"?<CognitivePracticeEn/>:<CognitivePracticeTw/>}</div>;
  }
  return (
    <div className={s.chapter} data-frequency-view={chapter.variant}>
      <p className={s.lead}>{chapter.lead}</p>
      {body()}
    </div>
  );
}
