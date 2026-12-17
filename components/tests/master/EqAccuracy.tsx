import Link from "next/link";
import type {ReactNode} from "react";
import {eqEditions} from "@/content/tests/flagship/eq60";
import {StandardRows} from "../flagship/sections/SelfReportBlocks";
import {Accuracy} from "./Accuracy";
import {Sensitivity} from "./Sensitivity";
import s from "./accuracy.module.css";

export function EqAccuracy({action,locale}:{action:ReactNode;locale:"zh"|"zh-TW"|"en"}){
  const chapter=eqEditions[locale].chapters[10];
  const [checks,scale,practice,notes]=chapter.blocks;
  const [reliability,validity]=checks.items;
  const [validation,limits]=notes.items;
  const tw=locale==="zh-TW",en=locale==="en";
  const profile=<figure className={s.eqProfile}>
      <strong>{en?"Sample report · Four standard scores":tw?"模擬報告 · 四向度標準分數":"模拟样张 · 四维标准分"}</strong>
      <StandardRows locale={locale} axes={scale.axes}/>
      <figcaption>{en?"Scores range from 55 to 145. The reference model centers on 100. Find each sample score in its band below.":tw?"分數範圍為 55–145 分，100 分是模型的參考中心。下表列出各向度所在的區間。":"55–145 分，100 为模型参考中心。按报告分档查看四项的位置。"}
        {scale.bands.map(({min,label},i)=><div key={min}>
          <span>{min}{scale.bands[i+1]?(en?"–<":tw?" 至未滿 ":" 至不足 ")+scale.bands[i+1].min:"–145"}</span><b>{label}</b>
          <span>{scale.axes.filter(a=>a.band===label).map(a=>a.name+" "+a.score).join(en?", ":"、")}</span>
        </div>)}
      </figcaption>
    </figure>;
  if(en)return <div id={chapter.aliases[0]}><Accuracy reading={{
    title:"Emotion regulation at 87 or relationship management at 89. Which should I work on first?",
    content:<>
      <p>Start with the <Link href="/en/reports/samples/eq" prefetch={false}>sample EQ report</Link>. The fictional respondent scores 109 for self-awareness. Imagine a colleague asks for another revision. The writer notices they feel hurt and realizes they want to know exactly what needs changing.</p>
      <p>What happens next? Saving an angry reply as a draft until they cool down takes emotion regulation. Meeting with the colleague to agree on the changes draws on relationship management.</p>
      <p>{practice.text}</p>
      <a href="#eq-scoring">See how the four standard scores are calculated</a>
    </>,chart:profile
  }} contrast={{
    title:scale.title,
    content:<>
      <p>A colleague says, “I can’t finish this on my own.” The first time, you suggest taking a break. The next time, you ask, “Which part would you most like someone else to take on?” Now you can check what kind of help they need.</p>
      <p><strong>To judge whether communication improved, look at what changed after that question.</strong> If your colleague explained the problem and you split the work differently, you have a concrete outcome to record.</p>
      <p>The example scores of 92 and 93 illustrate the cutoff. The reference parameters determine which scores are possible. Crossing a boundary alone tells you little about a change in communication skills.</p>
    </>,chart:<Sensitivity title="Score bands · A closer look at 85–100" min={85} max={100} names={["First score","Second score"]} cases={[
      {label:"Sample",values:[87,89],explanation:"Emotion regulation (87) and relationship management (89) are two points apart. Both fall in the Developing band."},
      {label:"Below 93",values:[91,92],explanation:"Imagine scores of 91 and 92. They differ by one point and both fall in the band from 85 up to, but excluding, 93."},
      {label:"Across 93",values:[92,93],explanation:"Scores of 92 and 93 also differ by one point. The first is Developing and the second is Relatively steady."}
    ]}/>
  }} evidence={{
    title:checks.title,
    intro:<>Self-report questions ask how you usually respond. The <a href="https://pubmed.ncbi.nlm.nih.gov/18729584/">situational tests studied by MacCann and Roberts (2008)</a> ask people to identify emotions or choose how to manage them. These tasks differ, so interpreting FermatMind’s self-report scores requires evidence for this questionnaire.</>,
    rows:[
      ["Internal consistency",<><strong>{reliability.fields[0].label}</strong> {reliability.fields[0].text}</>],
      ["Test–retest reliability",<><strong>{reliability.title}</strong> {reliability.text}</>],
      ["Validity",<><strong>{validity.title}</strong> {validity.text}</>]
    ],limits:<>For EQ60, {validation.text.charAt(0).toLowerCase()+validation.text.slice(1)} <Link prefetch={false} href={limits.link.href}>{limits.link.label}</Link>.</>
  }} repeat={{
    title:"What if my empathy score changes on a retest?",
    intro:<><strong>Write down who and what you had in mind each time.</strong> You might guess what’s bothering a close friend as soon as they start talking. A colleague who joined last week gives you fewer familiar clues.</>,
    checks:[
      ["Were the situations similar?",<>Think of two conversations about dividing up work. Compare how tight the deadlines were, how much time you had to talk and how well you knew each other. <a href="#eq-retest">When to retake the EQ test</a></>],
      [validity.fields[0].label,<>{validity.fields[0].text} A correction can suggest a follow-up question to try next time.</>]
    ]
  }} decision={[limits.title,<>{limits.text} To check your understanding before a conversation ends, put the other person’s request in your own words and ask what you missed.</>]} action={action}/></div>;
  if(tw)return <div id={chapter.aliases[0]}><Accuracy reading={{
    title:practice.title,
    content:<>
      <p>先看<Link href="/zh-TW/reports/samples/eq" prefetch={false}>模擬作答的報告範例</Link>。這個人的自我覺察是 109 分。例如，聽到同事說「再改一下」，他察覺自己有點委屈，也知道自己想問清楚哪裡需要修改。</p>
      <p>察覺委屈後，他會怎麼做？先把氣頭上打好的訊息存成草稿，等心情平復再回覆，用到的是情緒調節。接著約同事逐項確認修改內容，則用到了關係管理。</p>
      <p>{practice.text}</p>
      <a href="#eq-scoring">看四個向度的標準分數怎麼算</a>
    </>,chart:profile
  }} contrast={{
    title:scale.title,
    content:<>
      <p>同事說「這件事我一個人做不完」，你第一次請他先休息。第二次遇到類似情況，你多問了一句「你最希望有人接手哪一部分？」這句話讓你有機會確認他需要什麼協助。</p>
      <p><strong>想知道溝通有沒有改善，可以看多問這一句帶來什麼改變。</strong>如果同事說清楚困難，你們也重新分配了工作，就有一件具體的事可以記錄。</p>
      <p>圖中的 92 分和 93 分只用來示範分級，實際能得到哪些分數取決於參考參數。光看分數跨過分界，無法判斷溝通能力有沒有改變。</p>
    </>,chart:<Sensitivity title="分級示範 · 放大看 85–100 分" min={85} max={100} names={["第一個分數","第二個分數"]} cases={[
      {label:"範例報告",values:[87,89],explanation:"情緒調節 87 分、關係管理 89 分，兩項相差 2 分，都在「發展中」。"},
      {label:"分界之前",values:[91,92],explanation:"假設兩個分數是 91 和 92，相差 1 分，都在 85 分至未滿 93 分的區間。"},
      {label:"跨過分界",values:[92,93],explanation:"假設兩個分數是 92 和 93，同樣只差 1 分，前者屬於「發展中」，後者進入「較穩定」。"}
    ]}/>
  }} evidence={{
    title:checks.title,
    intro:<>自評問的是你平常怎麼回應。<a href="https://pubmed.ncbi.nlm.nih.gov/18729584/">MacCann 與 Roberts（2008）研究的情境測驗</a>則請你判斷情緒或選擇處理方式。兩種作答任務不同，要了解費馬的自評分數能支持哪些判斷，還要看這份問卷本身的研究。</>,
    rows:[
      ["內部一致性",<><strong>{reliability.fields[0].label}</strong>{reliability.fields[0].text}</>],
      ["重測信度",<><strong>{reliability.title}</strong>{reliability.text}</>],
      ["效度",<><strong>{validity.title}</strong>{validity.text}</>]
    ],limits:<>費馬 EQ60 {validation.text}<Link prefetch={false} href={limits.link.href}>{limits.link.label}</Link></>
  }} repeat={{
    title:"重測後共情理解的分數變了，怎麼核對？",
    intro:<><strong>寫下兩次作答時想到的人和事。</strong>老朋友一開口訴苦，你可能就猜到了原因。換成剛到職的同事，你能參考的線索就少得多。</>,
    checks:[
      ["兩次想到的情境相似嗎？",<>各找一次討論分工的經驗，比較當時的交件壓力、談話時間和彼此熟悉的程度。<a href="#eq-retest">什麼時候適合重測？</a></>],
      [validity.fields[0].label,<>{validity.fields[0].text}對方修正你理解的地方，正好能提醒你下次可以多問哪一句。</>]
    ]
  }} decision={[limits.title,<>{limits.text}下次談話結束前，試著用自己的話重述對方的需求，再請對方補充你漏掉的地方。</>]} action={action}/></div>;
  return <div id={chapter.aliases[0]}><Accuracy reading={{
    title:practice.title,
    content:<>
      <p>先看<Link href="/zh/reports/samples/eq" prefetch={false}>公开模拟样张</Link>。答题人的自我觉察得了 109 分。比如听到一句“再改改”，他能分清自己有点委屈，心里想知道具体要改哪里。</p>
      <p>能认出委屈，接下来会怎么做？写完一条气话，等语气缓下来再发，和约同事把修改意见逐条对清，分别用到了情绪调节和关系管理。</p>
      <p>{practice.text}</p>
      <a href="#eq-scoring">查看四维标准分的计算方法</a>
    </>,chart:profile
  }} contrast={{
    title:scale.title,
    content:<>
      <p>看两次谈话。第一次，同事说“这件事我一个人做不完”，你让他先休息。第二次，你多问了一句“你最希望有人接手哪一段？”这能帮你核实对方究竟需要什么。</p>
      <p><strong>判断沟通有没有改善，要看多问这一句带来了什么。</strong>如果同事说清了困难，你们重新分好了工作，就有一件具体的事可以记录。</p>
      <p>图中的 92 分和 93 分只用来演示分档，实际能得到哪些标准分取决于参考参数。跨过分界线，无法单独证明沟通能力有了变化。</p>
    </>,chart:<Sensitivity title="分档演示 · 局部放大 85–100 分" min={85} max={100} names={["第一项读数","第二项读数"]} cases={[
      {label:"样张两项",values:[87,89],explanation:"情绪调节 87、关系管理 89。相差 2 分，都在“发展中”这一档。"},
      {label:"边界左侧",values:[91,92],explanation:"假设两个读数为 91 和 92，差 1 分，都在 85 至不足 93 的区间。"},
      {label:"跨过边界",values:[92,93],explanation:"假设读数为 92 和 93，仍差 1 分。前者属于“发展中”，后者进入“较稳定”。"}
    ]}/>
  }} evidence={{
    title:checks.title,
    intro:<>自评问你平时怎样回应。<a href="https://pubmed.ncbi.nlm.nih.gov/18729584/">MacCann 和 Roberts（2008）研究的情境测验</a>则让人判断情绪或选择处理办法。两种任务要求不同，判断费马这份自评能说明什么，需要看它自己的证据。</>,
    rows:[
      ["内部一致性",<><strong>{reliability.fields[0].label}</strong>{reliability.fields[0].text}</>],
      ["重测信度",<><strong>{reliability.title}</strong>{reliability.text}</>],
      ["效度",<><strong>{validity.title}</strong>{validity.text}</>]
    ],limits:<>费马 EQ60 {validation.text}<Link prefetch={false} href="/zh/articles/eq60-score-and-results-guide">读懂四维分数与报告</Link></>
  }} repeat={{
    title:"复测时共情理解的分数变了，怎样核对？",
    intro:<><strong>把两次回答时想到的人和事写下来。</strong>听老朋友倾诉，你可能一开口就猜到了原因。面对刚加入团队的同事，你手上能用的线索少得多。</>,
    checks:[
      ["两次想到的情境相近吗？",<>试着各找一次讨论分工的经历。看看当时的交付压力、谈话时间和彼此熟悉程度有多大差别。<a href="#eq-retest">什么时候适合重测？</a></>],
      [validity.fields[0].label,<>{validity.fields[0].text}对方纠正你的地方，正好可以用来练习下一次追问。</>]
    ]
  }} decision={[limits.title,<>{limits.text}如果想判断自己有没有听懂，下一次谈话结束前，可以先复述对方的要求，请他补充遗漏的地方。</>]} action={action}/></div>;
}
