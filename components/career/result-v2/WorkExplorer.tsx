import { useState } from "react";
import { CareerLink, FitEvidence, Preparation, ProfileChart } from "./JobEvidence";
import { contextLabel, isSpecialized, specializedLabel, type DeepReportData, type Direction } from "./model";
import { SectionHeading } from "./ReportControls";
import ui from "./result.module.css";

export type PlanSlot = "a" | "b";
export type Plans = { a: string; b: string };

function EntryBridge({ preset, job }: { preset: DeepReportData; job: Direction }) {
  const experience = preset.answers.context.experience_areas;
  const retained = experience && experience !== "none" ? contextLabel("experience_areas", experience) : null;
  if (preset.track === "S") return <><p>从{job.categories.join("、")}等专业领域找一门相关课。用下面的小样试一次过程和验收标准。</p><p>找有明确导师、实际交付和复盘机会的实习，提前问新人能负责哪一段。</p></>;
  if (preset.track === "G") return <><p>拿一项已完成的交付，比较在原团队、相邻团队和专家岗分别会由谁负责。</p><p>核实可否减少高频插单，是否有以交付质量晋升的 IC 专业通道，以及近一年的实际晋升案例。</p></>;
  return <><p>{retained ? job.adjacent ? `你想延续「${retained}」。这一场景可优先核实哪些既有交付能直接用上。` :
    `你希望延续「${retained}」。先核对它是加分项，还是无法替代该岗的核心专业门槛；后者可先在相邻方向试水。` :
    "先核对已有作品能证明哪一项交付，再决定是否补学。"}</p><p>当前补学窗口 · {contextLabel("training_budget", preset.answers.context.training_budget)}。向招聘方确认准入、项目授权和验收责任。</p></>;
}

function JobCard({ job, preset, plans, onSelect, initialOpen }: { job: Direction; preset: DeepReportData; plans: Plans; onSelect: (slot: PlanSlot, slug: string) => void; initialOpen: boolean }) {
  const [open, setOpen] = useState(initialOpen);
  const specialized = isSpecialized(job);
  const questions = [...new Set([...job.workStyle.map(item => item.text), ...job.workConditions.map(item => item.text), ...job.questions])];
  return <article className={ui.jobCard} data-job={job.slug}>
    <div className={ui.jobHeader}><button className={ui.jobTitle} type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
      <span className={ui.jobGlyph} aria-hidden="true">{open ? "−" : "+"}</span><span><b>{job.name}</b><small>{[job.sceneLabel, ...job.categories].filter(Boolean).join(" · ")}</small></span></button>
      {job.freeSample && <span className={ui.subtle}>免费页样本</span>}
      {specialized && <span className={ui.barrier}>{specializedLabel}</span>}
    </div>
    {open && <div className={ui.jobBody}><div className={ui.finalJobGrid}>
      <section><p className={ui.micro}>基于本次自评</p><h4>兴趣契合与方式雷达</h4>
        <FitEvidence interest={preset.interest} job={job} flat={preset.shape.flat} /><ProfileChart interest={preset.interest} job={job} />
        {job.warnings.map(warning => <p key={warning} data-style-conflict className={ui.callout}>{warning}</p>)}</section>
      <section><p className={ui.micro}>来自职业档案事实</p><h4>日常交付与近名方向</h4><ul className={ui.simpleList}>{job.tasks.map(task => <li key={task}>{task}</li>)}</ul>
        {job.siblings.length ? <div className={ui.stack} data-siblings><h4>同场景的相邻职业</h4>
          {job.siblings.map(sibling => <p key={sibling.slug}><b>{sibling.name}</b> · {sibling.task}</p>)}</div> :
          <p className={ui.taskNote}>该场景在精选池只有此岗。{job.distinction ? `用这条专属线索核实：${job.distinction}` : "先核对核心交付与验收责任。"}</p>}</section>
      <section><p className={ui.micro}>基于本次自评与职业任务</p><h4>入行桥梁</h4><EntryBridge preset={preset} job={job} />
        <p className={ui.taskNote}>可试小样 · {job.trial.title}</p>
        {specialized && <p className={ui.subtle}>{job.preparation?.gate === "advanced" ? "档案有较长训练、对口领域或许可依据。展开右侧口径，结合目标招聘核对。" : "精选池将该岗位标为专业方向。先核对学科、作品或证照要求，再估算准备时间。"}</p>}</section>
      <section><p className={ui.micro}>雇主实况待核实</p><h4>看 JD 或约聊时问清楚</h4>
        <ul className={ui.simpleList}>{questions.map(question => <li key={question}>{question}</li>)}<li>{job.tasks[0] ? `以「${job.tasks[0].replace(/[。！？]$/, "")}」为例，` : "挑一项核心交付，"}哪些环节可用 AI 协助，最后由谁复核和署责？</li></ul>
        <Preparation job={job} /></section>
    </div><div className={ui.linkRow}>
      {(["a", "b"] as const).map(slot => <button key={slot} type="button" className={ui.chip} aria-pressed={plans[slot] === job.slug}
        onClick={() => onSelect(slot, job.slug)}>{plans[slot] === job.slug ? `已设为 Plan ${slot.toUpperCase()}` : `设为 Plan ${slot.toUpperCase()}`}</button>)}
      <CareerLink job={job} />
    </div></div>}
  </article>;
}

