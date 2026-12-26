import Link from "next/link";
import { NotebookPen, ScanFace, Lightbulb, MessagesSquare } from "lucide-react";
import { ToolComparison } from "./ToolComparison";

export function EqChoice() {
  const study = "https://pubmed.ncbi.nlm.nih.gov/18729584/";
  return <ToolComparison tools={[
    [NotebookPen,"EQ60","费马情商自评","回忆自己平常怎样回应",
      "想想最近几次收到批评的经历。你能多快察觉自己生气了？能否等听完具体意见再解释？回答这类问题时，把几次真实反应放在一起，有助于减少某一次特别顺利或尴尬的对话带来的影响。",
      "查看四项自评分数","#trio-exploration"],
    [Lightbulb,"STEU","情绪理解情境测验","根据事情的来龙去脉辨认情绪",
      "同样是交付没通过，一个人发现自己漏看了要求，另一个人发现验收标准临时变了。两人最可能有什么不同的感受？这类题请你根据给出的条件，在几种情绪里作出判断。",
      "查看 STEU 的研究设计",study],
    [MessagesSquare,"STEM","情绪管理情境测验","比较几种回应可能带来的效果",
      "对方已经很着急，你会先解释延期原因，还是先确认他最急着用哪一部分？读情境时，要考虑不同做法能否缓和眼前的紧张，也要看它们能不能帮助双方把事情谈下去。",
      "查看 STEM 的研究设计",study],
    [ScanFace,"MSCEIT","梅耶等人的情绪智力测验","以 V2.0 的面部情绪识别任务为例",
      "面对同一张脸，人们可能对其中几种情绪的强弱有不同判断。研究者可以把作答与专家或参照群体的判断对照。想了解自己能否读出表情，这类任务能提供比自述更直接的观察。",
      "阅读 MSCEIT V2.0 研究","https://pubmed.ncbi.nlm.nih.gov/12899321/"],
  ]} choices={[
    ["知道怎么回，为什么现场还是会争起来？",
      <><strong>选择回应时，你有时间看完所有选项。</strong>真实对话里，对方可能还没说完，你已经想起自己为这次交付加了几天班，急着说明原因。</>,
      "给自己留一句现场能说出口的话。“你说这次交付有问题，最影响使用的是哪一步？”听完再复述一个事实，记下对方确认了什么、纠正了什么。"],
    ["想练习处理批评，先做哪种测试？",
      "如果事后也想不到其他说法，可以找情境题，比较两种回应各自遗漏了什么。如果平常知道怎么说，临场却常常打断对方，可以先用自评找出最容易卡住的环节。",
      <>上面的交付场景是教学示例。看完<a href="#trio-insight">费马报告样张</a>，对照<Link prefetch={false} href="/zh/learn/eq">情绪觉察与沟通的四项能力</Link>，选一个想改变的反应，下次谈完再问同事有没有注意到变化。</>],
  ]} closing="费马 EQ60 共 60 道自评题，免注册开答。作答可信时，交卷后免费查看四项分数和基础解读。作答可信度低时只提供作答质量反馈。"
    href="#eq-start" action="查看 60 题作答入口" />;
}

