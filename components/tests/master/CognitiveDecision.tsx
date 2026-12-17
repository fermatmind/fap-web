import copy from "@/content/tests/zh-reading.json";
import {DecisionGuide} from "./DecisionGuide";
import styles from "./decisionGuide.module.css";

const paths=[
  ["查退货原因","Ne · 列出几种原因","Ti · 划清退货范围","核对各类退货数量"],
  ["审核退款表","Ti · 先查统计定义","Ne · 想到其他可能","找一笔例外订单验证"],
  ["挑一门课程","Ne · 列出几条路线","Ti · 确认什么叫学会","试做一份结课作业"],
];

export function CognitiveDecision(){
  const {items}=copy.cognitive;
  return <DecisionGuide intro={<>不能只凭最高分确定主导功能。荣格八维测试按你近三个月自报的使用频率排序。你经常用一种做法，和你每次都从它开始，是两个不同的问题。假设外倾直觉（Ne）和内倾思维（Ti）都靠前，看看它们在同一件事里怎样配合。</>}
    cards={[
      ["Ne",items[0][0],items[0][1],"一条线索能想到多少种可能？"],
      ["Ti",items[1][0],items[1][1],"同一条规则能解释所有记录吗？"],
      ["Ne / Ti",items[2][0],items[2][1],"哪些步骤是你自己加上去的？"],
    ]} choice="分数排序、实际做法和类型顺序，分别怎么看？"
    reason="拿同一个问题试试。你说“我习惯先把事情想明白”，这句话可能指想出几种解释，也可能指把一条规则推敲清楚。把三种材料放在一起，看看每一种能告诉你什么。"
    columns={[["频率分","看八维报告"],["行动顺序","看事情经过"],["类型顺序","看模型定义"]]}
    rows={[
      ["回答的问题","过去多常这样做","这次先做了哪一步","模型怎样安排各功能"],
      ["依据","八项各自的八道题","草稿、消息和修改记录","指定类型的动力学说明"],
      ["怎么开始","找出靠前和并列的项目","写下接到任务后的第一个动作","先确认参考的是哪套模型"],
      ["Ne 的例子","常从一条信息想到别的可能","在纸上列出三种退货原因","查看外倾直觉在该类型中的位置"],
      ["Ti 的例子","常检查自己的解释能否说通","检查换货是否应计入退货","查看内倾思维与其他功能的关系"],
      ["容易误读","最高分等于能力最强","一次先做就代表总是先做","把参考顺序当成个人实测值"],
      ["找一个反例","很少有机会用的做法得了低分","主管规定第一步必须查账","两项实测分数相同，模型仍有先后"],
      ["下一步","对照相近两项的题意","再找一件自己能做主的事","把有疑问的描述带回实际经历"],
    ]} source={<>类型顺序可查<a href="https://www.myersbriggs.org/unique-features-of-myers-briggs/type-dynamics-processes/home.htm">迈尔斯与布里格斯基金会的类型动力学说明</a>。它介绍主导、辅助等概念，费马的<a href="#scoring">八项频率分</a>按作答独立换算。</>}
    question="参考类型和第一名对不上，该信哪一个？"
    answer={<><b>先保留这次的八项分数。</b>如果你想了解自己的做事习惯，从一项高分找出两次实际经历，再找一次你明明可以这样做却换了办法的经历。是什么让你改变了顺序？</>}
    action={<>读<a href="#sample">报告样张</a>时，留意第一名和第二名的分差。若刚换了工作，回顾一下哪些做法突然多了练习机会，再判断有没有必要<a href="#retest">换个时间复测</a>。</>}>
    <p>在<a href="#compare">荣格认知功能</a>的讨论里，主导功能指一种在类型中起主要作用的心理过程。要理解这个说法，得先知道所用的类型框架。直接把问卷里的八个数从高到低抄下来，得到的仍是这一次的自评排序。</p>
    <div>
      <h3>Ne 的分数比 Ti 高，为什么我有时会先查定义？</h3>
      <p>假设你平时总在讨论新选题，常常要从一句反馈里想出不同解释。今天同事交给你一份退款表，让你判断退款总数有没有算错。你拿起表就问：“换了同款的另一种尺码，也算退货吗？”</p>
      <p>先排除统计口径的歧义，接下来才能找原因。换到周会上，如果同事已经说清楚哪些订单算退货，你也许一开始就会猜，是尺码推荐变了，还是物流慢了。两次你都用到了<a href="#functions">这两种做法</a>。</p>
    </div>
    <TaskPaths paths={paths} title="同一个人，三次任务里的第一步和第二步" note="按编号读每一行。三行都是情境示意，记录动作发生的顺序。64 道自评题并不追踪这些动作的先后。"/>
    <p>对照图里的前两行，如果只数 Ne 和 Ti 各出现几次，两项次数完全一样。要找出你更习惯从哪里开始，可以选第三行这样的私人决定，把当时留下的选课清单、咨询记录按时间排好，再看有没有人要求你先做某一步。</p>
  </DecisionGuide>;
}

