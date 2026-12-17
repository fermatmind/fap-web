import type { ReactNode } from "react";
import opening from "@/content/tests/iq-master/opening.zh.json";
import { HistoryLine, ConceptPair } from "./ConceptFigures";
import { ReadingNote, Topic } from "./Opening";
import s from "./opening.module.css";

const history = [
  ["1921", "《心理类型》", "荣格描述四种功能和两种态度。"],
  ["1923", "英文译本", "布里格斯开始研究荣格的类型理论。"],
  ["20 世纪中期", "问卷应用", "迈尔斯将类型偏好写进问卷。"],
  ["1975", "类型研究中心", "迈尔斯与麦考利创立 CAPT。"],
  ["类型动力", "功能顺序", "用类型模型讨论功能之间的关系。"],
  ["本页", "频率自评", "逐项报告八种做法的自报频率。"],
] as const;

function Answers({values, locale="zh"}: {values:number[];locale?:"zh"|"zh-TW"|"en"}) {
  const total = values.reduce((sum,n)=>sum+n,0);
  return <>
    <svg viewBox="0 0 320 178" width="100%" role="img" aria-label={locale==="en" ? `Eight responses in order: ${values.join(", ")}` : locale==="zh-TW" ? `八題依序為 ${values.join("、")} 分` : `八题依次选择 ${values.join("、")} 分`}>
      {[1,2,3,4,5].map(n=><g key={n}>
        <path d={`M24 ${146-n*25}H315`} stroke="#c3d9d4"/>
        <text x="4" y={151-n*25} fill="#395c53" fontSize="14">{n}</text>
      </g>)}
      {values.map((n,i)=><g key={i}>
        <rect x={33+i*36} y={146-n*25} width="20" height={n*25} rx="3" fill={n===5?"#995612":"#17695a"}/>
        <text x={43+i*36} y="167" textAnchor="middle" fontSize="14" fill="#395c53">{i+1}</text>
      </g>)}
    </svg>
    {locale==="en" ? <footer>Total {total} · Scaled score {(total-8)*3.125}</footer> : <footer>{locale==="zh-TW" ? "合計" : "合计"} {total} 分　{locale==="zh-TW" ? "換算後" : "换算后"} {(total-8)*3.125} 分</footer>}
  </>;
}

export function CognitiveDefinition({children,source}:{children:ReactNode;source:string}) {
  const copy=opening.cognitive;
  return <div className={s.definition}>
    <p>{copy.lead}</p>
    <div className={s.topic}>
      <h3>{copy.topics[0][0]}</h3>
      <p>两个人都赞成改期，一个发现原计划的工期算错了，另一个担心同事要连续加班。单看决定，很难知道各自看重什么。荣格在《心理类型》里区分了四种心理功能。感觉和直觉关心人注意到了什么，思维和情感关心人据此怎样判断。</p>
      <p>每种功能又有两个方向。以感觉为例，一个人可能更受事物在自己心里留下的印象影响，也可能更关注此刻外界给出的刺激。把四种功能分别与内倾、外倾组合，就有了八种描述。今天常见的字母简写和问卷分数是后来帮助人们使用这套理论的工具。</p>
    </div>
    <HistoryLine label="从荣格的心理类型到今天的功能自评" events={history}>
      <a href="https://psychclassics.yorku.ca/Jung/types">《心理类型》第十章英译本</a>
      <a href="https://www.myersbriggs.org/about-us/myers-briggs-jung-legacy/">迈尔斯与布里格斯基金会沿革</a>
      <a href={source}>类型动力与功能方向</a>
    </HistoryLine>
    <div className={s.topic}>
      <h3>Si 和 Se 都关注细节，区别在哪里？</h3>
      <p>走进刚布置好的会场，你要确认最后一排能不能看清字幕。想起上次前排椅背挡住了屏幕，找出旧照片和这次的布置对照，可以用 Si 来描述。直接坐到最后一排，发现立柱遮住了字幕，向旁边挪一把椅子再看，可以用 Se 来描述。</p>
      <p>两种做法可以接着用。费马用 64 道情境题，分别问你过去三个月多常用到这些做法。假设只看其中一项功能的八道题，每题从“从不”到“几乎每次”计 1 至 5 分。下面两个人的分数一样，哪些细节在加总时消失了？</p>
    </div>
    <ConceptPair label="两种作答为什么都得到 50 分" caption={<><span>教学示例 · 横轴为题序，纵轴为每题分数</span><a href="#scoring">试算八题总分</a></>}>
      <article><h4>每种情境都选“有时”</h4><p>八题都选 3 分，各种情境下报告的频率相近。</p><Answers values={[3,3,3,3,3,3,3,3]}/></article>
      <article><h4>不同情境下选了两个极端</h4><p>四题选 1 分，四题选 5 分。没有一题选“有时”。</p><Answers values={[1,5,5,1,1,5,1,5]}/></article>
    </ConceptPair>
    <ReadingNote lines={["50 分能说明一个人处在人群中间吗？","这里的中点来自八题最低 8 分、最高 40 分。24 分恰好在中间。要判断自己在同龄人中排在哪里，还得知道他们用同一题本作答的分数分布。"]}/>
    <div className={s.topic}>
      <h3>{copy.topics[2][0]}</h3>
      <p>假如你最近接手了项目排期，每天都要把交付标准列给同事，外倾思维 Te 的使用机会就多了。回想上一个项目，排期由别人负责时，你还会主动列这份清单吗？把工作要求和自己主动选择的做法分开，更容易解释这次排序。</p>
      <p>报告把自报频率从高到低排列，<a href="#balance">类型的参考顺序</a>则来自模型。最高分不能单独确定主导功能或人格类型。读下面的组合时，先用大写字母认出功能，再看小写 i 和 e 表示的内倾或外倾方向。点开其中一项，对照自己最近做过的一件事。</p>
    </div>
    {children}
  </div>;
}