export function EqChoiceTw() {
  const study = "https://pubmed.ncbi.nlm.nih.gov/18729584/";
  return <ToolComparison tools={[
    [NotebookPen,"EQ60","費馬情商自評","回想平常怎麼回應別人",
      "想想最近幾次聽到批評的經驗。你多久才發現自己生氣了？你會等對方說完具體意見再解釋嗎？多想幾次實際的反應，比較不容易因為某次討論特別順利或尷尬，就認定自己每次都這樣。",
      "查看四個向度的自評分數","#trio-exploration"],
    [Lightbulb,"STEU","情緒理解情境測驗","從事情的來龍去脈推想當事人的感受",
      "兩份提案都沒通過。一個人發現自己漏看了一項要求，另一個人發現審查標準臨時改了。兩人的心情可能有什麼不同？這類題目會提供幾種情緒，請你根據情境選出最可能出現的一種。",
      "了解 STEU 的研究設計",study],
    [MessagesSquare,"STEM","情緒管理情境測驗","比較不同回應可能帶來的效果",
      "提案延誤，對方已經很著急。先解釋延誤的原因，還是先確認對方急著用哪一部分？比較這些做法時，除了看能不能緩和眼前的緊張氣氛，也要想想雙方能不能繼續談下去。",
      "了解 STEM 的研究設計",study],
    [ScanFace,"MSCEIT","梅耶等人的情緒智力測驗","以 V2.0 的臉部表情辨識作業為例",
      "看著同一張臉，每個人對幾種情緒強弱的判斷可能不同。研究人員可以把你的答案和專家或參照群體的判斷比對。想知道自己能不能讀懂表情，實際辨識一次比口頭描述更直接。",
      "閱讀 MSCEIT V2.0 研究","https://pubmed.ncbi.nlm.nih.gov/12899321/"],
  ]} choices={[
    ["明明知道怎麼回，為什麼當場還是吵起來？",
      <><strong>做情境題時，你有時間看完所有選項。</strong>開會時，同事可能還沒說完，你就想到自己為了這份提案加了好幾天班，急著開口解釋。</>,
      "先準備一句當場說得出口的話。「你提到這份提案有問題，哪個地方最影響你接下來的工作？」聽完後，用自己的話重述一件事，記下對方確認了什麼、修正了什麼。"],
    ["想練習面對批評，先做哪種測驗？",
      "如果事後也想不到別的說法，可以先做情境題，比較兩種回應各自忽略了什麼。若你知道怎麼說，當場卻常打斷對方，可以先做自評，找出自己最容易卡在哪一步。",
      <>以上提案情境是教學範例。看完<a href="#trio-insight">費馬範例報告</a>，參考<Link prefetch={false} href="/zh-TW/learn/eq">情緒與人際互動的四項能力</Link>，挑一個想調整的反應，下次討論後再問同事有沒有注意到改變。</>],
  ]} closing="費馬 EQ60 共 60 道自評題，免註冊即可開始。作答結果可信時，交卷後可免費查看四個向度的分數和基本解說。作答可信度偏低時，只提供作答品質回饋。"
    href="#eq-start" action="開始 60 題情商自評" />;
}

export function EqChoiceEn() {
  const study = "https://pubmed.ncbi.nlm.nih.gov/18729584/";
  return <ToolComparison tools={[
    [NotebookPen,"EQ60","FermatMind EQ self-assessment","Recall how you usually respond",
      "Think back to the last few times someone criticized your work. How quickly did you notice you were angry? Did you let them finish before explaining your decision? Drawing on several conversations helps keep a particularly awkward or successful exchange from dominating your answers.",
      "Explore the four self-report scores","#trio-exploration"],
    [Lightbulb,"STEU","Situational Test of Emotional Understanding","Infer what someone might feel",
      "Two people have proposals turned down. One realizes they missed a requirement. The other learns the reviewers changed the criteria at the last minute. How might their feelings differ? Tasks like these ask you to use the circumstances to choose the most likely emotion from a list.",
      "See how researchers developed the STEU",study],
    [MessagesSquare,"STEM","Situational Test of Emotion Management","Weigh the effects of different responses",
      "A colleague is anxious about a delay. Would it help more to explain what went wrong or ask which part they need first? Consider how each response might ease the tension and help the two of you keep talking.",
      "See how researchers developed the STEM",study],
    [ScanFace,"MSCEIT","Mayer–Salovey–Caruso Emotional Intelligence Test","Reading facial expressions in version 2.0",
      "People looking at the same face may rate the intensity of several emotions differently. Researchers can compare their ratings with judgments from experts or a reference group. The task shows how you read expressions more directly than asking you to describe that skill.",
      "Read the MSCEIT V2.0 study","https://pubmed.ncbi.nlm.nih.gov/12899321/"],
  ]} choices={[
    ["Why do I still get defensive when I know what to say?",
      <><strong>On a test, you have time to read every option.</strong> In a meeting, you may already be thinking about the evenings you worked late on the proposal. You’re ready to defend it before your colleague finishes speaking.</>,
      "Try a question you can use in the moment. “Which part of the proposal makes your next step difficult?” Then repeat one point in your own words and note what your colleague confirms or corrects."],
    ["Which test can help me handle criticism?",
      "If you struggle to think of another response even afterward, try a situational question and compare what two replies leave out. If you know what to say but often interrupt, a self-assessment can help you pinpoint when that happens.",
      <>The proposal scenarios here are teaching examples. Compare the <a href="#trio-insight">sample report</a> with the <Link prefetch={false} href="/en/learn/eq">guide to four emotional intelligence skills</Link> and pick one reaction to work on. After your next conversation, ask your colleague if they noticed a change.</>],
  ]} closing="FermatMind’s EQ60 has 60 self-report questions. You can start without an account. If your answers pass the quality checks, you get four scores and a brief explanation for free. Otherwise, you get feedback on response quality only."
    href="#eq-start" action="Start the 60-question EQ test" />;
}
