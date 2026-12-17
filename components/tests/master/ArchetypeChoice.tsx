import { Users, ScanSearch, Compass, SlidersHorizontal } from "lucide-react";
import { ToolComparison } from "./ToolComparison";

export function ArchetypeChoice() {
  return <ToolComparison tools={[
    [Users,"原型","荣格十二原型测试","我为什么愿意接手这件事",
      "试用结束时，你最希望看到哪种变化？如果是新同事不用再为填表犯难，可以读读照顾者。如果是每个环节都有人负责，出了问题也知道找谁，可以对照统治者。",
      "查阅十二种角色动机","#trio-exploration"],
    [ScanSearch,"八维","荣格八维测试","我靠什么线索判断新流程是否好用",
      "你先翻出上次改版时的记录，还是坐到同事身边看他实际点了哪几个按钮？前者从过去的经验里找参照，后者直接观察眼前的细节。两种做法都可能帮你发现同一个问题。",
      "了解八项认知功能","/zh/tests/jung-cognitive-functions-test"],
    [Compass,"九型","九型人格测试","我反复想避开的结果是什么",
      "假设这次试用没人愿意参加，你最介意的是自己帮不上忙、流程漏洞一直没人管，还是计划随时可能被打乱？想再往下追问这类顾虑，可以比较九型里几个相近的候选。",
      "对照九种核心动机","/zh/tests/enneagram-personality-test-nine-types"],
    [SlidersHorizontal,"大五","大五人格测试","这种做法在其他场合有多常见",
      "这次主动组织试用，也可能因为你恰好最熟悉系统。回头看看旅行、聚会和其他项目，你是否也常主动分工、跟进细节？想比较日常倾向的强弱，可以看大五的连续分数。",
      "了解大五人格的特质维度","/zh/tests/big-five-personality-test-ocean-model"],
  ]} choices={[
    ["两份荣格报告怎样放在一起读？",
      <><strong>先写你希望这次改变带来什么，再写你凭什么选定方案。</strong>比如，“我想让新同事能独立填完表”和“我看到三个人都在同一栏停下来找说明”。</>,
      <>前一句可以用照顾者的动机来理解，后一句记录你观察到的线索。你也可能为了同一个目标去查旧记录。读<a href="#profiles">十二原型报告样张</a>时，不用把一种角色换算成某一项认知功能。</>],
    ["换个人来带队，我的原型会变吗？",
      "假设同事接过了组织试用的任务，你终于可以专心画一张操作图。虽然这次没有带队，你最期待的仍然是新同事第一次就能填对。",
      "再想一次你主动让别人接手的经历。把当时的分工和希望实现的结果分别写下来，看看变化更大的是承担的职责，还是你真正关心的事。"],
  ]} closing="想从自己最近的经历开始，可以免注册完成 48 道自评题。交卷后免费查看十二项分数和排序。选两个靠前的角色，各找一件让你愿意主动投入的事。"
    href="#choose-version" action="查看 48 题作答入口" />;
}

