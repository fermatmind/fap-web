import type { ReactNode } from "react";
import Link from "next/link";
import { DecisionGuide } from "./DecisionGuide";
import styles from "./decisionGuide.module.css";

const schedule=[
  ["驻场改善",[1,2,2,0,2,1,0,2]],
  ["后台分析",[1,0,0,0,1,0,0,2]],
] as const;
const tasks=["独立分析","协作沟通","现场跟进"];

export function CareerDecision({lead,children}:{lead:string;children:ReactNode}) {
  return <DecisionGuide career intro={lead} cards={[
    ["15 分钟",<a key="trial" href="#career-trial-jobs">挑一项任务试做</a>,"选出你愿意再做一遍的步骤。哪怕没有做完，也记下你卡在哪里。","区分不熟练和不想做"],
    ["2 份职缺","对照同名岗位","把招聘信息里的动词圈出来。一个写着驻场跟进，一个写着独立建模，日程可能相差很远。","先看职责，再看头衔"],
    ["1 次访谈","找从业者核实","请对方回忆上周最忙的一天。原本想做的工作，最后有多少时间能做？","把回答和自己的条件对照"],
  ]} choice="两个岗位都喜欢，怎么决定先投哪一个？"
    reason="假设你喜欢分析订单延误，也希望每天下午有大段时间安静做事。先用两份职缺分别回答下表的问题，再拿具体条件去面试。没有写清的地方留着问，别替对方补答案。"
    columns={[["驻场岗","现场流程改善"],["分析岗","中后台分析"],["面试追问","请对方举例"]]}
    rows={[
      ["日常问题","今天哪一步堵住了","最近一个月哪里反复延误","昨天先处理了哪件事？"],
      ["第一手资料","跟着一个班次看现场","按周比对订单和交付记录","新人能直接看哪些资料？"],
      ["谁排优先级","现场主管临时协调","和项目负责人约定进度","临时任务和原计划冲突时谁来定？"],
      ["专注时间","观察和沟通穿插进行","留出连续时段追查异常","上周最长一段独立工作有多久？"],
      ["常见协作","班组长、库管、司机","业务负责人、数据同事","需要到现场或跨班交接吗？"],
      ["交付内容","交接清单和一轮试行记录","指标定义、异常清单和分析报告","能描述一份最近用过的成果吗？"],
      ["反馈周期","一周内复查改进数据","每月汇报，按反馈调整","谁会用这份结果做决定？"],
      ["先试一件事","画出包裹的流转路线","比较两种排班方案","哪一步最常需要返工？"],
    ]} source={<>两列岗位为教学示例。可以把实际答复写进<a href="#career-seven-days">七天验证计划</a>，再对照<a href="#career-tradeoffs">自己不能让步的条件</a>。</>}
    question="测评推荐的方向和自己的感受不同，听哪个？"
    answer={<><b>先看推荐依据，再看实际做过的事。</b>喜欢找原因，既可能愿意去现场跟线，也可能更喜欢整理数据。候选名单能帮你发现第二条路，不能替你决定能否接受轮班。</>}
    action={<>如果连喜欢哪类任务都说不准，可以先看<Link href="/zh/tests/holland-career-interest-test-riasec" prefetch={false}>霍兰德六类兴趣</Link>。还想分清工作方式和人格偏好，可以回到<a href="#reading-choice">测评选择</a>，或对照<Link href="/zh/career/tests#career-tests-comparison" prefetch={false}>各工具的题量与用途</Link>。</>}>
    <p>同一个推荐方向，可能包含很不一样的工作。以订单延误为例，运筹分析师会比较人手和排班限制，工业工程师可能要在现场观察包裹经过哪些工位。你愿意先试哪一种？</p>
    {children}
    <div>
      <h3>都叫流程分析专员，一天的节奏差多少？</h3>
      <p>两支团队都要找出延误原因。驻场团队一早接到仓库电话，先跟着包裹走一趟，下午还得回去看新流程是否顺畅。后台团队则要从订单记录中找规律，先确定从接单到出库的时间怎么算，再把异常订单挑出来。</p>
      <p>把两份工作都按八小时展开。即使两边都留出两小时沟通，剩下的时间也不一定能自由安排。试着在下面找出连续两小时可以用来查数据的时段。</p>
    </div>
    <WorkDay caption="两个虚构工作日 · 每格 1 小时" tasks={tasks} labels={["驻场改善","后台分析"]}
      hour={(i,name)=>`第${i}小时，${name}`} total={n=>`独立分析 ${n} 小时`}
      note="数字表示当天第几个工作小时，不含午休。驻场岗的两段分析时间被现场事务隔开，后台岗上午有三小时可以连续查数。实际安排请向所在团队核实。"/>
    <p>职位名称相近时，还要核对专业训练和执业条件。比如，职业治疗师会观察穿衣、上课等日常活动中的困难和环境障碍，物理治疗师更关注动作和移动能力。读完<Link prefetch={false} href="/zh/career-compare/occupational-therapists-vs-physical-therapists">两种治疗师的职责对照</Link>，再向当地主管机构查证学历和注册要求。</p>
  </DecisionGuide>;
}

