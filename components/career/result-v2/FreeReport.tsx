"use client";

import { useState } from "react";
import { InterestCheck, Support, type Response } from "./Evidence";
import { InterestBars } from "./InterestBars";
import { CareerLink, FitEvidence, Preparation, ProfileChart } from "./JobEvidence";
import { flatDisclosure, interests, isSpecialized, rankInterests, specializedLabel, type FreeReportData } from "./model";
import { PrintButton, SectionHeading } from "./ReportControls";
import { useSessionField } from "./session";
import ui from "./result.module.css";

const faqs = [
  ["深度报告比基础报告多出什么？", "你将看到完整的个人画像、分层职业地图、主备方案对账和按岗生成的一周验证行动。"],
  ["为什么有时没有唯一兴趣排名？", "完整六维的分布较接近时，费马保留并列方向。用真实任务和准备成本缩小范围。"],
  ["深度报告会自动续费吗？", "按本次答卷自愿解锁一次，无自动续费。以服务端实时报价为准。"],
  ["如何留存结果或处理订单？", "先截图或打印免费结果。已解锁报告可通过结果页支持入口查询订单和留存办法。"],
] as const;

export function FreeReport({ preset, unlock }: { preset: FreeReportData; unlock: string }) {
  const { shape, interest, directions, signals } = preset;
  const [answer, select] = useSessionField<Response | "">("interest-check", "");
  const [informed, setInformed] = useState(false);
  const [first] = rankInterests(interest);
  const low = rankInterests(interest).filter(({ score }) => score <= 35);
  return <>
    <div className={ui.saveBar}><span>免费结果仅保存在当前标签页，关闭后无法找回或补购。离开前建议截图、打印或保存账户。</span><PrintButton /></div>
    <div className={ui.hero} id="f1">
      <div className={ui.heroMain}><p className={ui.eyebrow}>费马职业测试 · 免费基础报告</p><h1>{shape.headline}</h1><p>{shape.note}</p></div>
      <aside className={ui.heroAside}><h2>先用这三句话读结果</h2><ol><li>只跟自己的其他维度比，结果反映自评意愿。</li><li>有兴趣、能入行、做得长久是三个问题。</li><li>不想反复做的任务，也能帮你缩小范围。</li></ol></aside>
    </div>
    <section className={ui.section} id="f2"><SectionHeading number="F2" title="六维活动兴趣图谱" detail="基于本次自评" />
      <div className={ui.two}><article className={ui.card}><InterestBars interest={interest} /></article>
        <div className={ui.stack}>
          <article className={ui.card}><h3>核心充电任务</h3><p>{shape.flat ? "挑两种交付各试一次，用真实感受找相对更愿意投入的一类。" : `找一次你曾主动投入的场景：${interests[first.code][2]}。`}</p><InterestCheck value={answer || undefined} choose={select} /></article>
          <article className={ui.card}><h3>潜在耗电任务</h3><p>{low.length ? `优先核实是否每天要${low.map(({ code }) => interests[code][3]).join("、")}。低分是当前意愿线索。` : "本次没有明显低分项。可以改用小样体验排除不想长期重复的任务。"}</p></article>
          <article className={ui.card}><h3>为什么还要看现实？</h3><p>同样的任务在不同岗位里有不同准备成本。先读档案，再拿具体招聘核实。</p></article>
        </div>
      </div>
    </section>
    <section className={ui.section} id="f3"><SectionHeading number="F3" title={shape.flat ? "两条并列试做路线" : "两个真实职业世界样本"} detail="来自职业档案事实 · 具体招聘要求以雇主公告为准" />
      <div className={ui.two}>{directions.map((job, i) => <article className={ui.card} data-free-job={job.slug} key={job.slug}>
        <p className={ui.micro}>{shape.flat ? `并列路线 ${i + 1}${isSpecialized(job) ? ` · ${specializedLabel}` : ""}` : isSpecialized(job) ? specializedLabel : i === 0 ? "主流可试方向" : "跨场景对照"}</p>
        <h3>{job.name}</h3><p className={ui.subtle}>{job.sceneLabel && <>{job.sceneLabel}　</>}专业参照 · {job.categories.join("、")}</p>
        <ul className={ui.simpleList}>{job.tasks.map(task => <li key={task}>{task}</li>)}</ul>
        <FitEvidence job={job} interest={interest} flat={shape.flat} /><ProfileChart job={job} interest={interest} /><Preparation job={job} />
        <div className={ui.taskNote}><h4>30 分钟试水 · {job.trial.title}</h4><p>{job.trial.instruction} {job.trial.reflection}</p><p>是工具还不熟，还是任务本身让你烦躁？如果每周三天靠它谋生，你还愿意做吗？</p></div>
        <CareerLink job={job} />
      </article>)}</div>
    </section>
    <section className={ui.section} id="f4"><SectionHeading number="F4" title="把兴趣方向变成可验证的方案" />
      <p className={ui.aggregate}><span>你的后 52 题答卷已锁定 <strong>{signals.styles} 项鲜明工作方式偏好 · {signals.priorities} 项高权重现实诉求 · {signals.limits} 条硬底线</strong>，以上条件尚未用于免费选岗。</span></p>
      <div className={ui.offer}><div><h3><strong>¥2.99</strong> 深度决策报告</h3><p>按本次答卷解锁一次，无自动续费。以服务端实时报价为准。</p>
        {shape.flat && <div className={ui.flatOffer}><p>{flatDisclosure}</p><label className={ui.check}><input type="checkbox" checked={informed} onChange={event => setInformed(event.target.checked)} />我已了解深度报告采用并列验证</label></div>}
        {!shape.flat || informed ? <a className={ui.primary} href={unlock}>确认并预览解锁结果</a> : <button className={ui.primary} type="button" disabled>先确认上方说明</button>}
      </div><div><h3>解锁后带走四样东西</h3><ol><li>工作画像与现实条件优先级</li><li>跨场景职业解剖与入行桥梁</li><li>主选、备选和暂缓方案对账单</li><li>随岗一周试做与可复制话术库</li></ol></div></div>
      <div className={`${ui.two} ${ui.supportPair}`}><Support /><section className={ui.card}><h3>解锁前常见问题</h3>
        {faqs.map(([question, response]) => <details key={question}><summary>{question}</summary><p>{response}</p></details>)}</section></div>
    </section>
  </>;
}