const traditional = {
  lead:"這裡的「認知功能」指你平常接收資訊、做判斷的方式。題目沒有記憶力考題，也不能用來篩檢認知退化。榮格八維把感覺、直覺、思考與情感各分為內向、外向兩個方向，例如 Si 和 Se 就是感覺的兩種方向。",
  origin:[
    "四種功能怎麼變成八種組合？",
    "兩個人都贊成延期，一個發現原先估錯了工期，一個擔心同事得連著好幾天加班。只看決定，很難知道各自在意什麼。榮格在《心理類型》中區分四種功能。感覺和直覺涉及你留意到哪些資訊，思考和情感則涉及你如何據此做判斷。",
    "以感覺為例，有人比較在意事物在自己心裡留下的印象，有人特別留意當下看見或聽見的細節。把四種功能分別和內向、外向兩種態度組合，就有了八種描述。今天常見的字母縮寫和問卷分數，是後來為了方便運用這套理論而發展出來的。"
  ],
  timeline:"從榮格的心理類型到認知功能自評",
  events:[
    ["1921","《心理類型》","榮格提出四種功能與兩種態度。"],
    ["1923","英譯本","布里格斯開始研究榮格的類型理論。"],
    ["20 世紀中期","問卷應用","邁爾斯用問卷了解類型偏好。"],
    ["1975","類型研究中心","邁爾斯與麥考利創辦 CAPT。"],
    ["類型動力","功能順序","從類型探討不同功能的關係。"],
    ["本頁","頻率自評","分別呈現八種做法的自評頻率。"]
  ] as const,
  sources:["《心理類型》第十章英譯本","邁爾斯與布里格斯基金會沿革","類型動力與功能方向"],
  method:[
    "Si 和 Se 都注意細節，差別在哪裡？",
    "走進剛布置好的會場，你得確認最後一排能不能看清楚字幕。想起上次前排椅背擋住銀幕，翻出照片和這次的布置比較，可以用內向感覺（Si）來描述。直接坐到最後一排，發現柱子擋住字幕，把椅子往旁邊挪了再看，則是外向感覺（Se）的例子。",
    "你也可能先後用到兩種做法。費馬用 64 道情境題，請你回想近三個月有多常這麼做。每項功能有八題，從「從不」到「幾乎每次」依序計 1 至 5 分。下面兩個人的總分一樣，只看總分會漏掉什麼？"
  ],
  label:"不同的作答怎麼都得到 50 分？",
  caption:"示範作答 · 橫軸是題號，縱軸是每題得分",
  scoring:"試算八題總分",
  cases:[["每題都選「有時」","八題都得 3 分，各種情境下填答的頻率相近。"],["依情境選了兩個極端","四題選 1 分，四題選 5 分，沒有一題選「有時」。"]],
  note:["50 分代表我剛好排在所有人的中間嗎？","八題最低合計 8 分，最高 40 分。24 分正好在中間，換算後就是 50 分。要知道自己在同齡人中的位置，還需要同齡人填寫同一份問卷的分數分布。"],
  title:"八維分數可以直接換成人格類型嗎？",
  example:"假設你最近負責排專案進度，每天都得列出驗收標準給同事，運用外向思考（Te）的機會就變多了。回想上個專案由別人排進度時，你還會主動列這張清單嗎？分清楚哪些是工作要求、哪些是自己主動選的做法，比較容易看懂這次的排序。",
  detail:<>報告依你填答的頻率排序，<a href="#balance">類型的參考順序</a>則來自理論模型。只看最高分，無法判定主導功能或人格類型。先看大寫字母代表哪種功能，再看小寫 i 和 e 代表的內向與外向。這裡指的是注意力的方向，跟健不健談是兩回事。點選一項，想想你最近一次怎麼做。</>
};

