import {chapters as en} from "@/content/tests/flagship/eq60/en";
import {chapters as tw} from "@/content/tests/flagship/eq60/zh-TW";
import Link from "next/link";
import {chapters} from "@/content/tests/flagship/eq60/zh";
import {EmotionGrid} from "./EmotionGrid";
import {Science} from "./Science";

export function EqScience({locale="zh"}:{locale?:"zh"|"zh-TW"|"en"}={}){
  const [grid,focus,examples,limits,note,links]=(locale==="en"?en:locale==="zh-TW"?tw:chapters)[3].blocks;
  const diagram=<EmotionGrid locale={locale} title={grid.title} caption={grid.caption} rows={grid.axes.map(({name,reverse},i)=>({name,reverse,items:[focus.items[i],examples.items[i],limits.items[i]]}))}/>;
  if(locale==="en")return <Science intro={["Why do I snap even when I know I’m angry?",
    "Someone cuts you off in a meeting. You recognize the irritation immediately. By the time you notice you’ve raised your voice, the words are already out. Recognizing a feeling and adjusting your response happen at different moments.",
    <>Salovey and Mayer’s 1990 framework of <strong>emotional intelligence</strong> explores how people recognize, express, regulate and use emotions. If you realize you’re angry because you’re worried about a deadline, you might ask how much time is left instead of blaming a colleague.</>,
    "EQ60 asks about everyday reactions using 15 statements per dimension. Select a dimension to see how the same behavior can have different explanations.",
    <a key="ei" href={links.items[0].href}>{links.items[0].label}</a>
  ]} diagram={diagram} comparison={[
    ["What can a self-report question tell you?","Can you usually tell when a coworker is anxious? You might think back to similar conversations and estimate how often you notice changes in expression or tone.",
      "That answer describes how you see your own habits. To check how well you understood a particular conversation, tell your coworker what you heard and ask what you missed.",
      <a key="dims" href="#trio-exploration">Compare the four dimensions</a>],
    ["How does an ability test work?","Several people might hear the same conversation and use tone and context to identify how the speaker feels. Researchers can then score each response against criteria set in advance.",
      "Identifying a feeling correctly on one task tells you something different from noticing feelings regularly. Choose a test based on whether you want to explore your habits or see how you perform on specific tasks.",
      <a key="method" href="#reading-choice">Compare approaches to EQ testing</a>]
  ]} heading="How closely do self-ratings match performance?" studies={[
    ["Do confident readers of emotion score higher?","3 studies","Emotional abilities and social interaction","In the first study, Brackett and colleagues found only a weak link between self-ratings and performance on the MSCEIT. The two measures ask different questions and score responses differently. A self-rating can’t tell you how often you identify emotions correctly.",
      <a key="brackett" href="https://doi.org/10.1037/0022-3514.91.4.780">Brackett et al. (2006) · Self-ratings and performance</a>],
    ["Does looking calm mean feeling calm?","120 people","Watching a film designed to evoke disgust","Gross asked participants to reinterpret the film, suppress visible reactions or watch normally. Both strategies reduced outward reactions. Reinterpreting the film also reduced feelings of disgust. A facial expression alone can miss that difference.",
      <a key="gross" href="https://doi.org/10.1037/0022-3514.74.1.224">Gross (1998) · Two emotion regulation strategies</a>]
  ]} note={[note.title,<>{note.text} Open the <Link prefetch={false} href={links.items[1].href}>sample report</Link> to <a href="#trio-insight">compare the four scores</a>.</>]}/>;
  if(locale==="zh-TW")return <Science intro={["明明知道自己生氣了，為什麼還是會衝口而出？",
    "開會時有人打斷你，你立刻察覺自己有點惱火。等到發現音量提高時，話已經說出口了。察覺情緒和調整行動，發生在不同的時間點。",
    <>薩洛維和梅耶在 1990 年提出的<strong>情緒智力</strong>架構，探討人如何辨識、表達、調節和運用情緒。發現自己生氣是因為擔心進度時，你就有機會把指責換成一句「我們還有多少時間？」</>,
    "費馬將日常反應分成四個向度，每個向度各有 15 題。點選圖中的向度，看看同一種反應還有哪些可能的解釋。",
    <a key="ei" href={links.items[0].href}>{links.items[0].label}</a>
  ]} diagram={diagram} comparison={[
    ["自評題能反映什麼？","同事說話時，你通常聽得出他很著急嗎？回答這類題目時，你會回想幾次類似的對話，估計自己平常有多常留意語氣和表情。",
      "答案反映你對自己習慣的看法。想知道某次對話中有沒有聽懂對方，你可以先說出自己的理解，再請同事補充你漏掉的顧慮。",
      <a key="dims" href="#trio-exploration">對照四種情緒反應</a>],
    ["能力測驗會怎麼問？","讓幾個人聽同一段對話，根據語氣和情境判斷說話者的感受。研究人員可以按照事先訂好的評分規則，評估每個人在這道題的表現。",
      "答對一道題和日常經常這麼做，提供的資訊不同。選測驗前，先想想自己想了解平時的習慣，還是想看完成特定任務的表現。",
      <a key="method" href="#reading-choice">比較情商測驗的方法</a>]
  ]} heading="自我評價和實際表現有多大關聯？" studies={[
    ["自認擅長讀懂情緒，作答表現也會比較好嗎？","3 項","探討情緒能力與人際互動的研究","Brackett 等人在第一項研究中比較情緒能力自評與 MSCEIT 能力測驗成績，發現兩者關聯不強。兩種方法的提問和計分方式不同，不能把自評分數解讀成辨識情緒的答對率。",
      <a key="brackett" href="https://doi.org/10.1037/0022-3514.91.4.780">Brackett 等人（2006）· 自評與實際表現</a>],
    ["表情平靜，心裡也平靜嗎？","120 人","觀看引發厭惡感的影片","Gross 比較三種觀看方式，分別是換個角度理解影片、抑制表情和照常觀看。前兩種都能減少外在反應，但只有重新理解影片也減輕了厭惡感。光看表情，容易忽略感受上的差異。",
      <a key="gross" href="https://doi.org/10.1037/0022-3514.74.1.224">Gross（1998）· 兩種情緒調節策略</a>]
  ]} note={[note.title,<>{note.text}打開<Link prefetch={false} href={links.items[1].href}>完整範例報告</Link>，<a href="#trio-insight">對照四個向度的結果</a>。</>]}/>;
  return <Science intro={["知道自己生气了，为什么还是会脱口而出？",
    "看到会上有人打断你，你能马上说出自己有点恼火。可等你意识到声音变大时，话已经说完了。辨认感受和调整行动，发生在不同的时刻。",
    <>萨洛维和梅耶在 1990 年提出的<strong>情绪智力</strong>框架，讨论了人怎样识别、表达、调节和运用情绪。比如，意识到发火可能是担心进度，你就有机会把指责换成对时间安排的追问。</>,
    "费马把日常反应分成四个维度，每个维度用 15 道题询问平时的做法。点选图中的维度，看同一种反应还能怎样理解。",
    <a key="ei" href={links.items[0].href}>{links.items[0].label}</a>
  ]} diagram={diagram}
  comparison={[
    ["自评题能记录什么？","同事说话时，你觉得自己通常能听出他在着急。回答这类题时，你需要回忆相似的对话，估计自己平时有多常留意语气和表情。",
      "这种回答能反映你对自身习惯的看法。要了解一段对话中有没有听懂对方，还可以请他补充你漏掉的顾虑。",
      <a key="dims" href="#trio-exploration">对照四种情绪反应</a>],
    ["能力任务又怎样提问？","如果把同一段对话交给几个人，让他们依据语气和情境判断说话人的感受，研究者就可以按预先确定的规则评价他们在这道题上的表现。",
      "做对一道题和日常经常这样做，是两种不同的证据。选择问卷前，可以先想清楚，要了解自己的习惯，还是要观察完成任务的表现。",
      <a key="method" href="#reading-choice">比较情商测试的方法</a>]
  ]} heading="怎样检验自我评价和实际表现的关系？" studies={[
    ["自认善于读懂情绪，任务得分也高吗？","3 项","情绪能力与社会交往研究","Brackett 等在第一项研究中比较情绪能力自评和 MSCEIT 任务成绩，发现两者关联不强。把自评分解读成识别情绪的正确率，会漏掉两种方法在提问和评分上的差别。",
      <a key="brackett" href="https://doi.org/10.1037/0022-3514.91.4.780">Brackett 等（2006）· 自评与任务表现</a>],
    ["表情平静，内心也平静吗？","120 人","观看引发厌恶感的影片","Gross 的实验比较改变看法、抑制表情和正常观看。前两种做法都能减少外显反应，但重新理解影片还减轻了厌恶体验。只看表情，可能错过感受上的差异。",
      <a key="gross" href="https://doi.org/10.1037/0022-3514.74.1.224">Gross（1998）· 两种情绪调节策略</a>]
  ]} note={[note.title,<>{note.text}可以打开<Link prefetch={false} href="/zh/reports/samples/eq">完整样张</Link>，<a href="#trio-insight">对照四维结果</a>。</>]}/>;
}
