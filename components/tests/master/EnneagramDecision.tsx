import {enneagramLanding} from "@/content/tests/flagship/enneagram-personality-test-nine-types";
import {DecisionGuide} from "./DecisionGuide";
import s from "./decisionGuide.module.css";

const phases=[
  [2,"周一、周二","先记第一反应","写下两次计划被打断时，脑中最先出现的一句话。"],
  [2,"周三、周四","改变一个条件","会前留十分钟读材料。还有疑点时，能先说清楚已知的部分吗？"],
  [2,"周五、周六","找一次例外","什么小瑕疵你愿意放过？离开工作场合，自己还需要独处吗？"],
  [1,"周日","修正原来的猜想","各找一件支持和不支持猜想的事，把说不通的地方留到下周。"]
] as const;

export function EnneagramDecision(){
  const chapter=enneagramLanding.zh.chapters[11];
  const followup=chapter.blocks[2];
  return <DecisionGuide intro={chapter.lead}
    cards={[
      ["104 个样本","能分出九类吗？","系统综述比较多项研究，发现分数之间的关系并不总能呈现九个独立维度。","Hook 等 · 2021"],
      ["287 人","同组题目一致吗？","研究者检查同一量表中相关题目的回答是否一致，以及分数能否反映预期的动机。","Newgent 等 · 2004"],
      ["1.45 分","两个候选怎么读？","费马样张里五号和一号的差距很小。先保留两种解释，再用日常经历分别核对。","虚构样张 · 费马 105 题"]
    ]}
    choice="同样是会上没开口，怎样判断自己在顾虑什么？"
    reason={<>对照周二和周四，两次都是临时开会，区别在于有没有时间看资料。再看周三，留出时间也没解决问题。把这几天放在一起，除了<a href="#trio-exploration">两种动机</a>，还要给现场条件留一个位置。</>}
    columns={[["五号 · 理解","需要想清楚"],["一号 · 改进","在意对错"],["当时的条件","发言机会有限"]]}
    rows={[
      ["先问自己","我还缺什么信息？","哪条标准没有达到？","我有机会发言吗？"],
      ["第一反应","想拿到背景资料","想纠正一处错误","想等主持人点名"],
      ["改变条件","提前十分钟读材料","说明这只是草稿","预留一轮发言"],
      ["支持线索","读完就能说几句","确认允许修改才开口","轮到自己就能讲"],
      ["反例","很熟悉仍然犹豫","容许错误仍不想说","点名后仍想再等等"],
      ["换个场合","独处后更愿意回应吗？","私下也会反复检查吗？","小组里能自然插话吗？"],
      ["可以试说","我先讲已确认的部分。","这两处数据需要核对。","能留一分钟给我吗？"],
      ["下一步","对照准备前后","区分草稿和定稿","问清讨论规则"]
    ]}
    source={<>表中是同一行为的三种可能解释。可以继续<a href="#contexts">比较不同情境</a>，或挑一句适合自己的话<a href="#enneagram-application">练习回应</a>。</>}
    question="这一周更像五号，就能确定类型吗？"
    answer={<><b>可以先读五号，暂时保留一号。</b>周四的经历支持“我需要先弄明白”，周三却说明有些时候你也会坚持交付标准。两种顾虑可能同时出现，哪一种更常见，还要看这一周遇到的是什么事。</>}
    action={<>{followup.text} 对照<a href="#trio-method">近分的计算方法</a>，把分差用来安排阅读顺序。七天里出现几次相似行为，不能换算成某一型的概率。</>}>
    <p>一种描述让人觉得贴切，和一份问卷能把九种动机区分开，是两个问题。比如“我常在开会时沉默”很容易回想，但同意这句话的人，未必出于相同的顾虑。</p>
    <ResearchJournal locale="zh" title="系统综述与 RHETI 量表研究分别支持什么？" link="查看样张轮廓" unit=" 天" phases={phases}/>
  </DecisionGuide>;
}

