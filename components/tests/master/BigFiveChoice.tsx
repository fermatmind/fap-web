import { SlidersHorizontal, MessagesSquare, UsersRound, Compass } from "lucide-react";
import { toolLinks } from "@/content/tests/flagship/big5/zh";
import { ToolComparison } from "./ToolComparison";

export function BigFiveChoice() {
  return <ToolComparison tools={[
    [SlidersHorizontal,"大五","大五人格测试","用连续分数描述特质",
      "把主动表达和享受社交分开观察。你可能常约朋友见面，讨论方案时却习惯听到最后才表态。外向性总分概括了好几种表现，想知道哪些地方有反差，可以再看具体侧面。",
      "对照外向性的不同侧面","#trio-exploration"],
    [MessagesSquare,"MBTI","MBTI 人格测试","用四对偏好讨论习惯",
      "有了一个新想法，你更愿意找人边聊边理清思路，还是先自己想好再讲？回想几次可以自由选择的情形，比数某场会上发了几次言更容易看出偏好。",
      "比较大五和 MBTI",toolLinks[1]],
    [UsersRound,"DISC","DISC 行为风格测试","观察团队里的协作方式",
      "会上迟迟没有人拍板，你会提议先试一周、邀请同事补充意见、协调各方节奏，还是先核对风险？如果想改善下一次会议，可以从这些具体做法谈分工。",
      "比较大五和 DISC",toolLinks[2]],
    [Compass,"九型","九型人格测试","从相似的行为里辨别动机",
      "回想那次沉默。担心说错、怕引起冲突、需要时间想清楚，都可能让一个人暂时不发言。读九型的候选描述时，可以追问自己在哪些情境下反复有同一种顾虑。",
      "了解九型人格的候选类型","/zh/tests/enneagram-personality-test-nine-types"],
  ]} choices={[
    ["大五的外向性在中间，MBTI 还能偏内向吗？",
      <><strong>可以。两份报告对“外向”的提问和计分方式不同。</strong>大五把多种相关表现汇总到一条刻度上，MBTI 的 I 或 E 表示一对偏好中更倾向的方向。</>,
      "假如你喜欢跟朋友聊天，独自准备发言时却更容易理清思路，两句描述可以同时成立。不要把大五的第 50 百分位当作划分 I 和 E 的界线。"],
    ["只想知道自己为什么很少在会上发言，先做哪个？",
      "先比较两次讨论。熟悉的同事都在场时，你愿意直接提出反对意见吗？如果提前一天拿到议程，你会不会更早开口？",
      <>如果你想了解自己平常多常主动表达，先看大五。若你总在担心反对意见会伤害关系，可以再看<a href={toolLinks[3]}>人格特质和动机的区别</a>，回忆一次你打破沉默的例外。</>],
  ]} closing="费马大五人格测试共 90 题，免注册完成后可免费查看五维分数和基础解读。想细看同一维度下的差异，可以按次解锁 30 个侧面的结果。"
    href="#big5-start" action="查看 90 题作答入口" />;
}

