import Link from "next/link";
import {editions} from "@/content/tests/flagship/big5";
import {DecisionGuide} from "./DecisionGuide";
import s from "./decisionGuide.module.css";

const practice=[
  [3,"读公开样张","比较尽责性 39、秩序感 77 和自律续航 5，圈出最意外的差别。"],
  [5,"对照两次经历","回想一次按时和一次延迟开工的任务，列出当时的准备条件。"],
  [8,"完成一个小步骤","拿一份还没动笔的周报，先写三条进展，暂时不排版。"],
  [4,"留下记录","写下计划和实际开始时间、卡住的环节及下次要核对的条件。"]
] as const;

export function BigFiveDecision(){
  const {slots,more,socialExperiment}=editions.zh;
  const {experiment}=slots[12];
  const [plan]=more[12];
  return <DecisionGuide
    intro={<>在研究样本里，尽责性较高的人平均学业和工作表现较好。你能从这个发现里得到一条线索，比如检查自己的复习安排。至于下次考试能考几分、年终能拿到哪一档绩效，单凭一次<a href="#big5-scoring">大五人格测试的分数</a>算不出来。</>}
    cards={[
      ["0.28","学业表现","同一门课里，有人坚持每周复习，有人考前集中准备。研究关注群体中的总体关系。","校正相关 ρ · Zell 与 Lesick"],
      ["0.20","工作表现","交付是否及时会影响考核，岗位要求、资源和团队配合也会影响最后的结果。","校正相关 ρ · Zell 与 Lesick"],
      ["0.20","职业相关变量","把工作动机、行为和表现等多类指标统一到有利方向，再汇总它们与尽责性的关联。","平均校正相关 · Wilmot 与 Ones"]
    ]}
    choice="看完分数，下一步该查哪件事？"
    reason={<>假设你把每周的任务列得很详细，到了周五却总有两项没动。想知道自己的习惯、这周究竟卡在哪里、工作怎么分配，分别需要三类信息。挑最接近你问题的一列，从手头能核实的细节开始。</>}
    columns={[["读侧面","了解平时习惯"],["记过程","核实具体阻力"],["查要求","判断任务表现"]]}
    rows={[
      ["先问","计划和执行差在哪？","什么时候没开始？","交付达到要求了吗？"],
      ["材料",<Link prefetch={false} key="r" href="/zh/reports/samples/big5">大五报告样张</Link>,"日历和文档时间","任务说明和反馈"],
      ["观察单位","同一维度下的侧面","一次具体行动","一份交付物"],
      ["例子","秩序感高，自律续航低","上午等到十点才拿到数据","三条结论里缺一条依据"],
      ["对照","找一组相近的侧面","另一天材料齐全时","同一标准下的上一稿"],
      ["容易误判","把爱整理等同于能坚持","把等待算作拖延","把协作失误全归给个人"],
      ["下一步","试着先写后整理","约好数据交接时间","逐条补上出处"],
      ["继续看",<a key="f" href="#trio-insight">侧面反差</a>,"下方七天记录",<a key="w" href="#big5-application">工作情境</a>]
    ]}
    source="表中情境用于示范如何核对判断。报告描述平时的倾向，过程记录和实际作品能帮助你检验这次判断。"
    examples={<div className={s.trials}>{[experiment,socialExperiment].map(e=><article key={e.action}><h4>{e.action}</h4><blockquote>{e.example}</blockquote><p>{e.output}</p><p>{e.check}</p></article>)}</div>}
    question="七天后，怎样判断改变做法有没有用？"
    answer={<><b>先找条件相近的两次经历。</b>如果两次都有完整材料，第二次直接写第一行就早开工了，可以再试几次。如果只有一天材料齐全，就把问题保留下来。一起练习时，只分享自己愿意公开的记录。</>}
    action={<>任选下面一个例子，事先写下准备改变的动作。七天内没有合适的比较机会，可以把记录延续成<Link href={plan.href} prefetch={false}>30 天观察计划</Link>。</>}>
    <p>同样叫“表现”，一次闭卷考试和一份多人协作的周报，留给个人安排的空间很不一样。读研究时，先看研究者把什么当作结果，再看相关系数有多大。</p>
    <div><h3>两篇综述都写了 0.20，含义相同吗？</h3>
      <p>Zell 与 Lesick（2022）汇总了 54 项元分析。其中，尽责性与学业表现的相关比与工作表现的相关高 0.08。这个差值比较的是两种关联的强弱，不能换成多考几分。</p>
      <p>Wilmot 与 Ones（2019）汇总了 92 项元分析。他们把 175 个职业相关变量放在一起，得到的平均值也为 0.20。若想回答工作表现的问题，第一篇综述中单列的工作表现更直接。</p>
    </div>
    <Effects locale="zh" caption="尽责性与不同结果的关联 · 同一刻度下的三项估计" labels={["学业表现","工作表现","职业变量均值"]} note="图中只展示 0 至 0.50，相关系数的完整范围是 −1 至 1。0.20 不能读成业绩提高 20%。这些研究涉及不同人群和问卷，无法据此判断费马 90 题的预测精度。"/>
    <p><a href="https://doi.org/10.1177/2515245919847202">Funder 与 Ozer（2019）</a>用 0.05、0.10、0.20、0.30 举例说明极小、较小、中等和较大的相关。他们讨论的是 r，图中是校正相关 ρ，只能粗看量级。一次提前几分钟可能无关紧要，每天交接都晚几分钟，影响就会累积。</p>
    <div className={s.lab}>
      <h3 id="big5-practice-heading">用 20 分钟，把尽责性分数变成一次练习</h3>
      <div aria-hidden>{practice.map(([m])=><b key={m} style={{flex:m}}>{m}</b>)}</div>
      <ol>{practice.map(([m,title,detail])=><li key={m}><span>{m} 分钟</span><strong>{title}</strong><p>{detail}</p></li>)}</ol>
    </div>
  </DecisionGuide>;
}