function ResearchJournal({locale,title,link,unit,phases}:{locale:keyof typeof enneagramLanding;title:string;link:string;unit:string;phases:readonly (readonly [number,string,string,string])[]}){
  const [research,exercise]=enneagramLanding[locale].chapters[11].blocks;
  const journal=exercise.items[0];
  return <>
    <div data-flagship-chart="evidenceScope">
      <h3>{title}</h3>
      {research.studies.map(study=><article key={study.citation.href} className={s.study}>
        <p><b>{study.citation.label}{locale!=="zh" && <> · {study.scope}</>}</b>　{study.finding}{locale==="en"?" ":""}{study.mixed}</p>
        <p>{study.limit}</p><small>{study.journal} · <a href={study.citation.href}>DOI: {study.citation.href.split("doi.org/")[1]}</a></small>
      </article>)}
    </div>
    <div><h3 id="enneagram-journal-heading">{exercise.title}</h3><p>{journal.text} <a href="#trio-results">{link}</a></p></div>
    <figure className={s.lab} data-career-group="workshop" aria-labelledby="enneagram-journal-heading">
      <figcaption>{journal.title}</figcaption>
      <div aria-hidden>{phases.map(([days,label])=><b key={label} style={{flex:days}}>{days}{unit}</b>)}</div>
      <ol>{phases.map(([,label,title,body])=><li key={label}><span>{label}</span><strong>{title}</strong><p>{body}</p></li>)}</ol>
      <dl className={s.diary}>{journal.fields.map((field,i)=><div key={field.label} data-day={i}>
        <dt>{field.label}</dt><dd>{field.text}<span data-observation>{field.tag}</span></dd>
      </div>)}</dl>
    </figure>
  </>;
}

export function EnneagramTwDecision(){
  const chapter=enneagramLanding["zh-TW"].chapters[11];
  return <DecisionGuide heading="觀察重點" intro={chapter.lead}
    cards={[
      ["104 個樣本","能清楚區分九型嗎？","系統性回顧比較多份問卷。從各題的作答情形來看，研究者未必能找出九個獨立的面向。","Hook 等人 · 2021"],
      ["287 人","同組題目的回答一致嗎？","研究者檢驗同一量表裡相關題目的回答是否一致，也檢查分數能否反映預期的動機。","Newgent 等人 · 2004"],
      ["1.45 分","兩個候選類型怎麼看？","費馬範例報告裡，五號和一號分數很接近。先保留兩種解釋，再從日常經驗找線索。","虛構範例 · 費馬 105 題"]
    ]}
    choice="開會時沒發言，怎麼分辨自己在顧慮什麼？"
    reason={<>週二和週四都是臨時開會，差別在於有沒有時間先看資料。週三寄資料給客戶時，多花一小時還是沒辦法放心。除了比較<a href="#trio-exploration">兩種動機</a>，也要看看當時有沒有機會發言。</>}
    columns={[["五號 · 理解","想先弄清楚"],["一號 · 改進","在意對錯"],["現場狀況","發言機會有限"]]}
    rows={[
      ["先問自己","我還缺哪些資訊？","哪項標準還沒達到？","我有機會發言嗎？"],
      ["第一個念頭","想先看背景資料","想修正一個錯誤","等主持人點名"],
      ["改變一項條件","提前十分鐘讀資料","說明這只是草稿","讓每個人輪流發言"],
      ["支持的線索","讀完就能說幾句","確定還能修改才開口","輪到自己就能講"],
      ["反例","很熟悉內容仍然猶豫","可以出錯還是不想說","點到名仍想再等一下"],
      ["換個場合","獨處後比較想回應嗎？","私底下也會反覆檢查嗎？","小組討論時能自然接話嗎？"],
      ["試著這樣說","我先說已經確認的部分。","這兩筆數字需要核對。","可以留一分鐘給我嗎？"],
      ["下一步","比較準備前後的反應","分清楚草稿和定稿的要求","問清楚討論方式"]
    ]}
    source={<>表中列出同一個行為的三種可能解釋。你可以繼續<a href="#contexts">比較不同情境</a>，也可以挑一句用得上的話<a href="#enneagram-application">練習回應</a>。</>}
    question="這週比較像五號，就能確定自己的類型嗎？"
    answer={<><b>可以先讀五號，暫時保留一號。</b>週四的經驗支持「我需要先弄清楚」這個想法，週三卻也看得出你很在意交件品質。兩種顧慮可能同時出現。哪一種比較常見，還得看這週碰上哪些事。</>}
    action={<>{chapter.blocks[2].text} 看看<a href="#trio-method">分數接近時怎麼計算差距</a>，用分差安排閱讀順序。七天內出現幾次相似的反應，無法換算成你屬於某一型的機率。</>}>
    <p>覺得一段描述很像自己，和問卷能不能區分九種動機，是兩個不同的問題。例如「我開會時常常不說話」，你很容易想起這樣的經驗，但同樣勾選「同意」的人，顧慮的事可能各不相同。</p>
    <ResearchJournal locale="zh-TW" title="系統性回顧和 RHETI 量表研究各自發現了什麼？" link="查看範例報告輪廓" unit=" 天" phases={[
      [2,"週一、週二","記下第一個反應","回想兩次計畫臨時變動的經驗，各寫下當時最先浮現的一句話。"],
      [2,"週三、週四","試著改變一個條件","會前留十分鐘讀資料。還有疑問時，你能先說清楚已經知道的部分嗎？"],
      [2,"週五、週六","找一次例外","哪些小瑕疵你願意放過？離開工作場合後，你也需要獨處嗎？"],
      [1,"週日","回顧這一週","為兩種解釋各找一件支持和不支持的事。還說不通的地方，下週再觀察。"]
    ]}/>
  </DecisionGuide>;
}