export function BigFiveChoiceTw({links}: {links: readonly string[]}) {
  return <ToolComparison tools={[
    [SlidersHorizontal,"五大","五大人格測驗","用連續分數描述特質",
      "你可能常約朋友聚餐，開會時卻習慣聽完大家的意見才表態。也有人很敢提出異議，散會後反而喜歡獨處。把外向性裡的「自信主張」和「合群」分開看，就能看出總分沒說明的差異。",
      "對照外向性的不同面向","#trio-exploration"],
    [MessagesSquare,"MBTI","MBTI 人格測驗","用四組偏好了解習慣",
      "有新點子時，你喜歡找人邊聊邊整理想法，還是先想清楚再說？回想幾次可以自己決定怎麼做的經驗，比計算某次會議發言幾次，更容易看出自己的偏好。",
      "比較五大人格與 MBTI",links[1]],
    [UsersRound,"DISC","DISC 行為風格測驗","觀察團隊怎麼合作",
      "開會討論了很久還沒有結論，你會提議先試一週、邀請同事補充意見、協調大家的步調，還是先確認風險？想讓下次開會更順利，可以從這些做法討論分工。",
      "比較五大人格與 DISC",links[2]],
    [Compass,"九型","九型人格測驗","從相似的行為分辨動機",
      "想想上次你為什麼沒開口。擔心說錯話、怕引起衝突，或只是想多花點時間想清楚，都可能讓人保持沉默。讀九型的候選類型說明時，留意自己在哪些場合反覆有相同的顧慮。",
      "了解九型人格的候選類型","/zh-TW/tests/enneagram-personality-test-nine-types"],
  ]} choices={[
    ["外向性分數在中間，MBTI 還可能偏內向嗎？",
      <><strong>可以。兩份測驗對「外向」的問法和計分方式不同。</strong>五大人格把幾種相關表現整合成一項分數，MBTI 的 I 或 E 則表示你在這組偏好中較傾向哪一邊。</>,
      "你可能很享受和朋友聊天，準備發言時卻覺得自己一個人比較容易理清思緒。這兩件事可以同時成立。五大人格的第 50 百分位不能拿來劃分 I 和 E。"],
    ["想知道自己為什麼很少在會議中發言，先做哪一種？",
      "先比較兩次開會的經驗。與會的都是熟悉的同事時，你會直接提出反對意見嗎？如果前一天就拿到議程，你會不會更早開口？",
      <>想了解自己平常有多常主動發言，可以先看五大人格。若你總是擔心反對意見會傷感情，可以再看看<a href={links[3]}>人格特質和動機有什麼不同</a>，回想一次你決定開口的例外。</>],
  ]} closing="費馬五大人格測驗共 90 題，免註冊。交卷後可免費查看五項特質分數和基本解讀。想進一步比較同一項特質的不同表現，可以單次購買完整報告，查看 30 個面向的結果。"
    href="#big5-start" action="查看 90 題測驗流程" />;
}

export function BigFiveChoiceEn({links}: {links: readonly string[]}) {
  return <ToolComparison tools={[
    [SlidersHorizontal,"Traits","Big Five personality test","Measure traits on a continuum",
      "You might love getting friends together but wait until everyone else has spoken before weighing in. Or you speak up in meetings and prefer a quiet lunch alone. Your extraversion score combines several facets, including assertiveness and gregariousness. Check both to see where they differ.",
      "Explore the facets of extraversion","#trio-exploration"],
    [MessagesSquare,"MBTI","MBTI personality test","Explore four pairs of preferences",
      "When you have a new idea, would you rather talk it through with someone or think it over alone first? Recall several occasions when you had a choice. That tells you more about your preference than counting how often you spoke at one meeting.",
      "Compare the Big Five and MBTI",links[1]],
    [UsersRound,"DISC","DISC behavioral style test","Look at how you work with others",
      "Your team can’t reach a decision. Do you suggest a one-week trial, invite more opinions, help everyone agree on timing or check the risks first? Discussing those actions can help you divide up the work at your next meeting.",
      "Compare the Big Five and DISC",links[2]],
    [Compass,"Motives","Enneagram personality test","Ask what drives a familiar response",
      "Think of a time you stayed quiet. Did you worry about being wrong, want to avoid conflict or need time to think? As you read about possible types, ask which concern keeps coming up and when.",
      "Explore possible Enneagram types","/en/tests/enneagram-personality-test-nine-types"],
  ]} choices={[
    ["Can I score near the middle on extraversion and still get I on the MBTI?",
      <><strong>Yes. The tests ask different questions and score the answers differently.</strong> The Big Five combines several behaviors on a scale. The MBTI letter I or E indicates a preference for introversion or extraversion.</>,
      "You can enjoy chatting with friends and still think more clearly when you prepare a presentation alone. The 50th percentile on Big Five extraversion doesn’t mark a cutoff between I and E."],
    ["Which test can help me understand why I rarely speak up in meetings?",
      "Compare two recent discussions. Did you disagree openly when you knew everyone in the room? Did getting the agenda a day early make it easier to speak up sooner?",
      <>To explore how readily you speak up, start with the Big Five. If you often worry that disagreement will hurt a relationship, read about <a href={links[3]}>traits and motives</a>. Recall a time you spoke up despite that worry. What changed?</>],
  ]} closing="Answer 90 questions without signing up to get your five trait scores and a basic interpretation for free. An optional one-time purchase unlocks all 30 facet scores so you can compare different aspects of each trait."
    href="#big5-start" action="See how the 90 questions work" />;
}
