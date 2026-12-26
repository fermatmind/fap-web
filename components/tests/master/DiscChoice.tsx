import Link from "next/link";
import { ClipboardList, HeartHandshake, CalendarDays, MessagesSquare } from "lucide-react";
import { ToolComparison } from "./ToolComparison";

export function DiscChoice() {
  return <ToolComparison tools={[
    [ClipboardList,"DISC","DISC 行为风格测试","团队遇到变化时，你通常先做什么",
      "翻出上次通知延期的消息。你先敲定了新日期，邀请大家补充意见，安排同事接手，还是核对剩余工时？对照四项行为风格，再看看哪一步总要等别人提醒。",
      "对照 D、I、S、C 四项做法","#disc-directions"],
    [HeartHandshake,"情商","EQ 情商测试","对方着急时，你能否听清他的顾虑",
      "同事一提高音量，你就急着解释已经加了几个晚上班。回到那一分钟，想想你什么时候察觉自己受了委屈，有没有听出来对方担心的是第二天无法向客户演示。",
      "了解情绪觉察和调节","/zh/tests/eq-test-emotional-intelligence-assessment"],
    [CalendarDays,"大五","大五人格测试","换个场合，哪些习惯还会出现",
      "如果你想知道自己做事一贯有多周密，可以对照几次工作交付、出行安排和家庭采购。看你是否习惯提前列计划、按时开始、行动前考虑后果。一次项目延期很难说明这些倾向。",
      "了解大五人格的尽责性","/zh/tests/big-five-personality-test-ocean-model"],
    [MessagesSquare,"MBTI","MBTI 人格测试","讨论方案前，你偏好怎样了解情况",
      "有的同事想先看到已经完成的清单和测试记录，有的想先谈延期会带来哪些连锁影响。想讨论各自通常怎样获取信息、作出判断，可以从偏好入手，再约定会前准备哪些材料。",
      "查看 MBTI 偏好说明","/zh/tests/mbti-personality-test-16-personality-types"],
  ]} choices={[
    ["DISC 的 C 和大五的尽责性是一回事吗？",
      <><strong>两者都可能提到核对细节，关注的范围却不同。</strong>在费马 DISC 里，C 记录规范核对的行为频率。可以先对照<Link prefetch={false} href="/zh/learn/disc">DISC 四种行为风格</Link>，看看自己在团队里还常用哪些方式。大五尽责性还涉及安排顺序、坚持完成等多个侧面。</>,
      <>一个人交稿前会认真对照验收清单，动笔时却常常拖到最后一天。想读懂这种反差，可以看<Link prefetch={false} href="/zh/articles/big-five-vs-disc-measurement-and-workplace-language">两套量表的比较</Link>，两边的分数不能直接换算。</>],
    ["要把延期通知说清楚，团队需要先测一遍吗？",
      "可以直接改一条消息。“原定周三交付，联调还差两项，预计周四中午完成。周三要演示的同事，今天下午先找我拿试用版。”",
      "请接收人复述一次新日期、受影响的人、临时安排和延期依据。如果他还不知道该找谁，就把联系人补上。下次再看看哪一项最容易漏写。"],
  ]} closing="想了解自己的协作习惯，可以免注册完成费马 DISC 的 60 道题，按近三个月的实际频率作答。完成后免费查看四项分数、行为风格组合和基础解读。"
    href="#disc-steps" action="查看 60 题作答入口" />;
}