export function ArchetypeChoiceTw() {
  return <ToolComparison tools={[
    [Users,"原型","榮格十二原型測驗","我為什麼願意接下這件事？",
      "試填結束後，你最希望看到什麼改變？如果你在意的是第一次擺攤的人也能輕鬆填完表，可以讀讀照顧者。如果你希望每個環節都有人負責，出了問題知道該找誰，可以看看統治者。",
      "比較十二種角色動機","#trio-exploration"],
    [ScanSearch,"八維","榮格八維測驗","我根據什麼判斷新流程好不好用？",
      "你會先翻上次修改表單的紀錄，還是坐在夥伴旁邊，看他實際按了哪些按鈕？前者從過去的經驗找線索，後者直接觀察眼前的細節。用不同的方法，也可能發現同一個問題。",
      "了解八項認知功能","/zh-TW/tests/jung-cognitive-functions-test"],
    [Compass,"九型","九型人格測驗","我一再想避開什麼結果？",
      "假如沒人願意試填，你最在意的是自己幫不上忙、流程有疏漏卻沒人處理，還是計畫隨時可能被打亂？想進一步了解這些顧慮，可以比較九型人格裡幾個分數接近的候選類型。",
      "比較九種核心動機","/zh-TW/tests/enneagram-personality-test-nine-types"],
    [SlidersHorizontal,"五大","五大人格測驗","換個場合，我也常這麼做嗎？",
      "你主動找人試填，也可能只是因為你最熟悉報名系統。回想安排旅行、聚餐或其他活動時，你也常主動分工、追蹤細節嗎？五大人格用連續分數呈現這些日常傾向的強弱。",
      "認識五項人格特質","/zh-TW/tests/big-five-personality-test-ocean-model"],
  ]} choices={[
    ["兩份榮格測驗報告要怎麼一起看？",
      <><strong>先寫下你希望這次改動帶來什麼，再寫下你根據什麼做決定。</strong>例如「我希望新攤商能自己填完表」和「我看到三個人都在同一欄停下來找說明」。</>,
      <>第一句可以從照顧者的動機來理解，第二句記錄你觀察到的線索。為了同一個目標，你也可能去查舊紀錄。讀<a href="#profiles">十二原型範例報告</a>時，不必把某個角色和某項認知功能配成一對。</>],
    ["換別人帶隊，我的原型也會跟著變嗎？",
      "假設夥伴接手試填活動，你終於能專心畫一張操作流程圖。這次雖然沒帶隊，你最期待的仍然是新攤商第一次就能填對。",
      "再想一次你主動請別人接手的經驗。分開寫下當時的分工和你想達成的目標，看看改變比較大的是你的職責，還是你在意的事。"],
  ]} closing="回想近三個月的經驗，免註冊答完 48 道自評題，就能免費查看十二項分數和排序。選兩個排名靠前的角色，各想一件讓你願意主動投入的事。"
    href="#choose-version" action="查看 48 題作答入口" />;
}

export function ArchetypeChoiceEn() {
  return <ToolComparison tools={[
    [Users,"Roles","Jungian 12 Archetypes Test","Why do I volunteer for this role?",
      "What would you most like to see after the trial? If you want first-time vendors to feel comfortable signing up, read about the Caregiver. If you want someone responsible for each step so everyone knows whom to contact, explore the Ruler.",
      "Compare the twelve motivations","#trio-exploration"],
    [ScanSearch,"Functions","Jungian cognitive functions test","How do I judge whether the new process works?",
      "Do you start by looking up notes from the last redesign or sit with a vendor and watch which buttons they click? One approach draws on past experience. The other starts with details you can see right now. Both could uncover the same problem.",
      "Explore the eight cognitive functions","/en/tests/jung-cognitive-functions-test"],
    [Compass,"Motives","Enneagram test","What am I repeatedly trying to avoid?",
      "Suppose nobody volunteers to try the form. What bothers you most? You can’t help anyone, a flaw may go unaddressed, or the plan could fall apart at any moment? Explore those concerns by comparing a few Enneagram types with similar scores.",
      "Compare nine core motivations","/en/tests/enneagram-personality-test-nine-types"],
    [SlidersHorizontal,"Traits","Big Five personality test","How often do I act this way elsewhere?",
      "You may have organized the trial because you knew the system best. Think about trips, gatherings and other projects. Do you often divide up tasks and follow up on details? Big Five scores show where you fall along a continuum for each trait.",
      "Explore the Big Five traits","/en/tests/big-five-personality-test-ocean-model"],
  ]} choices={[
    ["How can I read both Jungian reports together?",
      <><strong>Write down what you want to change, then what guided your decision.</strong> For example, “I want new vendors to sign up without help” and “I saw three people stop at the same field to look for instructions.”</>,
      <>The first statement suggests a Caregiver motive. The second records what you saw. You could also have checked old records to pursue the same goal. As you read the <a href="#profiles">sample archetype report</a>, leave room for several cognitive functions to support one role.</>],
    ["Does my archetype change if someone else takes the lead?",
      "A teammate takes over the trial, leaving you time to draw a step-by-step guide. Even though you’re no longer leading, what you most want is still for new vendors to get it right on their first try.",
      "Think of another time you handed over a task. Write down who did what and what you hoped to achieve. Which changed more, your responsibilities or what mattered to you?"],
  ]} closing="Think back over the past three months as you answer 48 questions. You can see all twelve scores and their ranking for free without an account. Pick two of your highest-scoring roles and recall one task you were eager to take on for each."
    href="#choose-version" action="Find the 48-question test" />;
}
