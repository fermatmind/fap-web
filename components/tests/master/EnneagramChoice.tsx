import Link from "next/link";
import { Compass, ClipboardCheck, MessagesSquare, Split } from "lucide-react";
import { ToolComparison } from "./ToolComparison";

export function EnneagramChoice() {
  return <ToolComparison tools={[
    [Compass,"九型","九型人格测试","回想自己反复担心的事",
      "假如你只能再检查一处，会先查哪里？有人会重读每一句承诺，怕交出去的东西达不到标准。有人先查修改有没有得到确认，担心团队按不同的版本执行。两个人都很仔细，想避免的后果却不同。",
      "比较九种动机","#trio-exploration"],
    [ClipboardCheck,"大五","大五人格测试","看一个习惯在不同场合有多明显",
      "换成旅行计划或个人账单，你还会逐项核对吗？列清单、按计划完成和行动前仔细权衡，都可以放在尽责性下观察。想知道自己常做哪几件事，可以从这些具体表现入手。",
      "了解大五人格的五个维度","/zh/tests/big-five-personality-test-ocean-model"],
    [MessagesSquare,"DISC","DISC 行为风格测试","看团队成员怎样推进工作",
      "下一次临时改稿，留意谁先提出截止时间，谁去协调人手，谁会要求逐条标出改动。想让合作更顺，可以先商量哪些地方必须复核、由谁拍板，再看返工有没有减少。",
      "从职场摩擦中找出可以商量的事","/zh/articles/enneagram-workplace-friction-core-motivations"],
    [Split,"MBTI","MBTI 人格测试","比较获取信息和做决定的偏好",
      "接到修改通知，你倾向先看具体改动，还是先了解整份方案要往哪里调整？这能引出你习惯怎样接收信息。至于为什么临近交稿仍放不下，还得回到你在意的后果。",
      "对照 MBTI 和九型结果","/zh/articles/mbti-vs-enneagram-reading-results"],
  ]} choices={[
    ["反复检查，怎样区分一号和六号的顾虑？",
      <><strong>试着只改一个条件。</strong>负责人已经确认了最新版本，所有人都看得到，但你仍发现一句话不够准确。现在你能安心交稿吗？</>,
      "如果版本确定后就松了一口气，可以先读六号对可靠依据的需要。如果大家都同意交稿，你仍想把那句话改到符合标准，再看看一号的描述。换一次经历试试，允许两种解释都留下。"],
    ["只想先了解自己的动机，免费版够用吗？",
      <><strong>先看交卷后能看到什么。</strong>想比较两个候选，最好能同时看到各项分数和差距。只有一个类型名称时，很难判断第二种解释是否也值得考虑。</>,
      <>如果课程要求提交指定版本的报告，先核对全名和出具方。不同题本的题目、量尺和报告用途可能不同，可以按<Link prefetch={false} href="/zh/articles/how-to-choose-an-enneagram-test">九型题本选择指南</Link>逐项核实。</>],
  ]} closing="费马九型人格测试共 105 题。免注册完成后，可以免费查看九项动机分数、领先候选和近分提示。拿最近一次反复检查的经历，找一条支持候选的线索，再找一个例外。"
    href="#choose-version" action="查看 105 题作答入口" />;
}

