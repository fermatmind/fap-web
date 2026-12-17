import { ChangeGuide } from "../master/ChangeGuide";
import {copy,type Big5Locale} from "@/content/tests/flagship/big5/copy";
import Link from "next/link";
import { Check } from "lucide-react";
import { editions } from "@/content/tests/flagship/big5";
import base from "../holland-flagship.module.css";

export function Big5Retest({lead,locale="zh"}:{lead:string;locale?:Big5Locale}) {
const words=copy[locale];
const { more }=editions[locale];
const stability = [
  [words.childhood, .31], [words.college, .54], [words.age, .64], [words.separatorAlt, .74],
] as const;
const y = (r: number) => 225 - 180 * r;
const x = (i: number) => 86 + i * 122;


  const guide = more[8][0];
  const plot = <figure className={base.zhScoringPlot}>
      <div className={base.zhScoringFormula}><p>{words.rankOrderStabilityOfPersonality}</p></div>
      <svg viewBox="0 0 526 278" role="img" aria-labelledby="rank-title" aria-describedby="rank-note">
        <title id="rank-title">{words.groupEstimatesByAge + stability.map(([label,r])=>label+" "+r).join(words.comma)}</title>
        {[0,.25,.5,.75,1].map(r=><g key={r}>
          <line className={base.zhScoringGridLine} x1="62" x2="506" y1={y(r)} y2={y(r)}/>
          <text x="52" y={y(r)+6} textAnchor="end">{r.toFixed(2)}</text>
        </g>)}
        <text x="506" y="28" textAnchor="end">{words.upperLimitR}</text>
        <polyline fill="none" stroke="#ffc779" strokeWidth="4" points={stability.map(([,r],i)=>x(i)+","+y(r)).join(" ")}/>
        {stability.map(([label,r],i)=><g key={label} data-r={r}>
          <circle cx={x(i)} cy={y(r)} r="6" fill="#ffc779"/>
          <text x={x(i)} y={y(r)-15} textAnchor="middle">{r}</text>
          <text x={x(i)} y="258" textAnchor="middle">{label}</text>
        </g>)}
      </svg>
      <figcaption id="rank-note"><p>{words.researchersCompareTheRelativeOrder}</p>{words.greaterStabilityStillAllowsChange}<a href="https://pubmed.ncbi.nlm.nih.gov/10668348/">{words.robertsDelVecchioPMID}</a></figcaption>
    </figure>;
  if(locale==="zh") return <ChangeGuide intro={<><strong>{words.yesTheTimingAndSize}</strong>{lead}</>} chart={plot}
    examples={[
      [words.didYourFirstJobMake,words.atSchoolYouMightHave],
      ["开会发言更多，外向性就提高了吗？",<>{words.ifMeetingsWentFromWeekly}再想一次朋友聚会。没有主持人的安排，你也比过去更常主动找人聊天吗？</>],
    ]} question={words.isPersonalityFixedAfter} caption="0.74 能告诉我们什么？" rows={[
      ["观察对象","一群人的同一项特质"],["比较内容","两次得分的相对高低"],["图中 50–70 岁组","相关系数 0.74"],["个人未来会变多少","无法由此推算"],
    ]} note={<>假如每个人都比上次更健谈，大家的排序仍可能完全相同。0.74 不能读成性格有 74% 不会变，也不能当作<a href="#big5-standardization">费马 90 题的重测信度</a>。</>}>
    <p><strong>25 岁以后，生活习惯仍可能改变。</strong>与上图较早的估计相比，<a href="https://pubmed.ncbi.nlm.nih.gov/35834197/">Bleidorn 等人 2022 年的元分析</a>汇总了 189 项排序稳定性研究，发现 25 岁以后相对排序继续趋稳的证据有限。两项研究都无法给个人划出性格定型的年龄。</p>
    <p>如果旧报告有一句话现在读来很陌生，先找几次相似经历来核对。缺少适用的测量误差估计时，仅凭几分的起伏很难判断改变能否持续。</p>
    <ul className={base.zhEditorialChecks}>
      <li><Check size={17} aria-hidden/><span>争执或失眠过后，等状态恢复平常再答。</span></li>
      <li><Check size={17} aria-hidden/><span>搬家、转岗后，等新习惯在不同场合反复出现。</span></li>
      <li><Check size={17} aria-hidden/><span>核对题本、单位和参照组，百分位与线性分不能直接相减。</span></li>
      <li><Check size={17} aria-hidden/><span>每次各记一件事，参照<Link href={guide.href} prefetch={false}>大五人格复测指南</Link>比较。</span></li>
    </ul>
  </ChangeGuide>;
  if(locale==="zh-TW") return <ChangeGuide intro={<><strong>{words.yesTheTimingAndSize}</strong>{lead}</>} chart={plot}
    examples={[
      [words.didYourFirstJobMake,words.atSchoolYouMightHave],
      ["開會時更常發言，就代表外向性提高了嗎？",<>{words.ifMeetingsWentFromWeekly}再想想最近幾次朋友聚會。沒人點名時，你也比以前更常主動找人聊天嗎？</>],
    ]} question={words.isPersonalityFixedAfter} caption="相關係數 0.74 代表什麼？" rows={[
      ["觀察對象","同一群人的同一項特質"],["比較方式","兩次測驗中分數的相對排名"],["圖中 50–70 歲組","相關係數 0.74"],["個人未來會變多少","無法由此推算"],
    ]} note={<>假設大家都比上次健談，彼此的排名仍可能完全相同。0.74 並不代表性格有 74% 不會變，也無法當作<a href="#big5-standardization">費馬 90 題的重測信度</a>。</>}>
    <p><strong>過了 25 歲，生活習慣還是可能改變。</strong>上圖採用較早期的研究估計。<a href="https://pubmed.ncbi.nlm.nih.gov/35834197/">{words.aMetaAnalysisByBleidorn}</a>納入 189 項探討排名穩定性的研究，共 178,503 人。結果顯示，25 歲後相對排名持續變得更穩定的證據有限。兩項研究都無法告訴你個人的性格幾歲會定型。</p>
    <p>如果舊報告中有一句話現在看來不太像你，先找幾次相似的經驗來核對。缺少適用的測量誤差估計時，光看幾分的差距，很難判斷改變能否持續。</p>
    <ul className={base.zhEditorialChecks}>
      <li><Check size={17} aria-hidden/><span>{words.afterAnArgumentOrSeveral}</span></li>
      <li><Check size={17} aria-hidden/><span>搬家或調職後，觀察新習慣是否在不同場合反覆出現。</span></li>
      <li><Check size={17} aria-hidden/><span>先核對題本、分數單位和參照群體。百分等級與線性換算分數不能直接相減。</span></li>
      <li><Check size={17} aria-hidden/><span>兩次測驗各記下一個例子，參考<Link href={guide.href} prefetch={false}>五大人格重測指南</Link>來比較。</span></li>
    </ul>
  </ChangeGuide>;
  return <ChangeGuide intro={<><strong>{words.yesTheTimingAndSize}</strong>{lead}</>} chart={plot}
    examples={[
      [words.didYourFirstJobMake,words.atSchoolYouMightHave],
      ["Does speaking up more at work mean you’re more outgoing?",<>{words.ifMeetingsWentFromWeekly} Think about the last few times you met friends, too. Do you start conversations more often when nobody is asking for your opinion?</>],
    ]} question={words.isPersonalityFixedAfter} caption="What does a correlation of 0.74 tell you?" rows={[
      ["Who was compared?","The same group, rated on one trait"],
      ["What was compared?","Each person’s relative standing at two points in time"],
      ["Ages 50–70 in the chart","A correlation of 0.74"],
      ["How much will I change?","The correlation can’t predict that"],
    ]} note={<>Everyone could become more talkative and still rank in the same order. A correlation of 0.74 doesn’t mean that 74% of your personality stays the same. It also can’t establish <a href="#big5-standardization">test-retest reliability for FermatMind’s 90 questions</a>.</>}>
    <p><strong>Your habits can still change after 25.</strong> The chart shows estimates published in 2000. <a href="https://pubmed.ncbi.nlm.nih.gov/35834197/">{words.aMetaAnalysisByBleidorn}</a> examined 189 studies of rank-order stability involving 178,503 people. They found little evidence that rankings become more stable after age 25. Neither analysis sets an age when your personality stops changing.</p>
    <p>If a sentence in an old report no longer sounds like you, check it against several similar experiences. Without an estimate of measurement error for the test you took, a change of a few points alone can’t establish a lasting shift.</p>
    <ul className={base.zhEditorialChecks}>
      <li><Check size={17} aria-hidden/><span>{words.afterAnArgumentOrSeveral}</span></li>
      <li><Check size={17} aria-hidden/><span>After a move or a new job, see whether new habits persist across settings.</span></li>
      <li><Check size={17} aria-hidden/><span>Check the test version, units and reference group. Subtracting a percentile rank from a score on a linear scale won’t tell you how much you changed.</span></li>
      <li><Check size={17} aria-hidden/><span>Note one example for each report and compare them with the <Link href={guide.href} prefetch={false}>Big Five retest guide</Link>.</span></li>
    </ul>
  </ChangeGuide>;
}
