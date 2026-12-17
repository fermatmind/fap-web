import type {FlagshipBlock} from "@/content/tests/flagship/schema";
import {career94SyntheticInterest,career94SyntheticProfile} from "@/lib/career/career94SyntheticSample";
import {DimensionExplorer} from "./DimensionExplorer";
import s from "./dimensions.module.css";

const tasks={
  R:"到分拣线旁试装一个挡板，看看包裹还会不会卡住。",
  I:"按班次和线路拆开延误记录，查清哪一步最常超时。",
  A:"重画货架标识，让新同事一眼找到退件区。",
  S:"陪新同事走一遍退件流程，让他独立处理下一单。",
  E:"说服两个班组试行新的交接方案，商定负责人。",
  C:"逐单核对发货时间和签收记录，补齐缺失的编号。",
};

const tw = {
  tasks:{
    R:"在分貨線上裝一片擋板，試試看包裹還會不會卡住。",
    I:"依班別和配送路線整理延誤紀錄，找出最常超時的環節。",
    A:"重新設計貨架標示，讓新人一眼就能找到退貨區。",
    S:"帶新人走一遍退貨流程，再請他自己處理下一件退貨。",
    E:"說服兩個班別試用新的交接方式，一起敲定負責人。",
    C:"逐筆核對出貨時間和簽收紀錄，補上遺漏的單號。",
  },
  caption:"42 題 · 六類職業興趣（0–100 分）｜選一類興趣，看看在物流中心可以做哪些事。三組分數都來自同一份虛構答卷。",
  heading:"20 題 · 你喜歡怎麼安排一天的工作？",
  intro:"從刻度看自己偏好哪種工作方式。50 分落在兩端正中間，分數高低和工作能力無關。",
  label:"五種工作方式",
  example:<>
    <h3>做法自主性和學習支援都是 75 分，怎麼挑工作？</h3>
    <p><strong>這位求職者想自己決定做法，也希望有人帶。</strong>同樣要查出貨延誤的原因，面試時可以問主管兩件事。「我能自己決定從哪筆資料查起嗎？」「寫完第一份分析後，誰會跟我一起檢討？」從回答就能<a href="#sample-comparison">比較相同職務在不同團隊的做法</a>。</p>
    <p>再看任務切換的 25 分。這位求職者偏好一次專心做一件事。如果輪值時每隔幾分鐘就得接電話，可能很難專心分析。先<a href="#career-trial-jobs">挑一項工作試做</a>，記下哪一步最怕被打斷，面試時就知道該問清楚哪些安排。</p>
    <details><summary>三組分數用到 86 題，另外 8 題有什麼用？</summary>
      <p>另外 8 題用來了解你目前的處境，不會算出第四組分數。各組怎麼算，可參考<a href="#career-scoring">94 題計分方式</a>。免費報告包含職業興趣，工作方式與工作條件則收錄在可選購的深度報告中。</p>
    </details>
  </>,
};

const en: typeof tw = {
  tasks:{
    R:"Fit a guide to the conveyor and see if parcels still get stuck.",
    I:"Group late deliveries by route and shift to find where delays start.",
    A:"Redesign the shelf signs so a new hire can find the returns area at a glance.",
    S:"Walk a new hire through a return and let them handle the next one.",
    E:"Get two shifts to try a new handoff process and agree on who will lead it.",
    C:"Match shipping records to delivery receipts and fill in missing tracking numbers.",
  },
  caption:"42 questions · Six career interests (0–100). Choose an interest to see a task at a distribution center. All three sets of scores come from one fictional report.",
  heading:"20 questions · How do you like to organize your day?",
  intro:"Each work style scale shows which end you lean toward. A score of 50 sits halfway between the two. Neither end indicates greater skill.",
  label:"Five work style scales",
  example:<>
    <h3>What if method autonomy and learning support both score 75?</h3>
    <p><strong>This applicant wants room to choose a method and someone to learn from.</strong> For a job investigating late shipments, they could ask each manager two questions. “Can I decide which records to check first?” and “Who will review my first analysis with me?” The answers help them <a href="#sample-comparison">compare the same role on different teams</a>.</p>
    <p>Now look at the task switching score of 25. This applicant likes to stay with one problem. If the phone rings every few minutes on a typical shift, how much time will they have to investigate? <a href="#career-trial-jobs">Try a sample task</a> and note where an interruption would cost you the most time. Ask how the team handles calls during that step.</p>
    <details><summary>These scores use 86 questions. What are the other eight for?</summary>
      <p>Eight questions cover your current circumstances without adding a fourth score. See <a href="#career-scoring">how the 94 questions are scored</a>. The free report covers interests. The optional paid report also covers work style and working conditions.</p>
    </details>
  </>,
};

