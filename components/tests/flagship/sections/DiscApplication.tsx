import {Application} from "../../master/Application";
import type { DiscChapter, DiscFlagshipContent } from "@/content/tests/flagship/schema";
import { discApplication } from "@/content/tests/flagship/disc/applicationGuide";
import { Fragment } from "react";
import Link from "next/link";
import { ClipboardCheck, FlaskConical, MessageCircleQuestion } from "lucide-react";
import { HollandScrollRegion } from "../../HollandScrollRegion";
import base from "../../holland-flagship.module.css";

const icons = [FlaskConical, MessageCircleQuestion, ClipboardCheck] as const;
const ids = ["disc-decision", "disc-handoff", "disc-delegation"] as const;

export function DiscApplication({chapter, locale}: {chapter: DiscChapter; locale: DiscFlagshipContent["locale"]}) {
  const words = discApplication[locale];
  const tools = chapter.blocks.find(block => block.type === "table");
  const links = chapter.blocks.find(block => block.type === "links");
  if (!tools || !links || links.items.length !== words.scenes.length) {
    throw new Error("Incomplete DISC application chapter");
  }
  const choices = words.choices.map(([condition,title,detail],i) => [icons[i],condition,title,detail] as const);
  const comparisons = words.scenes.map((scene,i) => ({...scene,id:ids[i],...links.items[i]}));

  const examples=<>
    <h3 id="disc-scenario-heading">{words.choose}</h3>
    <figure className={base.zhCareerDecision}>
      <figcaption id="disc-decision-caption">{words.prompt}</figcaption>
      <HollandScrollRegion labelId="disc-decision-caption" locale={locale}>
        <ul className={base.zhCareerDecisionList}>
          {choices.map(([Icon,condition,title,detail])=><li key={title}>
            <span className={base.zhCareerDecisionIcon}><Icon size={21} aria-hidden/></span>
            <span className={base.zhCareerDecisionCondition}>{condition}</span>
            <h4>{title}</h4><p>{detail}</p>
          </li>)}
        </ul>
      </HollandScrollRegion>
    </figure>
    {comparisons.map(({id,title,intro,caption,pair,note,href,label})=><Fragment key={id}>
      <h3>{title}</h3>
      <p>{intro}</p>
      <figure className={base.zhCareerRoleExample}>
        <HollandScrollRegion labelId={id} locale={locale} kind="table">
          <table className={base.zhCareerRoleTable}>
            <caption id={id}>{caption}</caption>
            <thead><tr><th scope="col">{words.focus}</th>{pair.map((scene,i)=><th scope="col" key={scene[0]}><span>{i ? words.situationB : words.situationA}</span>{scene[0]}</th>)}</tr></thead>
            <tbody>{words.labels.map((label,key)=><tr key={key}><th scope="row">{label}</th>{pair.map(scene=><td key={scene[0]}>{scene[key+1]}</td>)}</tr>)}</tbody>
          </table>
        </HollandScrollRegion>
        <figcaption>{note} <Link prefetch={false} className={base.zhInlineLink} href={href}>{label}<span aria-hidden> ↗</span></Link></figcaption>
      </figure>
    </Fragment>)}
    <h3 className={base.zhCareerToolHeading} id="disc-choice-heading">{words.toolsTitle}</h3>
    <p>{words.toolsIntro}</p>
    <div className={base.zhCareerToolWrap}>
      <HollandScrollRegion labelId="disc-tools-caption" locale={locale} kind="table">
        <table className={base.table}>
          <caption id="disc-tools-caption">{tools.title}</caption>
          <thead><tr>{tools.columns.map(key=><th scope="col" key={key}>{key}</th>)}</tr></thead>
          <tbody>{tools.rows.map((row,i)=><tr key={i} data-current={i===0 || undefined}>
            {row.map((cell,j)=>{
              const Cell = j === 0 ? "th" : "td";
              return <Cell key={tools.columns[j]} scope={j === 0 ? "row" : undefined}>
                {typeof cell === "string" ? cell : <Link href={cell.href} prefetch={false}>{cell.label}</Link>}
              </Cell>;
            })}
          </tr>)}</tbody>
        </table>
      </HollandScrollRegion>
    </div>
  </>;
  if(locale==="zh")return <Application
    intro={["会议开得很热闹，怎么还会漏掉交接？","小林刚提议开放报名，马上又问大家愿不愿意一起宣传。两句话分别推动了决定、带动了讨论。可谁来整理名单，场地到底能容纳多少人，散会时仍没人知道。用公开样张试着还原这场会。","先看四项频率，再点选分差，挑一句散会前要补问的话。"]}
    charts={[
      {title:"你习惯先做哪件事？",scope:"合成样张 · 自报频率分，0–100",max:100,digits:1,rows:[
        ["D 推进",83.3,"先给出一个选项","「今天先把报名公告发出去，怎么样？」这句话让大家有了明确的讨论对象。"],
        ["I 表达",78.3,"让更多人参与讨论","「谁愿意试试上次没用过的宣传渠道？」听一听不同意见。"],
        ["S 支持",46.7,"跟进接手的同伴","「你整理名单时，需要我几点把报名记录发给你？」把协作落到时间上。"],
        ["C 核对",60,"检查发布条件","「公告里的名额跟场地方确认过吗？」找到决定能否发布的依据。"]
      ],source:<a href="#disc-examples">查看 D 和 I 接近的样张</a>},
      {title:"与最高项 D 相差多少？",scope:"同一份样张 · 差值，图示范围 0–40 分",max:40,digits:1,rows:[
        ["I 表达",5,"I 与 D 可以一起看","先提方案再征求意见，这两件事可以接连发生。最后问一句「还有哪位同事的意见我们没听到？」"],
        ["C 核对",23.3,"补问影响决定的条件","「如果现在只能确认一项信息，哪一项会改变发布时间？」先查这件事。"],
        ["S 支持",36.7,"留意容易被跳过的后续","「如果周末有人退出，谁来联系候补？」请接手的人讲讲实际怎么操作。"]
      ],source:<a href="#questionnaire-method">了解分差与并列规则</a>}
    ]}
    note="图中差值按未舍入的分数计算，显示一位小数。费马把与最高项相差不超过 6.25 分的方向放在一起读。S 离 D 最远，只说明这份答卷里两种做法出现的频率差得多，不能说小林没能力跟进。"
    topics={[
      ["怎么选一句最值得补问的话？","先翻上一次的会议记录。有人主动接手，第二天却还在等名单，优先问资料何时能到。","如果连接手的人都没写，就先请一位同事确认能否负责。"],
      ["怎样看出提问有没有用？","记下提问前后，会议记录里多了哪些能落实的约定。第二天再看还有谁需要追问。","问了三遍「大家没意见吧」仍然没人接手，就换个问法。"]
    ]}
    extra={<div className={base.zhEditorialBody}>{examples}</div>}
    exercise={["花一分钟改写一条会议记录","原文只有「大家同意周五开放报名」。试着让没参会的人也知道下一步。",[
      ["补条件。","什么信息确认后才能发？"],
      ["补交接。","谁把确认结果交给谁？"],
      ["补例外。","到时还没收到答复，谁决定是否改期？"]
    ],"看一条可以执行的记录","小林周五三点前确认场地上限，发给小陈填入公告。小陈核对后发布。","如果三点仍无答复，小陈暂缓发布，请负责人在四点前确认新的时间。"]}
    resources={["还想进一步了解什么？","从刚才卡住的地方继续。",[
      ["对照四种行为","辨认一句话在推动什么。","#disc-directions"],
      ["看看情境影响","比较在不同团队里的做法。","#disc-context"],
      [words.cta,"按最近三个月的实际频率作答。","#disc-steps"]
    ],"复盘时请同事指出哪一条约定帮上了忙。"]}
  />;
  if(locale==="zh-TW")return <Application
    intro={["開會時討論得很熱烈，怎麼還是漏了交接？","小林剛提議開放報名，接著就問大家願不願意一起宣傳。前一句推動決策，後一句帶動討論。不過，誰要整理名單？場地能容納多少人？散會時還是沒人知道。試著用公開的報告範例回想這場會議。","先看四項行為頻率，再點選分差，挑一句散會前要補問的話。"]}
    charts={[
      {title:"你習慣先做哪件事？",scope:"模擬報告範例 · 自評頻率，0–100 分",max:100,digits:1,rows:[
        ["D 推進",83.3,"先提出一個選項","「今天先把報名公告貼出去，好嗎？」有了具體的提議，大家就能針對這個做法討論。"],
        ["I 表達",78.3,"邀請更多人參與討論","「誰願意試試上次沒用過的宣傳管道？」聽聽不同的意見。"],
        ["S 支援",46.7,"支援接手的夥伴","「你要整理名單，我幾點前把報名紀錄傳給你才來得及？」把交接時間約好。"],
        ["C 核對",60,"確認發布條件","「公告裡的名額跟場地管理人員確認過了嗎？」找出決定能否發布的依據。"]
      ],source:<a href="#disc-examples">查看 D 和 I 分數接近的範例</a>},
      {title:"跟最高分 D 差多少？",scope:"同一份範例 · 分差，圖示範圍 0–40 分",max:40,digits:1,rows:[
        ["I 表達",5,"I 和 D 可以一起看","先提案再徵詢意見，兩件事可以接著做。最後再問一句：「還有哪位同事的意見我們沒聽到？」"],
        ["C 核對",23.3,"補問會影響決定的條件","「如果現在只能確認一件事，哪件事會讓我們改變發布時間？」先查這一項。"],
        ["S 支援",36.7,"留意容易漏掉的後續工作","「如果週末有人取消報名，誰要聯絡候補的人？」請接手的同事說說實際做法。"]
      ],source:<a href="#questionnaire-method">了解分差與同分的處理方式</a>}
    ]}
    note="圖中先用尚未四捨五入的分數相減，再把差值顯示到小數點後一位。費馬把跟最高分相差不超過 6.25 分的向度放在一起解讀。S 和 D 差距最大，只表示小林自評這兩種做法出現的頻率差得多，不能據此判斷他沒能力追蹤進度。"
    topics={[
      ["最值得補問的是哪一句？","先翻上次的會議紀錄。如果已經有人接手，隔天卻還在等名單，優先問資料何時能拿到。","如果連誰要接手都沒寫，先問一位同事能不能負責。"],
      ["怎麼看出提問有沒有幫助？","比較提問前後的會議紀錄，多了哪些能照著做的約定？隔天再看還有誰需要追問。","問了三次「大家沒意見吧？」還是沒人接手，就換個問法。"]
    ]}
    extra={<div className={base.zhEditorialBody}>{examples}</div>}
    exercise={["花一分鐘改寫一條會議紀錄","原文只有「大家同意週五開放報名」。試著讓沒參加會議的人也看得懂下一步。",[
      ["補上條件。","確認什麼資訊後才能發布？"],
      ["寫清楚交接。","誰把確認結果交給誰？"],
      ["說好例外處理方式。","到時還沒收到答覆，誰決定要不要改期？"]
    ],"看看這條紀錄能不能照著做","小林週五下午三點前確認場地人數上限，傳給小陳填入公告。小陳核對後發布。","如果下午三點還沒收到答覆，小陳先暫緩發布，請負責人在四點前確認新的時間。"]}
    resources={["還想了解什麼？","從剛才卡住的地方繼續。",[
      ["對照四種行為","看看這句話讓討論有了什麼進展。","#disc-directions"],
      ["看看情境的影響","比較自己在不同團隊裡的做法。","#disc-context"],
      [words.cta,"依照近三個月的實際頻率作答。","#disc-steps"]
    ],"回顧會議時，請同事指出哪一項約定幫上了忙。"]}
  />;
  return <Application
    intro={["How did a lively meeting end without a handoff?","Alex suggests opening registration, then asks who’d like to help spread the word. The first question moves a decision forward. The second gets people talking. By the end of the meeting, though, no one knows who will manage the list or how many people the venue holds. Use the sample profile to revisit that meeting.","Compare the four frequency scores, then select a gap to find a question worth asking before everyone leaves."]}
    charts={[
      {title:"What do you tend to do first?",scope:"Simulated report · Self-rated frequency, 0–100 points",max:100,digits:1,rows:[
        ["D",83.3,"Drive · Put a proposal on the table","“How about posting the announcement today?” Now the team has a specific option to discuss."],
        ["I",78.3,"Influence · Invite others to contribute","“Who wants to try a way of reaching people we didn’t use last time?” Give others a chance to suggest alternatives."],
        ["S",46.7,"Steadiness · Support the handoff","“What time do you need the registration records so you can put the list together?” Agree on when to send them."],
        ["C",60,"Careful checking · Confirm a requirement","“Has the venue confirmed the number of places in the announcement?” Check the fact that determines whether you can publish."]
      ],source:<a href="#disc-examples">See a sample with similar D and I scores</a>},
      {title:"How far is each score from D?",scope:"Same sample · Gaps from the highest score, plotted from 0 to 40 points",max:40,digits:1,rows:[
        ["I",5,"Read Influence alongside Drive","You can propose a plan and immediately ask for input. Before moving on, ask, “Who haven’t we heard from yet?”"],
        ["C",23.3,"Check what could change the decision","“If we can verify just one thing now, what could change the launch date?” Check that first."],
        ["S",36.7,"Look for follow-up the team might miss","“If someone cancels this weekend, who will contact the next person on the waiting list?” Ask that person to talk through the steps."]
      ],source:<a href="#questionnaire-method">How gaps and ties are handled</a>}
    ]}
    note="The report subtracts the original scores before rounding each gap to one decimal place. That’s why the gap between D and S is 36.7 even though the displayed scores differ by 36.6. FermatMind groups scores within 6.25 points of the highest. The larger gap for S describes how often Alex reports each behavior. It tells you little about Alex’s ability to follow up."
    topics={[
      ["Which question matters most?","Check the notes from the last meeting. If someone volunteered but was still waiting for the list the next morning, ask when the records will arrive.","If the notes don’t say who took the job, start by asking a teammate to confirm they can do it."],
      ["How can you tell if the question helped?","Compare the meeting notes before and after you asked. What new commitments could someone act on? Check the next day to see who still needed clarification.","If you’ve asked “Everyone okay with that?” three times and no one has taken the job, try a different question."]
    ]}
    extra={<div className={base.zhEditorialBody}>{examples}</div>}
    exercise={["Take a minute to rewrite a meeting note","The note says, “We agreed to open registration on Friday.” Make the next step clear to someone who missed the meeting.",[
      ["Add a condition.","What must be confirmed before the announcement goes out?"],
      ["Describe the handoff.","Who sends the confirmation to whom?"],
      ["Plan for a delay.","If there’s no reply, who decides whether to reschedule?"]
    ],"See a note the team can act on","Alex will confirm capacity with the venue by 3 p.m. Friday and send the limit to Sam. Sam will add it to the announcement, check it and publish.","If the venue hasn’t replied by 3 p.m., Sam will hold the announcement and ask the event lead to confirm a new time by 4 p.m."]}
    resources={["What would you like to explore next?","Start with the part of the conversation that stalled.",[
      ["Compare the four behaviors","Identify what each question helps the team do.","#disc-directions"],
      ["Consider the setting","Compare how you work with different teams.","#disc-context"],
      [words.cta,"Rate how often you actually did each thing over the past three months.","#disc-steps"]
    ],"When you review the meeting, ask a teammate which agreement helped them most."]}
  />;
}