function Effects({locale,caption,labels,note}:{locale:keyof typeof editions;caption:string;labels:[string,string,string];note:string}){
  const {studies}=editions[locale].slots[12];
  return (
    <figure className={s.effects}>
      <figcaption>{caption}</figcaption>
      {studies.map((study,i)=><article key={study.source.href}><figure><figcaption>
        <a href={study.source.href}>{locale!=="zh"?study.source.label:i?"Wilmot 与 Ones · 2019":"Zell 与 Lesick · 2022"} ↗</a></figcaption>
        {(i?[[labels[2],20] as const]:[[labels[0],28],[labels[1],20]] as const).map(([label,value])=>
          <div key={label}><span>{label}</span><svg aria-hidden="true" viewBox="0 0 500 18" preserveAspectRatio="none">
            <rect width="500" y="4" height="10" rx="5" fill="var(--line)"/>
            <rect width={value*10} y="4" height="10" rx="5" fill={i?"#986021":"var(--rust)"}/>
            {[100,200,300,400].map(x=><path key={x} d={`M${x} 0v18`} stroke="currentColor" opacity=".45"/>)}
          </svg><b>{(value/100).toFixed(2)}</b></div>)}
        <div aria-hidden><small>{["0",".10",".20",".30",".40",".50"].map(v=><span key={v}>{v}</span>)}</small></div>
      </figure></article>)}
      <p>{note}</p>
    </figure>
  );
}

function Practice({steps,title,unit}:{steps:readonly (readonly [number,string,string])[];title:string;unit:string}){
  return <div className={s.lab}>
    <h3 id="big5-practice-heading">{title}</h3>
    <div aria-hidden>{steps.map(([m])=><b key={m} style={{flex:m}}>{m}</b>)}</div>
    <ol>{steps.map(([m,name,detail])=><li key={m}><span>{m} {unit}</span><strong>{name}</strong><p>{detail}</p></li>)}</ol>
  </div>;
}

