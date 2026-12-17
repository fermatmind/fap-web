import Link from "next/link";
import type {ReactNode} from "react";
import {Accuracy} from "./Accuracy";
import {Sensitivity} from "./Sensitivity";

export function HollandAccuracyGuide({ruler,action,locale}:{ruler:ReactNode;action:ReactNode;locale:string}){
  if(locale==="en")return <Accuracy reading={{
    title:"How big a change is a Realistic score of 70 to 72.5?",
    content:<>
      <p>In the fictional <Link prefetch={false} href="/en/reports/samples/holland">IAR sample report</Link>, the ratings for 10 Realistic activities add up to 38. That converts to 70 out of 100. Rate just one activity a step higher and the total rises to 39, giving a score of 72.5.</p>
      <p>One answer explains the 2.5-point change. To tell whether a gap that size exceeds measurement error, we would need to know how much scores typically vary when people with stable interests repeat this test.</p>
      <a href="#holland-method">See how the 60 questions are scored</a>
    </>,chart:ruler
  }} contrast={{
    title:"If the first letter of my Holland Code changes, have my interests changed?",
    content:<>
      <p>Investigative (I) and Artistic (A) both score 75 in the sample. The report lists I first. Raise the rating for one Artistic activity by one step and A moves ahead.</p>
      <p><strong>The order changes, but the interests are still close.</strong> For a school exhibition, you might enjoy both dating old photographs and designing a display. You could start wherever the team needs help most.</p>
      <p>Try changing one rating in the chart. When you see <a href="#faq-riasec-code">a tie or a small gap</a>, check which answers changed and whether you recently had a chance to try those activities.</p>
    </>,
    chart:<Sensitivity title="Change one rating · Interest scores from 0 to 100" names={["I · Investigative","A · Artistic","R · Realistic"]} cases={[
      {label:"Original",values:[75,75,70],explanation:"IAR · Both leading scores are 75. Listing I first gives no reason to favor it over A."},
      {label:"Raise A",values:[75,77.5,70],explanation:"AIR · Raising one Artistic rating puts A 2.5 points ahead of I."},
      {label:"Raise R",values:[75,75,72.5],explanation:"IAR · Starting from the original ratings, raise one Realistic answer. The gap halves from 5 to 2.5 points and the code stays the same."}
    ]}/>
  }} evidence={{
    title:"What do reliability and validity tell you about RIASEC scores?",
    intro:<>Check which test the researchers studied. The <a href="https://www.onetcenter.org/reports/IP_Manual.html">O*NET Interest Profiler manual</a> covers its questions, scoring, reliability and validity. Even two 60-question tests using the same RIASEC categories need separate evidence if the activities or the groups taking them differ.</>,
    rows:[
      ["Internal consistency",<><strong>Do the questions reflect a common interest?</strong> Researchers check whether ratings for building, repairing and operating equipment tend to go together across a group. You can still enjoy building things and dislike fixing them.</>],
      ["Test–retest reliability",<><strong>How similar are the results over time?</strong> The same people take the same test under similar conditions. Look at the time between tests and whether researchers compared individual scores, the six-score profile or the order of the letters.</>],
      ["Validity",<><strong>What does the evidence support?</strong> Researchers can compare high scores with activities people choose freely. Predicting job performance requires separate evidence linking interests to performance at work.</>]
    ],
    limits:<>You can calculate the 2.5-point step for this FermatMind test. We lack published data for the relevant groups to estimate a margin of error for your score. <a href="https://www.testingstandards.net/open-access-files.html">Read the Standards for Educational and Psychological Testing</a>.</>
  }} repeat={{
    title:"How should I compare my results after an internship?",
    intro:<><strong>Line up all six scores from both reports.</strong> If Realistic changed most, think about which hands-on tasks you tried for the first time. If all six rose, check whether you were more inclined to say you liked activities this time.</>,
    checks:[
      ["Were you rating interest or skill?","You may have worried about using design software before you learned to sketch with it. Imagine you had help both times. Would you enjoy revising a drawing over and over?"],
      ["Did you try the whole task?",<>A first studio visit can be exciting. Once you’ve taken measurements, redone work and sorted materials, which steps would you gladly repeat? <a href="#holland-life-stages">When to retake the test</a></>]
    ]
  }} decision={["When can a teacher or career adviser help?",<>If you’re choosing between two programs or jobs, bring your six scores, two course outlines or job listings and notes from a task you tried. Ask an adviser or someone in the field how often you’d do the tasks you enjoy, what skills they require and how to prepare for entry.</>]} action={action}/>;
  if(locale==="zh-TW")return <Accuracy reading={{
    title:"實作型從 70 分變成 72.5 分，差很多嗎？",
    content:<>
      <p>在這份<Link prefetch={false} href="/zh-TW/reports/samples/holland">虛構的 IAR 報告範例</Link>裡，實作型的 10 題加起來是 38 分，換算後得到 70 分。只要有一題的喜歡程度提高一級，總分就會變成 39 分，報告上會顯示 72.5 分。</p>
      <p>這 2.5 分可以從計分方式算出來。要知道差距有沒有超出測量誤差，還得看興趣大致沒變的人重做同一份測驗時，分數通常會變動多少。</p>
      <a href="#holland-method">看霍蘭德 60 題怎麼計分</a>
    </>,chart:ruler
  }} contrast={{
    title:"何倫碼的第一個字母變了，興趣也跟著變了嗎？",
    content:<>
      <p>範例中，研究型 I 和藝術型 A 都是 75 分，報告把 I 列在前面。只要有一題藝術型活動的喜歡程度提高一級，A 就會排到第一。</p>
      <p><strong>順序雖然對調，兩項興趣還是很接近。</strong>例如籌辦校慶特展，你既想查證老照片的拍攝年代，也想設計展牆。可以先看哪一組缺人，再決定從哪裡開始。</p>
      <p>切換圖中的選項，看看三項分數怎麼變。遇到<a href="#faq-riasec-code">同分或分數接近</a>的情況，先找出哪些題目的答案變了，再回想最近有沒有機會實際做過這些活動。</p>
    </>,
    chart:<Sensitivity title="只改一題 · 興趣分數 0–100" names={["I 研究型","A 藝術型","R 實作型"]} cases={[
      {label:"原始範例",values:[75,75,70],explanation:"IAR · 研究型和藝術型同為 75 分。I 排在前面，兩者的分數仍然相同。"},
      {label:"A 提高一級",values:[75,77.5,70],explanation:"AIR · 藝術型有一題提高一級，A 比 I 多 2.5 分。"},
      {label:"R 提高一級",values:[75,75,72.5],explanation:"IAR · 從原始範例改一題實作型的答案。R 與前兩項的差距從 5 分縮小到 2.5 分，何倫碼維持不變。"}
    ]}/>
  }} evidence={{
    title:"怎麼看霍蘭德測驗的信度與效度？",
    intro:<>先確認研究用的是哪一份測驗。<a href="https://www.onetcenter.org/reports/IP_Manual.html">O*NET 興趣量表技術手冊</a>分別介紹題目、計分、信度與效度。即使兩份測驗都用 RIASEC 六型、都有 60 題，換了活動描述或施測對象，測量的精確度仍要另外確認。</>,
    rows:[
      ["內部一致性",<><strong>同一型的題目能反映相近的興趣嗎？</strong>研究會看一群人對製作物品、修理和操作設備等活動的回答有沒有預期的關聯。個人喜歡製作卻不愛修理，也很常見。</>],
      ["重測信度",<><strong>再測一次，結果有多接近？</strong>讓同一群人在相近的情況下重做同一份測驗，記下兩次相隔多久，再看研究比較的是各型分數、六型的整體分布，還是何倫碼的順序。</>],
      ["效度",<><strong>分數能支持哪些判斷？</strong>可以看高分的興趣類型和自己主動參加的活動是否相符。若要預測工作表現，還得另外研究興趣和實際工作表現的關係。</>]
    ],
    limits:<>費馬 60 題的分數變化可以自行試算。目前缺少這份測驗在適用族群中的公開資料，還無法估計個人分數的誤差範圍。<a href="https://www.testingstandards.net/open-access-files.html">查閱教育與心理測驗標準</a></>
  }} repeat={{
    title:"實習後再測一次，兩份報告怎麼比？",
    intro:<><strong>把兩次的六型分數並排看。</strong>如果只有實作型變化明顯，回想實習期間多了哪些動手做的機會。如果六型分數都提高了，也可以留意這次是否比較常選「喜歡」。</>,
    checks:[
      ["你想到的是喜不喜歡，還是會不會做？","第一次沒用過繪圖軟體，怕自己畫不好。第二次已經能獨立畫草圖。假設兩次都有人教，你會想反覆修改圖面嗎？"],
      ["你做過完整的流程嗎？",<>初次參觀工作室時，什麼都很新鮮。等你量過尺寸、重做過作品，也整理過材料，再想想哪一步還願意繼續做。<a href="#holland-life-stages">什麼時候適合重測？</a></>]
    ]
  }} decision={["選系或找工作時，可以找誰討論？",<>帶著六型分數、兩份課程大綱或職缺說明，以及一份試做紀錄，找輔導老師、職涯顧問或業界人士討論。問清楚喜歡的任務每週會做幾次、需要哪些技能，以及入學或求職前還要準備什麼。</>]} action={action}/>;
  return <Accuracy reading={{
    title:"现实型从 70 分变成 72.5 分，差别有多大？",
    content:<>
      <p>看这份<Link prefetch={false} href="/zh/reports/samples/holland">虚构 IAR 报告</Link>，现实型的 10 项活动合计 38 分，换算后是 70 分。假设其中一项从“喜欢”改为“非常喜欢”，合计变成 39 分，报告就显示 72.5 分。</p>
      <p>这次变化只需改一个回答。要判断 2.5 分的差距是否超出测量误差，还得知道在偏好没有明显变化时，同一套题测出的分数通常会波动多少。</p>
      <a href="#holland-method">查看 60 题的计分方法</a>
    </>,chart:ruler
  }} contrast={{
    title:"三字代码的第一个字母换了，兴趣就变了吗？",
    content:<>
      <p>样张里，研究型 I 和艺术型 A 都是 75 分。代码先写 I。要是把一项艺术活动的喜欢程度提高一档，A 就排在 I 前面了。</p>
      <p><strong>字母顺序变了，两项兴趣仍然很接近。</strong>比如筹备校展时，你既想考证老照片拍摄的年代，也想为照片设计一面展墙。先做哪件事，还可以看哪件更缺人手。</p>
      <p>切换图中的选项，比较三项分数。读<a href="#faq-riasec-code">同分和近分</a>时，先找到哪些题的回答变了，再回想这类活动最近有没有机会亲手做。</p>
    </>,
    chart:<Sensitivity title="只改一项活动 · 兴趣分 0–100" names={["I 研究型","A 艺术型","R 现实型"]} cases={[
      {label:"原样张",values:[75,75,70],explanation:"IAR · 前两项同为 75 分。I 在前，不能据此说研究兴趣更强。"},
      {label:"A 加一档",values:[75,77.5,70],explanation:"AIR · 一道艺术型题提高一档，A 领先 I 2.5 分。"},
      {label:"R 加一档",values:[75,75,72.5],explanation:"IAR · 从原样张改一道现实型题。R 与前两项的差距减半，代码却没变。"}
    ]}/>
  }} evidence={{
    title:"霍兰德测试的信度和效度，分别看什么？",
    intro:<>先认清题本。<a href="https://www.onetcenter.org/reports/IP_Manual.html">O*NET Interest Profiler 技术手册</a>分别介绍题目、计分、信度和效度。即使两份量表都有 60 道题，都用 RIASEC 六个字母，换了活动描述或作答人群，测量精度也需要重新核实。</>,
    rows:[
      ["内部一致性",<><strong>同组题能反映同类兴趣吗？</strong>看一批人对动手制作、修理和操作设备等现实型活动的回答有没有预期的联系。个人喜欢制作却不喜欢维修也很常见。</>],
      ["重测信度",<><strong>六项分数能保持多相似？</strong>要让同一批人在相近条件下用同一题本复测，记录两次间隔，并查清研究比较的是各维得分、六维轮廓还是代码顺序。</>],
      ["效度",<><strong>分数支持什么解释？</strong>可以考察高分方向和自愿参加的活动是否相符。若要进一步预测工作表现，就得另查兴趣与实际表现之间的关系。</>]
    ],
    limits:<>费马 60 题的换算步长可以复算。要给个人分数画出可信的误差区间，还缺少这套题本在适用人群中的公开数据。<a href="https://www.testingstandards.net/open-access-files.html">查阅教育与心理测量标准</a></>
  }} repeat={{
    title:"一次实习后重测，怎样比较两份报告？",
    intro:<><strong>把两次的六项分数并排放。</strong>如果变化集中在现实型，先回想实习中新增了哪些动手机会。若六项一起升高，也可以检查自己这次是否更愿意选“喜欢”。</>,
    checks:[
      ["你想的是喜欢，还是擅长？","第一次没用过绘图软件，担心做不好。第二次能独立画出草图。先假设两次都有人教，再想想自己是否愿意一遍遍修改图纸。"],
      ["你体验过完整任务吗？",<>第一次参观工作室很新鲜。等你也做过量尺寸、返工和整理材料，再看哪一步还愿意继续做。<a href="#holland-life-stages">什么时候值得重测？</a></>]
    ]
  }} decision={["什么时候请老师、顾问或从业者一起看？",<>如果正要在两个专业或岗位之间作取舍，可以带上六维结果、两份课程大纲或招聘说明，以及一份试做记录。请对方帮你核对喜欢的任务每周出现几次、需要哪些技能、入学或入行前还要准备什么。</>]} action={action}/>;
}