function TaskPaths({paths,title,note}:{paths:string[][];title:string;note:string}){
  return (
    <figure className={styles.paths}>
      <figcaption>{title}</figcaption>
      {paths.map(([name,...steps])=><div key={name}><strong>{name}</strong>
        <ol>{steps.map(step=><li key={step}>{step}</li>)}</ol>
      </div>)}
      <p>{note}</p>
    </figure>
  );
}

export function CognitiveDecisionTw({score,model}:{score:number;model:string}){
  return <DecisionGuide heading="比較項目" intro="光看最高分，無法判斷主導功能。榮格八維測驗依你回報的近三個月使用頻率排序。經常用某種方法，跟每次都先用這個方法，是兩回事。假設外向直覺（Ne）和內向思考（Ti）都排在前面，看看你處理同一件事時怎麼運用兩者。"
    cards={[
      ["Ne","先想幾種可能","主管想降低退貨率，你先列出尺寸不合、配送太慢、商品和描述不符等原因。記下自己最先想到的做法。","一條線索能讓你想到幾種解釋？"],
      ["Ti","檢查邏輯","你發現退貨件數裡包含換貨，於是重新計算。釐清哪些情況算退貨，也是這次可以觀察的行動。","同一條規則能解釋所有紀錄嗎？"],
      ["Ne / Ti","換件事再試一次","挑一件能自己作主的事。你先想出幾個選項，還是先釐清定義？一次的先後順序還不足以判斷類型。","哪些步驟是自己加的？"],
    ]} choice="分數排名、行動順序和類型中的功能順序，怎麼分？"
    reason="你說「我習慣先想清楚」，可能是先想出幾種解釋，也可能是先確認一條規則能不能成立。用下面三種方式回頭看，各自能回答什麼問題？"
    columns={[["頻率分數","看八維報告"],["行動順序","看事情經過"],["功能順序","看類型理論"]]}
    rows={[
      ["想知道什麼","過去多常這樣做","這次先做了哪一步","模型怎麼安排各項功能"],
      ["依據","每項功能各八題","草稿、訊息和修改紀錄","該類型的動力學說明"],
      ["從哪裡開始","找出高分和並列的項目","寫下收到任務後的第一個動作","確認採用哪一套類型模型"],
      ["Ne 的例子","常從一條訊息聯想到其他可能","寫下三種退貨原因","查外向直覺在該類型的位置"],
      ["Ti 的例子","常檢查自己的解釋是否合理","確認換貨要不要算進退貨","看內向思考和其他功能的關係"],
      ["常見誤解","最高分代表能力最強","這次先做，以後也一定先做","把模型順序當成個人實測結果"],
      ["找一個反例","很少有機會用，所以得分低","主管規定第一步一定要查帳","兩項同分，模型仍有先後順序"],
      ["下一步","比較分數接近的兩組題目","再找一件能自己決定的事","用實際經驗檢查有疑問的描述"],
    ]} source={<>主導、輔助等概念可查閱<a href="https://www.myersbriggs.org/unique-features-of-myers-briggs/type-dynamics-processes/home.htm">邁爾斯與布里格斯基金會的類型動力學說明</a>。費馬的<a href="#scoring">八項頻率分數</a>依作答分別換算。</>}
    question="參考類型和第一名對不上，該相信哪一個？"
    answer={<><b>先保留這次的八項分數。</b>挑一項高分功能，回想兩次你這樣做的經驗。再找一次明明能這樣做，卻改用其他方法的經驗。是什麼讓你改變順序？</>}
    action={<>在<a href="#sample">報告範例</a>中，Ni 得了 {score} 分，代表作答者常從幾條線索推想後續發展。先看前兩名差幾分。剛換工作時，哪些做法突然有更多練習機會？想過這點，再決定是否<a href="#retest">過一陣子重測</a>。</>}>
    <p>談到<a href="#compare">榮格認知功能</a>時，主導功能指在一個類型中扮演主要角色的心理歷程。{model}查看<a href="#balance">16 型參考順序</a>時，請和這次自評的頻率排名分開看。</p>
    <div>
      <h3>Ne 分數比 Ti 高，為什麼有時我會先查定義？</h3>
      <p>你經常和同事討論新提案，從一句回饋想出不同解釋。今天同事拿來一份退款明細，請你確認總數有沒有算錯。你一拿到表格就問：「同款換尺寸，也算退貨嗎？」</p>
      <p>先確認哪些訂單要算進去，才知道該怎麼查。換到週會上，若同事已經說清楚退貨的定義，你可能先猜是尺寸建議變了，還是配送太慢。兩次都用到<a href="#functions">這兩種做法</a>，順序卻不同。</p>
    </div>
    <TaskPaths title="同一個人處理三件事，先做哪一步？" paths={[
      ["查退貨原因","Ne・列出幾種原因","Ti・釐清退貨範圍","核對各類退貨件數"],
      ["檢查退款明細","Ti・先查統計定義","Ne・想到其他可能","找一筆例外訂單驗證"],
      ["選一門課","Ne・列出幾條學習路徑","Ti・確認怎樣算學會","試做一份期末作業"],
    ]} note="依編號讀每一列。這三個情境示範行動的先後順序，64 道自評題只問使用頻率，沒有追蹤這些步驟。"/>
    <p>只看前兩列，Ne 和 Ti 出現的次數完全相同。想知道自己習慣從哪一步開始，可以挑選課這類能自己作主的事，把課程清單、詢問老師的訊息按時間排好，再看當時有沒有人要求你先做哪一步。</p>
  </DecisionGuide>;
}