function WorkDay({caption,labels,tasks,hour,total,note}:{
  caption:string;labels:[string,string];tasks:readonly string[];hour:(n:number,name:string)=>string;total:(n:number)=>string;note:string;
}) {
  return (
    <figure className={styles.schedule}>
      <figcaption>{caption}</figcaption>
      <ul>{tasks.map((task,i)=><li key={task}><i data-task={i}/>{task}</li>)}</ul>
      {schedule.map(([name,slots],j)=><div key={name}>
        <strong>{labels[j]}</strong>
        <ol>{slots.map((n,i)=><li key={i} data-task={n} aria-label={hour(i+1,tasks[n])}>{i+1}</li>)}</ol>
        <b>{total(slots.filter(n=>!n).length)}</b>
      </div>)}
      <p>{note}</p>
    </figure>
  );
}

export function CareerDecisionTw({lead,children}:{lead:string;children:ReactNode}) {
  return <DecisionGuide heading="比較項目" intro={lead} cards={[
    ["15 分鐘",<a key="trial" href="#career-trial-jobs">挑一項任務試做</a>,"哪個步驟你願意再做一次？即使沒做完，也記下卡在哪裡。","分清楚是還不熟，還是不喜歡"],
    ["2 個職缺","比較相同職稱的工作","圈出徵才頁面上的動詞。到現場追蹤進度和獨立建模，時間安排可能差很多。","從工作內容看出差異"],
    ["1 次訪談","找做過這份工作的人聊聊","請對方回想上週最忙的一天。原本排定的工作，最後有多少時間能做？","對照自己在意的條件"],
  ]} choice="兩個職缺都喜歡，該先投哪一個？"
    reason="假設你喜歡追查訂單延誤的原因，也希望每天下午能安靜工作一段時間。先用兩份職缺說明回答下表的問題。沒寫清楚的地方留白，面試時再請對方舉例。"
    columns={[["現場職務","改善作業流程"],["分析職務","營運資料分析"],["面試追問","請對方舉例"]]}
    rows={[
      ["日常問題","今天哪個環節卡住了","這個月哪裡一再延誤","昨天最先處理哪件事？"],
      ["第一手資料","跟著一個班別觀察現場","逐週比對訂單和出貨紀錄","新人可以直接查哪些資料？"],
      ["誰排優先順序","現場主管隨時調度","和專案負責人約定進度","臨時支援和原定工作撞期，誰決定先做哪件事？"],
      ["專心工作的時間","輪流觀察現場、協調人力","保留整段時間追查異常","上週最長有多久能獨立工作，不被打斷？"],
      ["合作對象","班長、倉管人員、司機","業務主管、資料分析人員","需要到現場或跨班交接嗎？"],
      ["交付成果","交接清單和試行紀錄","指標定義、異常清單和分析報告","最近交出去的成果是什麼？"],
      ["多久看一次成效","一週內確認改善幅度","每月報告，依回饋調整","誰會根據這份結果做決定？"],
      ["先試做一件事","畫出包裹在倉庫的移動路線","比較兩種排班方式","哪一步最常需要重做？"],
    ]} source={<>前兩欄是職務範例。把實際答覆寫進<a href="#career-seven-days">七天驗證計畫</a>，再對照<a href="#career-tradeoffs">自己不能退讓的條件</a>。</>}
    question="職涯測驗推薦的工作和我的感受不同，該聽哪一邊？"
    answer={<><b>先看推薦理由，再回想自己做過的事。</b>喜歡追查原因的人，有些想去現場看流程，有些喜歡整理資料。推薦清單可以讓你多看到一條路，能不能配合輪班仍要自己判斷。</>}
    action={<>還不確定喜歡哪些任務，可以先看<Link href="/zh-TW/tests/holland-career-interest-test-riasec" prefetch={false}>霍蘭德六類職業興趣</Link>。想分清楚工作方式和人格偏好，請回到<a href="#reading-choice">如何挑選測驗</a>，或比較<Link href="/zh-TW/career/tests#career-tests-comparison" prefetch={false}>各項測驗的題數與用途</Link>。</>}>
    <p>同樣要解決訂單延誤，作業研究分析師會比較人力和排班限制，工業工程師可能直接到倉庫看包裹經過哪些工作站。你想先試哪一種？</p>
    {children}
    <div>
      <h3>都叫流程分析專員，一天的工作節奏差多少？</h3>
      <p>現場團隊一早接到倉庫通知，先跟著包裹走一趟，下午再回去看新流程順不順。營運分析團隊則先確認從接單到出貨的時間怎麼算，再比對出貨紀錄，找出異常訂單。</p>
      <p>兩份工作每天都是八小時，也都花兩小時溝通。剩下的六小時能自己安排嗎？試著在下面兩份班表裡，找出可以連續查兩小時資料的時段。</p>
    </div>
    <WorkDay caption="兩個工作日範例，每格代表 1 小時" tasks={["獨立分析","溝通協調","現場追蹤"]} labels={["現場改善","營運分析"]}
      hour={(i,name)=>`第 ${i} 小時，${name}`} total={n=>`獨立分析 ${n} 小時`}
      note="數字代表當天工作的第幾個小時，不含午休。現場人員兩段分析時間中間得回到現場，營運分析人員上午則有三小時能連續查資料。實際安排請向團隊確認。"/>
    <p>職稱相近，也要確認專業訓練和執業資格。職能治療師會觀察穿衣、上課等日常活動遇到的困難和環境限制，物理治療師則較關注動作和移動能力。看完<Link prefetch={false} href="/zh-TW/career-compare/occupational-therapists-vs-physical-therapists">兩種治療師的工作比較</Link>，再向所在地的主管機關查詢學歷和執業登記要求。</p>
  </DecisionGuide>;
}