export function EnneagramChoiceTw() {
  return <ToolComparison tools={[
    [Compass,"九型","九型人格測驗","找出反覆出現的顧慮",
      "交件前只剩時間再檢查一個地方，你會先看哪裡？有人重讀提案裡的承諾，怕內容沒達到標準。有人先查主管有沒有確認修改，擔心大家拿到的版本不同。兩個人都很仔細，在意的後果卻不同。",
      "比較九種動機","#trio-exploration"],
    [ClipboardCheck,"五大","五大人格測驗","觀察同一個習慣在不同場合的表現",
      "換成安排行程或整理個人帳單，你也會逐項核對嗎？列清單、按計畫完成工作、行動前仔細考慮，都和盡責性有關。從這幾個面向可以看出，自己平常最常做的是哪幾件事。",
      "了解五項人格特質","/zh-TW/tests/big-five-personality-test-ocean-model"],
    [MessagesSquare,"DISC","DISC 行為風格測驗","看團隊成員怎麼一起完成工作",
      "下次臨時改稿，留意誰先確認交件時間、誰協調人力、誰要求逐項標出修改處。試著先講好哪些地方得再檢查、最後由誰定案，看看需要重做的次數有沒有減少。",
      "從職場摩擦找出可以協調的地方","/zh-TW/articles/enneagram-workplace-friction-core-motivations"],
    [Split,"MBTI","MBTI 人格測驗","比較接收資訊和做決定的偏好",
      "收到修改通知，你會先看改了哪些細節，還是先問整份提案要往哪個方向調整？這能幫你觀察接收資訊的偏好。想知道為什麼快交件了還是放不下心，就要再問自己最怕發生什麼事。",
      "對照 MBTI 和九型結果","/zh-TW/articles/mbti-vs-enneagram-reading-results"],
  ]} choices={[
    ["同樣會反覆檢查，第一型和第六型在意的事有什麼不同？",
      <><strong>試著只改變一個條件。</strong>主管已經確認最新版本，所有人都看得到，但你發現有一句話寫得不夠精確。現在你能放心交件嗎？</>,
      "如果確認版本後就鬆了一口氣，先看看第六型對可靠依據的需求。若大家都同意交件，你仍想把那句話改到符合標準，再讀讀第一型的描述。換一次經驗想想，兩種解釋都可以暫時保留。"],
    ["想先了解自己的動機，免費九型人格測驗夠用嗎？",
      <><strong>先確認答完能看到哪些結果。</strong>想比較兩個候選類型，最好能同時看到各項分數和分差。如果只有一個類型名稱，就很難判斷另一種解釋是否也值得考慮。</>,
      <>如果課程指定報告版本，先確認測驗全名和出具報告的機構。不同版本的題目、量尺和用途可能不同，可以參考<Link prefetch={false} href="/zh-TW/articles/how-to-choose-an-enneagram-test">九型人格測驗選擇指南</Link>逐項核對。</>],
  ]} closing="費馬九型人格測驗共 105 題，免註冊。交卷後可免費查看九項動機分數、得分較高的候選類型和近分提示。回想最近一次反覆檢查的經驗，找一條支持某個候選類型的線索，再找一個例外。"
    href="#choose-version" action="查看 105 題作答入口" />;
}

export function EnneagramChoiceEn() {
  return <ToolComparison tools={[
    [Compass,"Why","Enneagram test","Explore recurring concerns",
      "You have time for one last check. Do you reread each promise to make sure the proposal meets your standards? Or do you check who approved the changes in case the team is working from different drafts? The same careful habit can reflect different concerns.",
      "Explore nine possible motivations","#trio-exploration"],
    [ClipboardCheck,"Traits","Big Five personality test","Look for habits across situations",
      "Do you check travel plans and personal bills just as carefully? Making lists, following through and thinking before you act are all aspects of conscientiousness. Look at the individual facets to see which habits you rely on most.",
      "Explore the five personality traits","/en/tests/big-five-personality-test-ocean-model"],
    [MessagesSquare,"Style","DISC assessment","See how a team gets work done",
      "When a draft changes at the last minute, who sets a deadline, who finds help and who asks for tracked changes? Agree on what needs a second look and who has the final say. See if that cuts down on revisions.",
      "Work through friction on a team","/en/articles/enneagram-workplace-friction-core-motivations"],
    [Split,"Preferences","MBTI personality test","Explore how you take in information and make decisions",
      "When you hear about a revision, do you ask for the exact changes or the overall direction first? That can tell you how you like to take in information. To understand why you’re still uneasy about sending the draft, ask what you fear might happen.",
      "Compare MBTI and Enneagram results","/en/articles/mbti-vs-enneagram-reading-results"],
  ]} choices={[
    ["Type One or Type Six? What keeps you double-checking?",
      <><strong>Change one detail.</strong> The project lead has approved the latest draft and everyone can see it. You still spot a sentence that feels imprecise. Are you ready to send it?</>,
      "If the approval puts you at ease, explore Type Six’s need for reliable guidance. If you still want to fix the sentence to meet your own standards, read about Type One. Try another example from your life. Both explanations may fit."],
    ["Is a free Enneagram test enough to explore your motivations?",
      <><strong>Check what the free results include.</strong> If you’re comparing two possible types, it helps to see all nine scores and the gaps between them. A single label gives you little sense of how close the runner-up was.</>,
      <>If a course requires a specific report, confirm the test name and provider first. Use this <Link prefetch={false} href="/en/articles/how-to-choose-an-enneagram-test">guide to choosing an Enneagram test</Link> to compare the questions, scales and intended uses.</>],
  ]} closing="Answer 105 statements on FermatMind without signing up. You’ll see all nine motivation scores, your leading candidates and tips for close scores for free. Think of the last time you double-checked something. Find one detail that supports a possible motive and one that challenges it."
    href="#choose-version" action="Find the 105-item test" />;
}