export function BigFiveTwDecision(){
  const {slots,more,socialExperiment}=editions["zh-TW"];
  return <DecisionGuide heading="對照項目"
    intro={<>研究發現，盡責性較高的人，平均而言學業和工作表現都比較好。看完<a href="#big5-scoring">五大人格測驗分數</a>，你可以回頭檢視自己的複習安排。光靠這個分數，還無法預測下一次考試的成績或年終考績。</>}
    cards={[
      ["0.28","學業表現","同一門課，有人每週複習，有人考前才集中準備。研究看的是一群人的整體趨勢。","校正後的相關係數 ρ · Zell 與 Lesick"],
      ["0.20","工作表現","能否準時交件會影響考績，職務要求、手邊的資源和團隊配合也會影響結果。","校正後的相關係數 ρ · Zell 與 Lesick"],
      ["0.20","職涯相關變項","研究者先把工作動機、行為和表現等指標調整為數值越高代表結果越有利，再彙整各項關聯。","校正後的平均相關係數 · Wilmot 與 Ones"]
    ]}
    choice="看到分數後，該先查什麼？"
    reason="假設你每週都把待辦事項列得很仔細，到了星期五卻總有兩件事還沒開始。你想了解平常的習慣、這週卡在哪裡，還是想評估分工和成果？挑最符合你需求的一欄，從手邊的資料查起。"
    columns={[["看面向","了解平常的習慣"],["記錄過程","找出這次的阻礙"],["核對要求","評估工作成果"]]}
    rows={[
      ["先問自己","規劃和執行差在哪裡？","哪個時段沒能動工？","交件內容符合要求嗎？"],
      ["資料",<Link key="r" prefetch={false} href="/zh-TW/reports/samples/big5">五大人格範例報告</Link>,"行事曆和檔案編輯時間","工作說明和回饋"],
      ["觀察對象","同一特質下的面向","一次具體行動","一份工作成果"],
      ["例子","條理性高，自律低","上午十點才收到資料","三項結論中有一項缺乏依據"],
      ["比較基準","兩項分數接近的面向","另一天資料齊全的情況","依相同標準評估的前一稿"],
      ["容易誤判","以為擅長整理就能堅持到底","把等待當成拖延","把分工問題全歸咎於個人"],
      ["下一步","先寫初稿再整理","約好交接資料的時間","逐項補上出處"],
      ["延伸閱讀",<a key="f" href="#trio-insight">面向落差</a>,"下方的七天紀錄",<a key="w" href="#big5-application">工作情境</a>]
    ]}
    source="表中用假設情境示範如何查證。報告描述平常的傾向，過程紀錄和實際成果則能幫你核對這一次的判斷。"
    examples={<div className={s.trials}>{[slots[12].experiment,socialExperiment].map(e=><article key={e.action}><h4>{e.action}</h4><blockquote className={s.localQuote}>{e.example}</blockquote><p>{e.output}</p><p>{e.check}</p></article>)}</div>}
    question="七天後，怎麼知道換個做法有沒有用？"
    answer={<><b>先找兩次條件相近的經驗。</b>兩次資料都齊全，第二次一開檔案就寫第一行，確實比較早動工，可以再試幾次。若只有一天備齊資料，就先保留疑問。和別人一起練習時，只分享自己願意公開的紀錄。</>}
    action={<>從下面選一個情境，先寫下想改變的動作。七天內找不到合適的比較機會，可以延長為<Link prefetch={false} href={more[12][0].href}>30 天觀察計畫</Link>。</>}>
    <p>同樣在看「表現」，一場不能翻書的考試和一份多人合寫的週報，個人能自行安排的部分差很多。讀研究時，先看研究者用什麼指標衡量成果，再看相關係數的大小。</p>
    <div><h3>兩篇研究回顧都提到 0.20，代表同一件事嗎？</h3>
      <p>Zell 與 Lesick（2022）彙整了 54 項後設分析。盡責性與學業表現的相關係數比與工作表現的高 0.08。這個差值反映關聯的強弱，不能換算成考試多拿幾分。</p>
      <p>Wilmot 與 Ones（2019）彙整了 92 項後設分析，涵蓋 175 個職涯相關變項，平均相關係數也為 0.20。若你想了解工作表現，第一篇單獨列出的工作表現更切題。</p>
    </div>
    <Effects locale="zh-TW" caption="盡責性與不同結果的關聯 · 用同一刻度比較三項估計值" labels={["學業表現","工作表現","職涯變項平均"]} note="圖中只顯示 0 至 0.50，相關係數的完整範圍為 −1 至 1。0.20 不代表業績提高 20%。各研究的受測者和問卷不同，無法據此推算費馬 90 題測驗的預測準確度。"/>
    <p><a href="https://doi.org/10.1177/2515245919847202">Funder 與 Ozer（2019）</a>以 0.05、0.10、0.20、0.30 說明極小、小、中等與大的相關。他們討論的是 r，圖中用的是校正後的 ρ，只能大致比較。交接偶爾晚幾分鐘或許影響不大，天天都晚幾分鐘，影響就可能累積。</p>
    <Practice title="花 20 分鐘，把盡責性分數用在一次練習裡" unit="分鐘" steps={[
      [3,"讀範例報告","對照盡責性、條理性和自律的百分等級 39、77、5，圈出最意外的落差。"],
      [5,"比較兩次經驗","回想一次準時、一次延後開始的任務，列出當時準備好了哪些資料。"],
      [8,"完成一個小步驟","開啟一份還沒動筆的週報，先寫三項進度，暫時不排版。"],
      [4,"留下紀錄","寫下預計和實際開始的時間、卡在哪一步，以及下次想核對的條件。"]
    ]}/>
  </DecisionGuide>;
}

