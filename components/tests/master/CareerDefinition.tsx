import type { ReactNode } from "react";
import { HistoryLine, ConceptPair } from "./ConceptFigures";
import { ReadingNote, Topic } from "./Opening";
import s from "./opening.module.css";
import c from "./concept.module.css";

const history = [
  ["1959","职业选择","把人和职业环境放在一起研究。"],
  ["1964","工作适应","同时考虑个人需要与岗位要求。"],
  ["1967","满意度问卷","询问工作满足了哪些需要。"],
  ["1968","岗位描述问卷","调查具体岗位提供哪些条件。"],
  ["1999","职业兴趣量表","O*NET 用活动题了解职业兴趣。"],
  ["本页","费马 94 题","分开记录偏好和现实处境。"],
] as const;

function Schedule({meetings, children, scale="9:00 至 11:00 · 每格 15 分钟"}: {meetings:number[];children:ReactNode;scale?:string}) {
  return <>
    <div className={c.schedule} aria-hidden>{Array.from({length:8}, (_,i) =>
      <span key={i} data-meeting={meetings.includes(i)} />)}</div>
    <small>{scale}</small>
    <footer>{children}</footer>
  </>;
}

export function CareerDefinition({children}: {children: ReactNode}) {
  return <div className={s.definition}>
    <p>职业规划测试帮你把「我适合什么工作」拆成几个可以核实的问题。费马用 94 道题分别了解你喜欢哪些任务、习惯怎样做事、在意哪些工作条件，以及眼下有哪些选择。拿着这四类信息，可以逐条对照招聘要求，看看还需要向团队打听什么。</p>
    <div className={s.topic}>
      <h3>职业兴趣为什么只能回答一部分问题？</h3>
      <p>想换工作的原因可能藏在一个普通的下午。你刚要把报表里的一处异常查清楚，电话又响了。让你疲惫的究竟是查数据，还是每次都得中断思路？如果你仍会在下班后琢磨那个异常，换到一个能让你专心分析的团队，也许比改行更值得先试。</p>
      <p>霍兰德用同一套分类描述个人偏好和职业环境，方便人们从喜欢的活动出发找职业。明尼苏达大学的工作适应研究还追问双方能否满足彼此的需要。雇主关心一个人能否胜任工作，员工也会看工作能否给自己需要的条件。后来，研究者分别设计问卷，向个人了解满意度，向熟悉岗位的人了解工作环境。</p>
    </div>
    <HistoryLine label="从职业选择到工作适应研究" events={history}>
      <a href="#career-theory">霍兰德与工作适应理论</a>
      <a href="https://vpr.psych.umn.edu/sites/vpr.umn.edu/files/files/monograph_xxiii_-_a_theory_of_work_adjustment_a_revision.pdf#page=3">明尼苏达大学工作适应研究</a>
      <a href="https://www.onetcenter.org/reports/IP.html">O*NET 兴趣量表开发报告</a>
    </HistoryLine>
    <div className={s.topic}>
      <h3>同样两小时，为什么一份工作更容易让你分心？</h3>
      <p>假设两家公司都在招分析师。甲公司集中处理同事的提问，乙公司安排分析师轮流响应告警。两边的职位说明都写着「分析订单异常，向业务团队解释原因」。只读这句话，很难知道自己每天能有多长时间追查同一个问题。</p>
      <p>把上午的两小时按每刻钟一格画下来。两家公司都用九十分钟分析、三十分钟沟通。甲公司把沟通放在最后，乙公司拆成两次答疑。你可以想想，上次查到一半停下来接电话，回来还记得刚才排除了哪些原因吗？</p>
    </div>
    <ConceptPair label="两份模拟日程的连续分析时间" caption="模拟日程 · 绿色为分析，橙色为沟通。两种安排的分析总时长相同。">
      <article><h4>甲公司 · 集中讨论</h4><p>先查订单，到 10:30 再集中答疑。上午可以从发现异常一路查到核对原始记录。</p>
        <Schedule meetings={[6,7]}>最长连续分析时间 · 90 分钟</Schedule></article>
      <article><h4>乙公司 · 轮班响应</h4><p>9:30 和 10:15 各答疑一次，每次 15 分钟。分析工作分成了三段。</p>
        <Schedule meetings={[2,5]}>最长连续分析时间 · 30 分钟</Schedule></article>
    </ConceptPair>
    <ReadingNote lines={["工时可预期，就意味着很少被打断吗？","固定班次也可能需要随时接听电话。想接孩子放学，可以问上个月临时加班有几次、提前多久通知。想连续查数据，可以问值班时谁先接告警。两个问题需要分别核实。"]}/>
    <div className={s.topic}>
      <h3>86 道计分题和 8 道背景题怎么一起用？</h3>
      <p>前 86 题分别记录兴趣、工作方式和工作条件。喜欢分析数据的人，既可能享受当场回答同事的提问，也可能更喜欢独自追查线索。看报告时，可以先从兴趣里挑任务，再<a href="#career-matrix-title">对照工作方式和条件</a>，把「喜欢分析」细化成「希望每天有一段不被打断的分析时间」。</p>
      <p>最后 8 题记录你当下的处境。假设你想转做数据分析，接下来三个月却只有周末能上课，可以先选一门短课试做。以后时间宽裕了，再考虑系统进修。两次安排不同，兴趣仍可能一样。背景题不参与<a href="#career-scoring">前三部分的分数计算</a>。</p>
    </div>
    {children}
  </div>;
}

