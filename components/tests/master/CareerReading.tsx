import Link from "next/link";
import {ReportGuide,SampleLink} from "./ReportGuide";
import s from "./reading.module.css";
import {FlagshipCardVisual} from "../flagship/sections/FlagshipVisuals";
import type {FlagshipVisual} from "@/content/tests/flagship/schema";

export function CareerReading({charts,locale="zh"}:{charts:FlagshipVisual[];locale?:"zh"|"zh-TW"|"en"}){
 const terms=locale==="en"?["What to look for","What it means","Try it"]:locale==="zh-TW"?["先看哪裡","怎麼判讀","下一步"]:["怎么看","怎么解","下一步"];
 function scene(i:number,read:string,interpret:string,action:string){
  return <div className={s.case}><FlagshipCardVisual visual={charts[i]}/>
    <dl><dt>{terms[0]}</dt><dd>{read}</dd><dt>{terms[1]}</dt><dd>{interpret}</dd><dt>{terms[2]}</dt><dd>{action}</dd></dl>
  </div>;
 }
 if(locale==="en")return <ReportGuide locale={locale} summary={[
  ["Free interest report","Which tasks appeal to me?","I 100","R 75",<>Investigative and Realistic lead the <a href="#career-scoring">six interest scores</a>. When orders run late, this analyst wants to trace the cause and test a fix on the warehouse floor.</>],
  ["Optional paid report","Would the schedule work for me?","Hours 100","Pay 100",<>Predictable hours and steady income both score 100. That tells you how much the analyst <Link href="/en/articles/choose-career-using-personality-tests" prefetch={false}>values those working conditions</Link>. Ask the employer about shift changes, base pay and overnight premiums.</>]
 ]} title="How do I handle a tie or a deal breaker?" hint="The first two examples follow the analyst in the sample report. The third uses a separate set of scores to illustrate a flat profile." scale="0–100 points" pairs={[
  {label:"Sample · A and C",question:"Artistic and Conventional both score 50. Do I have to pick one?",custom:scene(0,"The report shows IRA. Investigative leads Realistic by 25 points. The tie is for third place, between A and C.","Keep IRC in mind too. The same job might involve creating a visual explanation of a delay and drafting a checklist to prevent it.","Take one set of records. Spend 15 minutes on each version. Which would you want to refine? If both, look for roles that let you do both.")},
  {label:"Sample · Night shifts",question:"What if I enjoy the work but can’t work nights?",custom:scene(1,"The analyst enjoys finding bottlenecks. This opening requires permanent night shifts, which the analyst can’t take.","Another team may do the same work during the day. Would that change your decision? If the work still sounds unappealing, compare the tasks too.","Compare three to five similar openings. Ask to see last month’s schedule and find out how often people covered shifts at short notice.")},
  {label:"Example · Close scores",question:"What if all six scores are close together?",custom:scene(2,"When the population standard deviation across the six scores is below 10, the report suggests tasks to try and holds off on a personalized ranking.","These scores cluster near the middle. If yours are all high, choose two appealing tasks. If all are low, ask which activities you’ve actually tried.","Use the five work style scales and six work conditions to rule out arrangements you can’t accept. Try one task from each of two remaining roles.")}
 ]} end={["What should I check before applying?",<>Use the <a href="#sample-comparison">role comparison</a> to pick two tasks. Unless the profile is flat, try the leading interest first if it leads by more than 12 points. Otherwise, try both top interests. Record what you enjoyed in the <Link prefetch={false} href="/en/career/interest-worksheet">career exploration worksheet</Link>. If you switch teams, check what changed in your schedule before assuming your interests shifted.</>]}
 sample={<SampleLink href="/en/reports/samples/career94">Explore the full 94-question sample report</SampleLink>}/>;
 if(locale==="zh-TW")return <ReportGuide locale={locale} summary={[
  ["免費興趣報告","我喜歡做哪一類工作？","I 100","R 75",<>研究型和實作型排在前兩名。遇到訂單延誤，這位求職者既想找出原因，也願意到現場驗證。從<a href="#career-scoring">六項興趣分數</a>可以挑出這兩類值得試做的任務。</>],
  ["選購進階報告","工作安排能接受嗎？","工時 100","收入 100",<>工時可預期和收入穩定都得了滿分，表示這位求職者很看重這兩項條件。釐清<Link href="/zh-TW/articles/career-interests-vs-work-values" prefetch={false}>工作價值觀</Link>後，還要向公司確認班表、底薪和輪班津貼。</>]
 ]} title="同分或工作條件不合時，怎麼取捨？" hint="前兩組來自公開報告範例。第三組用另一組示意分數，說明六項興趣都很接近時怎麼看。" scale="0–100 分" pairs={[
  {label:"報告範例 · 藝術型和常規型",question:"A 和 C 都是 50 分，只能選一個嗎？",custom:scene(0,"報告顯示 IRA。I 比 R 高 25 分，可以先試研究型任務。第三名是 A 和 C 並列，兩種搭配都值得留意。","同一份社團收支資料，可以做成一張成果圖，也可以整理成一份查核表。除了 IRA，還可以沿著 IRC 找職缺。","兩種做法各試 15 分鐘，看看自己還想繼續修改哪一份。")},
  {label:"報告範例 · 任務和班別",question:"喜歡分析流程，卻不能固定上大夜班呢？",custom:scene(1,"這份工作需要固定上大夜班，跟範例中求職者的照顧安排衝突。","換到日班團隊，也可能做同樣的流程改善工作。先分清楚想換的是任務還是班別。","比較 3 到 5 則同類職缺，問清楚上個月的實際班表、臨時支援的頻率和提前多久通知。")},
  {label:"教學示意 · 六項興趣接近",question:"六項分數都差不多，先看什麼？",custom:scene(2,"六項分數的母體標準差 SD < 10 時，報告先列出試做方向，暫不提供個人化排名。","圖中六項都在中間附近。如果都偏高，可先挑兩項試做。如果都偏低，先回想自己有沒有接觸過這些活動。","從五種工作方式和六項條件中找出不能接受的安排，排除後留下兩份職缺，各試做一項任務。")}
 ]} end={["下次比較職缺，要準備什麼？",<>打開<a href="#sample-comparison">職務對照</a>，挑兩項實際工作，用<Link prefetch={false} href="/zh-TW/career/interest-worksheet">職涯探索工作表</Link>記下試做感受和待確認的條件。六項分數有明顯高低時，若前兩名相差不超過 12 分，兩個方向都可以試。換團隊後，先更新班表紀錄，再看興趣有沒有變。</>]}
 sample={<SampleLink href="/zh-TW/reports/samples/career94">查看 94 題完整報告範例</SampleLink>}/>;
 return <ReportGuide summary={[
  ["免费兴趣报告","我喜欢做哪类事？","I 100","R 75",<>研究型和现实型排在前两位。遇到订单延误，这位求职者既想查明原因，也愿意到现场验证。<a href="#career-scoring">六项兴趣分</a>帮他选出了两类值得试的任务。</>],
  ["可选深度报告","岗位安排能接受吗？","工时 100","收入 100",<>工时可预期和收入稳定都得了满分，表示本人很看重这些条件。对照<Link href="/zh/articles/career-interests-vs-work-values" prefetch={false}>工作价值观</Link>时，还要向用人方核实排班和薪酬构成。</>]
 ]} title="遇到并列或条件冲突，怎么选？" hint="前两组看公开样张，最后一组用另一份示意数据解释低分化。" scale="0–100 分" pairs={[
  {label:"样张 · 艺术型和常规型",question:"A 和 C 同为 50 分，要舍掉一项吗？",custom:scene(0,"样张写作 IRA。I 和 R 相差 25 分，真正并列的是第三位的 A 和 C。","同一份数据可以做成说明图，也可以整理成复核表。把 IRC 这条线索也留下。","各试做 15 分钟，看哪一份还想继续改。")},
  {label:"样张 · 任务和班次",question:"喜欢流程分析，却不能上固定夜班呢？",custom:scene(1,"假设一份工作需要固定夜班，就与样张里的个人底线冲突。","同一岗位换个团队，班次可能不同。先分清想换的是任务还是排班。","对照 3–5 份同岗招聘说明，问清上个月实际怎样排班。")},
  {label:"教学示意 · 六项兴趣接近",question:"六项分数挤在一起，先看什么？",custom:scene(2,"六项总体标准差 SD < 10 时，先看试做方向，暂缓个性化排名。","图里六项都在中间。若都高，可挑两项试做。若都低，先问自己是否接触过这些活动。","用五种工作方式和六项条件排除无法接受的安排，再挑两个岗位。")}
 ]} end={["下次比较岗位，带上什么？",<>打开<a href="#sample-comparison">岗位对照</a>，挑两项真实任务。用<Link prefetch={false} href="/zh/career/interest-worksheet">职业探索工作表</Link>记录试做后的感受和待核实的条件。换团队后，先更新排班记录，再看自己的兴趣有没有变。</>]}
 sample={<SampleLink href="/zh/reports/samples/career94">查看 94 题完整报告样张</SampleLink>}/>;
}