const english = {
  lead:"A Jung personality test may describe a type or give separate scores. This Jungian functions test asks how often you use eight cognitive functions. Sensing, intuition, thinking and feeling can each focus inward or outward. That gives you pairs such as Si and Se.",
  origin:[
    "How do four functions become eight?",
    "Two colleagues want to move a deadline. One spotted a mistake in the time estimate. The other is worried about asking the team to work late all week. You can’t tell what mattered to each person from the decision alone. In Psychological Types, Jung distinguished sensing and intuition, which concern what we notice, from thinking and feeling, which concern how we judge it.",
    "Take sensing. A sight or sound might draw your attention to the impression it leaves on you, or you might focus on the details of what’s happening around you. Pairing each function with introversion or extraversion gives eight descriptions. The letter codes and questionnaire scores came later."
  ],
  timeline:"From Jung’s psychological types to self-reported habits",
  events:[
    ["1921","Psychological Types","Jung describes four functions and two attitudes."],
    ["1923","English edition","Katharine Briggs studies Jung’s theory."],
    ["1940s","Questionnaires","Isabel Briggs Myers develops questions about preferences."],
    ["1975","Research center","Myers and Mary McCaulley open CAPT."],
    ["Type dynamics","Function order","The model links functions within a type."],
    ["Today","Self-report","You rate how often you use each approach."]
  ] as const,
  sources:["Psychological Types, chapter X","Myers & Briggs Foundation history","Type dynamics and orientation"],
  method:[
    "Si and Se both pick up details. What’s the difference?",
    "Can people in the back row read the captions on stage? You remember how high seat backs blocked the screen last time and pull up a photo to compare layouts. That illustrates introverted sensing (Si). You sit in the last row, notice a pillar in the way and move one seat over to check the view. That illustrates extraverted sensing (Se).",
    "You might do both in a single visit. FermatMind asks 64 questions about the past three months. Each function has eight questions scored from 1 (Never) to 5 (Almost always). What can you learn from the individual answers that you’d miss if you saw only the totals?"
  ],
  label:"Two ways to score 50",
  caption:"Illustration · Item number on the horizontal axis, response rating on the vertical axis",
  scoring:"Try the calculation",
  cases:[["Sometimes in every situation","All eight ratings are 3. The reported frequency stays the same across situations."],["A mix of extremes","Four ratings are 1 and four are 5. This person never picked Sometimes."]],
  note:["Does a score of 50 put you at the 50th percentile?","The lowest possible total is 8 and the highest is 40. A total of 24 sits halfway between them and converts to 50. To see where you rank among people your age, you’d need their scores on the same questionnaire."],
  title:"Can you convert your scores into a personality type?",
  example:"Suppose you’ve just taken over project scheduling. Now you write acceptance criteria for your team every day, giving you more chances to use extraverted thinking (Te). When someone else ran the schedule, did you make that checklist on your own? Separating job requirements from habits you choose can help explain your rankings.",
  detail:<>Your report ranks the frequencies you described. The <a href="#balance">order of functions in a type</a> comes from a model. Your highest score alone can’t establish your dominant function or type. In each code, the capital letter names the function. A lowercase i points inward and e points outward. They describe where your attention goes, not how talkative you are. Pick a function below and recall a time you used it.</>
};

export function LocalizedCognitiveDefinition({children,source,locale}:{children:ReactNode;source:string;locale:"zh-TW"|"en"}) {
  const d=locale==="en" ? english : traditional;
  return <div className={s.definition}>
    <p>{d.lead}</p>
    <Topic lines={d.origin}/>
    <HistoryLine label={d.timeline} events={d.events}>
      <a href="https://psychclassics.yorku.ca/Jung/types">{d.sources[0]}</a>
      <a href="https://www.myersbriggs.org/about-us/myers-briggs-jung-legacy/">{d.sources[1]}</a>
      <a href={source}>{d.sources[2]}</a>
    </HistoryLine>
    <Topic lines={d.method}/>
    <ConceptPair label={d.label} caption={<><span>{d.caption}</span><a href="#scoring">{d.scoring}</a></>}>
      {d.cases.map(([title,example],i)=><article key={title}><h4>{title}</h4><p>{example}</p>
        <Answers locale={locale} values={i ? [1,5,5,1,1,5,1,5] : [3,3,3,3,3,3,3,3]}/>
      </article>)}
    </ConceptPair>
    <ReadingNote lines={d.note}/>
    <div className={s.topic}><h3>{d.title}</h3><p>{d.example}</p><p>{d.detail}</p></div>
    {children}
  </div>;
}