const traditional = {
  lead:"職涯測驗把「我適合什麼工作」拆成幾個可以逐一確認的問題。費馬用 94 題了解你喜歡哪些任務、習慣怎麼做事、在意哪些工作條件，以及目前有哪些選擇。拿這四項資訊對照職缺說明，就能找出面試時還要問清楚的事。",
  origin:[
    "為什麼只看職業興趣還不夠？",
    "同樣是專案專員，有人整天在追進度，有人能專心做分析。想像你正要查出報表裡的數字為什麼對不上，電話又響了。讓你累的是查資料，還是思緒一直被打斷？如果下班後你還惦記著那筆數字，也許可以先找一個能專心分析的團隊，再決定要不要轉行。",
    "霍蘭德用同一套分類描述個人興趣和職業環境，讓人從喜歡的活動開始找工作。明尼蘇達大學的工作適應研究進一步探討雙方能否滿足彼此的需求。雇主在意你能不能勝任，你也會看工作能否提供所需的條件。研究團隊分別設計問卷，請員工評估滿意度，也請熟悉職務的人描述工作環境。"
  ],
  timeline:"從職業選擇到工作適應",
  events:[
    ["1959","職業選擇","一起探討個人興趣和職業環境。"],
    ["1964","工作適應","比較個人需求與職務要求。"],
    ["1967","滿意度問卷","了解工作滿足了哪些需求。"],
    ["1968","職務分析研究","用問卷描述職務提供的條件。"],
    ["1999","職業興趣量表","O*NET 透過活動了解興趣。"],
    ["本頁","費馬 94 題","分開記錄偏好和現況。"]
  ] as const,
  sources:["霍蘭德與工作適應理論","明尼蘇達大學工作適應研究","O*NET 興趣量表發展報告"],
  method:[
    "同樣是兩小時，為什麼有的工作更容易分心？",
    "兩家公司都在徵分析師，職缺上都寫著「分析異常訂單，向業務團隊說明原因」。甲公司把同事的問題集中在固定時段處理，乙公司則要分析師輪流值班，系統一發出警示就得回應。光看職缺說明，很難知道你能花多久追查同一個問題。",
    "把上午兩小時分成八格，每格 15 分鐘。兩邊都花 90 分鐘分析、30 分鐘溝通，差別在於溝通的時間怎麼排。回想上次查到一半去接電話，回來後還記得自己排除了哪些原因嗎？"
  ],
  label:"兩份模擬行程的連續分析時間",
  caption:"模擬行程 · 綠色代表分析，橘色代表溝通。兩邊用來分析的總時間相同。",
  scale:"9:00 至 11:00 · 每格 15 分鐘",
  blocks:[
    ["甲公司 · 集中討論","先查訂單，10:30 再一起回答問題。你能一路從發現異常查到原始紀錄。","最長可連續分析 90 分鐘"],
    ["乙公司 · 輪流值班","9:30 和 10:15 各花 15 分鐘回應同事，分析時間分成三段。","最長可連續分析 30 分鐘"]
  ],
  note:["上下班時間固定，就很少被打斷嗎？","固定班別也可能要隨時接電話。你得接孩子放學，可以問上個月臨時加班幾次、通常提前多久通知。如果你需要專心查資料，可以問值班時誰先處理警示。這兩件事得分開確認。"],
  title:"86 道計分題和 8 道背景題怎麼一起看？",
  detail:<>前 86 題分別了解興趣、工作方式和工作條件。喜歡分析資料的人，有人樂於當場回答同事的問題，有人偏好獨自查證。看報告時，先挑出喜歡的任務，再<a href="#career-matrix-title">對照工作方式和條件</a>，把「喜歡分析」說得更具體，例如「希望每天有一段不受打擾的時間查資料」。</>,
  context:<>最後 8 題記錄目前的處境。假設你想轉做資料分析，接下來三個月只有週末能上課，可以先試一門短期課程，等時間充裕再安排進修。計畫改了，興趣可能還是一樣。背景題不列入<a href="#career-scoring">前三部分的計分</a>。</>,
};

