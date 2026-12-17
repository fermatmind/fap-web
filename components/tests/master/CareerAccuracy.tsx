import Link from "next/link";
import type {ReactNode} from "react";
import {Accuracy} from "./Accuracy";
import {Sensitivity} from "./Sensitivity";

export function CareerAccuracy({ruler,action,locale}:{ruler:ReactNode;action:ReactNode;locale:string}){
  if(locale==="en")return <Accuracy reading={{
    title:"Should you rule out an interest that trails by 25 points?",
    content:<>
      <p>In the <Link prefetch={false} href="/en/reports/samples/career94">sample IRA report</Link>, the fictional job seeker scores 100 for Investigative interests and 75 for Realistic interests. A role that combines tracking down problems with testing fixes on site could appeal to both.</p>
      <p>Suppose deliveries have been late three days running. Spend 15 minutes looking for delays in the tracking logs, then walk through the packing process. Which task would you do again? Record how much you enjoyed each one separately from how well you did it.</p>
      <p>The chart compares your two highest interest scores to help you decide what to try first. If all six scores cluster together, shift patterns and pace of work may do more to narrow your search.</p>
      <a href="#career-tradeoffs">See how to handle ties and conflicting job requirements</a>
    </>,chart:ruler
  }} contrast={{
    title:"How much can one answer change an autonomy score of 75?",
    content:<>
      <p>On the work style scale, 75 sits above the midpoint of 50, toward choosing your own methods. It describes a preference. It tells you neither how skilled you are nor where you rank among other applicants.</p>
      <p><strong>With all four questions answered, one step on one item changes the score by 6.25 points.</strong> Suppose the ratings are 4, 4, 3 and 5 after scoring them in the same direction. Lowering the first rating to 3 brings the average down from 4 to 3.75.</p>
      <p>Each answer carries a quarter of the weight. Try changing the first one below. Estimating measurement error would require research on this questionnaire. <a href="#career-scoring">Check the work style calculation</a>.</p>
    </>,
    chart:<Sensitivity title="Change the first answer · 0–100" names={["Original autonomy score","Revised autonomy score"]} cases={[
      {label:"Original",values:[75,75],explanation:"The ratings total 16 and average 4. Subtract 1 from the average and multiply by 25 to get 75."},
      {label:"One step lower",values:[75,68.75],explanation:"The total falls to 15. The average of 3.75 gives a score of 68.75, still above the midpoint."},
      {label:"One step higher",values:[75,81.25],explanation:"The total rises to 17. The average of 4.25 gives a score of 81.25. Only this example changes."}
    ]}/>
  }} evidence={{
    title:"What evidence should you look for in a career assessment?",
    intro:<>Chapters 5 and 6 of the <a href="https://www.onetcenter.org/reports/IP_Manual.html">O*NET Interest Profiler manual</a> cover reliability and validity. Chapter 7 explains how interests connect to occupations. FermatMind uses the same six broad interest categories, but its questions and job selection rules need their own evaluation.</>,
    rows:[
      ["Reliability",<><strong>Would the results hold up on a retest?</strong> Check whether questions about the same preference give consistent results and whether the same people get similar scores and leading interests over time.</>],
      ["Validity",<><strong>What decision are you making?</strong> To interpret interests, compare scores with tasks people choose voluntarily. Predicting performance would require tracking how well they do after hiring and accounting for differences in job demands.</>],
      ["Norms",<><strong>Who took the test?</strong> Check the sample, career stage and questionnaire version. A student and an experienced career changer may picture different tasks when they read the same prompt.</>]
    ],
    limits:<>The sample report illustrates scoring. Published norms and retest error estimates are unavailable for this 94-question version. It cannot tell you your odds of admission or a job offer. <Link prefetch={false} href="/en/reliability-validity">Learn about reliability and validity</Link>.</>
  }} repeat={{
    title:"Why might your autonomy score change after switching teams?",
    intro:<><strong>Start with the answers that changed.</strong> You used to field urgent requests all day. Now you can finish a report uninterrupted. Do you enjoy the analysis itself or the freedom to set your own pace?</>,
    checks:[
      ["Were you thinking of the same task?","A month-end deadline and an independent research project can prompt different answers. Pick a task you did on both teams. If someone specified every step, which one would you want to change?"],
      ["Did you have a choice?",<>New hires may have to follow a set procedure. Ask who approves changes and when someone last tried a different method. Use the <a href="#career-seven-days">seven-day plan</a> to track what you choose when you have the freedom to decide.</>]
    ]
  }} decision={["Before you retrain or resign",<>Compare your work samples and training with local job requirements. Check licensing rules and work authorization where relevant. Confirm pay, shifts and promotion criteria with the employer. Work out how long you could cover a pay cut and training costs, then review alternatives with a career counselor.</>]} action={action}/>;
  if(locale==="zh-TW")return <Accuracy reading={{
    title:"兩項興趣差了 25 分，就能排除一類工作嗎？",
    content:<>
      <p><Link prefetch={false} href="/zh-TW/reports/samples/career94">虛構的 IRA 報告範例</Link>中，研究型有 100 分，實作型有 75 分。兩項都是這位求職者感興趣的方向，可以找既要追查原因、又能動手驗證的工作。</p>
      <p>例如包裹連續三天延遲送達，先花 15 分鐘查哪一段運送時間變長，再到現場走一遍流程。哪一步你願意多做幾次？試做時，把投入程度和成果品質分開記錄。</p>
      <p>圖上的分差只用來安排前兩項興趣的試做順序。若六項分數都很接近，先問清楚排班和工作步調，可能更容易篩選職缺。</p>
      <a href="#career-tradeoffs">看同分和工作條件衝突的例子</a>
    </>,chart:ruler
  }} contrast={{
    title:"做法自主性得 75 分，改一個答案會差多少？",
    content:<>
      <p>範例中的 75 分比中點 50 更靠近「自選做法」。它反映你偏好自己選方法，無法看出你做得好不好，也不代表你比 75% 的求職者更獨立。</p>
      <p><strong>四題都答時，其中一題改一級，報告分數會差 6.25 分。</strong>假設統一計分方向後，四題分別是 4、4、3、5 分。把第一題從 4 改成 3，平均就從 4 降到 3.75。</p>
      <p>這一題占四分之一。圖中顯示改答案的影響，實際的測量誤差還要透過這套測驗的研究來估計。<a href="#career-scoring">試算工作方式分數</a></p>
    </>,
    chart:<Sensitivity title="只改第一題 · 0–100 分" names={["原來的自主性分數","調整後的自主性分數"]} cases={[
      {label:"原本的回答",values:[75,75],explanation:"四題合計 16 分，平均 4 分。平均減 1 再乘以 25，得到 75 分。"},
      {label:"降低一級",values:[75,68.75],explanation:"四題合計 15 分，平均 3.75 分。換算後為 68.75 分，仍高於量尺中點。"},
      {label:"提高一級",values:[75,81.25],explanation:"四題合計 17 分，平均 4.25 分。換算後為 81.25 分。這裡只調整示範資料。"}
    ]}/>
  }} evidence={{
    title:"怎麼判斷一份職涯測驗是否可靠？",
    intro:<><a href="https://www.onetcenter.org/reports/IP_Manual.html">O*NET 興趣量表技術手冊</a>在第五、六章分別介紹信度與效度，第七章才談如何連結職業。費馬也用六類興趣整理工作活動，但題目和篩選職業的方法不同，需要另外驗證。</>,
    rows:[
      ["信度",<><strong>隔一段時間再測，偏好還相近嗎？</strong>先看同一向度的題目能否一致反映這項偏好，再看同一群人重測時，分數和排名靠前的興趣有多穩定。</>],
      ["效度",<><strong>想用分數做什麼決定？</strong>要了解興趣，可以核對自己平常主動選擇的任務。若要預測工作表現，還得追蹤到職後的績效，並考慮不同職務的要求。</>],
      ["常模",<><strong>拿誰來比較？</strong>要查樣本來源、職涯階段和測驗版本。學生和工作多年的轉職者接觸過的任務不同，對同一句描述的理解也可能不同。</>]
    ],
    limits:<>費馬 94 題的公開範例可以用來核對計分方式。目前缺少這套測驗的公開常模和重測誤差資料，無法用分數推算個人的錄取機率。<Link prefetch={false} href="/zh-TW/reliability-validity">了解信度與效度</Link></>
  }} repeat={{
    title:"換了團隊，自主性分數變了，怎麼找原因？",
    intro:<><strong>先找出哪些題目的答案變了。</strong>過去總有臨時交辦的事，現在能專心查完一份報表。想想你喜歡的是分析資料，還是可以自己安排進度？</>,
    checks:[
      ["兩次想的是同一種任務嗎？","一次想到月底趕報表，另一次想到獨立做研究。找一項兩邊都做過的任務，想想如果步驟已經訂好，你最想調整哪一步。"],
      ["有機會自己選方法嗎？",<>新人可能要照著前輩的做法，熟悉後才能嘗試其他方法。用<a href="#career-seven-days">七天試做計畫</a>記下能自己決定時的做法，再分辨改變的是偏好還是權限。</>]
    ]
  }} decision={["轉系或離職前，還要查什麼？",<>拿作品和修課紀錄對照職缺要求的技能、學歷與證照。查目標縣市的職缺，向雇主確認底薪、獎金、排班與升遷條件，再算通勤時間。若轉職會減薪，先算出存款能支應幾個月的差額，再帶資料到職涯中心討論替代方案。</>]} action={action}/>;
  return <Accuracy reading={{
    title:"两项兴趣差 25 分，能排除一类工作吗？",
    content:<>
      <p><Link prefetch={false} href="/zh/reports/samples/career94">虚构 IRA 样张</Link>里，研究型得 100 分，现实型得 75 分。这位求职者喜欢追查异常，也愿意动手验证。两项都排在前面，选择岗位时可以把两种活动放到一起找。</p>
      <p>比如包裹连续三天迟到，可以先用 15 分钟查哪一段运送时间变长了，再去现场走一遍流程。哪一步你还想多做几次？</p>
      <p>分差尺帮你决定先试哪一步。六项兴趣分都挤在一起时，先问清排班和工作节奏，可能更容易排除不合适的岗位。</p>
      <a href="#career-tradeoffs">对照并列和条件冲突的例子</a>
    </>,chart:ruler
  }} contrast={{
    title:"工作方式得了 75 分，换一个答案会怎样？",
    content:<>
      <p>样张里，选择工作方法的自由度得了 75 分，比量尺中点 50 更靠近自己选方法的一端。这里的 75 描述偏好的方向，不能读成超过了 75% 的求职者。</p>
      <p><strong>四题都答时，一题变一档，报告分就变 6.25 分。</strong>把四题统一计分方向后，假设得分为 4、4、3、5。把第一项从 4 改成 3，均值会从 4 降到 3.75。</p>
      <p>这道题在整组里占四分之一。图中变化来自改动答案，实际测量误差有多大，还需要同一题本的研究来估计。<a href="#career-scoring">复算一个轴分</a></p>
    </>,
    chart:<Sensitivity title="只改第一题 · 计分演示（0–100 分）" names={["原来的方法自主分","调整后的方法自主分"]} cases={[
      {label:"原回答",values:[75,75],explanation:"四题合计 16 分，均值为 4。用 25 乘以均值与 1 的差，得到 75 分。"},
      {label:"降低一档",values:[75,68.75],explanation:"四题合计 15 分，均值为 3.75。调整后得 68.75 分，仍在量尺中点右侧。"},
      {label:"提高一档",values:[75,81.25],explanation:"四题合计 17 分，均值为 4.25。调整后得 81.25 分。这里只改演示数据。"}
    ]}/>
  }} evidence={{
    title:"判断职业测试是否可靠，该查哪些证据？",
    intro:<>例如，<a href="https://www.onetcenter.org/reports/IP_Manual.html">O*NET 兴趣量表技术手册</a>用第五、六章分别介绍信度和效度，第七章再讨论怎样连接到职业。费马也用六类兴趣整理工作活动，但题目和岗位筛选方法有区别，不能直接沿用那份手册的结论。</>,
    rows:[
      ["信度",<><strong>换个时间测，偏好还相近吗？</strong>先看同一维度的题目能否一致反映这项偏好，再看同一批人隔一段时间重测时，分数和领先方向有多稳定。</>],
      ["效度",<><strong>想用结果做什么决定？</strong>要解释兴趣，可以核对求职者平时主动选择的任务。若想预测工作表现，还要跟踪他们入职后的表现，控制岗位要求的差异。</>],
      ["常模",<><strong>和谁比较？</strong>应查参照样本的来源、职业阶段和题本版本。学生和有多年经验的转行者接触过的工作活动不同，对同一句描述的理解也可能不同。</>]
    ],
    limits:<>费马 94 题的公开样张能用来核对计分规则。目前缺少这套题本的公开常模和重测误差数据，无法据此给出个人录用概率。<Link prefetch={false} href="/zh/reliability-validity">了解信度与效度</Link></>
  }} repeat={{
    title:"换了团队，自主分变了，怎样判断原因？",
    intro:<><strong>先找出哪几道题的回答变了。</strong>如果之前总有临时插单，最近能安静地查完一份报表，试着把喜欢分析数据和希望自己安排进度分开看。</>,
    checks:[
      ["两次想的是同一种任务吗？","一次想的是月底赶报表，另一次想的是独立做调研。找一项两边都做过的任务，回想有人规定步骤时，你最想自己调整哪一步。"],
      ["有机会自己选方法吗？",<>新人跟着师傅操作，熟悉后才有机会试别的办法。用<a href="#career-seven-days">七天验证计划</a>记下有选择时你怎样做，再看变化来自偏好还是权限。</>]
    ]
  }} decision={["什么时候需要更多资料？",<>跨行或升学前，拿作品和课程记录对照岗位要求的技能、学历与资格。再查当地招聘说明，向招聘方确认底薪、排班和晋升条件。涉及降薪时，算清能承担几个月的收入差额，再带着资料请导师或职业顾问帮你核对。</>]} action={action}/>;
}
