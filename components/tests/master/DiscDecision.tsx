import type { DiscChapter } from "@/content/tests/flagship/schema";
import {discZh} from "@/content/tests/flagship/disc/zh";
import {gapGuide} from "@/content/tests/flagship/disc/gapGuide";
import {StepRuler} from "../flagship/sections/DiscBlocks";
import {DiscGapDemo} from "../flagship/sections/DiscGapDemo";
import gap from "../flagship/sections/disc-gaps.module.css";
import {DecisionGuide} from "./DecisionGuide";
import s from "./decisionGuide.module.css";

export function DiscDecision(){
  const chapter=discZh.chapters.find(c=>c.id==="questionnaire-reading-scope");
  if(!chapter)throw Error("Missing DISC gap scale");
  const words=gapGuide.zh;
  return <DecisionGuide intro={chapter.lead}
    cards={[
      ["0 分","并列最高","两项原始分相同，又都排在第一位。只看分数无法判断你更常先用哪种做法。","原始分相差 0 分"],
      ["≤ 6.25 分","接近最高项","分数低于最高项，但仍在一起解读的范围内。报告会保留两项实际的高低次序。","低 1–3 个原始分"],
      ["> 6.25 分","单独看","这一项仍有具体读数。可以回想在哪些情境中，你更常用这种做法。","低 4 个原始分或更多"]
    ]}
    choice="三种组合，开会时分别观察什么？"
    reason={<>看完上面的模拟答卷，试着把同一场讨论倒回开头。离交付只剩一天，你提议先交一个简版，接下来是直接分派任务，还是等同事说说会漏掉什么？把推进决定和邀请参与分开记录，再<a href="#disc-examples">对照三份报告样张</a>。</>}
    columns={[["D、I 并列","两项都是 80"],["D 领先，I 接近","80 与 75"],["D 单独领先","80 与约 73.33"]]}
    rows={[
      ["I 原始分","63","60","59"],
      ["距 D","0 分","5 分","约 6.67 分"],
      ["报告一起读","D 和 I","D 和 I","只读 D 为领先项"],
      ["可以先看","谁先提出简版？","提议后问了谁？","如何定下下一步？"],
      ["再看一个动作","谁请大家发言？","是否采纳补充？","是否留过讨论时间？"],
      ["容易误读","每次两种动作同时发生","一定先提案再听意见","不会带动讨论"],
      ["找一次例外","没有被要求主持时","有人反对提案时","没有截止压力时"],
      ["试说一句","大家最担心漏掉什么？","我听到两个顾虑，对吗？","定稿前再听一个意见。"]
    ]}
    source={<>表中只是三种读法。D、I、S、C 分别计分，四项相加可以超过 100。想了解支持同伴和核对细节的表现，可以继续看<a href="#disc-directions">四种行为倾向</a>。</>}
    question={words.question}
    answer={<><b>请同事描述看见的动作，先别告诉他你的分数。</b>{words.answer}</>}
    action={<>若两次反馈不一样，先核对是否有人指定你主持，或那次需要赶进度。也可以看看<a href="#disc-context">什么时候值得复测</a>，以及<a href="#disc-evidence">本题本有哪些研究证据</a>。</>}>
    <p>{words.intro} {words.checks[1][1]} I 和 C 虽然也只差 5 分，C 却不能沿着 I 加入组合。拿第二名去比较第三名，会把原本离最高分较远的项目也算进来。</p>
    <div><h3>{words.boundary}</h3><p>{words.why} <a href="#questionnaire-method">{words.links[0]}</a>。</p>
      <p>从最高项的原始分减去 3，分差是 3 × 100 ÷ 60，正好 5 分。改成减去 4，结果约为 6.67 分。系统按原始分差判断，显示时保留几位小数都不会改变分组。</p></div>
    <GapFigures chapter={chapter} locale="zh"/>
  </DecisionGuide>;
}

function GapFigures({chapter,locale}:{chapter:DiscChapter;locale:keyof typeof gapGuide}){
  const words=gapGuide[locale];
  const ruler=chapter.blocks.find(b=>b.type==="stepRuler");
  if(!ruler)throw Error("Missing DISC gap scale");
  return <>
    <figure className={s.lab} data-flagship-chart="step-ruler">
      <figcaption>{ruler.title}</figcaption>
      <section className={gap.scale}><StepRuler/></section>
      <section className={gap.key}><span>{ruler.inside}</span><span>{ruler.outside}</span></section>
      <p>{ruler.caption}</p>
    </figure>
    <div className={s.discDemo}>
      <h3>{words.demo}</h3><p>{words.instruction}</p>
      <DiscGapDemo options={words.options} columns={words.columns} status={words.status} readings={words.readings} label={words.demo}/>
      {chapter.blocks.map(b=>b.type==="note"&&<p key={b.title}><b>{b.title}</b> {b.text}</p>)}
    </div>
  </>;
}