export function CareerMatrix({blocks,lead,locale}:{locale?:"zh-TW"|"en";blocks:readonly FlagshipBlock[];lead:string}){
  const copy=locale==="zh-TW"?tw:locale==="en"?en:undefined;
  const unit=locale==="en"?"":" 分";
  const [activity,style,conditions]=blocks;
  if(activity.type!=="cards"||style.type!=="spectra"||conditions.type!=="conditions")throw Error("Career dimensions missing");
  const {axes}=career94SyntheticProfile();
  const items=career94SyntheticInterest().scores.map(({axis,score})=>{
    const card=activity.items.find(item=>item.badge?.startsWith(axis));
    if(!card?.text||!card.badge)throw Error("Missing activity "+axis);
    return {score,label:card.badge,title:card.title,text:card.text,example:(copy?.tasks??tasks)[axis]};
  });
  return <div className={s.body}>
    <p>{lead}</p>
    <DimensionExplorer unit={unit} caption={copy?.caption??"42 题 · 六类活动兴趣（0–100 分）｜选一类，看看物流中心有哪些相应的任务。以下三组分数来自同一份虚构答卷。"} initial={1} rail="activities" items={items}/>
    <div data-career-spectra>
      <h3>{copy?.heading??"20 题 · 一天的工作怎么安排？"}</h3>
      <p>{copy?.intro??"工作方式看的是你偏向哪一端。50 分在两端中间，分数高低和工作能力无关。"}</p>
      <ul className={s.cards} data-flagship-dimension-rail="style" tabIndex={0} aria-label={copy?.label??"五种工作方式"}>
        {style.items.map(item=>{
          const score=axes.style[item.axis].score;
          return <li key={item.axis}><strong>{item.title} · {score}{unit}</strong>
            <div className={s.axis}><b style={{left:score+"%"}}/></div>
            <div className={s.ends}><span>{item.ends[0]}</span><span>{item.ends[1]}</span></div>
            <p>{item.text}</p></li>;
        })}
      </ul>
    </div>
    <div data-career-condition-grid>
      <h3>{conditions.title}</h3><p>{conditions.caption}</p>
      <ul className={s.cards} data-flagship-dimension-rail="conditions" tabIndex={0} aria-label={conditions.title}>
        {conditions.items.map(item=>{
          const score=axes.value[item.axis].score;
          return <li key={item.axis}><strong>{item.label} · {score}{unit}</strong>
            <div className={s.meter}><b style={{width:score+"%"}}/></div>
            <p>{item.text}</p></li>;
        })}
      </ul>
    </div>
    {copy?.example??<>
    <h3>方法自主和学习支持都是 75 分，怎么选岗位？</h3>
    <p><strong>这位求职者想自己定做法，也看重有人带教。</strong>同样是分析延误原因，可以问主管，入职后能不能自己选取调查线索，第一份分析做完后谁会帮忙复盘。两句回答就能帮你<a href="#sample-comparison">比较同一职位的不同安排</a>。</p>
    <p>再看任务切换的 25 分。如果值班时每隔几分钟就要接一个电话，独立分析的机会可能很少。先<a href="#career-trial-jobs">试做一次具体任务</a>，记下哪些步骤最怕被打断，面试时就能问得更具体。</p>
    <details><summary>三组分数来自 86 题，另外 8 题用在哪里？</summary>
      <p>另外 8 题记录当前处境，不增加第四组分数。可对照<a href="#career-scoring">94 题计分说明</a>核实每一组的算法。免费报告展示兴趣结果，工作方式与条件见可选深度报告。</p>
    </details>
    </>}
  </div>;
}