export function WorkExplorer({ preset, plans, onSelect }: { preset: DeepReportData; plans: Plans; onSelect: (slot: PlanSlot, slug: string) => void }) {
  const [category, setCategory] = useState("");
  const [tier, setTier] = useState("");
  const categories = [...new Set(preset.directions.flatMap(job => job.categories))];
  const visible = preset.directions.filter(job => (!category || job.categories.includes(category)) && (!tier || isSpecialized(job) === (tier === "specialized_track")));
  const groups = [
    { lane: "A", title: "A 组 · 现实可切入方向", caption: "按既有经验与宽口径门槛筛选，原兴趣顺位仍保留在 B 组。" },
    { lane: "B", title: "B 组 · 纯活动兴趣顺位", caption: "沿用前 42 题原始兴趣顺序。免费页体验过的职业标有「免费页样本」。" },
    { lane: "sample", title: "六条跨场景代表路线", caption: preset.shape.flat ? "先以不同交付做并列体验，再用条件核对。" : "结合专业与入门机会，比较真实任务。" },
  ] as const;
  return <section className={ui.section} id="d2">
    <SectionHeading number="02" title="分层职业地图与深度解剖" detail="来自职业档案事实 · 筛选只改变可见范围" />
    <div className={ui.finalFilters}><label>国内专业大类 <select aria-label="国内专业大类" value={category} onChange={event => setCategory(event.target.value)}>
      <option value="">全部专业大类</option>{categories.map(item => <option key={item}>{item}</option>)}</select></label>
      <label>入行门槛 <select aria-label="入行门槛" value={tier} onChange={event => setTier(event.target.value)}>
        <option value="">全部门槛</option><option value="broad_mainstream">宽口径主流</option><option value="specialized_track">专业特定门槛</option></select></label>
      <span role="status">{visible.length} 个方向</span></div>
    <div className={ui.trackList}>{groups.map(group => {
      const jobs = visible.filter(job => job.lane === group.lane);
      return jobs.length ? <section key={group.lane} className={ui.trackGroup} data-lane={group.lane}>
        <div className={ui.trackTitle}><h3>{group.title}</h3><p>{group.caption}</p></div>
        <div className={ui.jobList}>{jobs.map(job => <JobCard key={job.slug} job={job} preset={preset} plans={plans} onSelect={onSelect} initialOpen={job.slug === preset.directions[0]?.slug} />)}</div>
      </section> : null;
    })}</div>
    {!visible.length && <p className={ui.empty}>这个组合暂无方向，请放宽筛选。</p>}
  </section>;
}