const english = {
  lead:"A career planning assessment turns “What job would suit me?” into questions you can check against real job postings. FermatMind’s 94 questions cover the tasks you enjoy, how you prefer to work, the conditions you value and the options open to you right now. Compare those answers with the job description to decide what to ask at an interview.",
  origin:[
    "Why don’t career interests tell the whole story?",
    "You’re about to work out why the numbers in a report don’t add up when the phone rings again. Is it the analysis that wears you out, or having to keep starting over? If you’re still intrigued by the numbers after work, it may be worth trying a team that protects time for analysis before changing careers.",
    "John Holland used the same categories to describe people’s interests and work environments. Researchers at the University of Minnesota also asked how well each side meets the other’s needs. Can you do what the job requires? Does it offer what you need? They developed separate questionnaires to ask workers about satisfaction and people familiar with each job about its working conditions."
  ],
  timeline:"From career choice to work adjustment",
  events:[
    ["1959","Career choice","Holland links interests to work settings."],
    ["1964","Work adjustment","What do workers and employers need?"],
    ["1967","Job satisfaction","Workers rate aspects of their jobs."],
    ["1968","Job analysis","A study describes what jobs offer."],
    ["1999","O*NET","Activity ratings reveal interests."],
    ["Today","FermatMind","94 questions separate preferences from constraints."]
  ] as const,
  sources:["Holland and work adjustment","University of Minnesota research","O*NET Interest Profiler development"],
  method:[
    "How much uninterrupted time do you get in two hours?",
    "Job titles can hide very different workweeks. Two teams want an analyst to investigate unusual orders and explain the findings. One team saves questions for a scheduled discussion. On the other, analysts take turns responding to alerts. Neither posting says how long you’ll have to follow a single lead.",
    "Divide two hours into 15-minute blocks. Both teams spend 90 minutes on analysis and 30 answering questions. What changes is when those questions come up. Think about the last time you took a call halfway through an investigation. Could you remember which explanations you’d already ruled out?"
  ],
  label:"Uninterrupted analysis time in two sample schedules",
  caption:"Sample schedules · Green shows analysis and orange shows discussion. Both teams spend the same total time on analysis.",
  scale:"9 to 11 a.m. · 15 minutes per block",
  blocks:[
    ["Team A · One discussion","You check orders against the original records before taking questions at 10:30.","Longest stretch of analysis · 90 minutes"],
    ["Team B · On call","You spend 15 minutes answering questions at 9:30 and again at 10:15. That splits the analysis into three stretches.","Longest stretch of analysis · 30 minutes"]
  ],
  note:["Do predictable hours mean fewer interruptions?","You might work a fixed shift and still be on call throughout it. If you need to pick up a child after school, ask how often overtime came up last month and how much notice people got. If you need time to focus, ask who handles incoming alerts."],
  title:"How do 86 scored questions and 8 background questions fit together?",
  detail:<>The first 86 questions cover interests, work style and working conditions. Two people who enjoy analysis might disagree about taking questions on the spot. Start with tasks you enjoy, then <a href="#career-matrix-title">compare work styles and conditions</a>. “I like analysis” might become “I want a stretch of uninterrupted time to investigate a problem each day.”</>,
  context:<>The last eight questions describe your current circumstances. If you want to move into data analysis but have only weekends free for the next three months, try a short course. You can take on a longer program later without any change in your interests. Background answers don’t affect <a href="#career-scoring">the first three sections’ scores</a>.</>,
};

export function LocalizedCareerDefinition({children,locale}: {children: ReactNode; locale:"en"|"zh-TW"}) {
  const d=locale==="en" ? english : traditional;
  return <div className={s.definition}>
    <p>{d.lead}</p>
    <Topic lines={d.origin}/>
    <HistoryLine label={d.timeline} events={d.events}>
      <a href="#career-theory">{d.sources[0]}</a>
      <a href="https://vpr.psych.umn.edu/sites/vpr.umn.edu/files/files/monograph_xxiii_-_a_theory_of_work_adjustment_a_revision.pdf#page=3">{d.sources[1]}</a>
      <a href="https://www.onetcenter.org/reports/IP.html">{d.sources[2]}</a>
    </HistoryLine>
    <Topic lines={d.method}/>
    <ConceptPair label={d.label} caption={d.caption}>
      {d.blocks.map(([title,body,result],index)=><article key={title}>
        <h4>{title}</h4><p>{body}</p>
        <Schedule meetings={index===0 ? [6,7] : [2,5]} scale={d.scale}>{result}</Schedule>
      </article>)}
    </ConceptPair>
    <ReadingNote lines={d.note}/>
    <div className={s.topic}><h3>{d.title}</h3><p>{d.detail}</p><p>{d.context}</p></div>
    {children}
  </div>;
}