export function BigFiveEnDecision(){
  const {slots,more,socialExperiment}=editions.en;
  return <DecisionGuide heading="What to check"
    intro={<>On average, people who score higher on Conscientiousness tend to do better at school and at work. Your <a href="#big5-scoring">Big Five scores</a> might prompt you to look at how you plan your study time. They can’t tell you what grade you’ll get on your next exam or how your manager will rate you this year.</>}
    cards={[
      ["0.28","Academic performance","Some students review their notes every week. Others cram before the exam. The correlation describes a pattern across students.","Corrected correlation ρ · Zell & Lesick"],
      ["0.20","Job performance","Meeting deadlines can matter in a review. So can the demands of the job, the resources available and how well the team works together.","Corrected correlation ρ · Zell & Lesick"],
      ["0.20","Work outcomes overall","The researchers aligned the signs of the correlations so that favorable outcomes in motivation, behavior and performance all counted in the same direction.","Mean corrected correlation · Wilmot & Ones"]
    ]}
    choice="What should you check after reading your report?"
    reason="You plan each week in detail, yet every Friday two tasks are still untouched. Are you curious about your usual habits, what got in the way this week or whether your team divided the work well? Pick the column that fits your question and start with what you can verify."
    columns={[["Read the facets","Identify a habit"],["Trace the steps","Find a delay"],["Check the brief","Assess the work"]]}
    rows={[
      ["First question","Do I follow through on my plans?","When did I miss my planned start?","Did the work meet the requirements?"],
      ["Evidence",<Link key="r" prefetch={false} href="/en/reports/samples/big5">Big Five sample report</Link>,"Calendar and file history","Brief and feedback"],
      ["Focus","Facets of one trait","One action","One piece of work"],
      ["Example","High Orderliness, low Self Discipline","The data arrived at 10 a.m.","One of three claims lacks evidence."],
      ["Compare with","Two facets with similar scores","A day when the data was ready","An earlier draft assessed against the same criteria"],
      ["Common mistake","Assuming organized people always persist","Calling a wait procrastination","Blaming one person for a missed handoff"],
      ["Next step","Write first, organize later.","Agree on a time to share the data.","Add a source for each claim."],
      ["Explore",<a key="f" href="#trio-insight">Facet differences</a>,"Seven-day log below",<a key="w" href="#big5-application">Work examples</a>]
    ]}
    source="These examples illustrate how to check a hunch. Your report describes general tendencies. A record of what you did and the work you produced can help explain a specific outcome."
    examples={<div className={s.trials}>{[slots[12].experiment,socialExperiment].map(e=><article key={e.action}><h4>{e.action}</h4><blockquote>{e.example}</blockquote><p>{e.output}</p><p>{e.check}</p></article>)}</div>}
    question="After seven days, how can you tell whether a change helped?"
    answer={<><b>Find two occasions with similar conditions.</b> If you had all the materials both times and writing the first line immediately helped you start sooner the second time, try it again. If the materials were ready only once, leave the question open. Share only the notes you’re comfortable showing others.</>}
    action={<>Choose one example below and write down what you’ll do differently. If you get no comparable opportunities this week, extend your log with the <Link prefetch={false} href={more[12][0].href}>30-day observation plan</Link>.</>}>
    <p>A closed-book exam and a weekly update written by a team give you very different degrees of control over the outcome. Before comparing correlations, check what each study counted as performance.</p>
    <div><h3>Why do two reviews report 0.20 for different things?</h3>
      <p>Zell and Lesick (2022) synthesized 54 meta-analyses. Conscientiousness correlated more strongly with academic performance than with job performance. The difference of 0.08 tells you how far apart the correlations were. It can’t be converted into extra marks on an exam.</p>
      <p>Wilmot and Ones (2019) combined 92 meta-analyses covering 175 occupational variables. Their average was also 0.20. If you’re asking specifically about job performance, the first review gives a more direct answer.</p>
    </div>
    <Effects locale="en" caption="Conscientiousness and outcomes · Three estimates on one scale" labels={["Academic","Job performance","Work average"]} note="The chart shows 0 to 0.50 of the full −1 to 1 range. A correlation of 0.20 doesn’t mean a 20% performance gain. These studies used different questionnaires and populations, so they can’t establish how accurately FermatMind’s 90 questions predict individual outcomes."/>
    <p><a href="https://doi.org/10.1177/2515245919847202">Funder and Ozer (2019)</a> used 0.05, 0.10, 0.20 and 0.30 to illustrate very small, small, medium and large correlations. Their examples use r. The chart shows corrected correlations (ρ), so the comparison is approximate. A handoff that runs a few minutes late may matter little once, but the delays can add up over months.</p>
    <Practice title="A 20-minute exercise in following through" unit="min" steps={[
      [3,"Read the sample","Compare Conscientiousness (43rd percentile), Orderliness (77th) and Self Discipline (5th). Circle the gap that surprises you most."],
      [5,"Recall two tasks","Think of one you started on time and one you started late. What did you have ready each time?"],
      [8,"Take one small step","Open a blank weekly update. Write three points about your progress before you touch the formatting."],
      [4,"Make a note","Record your planned and actual start times, where you got stuck and one condition to check next time."]
    ]}/>
  </DecisionGuide>;
}