export function DiscDecisionTw({chapter}:{chapter:DiscChapter}){
  const words=gapGuide["zh-TW"];
  return <DecisionGuide heading="觀察重點" intro={chapter.lead}
    cards={[
      ["0 分","並列最高","兩個向度的原始總分相同，而且都是最高分。光看分數，無法分辨你通常先採取哪個行動。","原始總分相差 0 分"],
      ["≤ 6.25 分","接近最高分","這個向度雖然分數稍低，仍會和最高分一起解讀。報告會保留兩者實際的高低順序。","原始總分低 1–3 分"],
      ["> 6.25 分","分開看","報告仍會列出這項分數。可以回想哪些場合會讓你比較常採取這種做法。","原始總分低 4 分以上"]
    ]}
    choice="這三種組合，開會時分別可以觀察什麼？"
    reason={<>看完模擬答卷，再回想會議剛開始的情景。明天就要交件，你提議先交精簡版。接下來你會直接分配工作，還是先問同事可能漏掉哪些事？把推動決策和邀請參與分開記錄，再<a href="#disc-examples">比較三份報告範例</a>。</>}
    columns={[["D、I 並列","兩項都是 80 分"],["D 最高，I 接近","80 分和 75 分"],["只有 D 領先","80 分和約 73.33 分"]]}
    rows={[
      ["I 原始分","63","60","59"],
      ["和 D 的分差","0 分","5 分","約 6.67 分"],
      ["一起解讀的向度","D 和 I","D 和 I","只有 D"],
      ["先觀察","誰先提議交精簡版？","提案後問了誰的意見？","怎麼決定下一步？"],
      ["再看一個動作","誰邀請大家發言？","有採納別人的建議嗎？","有留時間討論嗎？"],
      ["容易誤會","兩個動作每次都同時發生","一定先提案才聽意見","不會帶動討論"],
      ["找一次例外","沒有人指定你主持時","有人反對提案時","沒有交件壓力時"],
      ["試著說一句","大家最擔心漏掉什麼？","我聽到兩個顧慮，對嗎？","定案前再聽一個意見。"]
    ]}
    source={<>表中示範三種讀法。D、I、S、C 各自計分，總和可以超過 100 分。想知道支持同事和核對細節會有哪些表現，可以接著看<a href="#disc-directions">四種行為傾向</a>。</>}
    question={words.question}
    answer={<><b>先請同事描述看到的行動，暫時別透露你的分數。</b>{words.answer}</>}
    action={<>如果兩次得到的回饋不同，先確認當時有沒有人指定你主持，或那次是否得趕進度。也可以看看<a href="#disc-context">什麼時候值得再測</a>，以及<a href="#disc-evidence">這份測驗有哪些研究證據</a>。</>}>
    <p>{words.intro} {words.checks[1][1]} I 和 C 雖然也只差 5 分，但 C 不能因為接近 I 就加入組合。若拿第二名跟第三名比較，就可能把離最高分太遠的向度也算進來。</p>
    <div><h3>{words.boundary}</h3><p>{words.why} <a href="#questionnaire-method">{words.links[0]}</a>。</p>
      <p>原始總分比最高分低 3 分，換算後相差 3 × 100 ÷ 60，正好是 5 分。若低 4 分，換算後就差約 6.67 分。系統依原始分差判斷，畫面上四捨五入到小數點後幾位都不影響分組。</p></div>
    <GapFigures chapter={chapter} locale="zh-TW"/>
  </DecisionGuide>;
}

export function DiscDecisionEn({chapter}:{chapter:DiscChapter}){
  const words=gapGuide.en;
  return <DecisionGuide heading="What to check" intro={chapter.lead}
    cards={[
      ["0 points","Tied for the lead","Two dimensions share the highest raw total. The scores alone can’t tell you which behavior usually comes first.","Identical raw totals"],
      ["≤ 6.25","Close to the leader","A lower score within this many points of the highest gets read alongside it. You can still see which score is higher.","1–3 raw points lower"],
      ["> 6.25","Read separately","You’ll still see this score on the report. Think about the situations that tend to bring out this behavior.","At least 4 raw points lower"]
    ]}
    choice="What would you look for in a meeting with each score pattern?"
    reason={<>After trying the example above, picture the start of a meeting. Delivery is due tomorrow. You propose sending a shorter version first. Do you start assigning tasks or ask what the shorter version might leave out? Record moving the decision forward and inviting input as two distinct actions. Then <a href="#disc-examples">compare three sample reports</a>.</>}
    columns={[["D and I tie","Both score 80"],["D leads, I is close","80 and 75"],["D alone leads","80 and about 73.33"]]}
    rows={[
      ["Raw I score","63","60","59"],
      ["Gap below D","0 points","5 points","About 6.67 points"],
      ["Leading group","D and I","D and I","D only"],
      ["First look","Who suggested a shorter version?","Whose views did you ask for next?","How did you settle on the next step?"],
      ["Then check","Who invited others to speak?","Did their input change the plan?","Did you leave time for discussion?"],
      ["Misreading","Both actions always happen together.","You always propose a plan before listening.","You never draw others into a discussion."],
      ["Look for exceptions","When you weren’t asked to chair","When someone opposed your plan","When there was no deadline pressure"],
      ["Try saying","What might we miss?","I heard two concerns. Is that right?","Let’s hear one more view before we decide."]
    ]}
    source={<>These are three examples. D, I, S and C are scored separately, so their sum can exceed 100. See the <a href="#disc-directions">four DISC behavioral styles</a> for examples of supporting colleagues and checking details.</>}
    question={words.question}
    answer={<><b>Ask what they saw you do before you share your scores.</b> {words.answer}</>}
    action={<>If the feedback differs, check whether you were asked to lead or had to meet a tight deadline. See <a href="#disc-context">when to retake the test</a> and <a href="#disc-evidence">what evidence supports this questionnaire</a>.</>}>
    <p>{words.intro} {words.checks[1][1]} I and C are also five points apart. Comparing C with second-place I would pull C into the group even though it falls ten points below the highest score.</p>
    <div><h3>{words.boundary}</h3><p>{words.why} <a href="#questionnaire-method">{words.links[0]}</a>.</p>
      <p>Three raw points below the leader gives a gap of 3 × 100 ÷ 60, exactly 5 points. Four raw points gives about 6.67. The calculation uses raw totals, so rounding the displayed scores can’t change the group.</p></div>
    <GapFigures chapter={chapter} locale="en"/>
  </DecisionGuide>;
}
