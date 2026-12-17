import {Application} from "../master/Application";
import {copy,type Big5Locale} from "@/content/tests/flagship/big5/copy";
import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { editions } from "@/content/tests/flagship/big5";
import { HollandScrollRegion } from "../HollandScrollRegion";
import base from "../holland-flagship.module.css";

export function Big5Application({locale="zh"}:{locale?:Big5Locale}) {
const words=copy[locale];
const { slots, toolLinks }=editions[locale];
const { scenes, tools, headers } = slots[9];
const fields = ["tool", "question", "difference", "use"] as const;
const rows = [["explanation", words.possibleExplanation], ["boundary", words.whatToCheck], ["action", words.whatToTryNext]] as const;
const comparisons = [
  {
    id: "big5-silence", title: words.howDoYouSetLimits,
    intro: words.anotherTeamWantsDeliveryA,
    caption: words.oneRushRequestTwoThings, pair: [scenes[0], scenes[1]],
    note: words.ifBothTeamsAreOpen, href: "#trio-exploration", link: words.compareTheFiveTraits,
  },
  {
    id: "big5-progress", title: words.whyDoesOneWriterStall,
    intro: words.twoColleaguesOweUpdatesOn,
    caption: words.oneTaskTwoChallengesIn, pair: [scenes[2], scenes[3]],
    note: words.orderlinessAndSelfDisciplineBoth, href: "#big5-action", link: words.tryASevenDayLog,
  },
  {
    id: "big5-relationship", title: words.howCanYouCoolAn,
    intro: words.iVeBeenDoingAll,
    caption: words.oneComplaintTwoQuestionsAbout, pair: [scenes[4], scenes[5]],
    note: words.checkLaterWhetherTheArrangement, href: "#big5-standardization", link: words.seeInterpretationLimits,
  },
] as const;


  const tables = <>
    {comparisons.map(({id,title,intro,caption,pair,note,href,link})=><Fragment key={id}>
      <h3>{title}</h3>
      <p>{intro}</p>
      <figure className={base.zhCareerRoleExample}>
        <HollandScrollRegion labelId={id} locale={locale} kind="table">
          <table className={base.zhCareerRoleTable}>
            <caption id={id}>{caption}</caption>
            <thead><tr><th scope="col">{words.focus}</th>{pair.map((scene,i)=><th scope="col" key={scene.dilemma}><span>{i ? words.situationB : words.situationA}</span>{scene.dilemma}</th>)}</tr></thead>
            <tbody>{rows.map(([key,label])=><tr key={key}><th scope="row">{label}</th>{pair.map(scene=><td key={scene.dilemma}>{scene[key]}</td>)}</tr>)}</tbody>
          </table>
        </HollandScrollRegion>
        <figcaption>{note} <a className={base.zhInlineLink} href={href}>{link}<ArrowRight size={15} aria-hidden/></a></figcaption>
      </figure>
    </Fragment>)}
    <h3 className={base.zhCareerToolHeading} id="trio-choice-heading">{words.shouldYouTakeTheBig}</h3>
    <p>{words.startWithTheQuestionYou}</p>
    <div className={base.zhCareerToolWrap}>
      <HollandScrollRegion labelId="big5-tools-caption" locale={locale} kind="table">
        <table className={base.table}>
          <caption id="big5-tools-caption">{words.sixAssessmentsComparedByLength}</caption>
          <thead><tr>{fields.map(key=><th scope="col" key={key}>{headers[key]}</th>)}</tr></thead>
          <tbody>{tools.map((row,i)=><tr key={row.tool} data-current={i===0 || undefined}>
            <th scope="row">{toolLinks[i] ? <Link href={toolLinks[i]} prefetch={false}>{row.tool} <ArrowUpRight size={14} aria-hidden/></Link> : row.tool}</th>
            <td>{row.question}</td><td>{row.difference}</td><td>{row.use}</td>
          </tr>)}</tbody>
        </table>
      </HollandScrollRegion>
    </div>
  </>;
  if(locale==="zh") return <div id="trio-scenario-heading"><span id="big5-decision-caption"/><Application
    intro={["什么时候可以直接试，什么时候要先问清楚？","同样的困难反复出现，可以换一个步骤。还不清楚对方怎么想，先问一句。换了环境才卡住，先查一查时间、分工和材料。以写周报为例，样张中尽责性的百分位为 39，细看六个侧面，写好计划和执行到底可能是两回事。","点选侧面，看看写周报时有哪些细节值得留意。"]}
    charts={[
      {title:"动笔前，怎么安排任务？",scope:"固定样张 · 尽责性的三个侧面，百分位",max:100,rows:[
        ["自我效能",99,"有把握写好，要求清楚吗？","先用一句话写下收件人需要做的决定。即使自己很有信心，也可以请对方确认方向。"],
        ["条理性",77,"提纲能帮你开头吗？","看看提纲改到第三遍时，是否已经有一条具体进展写进正文。"],
        ["审慎",10,"答应之前漏看了什么？","接下一份临时周报前，看看数据什么时候到，给核对数字留出时间。"]
      ],source:<a href="#trio-insight">核对报告里的侧面分数</a>},
      {title:"动笔后，靠什么把它写完？",scope:"同一份样张 · 其余三个侧面，百分位",max:100,rows:[
        ["责任感",55,"怎样记住答应过的事？","把承诺过的交付时间和收件人写在文档顶端，发出前再核一次。"],
        ["成就追求",6,"做到哪一步就可以交？","先问清本周要一页摘要还是完整分析。额外画三张图对收件人的决定有帮助吗？"],
        ["自律",5,"最容易在哪一步停下？","如果总把对数字留到最后，试试每写完一段就核对其中一个数字。"]
      ],source:<a href="#big5-scoring">了解百分位怎样换算</a>}
    ]}
    note="图里按写作过程把六个侧面分成两组，方便对照自己的经历。报告中的百分位表示在参照群体中的相对位置。自律落在第 5 百分位，不能据此说这个人只有 5% 的机会按时交稿。"
    topics={[
      ["怎样听见不同的意见？","开会时你一提方案，大家就不说话了。下一次等其他人讲完再表态，记下有没有人提出不同的做法。","也可以会后问一句「刚才你没说话，是想再看看材料，还是有别的顾虑？」把对方回答和你起初的猜想分开。"],
      ["同一个人怎么会有两种表现？","你可能在组内很敢说，面对掌握排期的主管却很少反驳。比较两次会议时，先看谁能决定优先级。","下面每组都有两种容易混淆的情况。挑最接近你的一列，读到第二行，先核实条件，再试最后一行的做法。"]
    ]}
    extra={<div className={base.zhEditorialBody}>{tables}</div>}
    exercise={["怎么判断新办法有没有用？","选一次反复发生的延误，用两份相近的周报做个小比较。",[
      ["找到起点。","上周第一次写下进展是什么时间？当时数据齐了吗？"],
      ["换一步。","这周先写三行正文，十分钟后再回头调整提纲。"],
      ["看结果。","两次分别几点发出，交稿后又补了几处遗漏？"]
    ],"如果这周早交了半天呢？","先比两周拿齐数据的时间。如果数据也早到了半天，单凭交稿时间还看不出新做法的作用。","再比从拿齐材料到发出周报用了多久，下一次记录是否还要返工。"]}
    resources={["接下来记录什么？","根据卡住的地方，选一项继续。",[
      ["对照五个维度","把侧面放回整体人格倾向。","#trio-exploration"],
      ["试做七天记录","留意同一个问题出现的条件。","#big5-action"],
      ["核对作答方法","回顾当时依据的是日常习惯还是某次例外。","#big5-start"]
    ],"给同事反馈时，讲清发生了什么，给对方留出说明情况的机会。"]}
  /></div>;
  if(locale==="zh-TW") return <div id="trio-scenario-heading"><span id="big5-decision-caption"/><Application
    intro={["什麼時候可以直接試，什麼時候要先問清楚？","同樣的困難反覆出現，可以改一個步驟。摸不清對方的想法，先問一句。換了環境才遇到困難，就先核對時間、分工和手邊的資料。以寫週報為例，報告範例裡的盡責性落在第 39 百分等級。細看六個面向，擬好計畫和照計畫做完，可能是兩回事。","點選一個面向，看看寫週報時可以留意哪些細節。"]}
    charts={[
      {title:"動筆前，怎麼安排工作？",scope:"繁中報告範例 · 盡責性的三個面向，百分等級",max:100,rows:[
        ["勝任感",99,"有把握寫好，方向也對嗎？","用一句話寫下收件人要根據週報做什麼決定。即使很有信心，也可以先請對方確認。"],
        ["秩序感",77,"列大綱有幫助嗎？","第三次調整大綱時，看看內文裡有沒有寫下至少一項具體進度。"],
        ["審慎決策",10,"答應之前漏看了什麼？","臨時接到寫週報的請求，先問資料幾點到，預留核對數字的時間。"]
      ],source:<a href="#trio-insight">核對報告中的面向分數</a>},
      {title:"動筆後，怎麼把週報寫完？",scope:"同一份範例 · 其餘三個面向，百分等級",max:100,rows:[
        ["責任遵循",55,"怎麼記得答應過的事？","把約好的交件時間和收件人寫在文件最上方，寄出前再確認一次。"],
        ["成就推進",6,"寫到哪裡就可以交？","確認這週要交一頁摘要還是完整分析。多做三張圖，能幫收件人做決定嗎？"],
        ["自律續航",5,"最容易在哪一步停下來？","如果總把核對數字留到最後，試著每寫完一段就核對其中一個數字。"]
      ],source:<a href="#big5-scoring">了解百分等級的換算方式</a>}
    ]}
    note="為了方便回想寫作經驗，圖中把六個面向分成兩組。百分等級表示在參照組中的相對位置。自律續航落在第 5 百分等級，不能據此推論這個人準時交件的機率只有 5%。"
    topics={[
      ["怎麼聽到不同的意見？","開會時，你一提出方案，大家就安靜了。下次等其他人說完再表態，記下有沒有人提出不同的做法。","會後也可以問：「剛才你沒說話，是想再看看資料，還是有其他顧慮？」把對方的回答和你原先的猜測分開記。"],
      ["同一個人為什麼會有兩種表現？","跟組員開會時你很敢說，面對排定工作進度的主管卻很少反駁。比較兩次會議時，先看看誰能決定事情的優先順序。","下方每組都列出兩種容易混淆的情況。挑最接近自己的一欄，先核對第二列的條件，再試試最後一列的做法。"]
    ]}
    extra={<div className={base.zhEditorialBody}>{tables}</div>}
    exercise={["怎麼知道新做法有沒有效？","找一個經常延誤的步驟，拿兩份內容相近的週報來比較。",[
      ["找出起點。","上週幾點寫下第一項進度？當時資料到齊了嗎？"],
      ["改一個步驟。","這週先寫三行內文，十分鐘後再回頭修大綱。"],
      ["比較結果。","兩次各在幾點寄出？寄出後又補了幾處遺漏？"]
    ],"這週提早半天交件，代表新方法有效嗎？","先比較兩週資料到齊的時間。如果這週連資料都早了半天到，光看交件時間還無法判斷。","再算算從資料到齊到寄出週報各花了多久，下次也記下有沒有需要重做的地方。"]}
    resources={["接下來可以記錄什麼？","從最不順手的地方挑一項。",[
      ["對照五項特質","把各面向放回整體人格傾向來看。","#trio-exploration"],
      ["試做七天紀錄","留意同一個問題在什麼情況下出現。","#big5-action"],
      ["核對作答方式","回想當時填的是平常的習慣，還是某次例外。","#big5-start"]
    ],"給同事回饋時，說清楚當時發生的事，也讓對方有機會說明。"]}
  /></div>;
  return <div id="trio-scenario-heading"><span id="big5-decision-caption"/><Application
    intro={["When should you try a change or ask a question first?","If the same problem keeps coming up, change one step. If you’re guessing what someone thinks, ask. If the problem began in a new setting, check the timing, roles and materials. Consider a weekly update. The English sample puts conscientiousness at the 43rd percentile. Its six facets show how planning a report and finishing it can draw on different habits.","Choose a facet to see what to look for as you write."]}
    charts={[
      {title:"How do you plan the update?",scope:"English sample · Three facets of conscientiousness, percentile ranks",max:100,rows:[
        ["Self-efficacy",99,"Confident you can write it?","Write down the decision the reader needs to make. Even if you feel ready to start, check that you agree on the purpose."],
        ["Order",77,"Does outlining help you start?","By the third revision of your outline, have you included a single example of progress in the draft?"],
        ["Deliberation",10,"What did you check before saying yes?","Before agreeing to a rush request, ask when the data will arrive and leave time to verify the figures."]
      ],source:<a href="#trio-insight">Check the facet scores in the report</a>},
      {title:"What helps you finish?",scope:"Same sample · Remaining three facets, percentile ranks",max:100,rows:[
        ["Dutifulness",55,"How do you keep track of commitments?","Put the deadline and recipient at the top of your draft. Check both before you send it."],
        ["Achievement striving",6,"How much is enough?","Does the team need a one-page summary or a full analysis? Would three extra charts change the decision?"],
        ["Persistence",5,"Where do you tend to stop?","If you keep putting off the fact-checking, verify one figure each time you finish a paragraph."]
      ],source:<a href="#big5-scoring">How percentile ranks are calculated</a>}
    ]}
    note="The charts group the six facets by stage of writing to help you recall a specific experience. A percentile locates a score within a reference group. Ranking at the 5th percentile for persistence doesn’t mean you have a 5% chance of meeting a deadline."
    topics={[
      ["How can you hear different views?","Suppose the room goes quiet whenever you suggest a plan. At the next meeting, share your view last and note whether anyone suggests an alternative.","You might ask afterward, “You went quiet. Would you like more time to read, or is something else on your mind?” Keep the reply separate from your initial guess."],
      ["Why might you act differently in two meetings?","You may speak up freely with teammates yet hesitate to disagree with the manager who sets deadlines. Check who had the power to change priorities each time.","Each comparison below pairs two situations that can look alike. Pick the column closest to your experience, check the conditions in the second row and try the action in the last row."]
    ]}
    extra={<div className={base.zhEditorialBody}>{tables}</div>}
    exercise={["Did the change help?","Pick a recurring delay and compare two similar weekly updates.",[
      ["Find your starting point.","When did you first write about progress last week? Did you have all the data yet?"],
      ["Change one step.","This week, draft three lines before revising the outline ten minutes in."],
      ["Check the outcome.","When did you send each report? How many missing details did you have to add afterward?"]
    ],"What if you finished half a day earlier?","Compare when the last data arrived each week. If they also came in half a day earlier, the send time alone tells you little about the new approach.","Compare the time from receiving the last figures to sending the report. Next time, track rework too."]}
    resources={["What could you track next?","Choose the step that gave you trouble.",[
      ["Explore the five traits","See where each facet fits in the broader profile.","#trio-exploration"],
      ["Keep a seven-day log","Notice when the same problem comes up.","#big5-action"],
      ["Review how you answered","Did you have a regular habit or an exception in mind?","#big5-start"]
    ],"When giving a colleague feedback, describe what happened and leave room for their account."]}
  /></div>;
}