export function CognitiveDecisionEn({score,model}:{score:number;model:string}){
  return <DecisionGuide heading="Comparison" intro="Your highest score alone can’t identify your dominant function. The test ranks how often you say you’ve used each approach in the past three months. An approach you use often may come second in a particular task. Suppose extraverted intuition (Ne) and introverted thinking (Ti) both rank high. How might they work together?"
    cards={[
      ["Ne","Explore possibilities","Asked to reduce returns, you list sizing issues, late deliveries and misleading product descriptions. Note what you did first without prompting.","How many explanations came to mind?"],
      ["Ti","Check the logic","You spot exchanges in the returns count and recalculate it. Checking the definition is another step you can observe.","Does the same rule work for every entry?"],
      ["Ne / Ti","Try another situation","Think of a personal decision with no instructions. Did you list options or define the problem first? One decision can’t establish your type.","Which steps did you add yourself?"],
    ]} choice="How do scores, actions and type patterns differ?"
    reason="When you say you like to think things through, you might mean exploring explanations or testing a rule for consistency. Compare what each source of information can tell you."
    columns={[["Frequency","Your report"],["Actions","What happened"],["Type order","The model"]]}
    rows={[
      ["Question","How often did I do this?","What did I do first this time?","Where does the model place each function?"],
      ["Evidence","Eight items per function","Drafts, messages and edits","The description of a particular type"],
      ["First step","Find high scores and ties","Write down your first action","Identify the model you’re using"],
      ["Ne example","One clue often suggests alternatives","You list three reasons for returns","Find the position of Ne in that type"],
      ["Ti example","You often test your reasoning","You check whether exchanges count as returns","See how Ti relates to the other functions"],
      ["Common mistake","Reading the highest score as the strongest skill","Assuming you always start the same way","Treating the model as a personal measurement"],
      ["Counterexample","Few opportunities can mean a low score","A manager required you to check the records first","Two scores tie but the model still assigns an order"],
      ["Next step","Compare items behind close scores","Recall another choice you made freely","Check a doubtful description against experience"],
    ]} source={<>The <a href="https://www.myersbriggs.org/unique-features-of-myers-briggs/type-dynamics-processes/home.htm">Myers &amp; Briggs Foundation’s guide to type dynamics</a> explains dominant and auxiliary processes. FermatMind calculates each of the <a href="#scoring">eight frequency scores</a> separately from your answers.</>}
    question="What if my top score doesn’t match my suggested type?"
    answer={<><b>Keep all eight scores in view.</b> Pick one high score. Recall two times you used that approach and one time you could have used it but chose another. What changed the order?</>}
    action={<>In the <a href="#sample">sample report</a>, Ni scores {score}. This person often connects clues to anticipate what might happen next. Check the gap between the first two scores. If you recently changed jobs, consider which skills you now get to practice more often before deciding <a href="#retest">when to retest</a>.</>}>
    <p>In discussions of <a href="#compare">Jungian cognitive functions</a>, the dominant process plays the leading role in a type. {model} When you <a href="#balance">compare all 16 patterns</a>, keep the model’s order separate from your frequency rankings.</p>
    <div>
      <h3>If Ne scores higher than Ti, why do I sometimes check definitions first?</h3>
      <p>You often brainstorm new ideas, drawing several interpretations from one comment. Today a colleague asks you to check a refund total. Your first question is, “If someone exchanged a shirt for a different size, does that count as a return?”</p>
      <p>Once you agree on what counts, you can investigate the cause. At a meeting where everyone already knows the rule, you might start by asking whether the sizing guide changed or shipping slowed down. You used <a href="#functions">both approaches</a> in a different order.</p>
    </div>
    <TaskPaths title="One person, three tasks and two different starting points" paths={[
      ["Investigate returns","Ne · List possible causes","Ti · Define a return","Check counts by reason"],
      ["Audit refunds","Ti · Check the definition","Ne · Consider alternatives","Test an unusual order"],
      ["Choose a course","Ne · List learning paths","Ti · Define mastery","Try a final assignment"],
    ]} note="Read each example in numbered order. The 64 self-report items ask about frequency. They don’t track this sequence of actions."/>
    <p>Count Ne and Ti in the first two rows. They appear equally often. To see how you tend to start, try a personal decision like choosing a course. Put your shortlist and messages to instructors in time order. Did anyone require you to start with a particular step?</p>
  </DecisionGuide>;
}