export function DiscChoiceTw() {
  return <ToolComparison tools={[
    [ClipboardList,"DISC","DISC 行為風格測驗","團隊碰到變化，你通常先做什麼？",
      "找出上次通知大家延期的訊息。你先敲定新日期、邀大家補充意見、安排同事接手，還是核對剩下的工作需要幾個小時？對照四種人際風格，看看哪一步常要等別人提醒。",
      "比較 D、I、S、C 四種做法","#disc-directions"],
    [HeartHandshake,"情商","EQ 情商測驗","對方一著急，你還聽得出他在擔心什麼嗎？",
      "同事一提高音量，你就急著解釋自己已經加了好幾天班。回想當時，你什麼時候發現自己覺得委屈？有沒有聽出來，同事擔心的是明天沒辦法向客戶示範？",
      "了解情緒覺察與調節","/zh-TW/tests/eq-test-emotional-intelligence-assessment"],
    [CalendarDays,"五大","五大人格測驗","換個場合，哪些習慣還會出現？",
      "想了解自己平常做事有多周全，可以回想幾次工作交件、安排行程和採買日用品的經驗。你會事先列計畫、按時開始、行動前考慮後果嗎？單看一次專案延期，很難判斷這些傾向。",
      "認識五大人格的盡責性","/zh-TW/tests/big-five-personality-test-ocean-model"],
    [MessagesSquare,"MBTI","MBTI 人格測驗","討論方案前，你習慣怎麼掌握狀況？",
      "有的同事想先看已完成的項目和測試紀錄，有的想先談延期會造成哪些連鎖影響。了解彼此偏好怎麼接收資訊、做決定，就能一起約好開會前要準備哪些資料。",
      "了解 MBTI 偏好","/zh-TW/tests/mbti-personality-test-16-personality-types"],
  ]} choices={[
    ["DISC 的 C 和五大人格的盡責性一樣嗎？",
      <><strong>兩者都談到核對細節，涵蓋的範圍卻不同。</strong>費馬 DISC 的 C 記錄你多常依照規範核對細節。對照<Link prefetch={false} href="/zh-TW/learn/disc">DISC 四種行為風格</Link>，看看自己在團隊裡還常用哪些做法。五大人格的盡責性還包括安排做事順序、堅持把事情做完等面向。</>,
      <>有人交件前會仔細核對驗收清單，卻常拖到最後一天才動筆。可以從<Link prefetch={false} href="/zh-TW/articles/big-five-vs-disc-measurement-and-workplace-language">兩種測驗的比較</Link>了解這種反差。兩邊的分數無法直接換算。</>],
    ["想把延期通知寫清楚，整個團隊都得先做測驗嗎？",
      "可以先改寫一則訊息。「原訂週三交件，還有兩項整合測試沒完成，改到週四中午交件。週三要向客戶示範的同事，今天下午請找我拿試用版。」",
      "請收到訊息的人說說看，新的交件日期是哪一天、誰會受影響、暫時怎麼安排、為什麼要延期。如果對方還不知道要找誰，就補上聯絡人的姓名。下次再看看哪一項最容易漏寫。"],
  ]} closing="想了解自己的合作習慣，可以免註冊做費馬 DISC 測驗。依照近三個月的實際頻率答完 60 題，即可免費查看四項分數、行為風格組合和基本解讀。"
    href="#disc-steps" action="查看 60 題作答入口" />;
}

export function DiscChoiceEn() {
  return <ToolComparison tools={[
    [ClipboardList,"DISC","DISC assessment","What do you do first when plans change?",
      "Find the last message you sent about a delay. Did you set a new date, invite suggestions, arrange cover or check the hours of work left? Compare the four styles. Which step usually takes a reminder from someone else?",
      "Compare D, I, S and C in action","#disc-directions"],
    [HeartHandshake,"EQ","Emotional intelligence test","Can you hear the concern behind the frustration?",
      "A colleague raises their voice and you jump in to explain how many nights you worked late. When did you notice you felt hurt? Did you catch what worried them about the delay — having nothing to show the client tomorrow?",
      "Explore emotional awareness and regulation","/en/tests/eq-test-emotional-intelligence-assessment"],
    [CalendarDays,"Traits","Big Five personality test","Which habits carry over to other settings?",
      "Think about finishing projects, planning trips and shopping for your household. How often do you plan ahead, start on time and weigh the consequences before you act? A single missed deadline tells you little about those habits.",
      "Explore Big Five conscientiousness","/en/tests/big-five-personality-test-ocean-model"],
    [MessagesSquare,"MBTI","MBTI personality test","What information do you want before a meeting?",
      "One teammate wants a list of completed tasks and test records. Another wants to talk through how the delay could affect other projects. Discuss how you prefer to take in information and make decisions, then agree on what to prepare before you meet.",
      "Explore MBTI preferences","/en/tests/mbti-personality-test-16-personality-types"],
  ]} choices={[
    ["Is DISC C the same as Big Five conscientiousness?",
      <><strong>Both can involve attention to detail.</strong> In FermatMind’s DISC assessment, C measures how often you check work against a standard. Compare the <Link prefetch={false} href="/en/learn/disc">four DISC styles</Link> to see how else you approach teamwork. Big Five conscientiousness also covers habits such as organizing tasks and following through.</>,
      <>You might check every requirement before submitting a draft but wait until the last day to start writing. This <Link prefetch={false} href="/en/articles/big-five-vs-disc-measurement-and-workplace-language">comparison of DISC and the Big Five</Link> explains why you can’t convert one score into the other.</>],
    ["Does everyone need to take a test before we can communicate better?",
      "Try rewriting a delay notice first. “We have two integration tests left, so delivery moves from Wednesday to Thursday at noon. If you have a client demo on Wednesday, ask me for a preview build this afternoon.”",
      "Ask a reader to tell you the new date, who’s affected, what they can do in the meantime and why the date changed. If they’re unsure whom to ask, add a name. Look for the detail you tend to leave out next time."],
  ]} closing="To explore your own teamwork habits, answer 60 questions about how often you’ve used each approach in the past three months. No account is required. You’ll get all four scores, your combination of DISC styles and a basic interpretation for free."
    href="#disc-steps" action="See how to take the 60-question test" />;
}