export function EnneagramEnDecision(){
  const chapter=enneagramLanding.en.chapters[11];
  return <DecisionGuide heading="What to check" intro={chapter.lead}
    cards={[
      ["104 samples","Do nine types emerge?","A systematic review looked at how responses clustered across questionnaires. The studies didn’t consistently find nine distinct dimensions.","Hook et al. · 2021"],
      ["287 people","Do related items agree?","Researchers examined how consistently people answered related questions on the RHETI and whether scores reflected the proposed motivations.","Newgent et al. · 2004"],
      ["1.45 points","How do I read a close result?","That’s the gap between Types 5 and 1 in the sample report. Keep both explanations in mind and look for everyday examples of each.","Fictional profile · 105-item test"]
    ]}
    choice="What kept you from speaking up at the meeting?"
    reason={<>Tuesday and Thursday both brought surprise meetings. Only on Thursday was there time to read the notes first. On Wednesday, even an hour alone didn’t help. Alongside the <a href="#trio-exploration">two possible motivations</a>, consider a third explanation. Did the group give you a chance to speak?</>}
    columns={[["Type 5","Time to understand"],["Type 1","Getting it right"],["Setting","A chance to speak"]]}
    rows={[
      ["Ask yourself","What am I missing?","Which standard haven’t we met?","Did I get a turn?"],
      ["First thought","I need the background.","I want to fix that error.","I’ll wait for the chair to call on me."],
      ["Change one thing","Read the notes ten minutes early.","Call it a first draft.","Give everyone a turn."],
      ["Supporting clue","I spoke after reading.","I spoke once I knew we could revise it.","I spoke when my turn came."],
      ["Counterexample","I knew the details but held back.","Mistakes were fine, but I stayed quiet.","I asked to pass when called on."],
      ["Another setting","Is it easier to reply after time alone?","Do I double-check even in private?","Can I join in easily in a small group?"],
      ["Try saying","Here’s what I’ve confirmed so far.","These two figures need checking.","Could I have a minute to weigh in?"],
      ["Next step","Compare before and after preparation.","Separate draft standards from final ones.","Ask how the group takes turns."]
    ]}
    source={<>The same silence could have any of these explanations. <a href="#contexts">Compare settings</a> or choose a line above and <a href="#enneagram-application">practice a response</a>.</>}
    question="Does a week that fits Type 5 settle my type?"
    answer={<><b>Read about Type 5 first and keep Type 1 in mind.</b> Thursday fits the idea that you needed to understand the background. On Wednesday, the quality of what you sent out mattered more. Both concerns can arise together. Which one shows up more often depends partly on what happened that week.</>}
    action={<>{chapter.blocks[2].text} See <a href="#trio-method">how close scores are calculated</a> to decide what to read first. Counting similar reactions over seven days can’t tell you the probability of being a particular type.</>}>
    <p>Recognizing yourself in a description is different from showing that a questionnaire can distinguish nine motivations. Think about the statement “I often stay quiet in meetings.” Two people can agree with it for very different reasons.</p>
    <ResearchJournal locale="en" title="What did the systematic review and the RHETI study find?" link="See the sample profile" unit="d" phases={[
      [2,"Mon–Tue","Record your first reaction","Recall two times your plans changed unexpectedly. Write down the first thought that came to mind each time."],
      [2,"Wed–Thu","Change one condition","Read the notes ten minutes before a meeting. Can you share what you know while some questions are still open?"],
      [2,"Fri–Sat","Find an exception","Which small flaw could you let go? Do you also need time alone outside work?"],
      [1,"Sun","Review the week","Find one detail for and one against each explanation. Take any unanswered questions into next week."]
    ]}/>
  </DecisionGuide>;
}