export function CareerDecisionEn({lead,children}:{lead:string;children:ReactNode}) {
  return <DecisionGuide heading="What to check" intro={lead} cards={[
    ["15 minutes",<a key="trial" href="#career-trial-jobs">Try one task</a>,"Which step would you do again? Even if you don’t finish, note where you got stuck.","Would practice make it more enjoyable?"],
    ["2 openings","Compare the same job title","Circle the verbs in each posting. Following up on the warehouse floor and building a model on your own can lead to very different days.","Look at responsibilities first"],
    ["1 interview","Talk to someone in the role","Ask about their busiest day last week. How much of the work they planned did they actually get to do?","Compare their answer with your priorities"],
  ]} choice="Both jobs look good. Which should I apply for first?"
    reason="Suppose you enjoy investigating late orders and want a quiet stretch of time every afternoon. Fill in this table using two job postings. Leave gaps where you need more information and ask for examples at the interview."
    columns={[["On site","Process improvement"],["Analytics","Operations reporting"],["Interview","Ask for an example"]]}
    rows={[
      ["Daily problem","Where did orders get stuck today?","Which delays kept recurring this month?","What did you tackle first yesterday?"],
      ["Evidence","Follow a shipment through a shift","Compare orders and deliveries week by week","What records can a new hire access?"],
      ["Priorities","A shift supervisor adjusts the plan","The project lead and analyst agree on deadlines","Who decides when an urgent request conflicts with planned work?"],
      ["Focus time","Alternate between observing and coordinating","Set aside uninterrupted time to investigate anomalies","What was your longest stretch of independent work last week?"],
      ["Teammates","Shift leads, warehouse staff and drivers","Business leads and data specialists","How often do you visit the floor or hand work over across shifts?"],
      ["Deliverables","A handoff checklist and notes from a trial","Metric definitions, an exception list and a report","Can you describe a recent deliverable?"],
      ["Feedback","Check the results within a week","Report monthly and adjust after feedback","Who uses the findings to make a decision?"],
      ["First task to try","Map a package’s route","Compare two shift schedules","Which step most often needs rework?"],
    ]} source={<>These roles are illustrative. Record real answers in your <a href="#career-seven-days">seven-day plan</a> and check them against <a href="#career-tradeoffs">your nonnegotiables</a>.</>}
    question="What if a career recommendation feels wrong?"
    answer={<><b>Look at why the job came up, then think about work you’ve actually tried.</b> If you like finding causes, you might enjoy tracing a problem on the floor or studying the data. A shortlist can suggest another path. Only you can decide whether rotating shifts work for you.</>}
    action={<>Unsure which tasks you enjoy? Explore the <Link href="/en/tests/holland-career-interest-test-riasec" prefetch={false}>six Holland interest areas</Link>. To distinguish work style from personality preferences, see <a href="#reading-choice">how to choose a test</a> or <Link href="/en/career/tests#career-tests-comparison" prefetch={false}>compare test lengths and purposes</Link>.</>}>
    <p>An operations research analyst might investigate late orders by testing staffing constraints. An industrial engineer might follow a package from station to station. Which would you try first?</p>
    {children}
    <div>
      <h3>Same title, different day. What does a process analyst actually do?</h3>
      <p>A morning call sends one analyst to the warehouse to follow a package. In the afternoon, they return to see whether a new handoff works. On another team, an analyst defines how to measure the time from order to dispatch, then checks the records for delays.</p>
      <p>Both analysts spend two hours of an eight-hour day coordinating with others. Can you find two hours in a row to check the data in each schedule?</p>
    </div>
    <WorkDay caption="Two sample workdays, one hour per block" tasks={["Independent analysis","Coordination","On-site follow-up"]} labels={["On site","Analytics"]}
      hour={(i,name)=>`Hour ${i}, ${name}`} total={n=>`${n} hours of analysis`}
      note="Numbers count working hours, excluding lunch. Site visits split the first analyst’s focus time. The second has three uninterrupted hours in the morning. Ask the team how often a typical day follows this pattern."/>
    <p>Similar job titles can also have different training requirements. Occupational therapists look at barriers to daily activities such as dressing or participating in class. Physical therapists focus on movement and mobility. <Link prefetch={false} href="/en/career-compare/occupational-therapists-vs-physical-therapists">Compare the two roles</Link>, then confirm degree and licensing requirements with the relevant local authority.</p>
  </DecisionGuide>;
}
