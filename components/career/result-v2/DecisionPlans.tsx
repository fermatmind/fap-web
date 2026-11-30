import Link from "next/link";
import { CareerLink, fitFor } from "./JobEvidence";
import { conditions, hardLimits, interests, previewPath, type ConditionId, type DeepReportData, type Direction } from "./model";
import { SectionHeading } from "./ReportControls";
import { useSessionField } from "./session";
import type { Plans, PlanSlot } from "./WorkExplorer";
import ui from "./result.module.css";

type Check = { status: "pending" | "yes" | "conflict"; note: string; removed?: boolean };
export const checkDefaults: Record<string, Check> = {};
const blank = { status: "pending", note: "" } as const;
export function conflictFor(job: Direction | undefined, checks: Record<string, Check>, active: readonly { key: string }[]) {
  return Boolean(job && active.some(({ key }) => {
    const entry = checks[`${job.slug}:${key}`];
    return entry?.status === "conflict" && entry.note.trim();
  }));
}
export function DecisionPlans({ preset, plans, onSelect, onRemove }: { preset: DeepReportData; plans: Plans; onSelect: (slot: PlanSlot, slug: string) => void; onRemove: (slot: PlanSlot) => void }) {
  const [priorities] = useSessionField<ConditionId[]>("conditions", []);
  const [checks, change] = useSessionField("job-checks", checkDefaults);
  const [fields, setFields] = useSessionField("realities", ["", "", ""]);
  const active = [...priorities.map(id => ({ key: id, label: conditions.find(item => item.id === id)!.name })), ...hardLimits(preset.answers.context)];
  const slots = (["a", "b"] as const).map(slot => ({ slot, job: preset.directions.find(job => job.slug === plans[slot]) }));
  const none = preset.track === "G" ? "现职调优，保留收入" : preset.track === "S" ? "稳住课业，保留探索" : "先留守，保留转型窗口";
  const fieldsLabels = preset.track === "T" ? ["补学周期", "过渡月薪底线", "每周可用小时"] : ["调整时间窗", preset.track === "G" ? "调薪底线" : "期望起薪", "每周准备小时"];
  const removed = (slug: string) => active.some(({ key }) => checks[`${slug}:${key}`]?.removed);
  const changeCheck = (field: string, values: Partial<Check>) => change(current => ({ ...current, [field]: { ...(current[field] ?? blank), ...values } }));
  const canCompare = slots.every(({ job }) => job && !removed(job.slug)) && plans.a !== plans.b;
  return <section className={ui.section} id="d3">
    <SectionHeading number="03" title="主备与留守对账单" detail="先保留两项可验证方案。落笔前，可以继续用原安排积累证据。" />
    {priorities.length === 0 && <p className={ui.subtle}><a className={ui.inlineLink} href="#d1">可回到步骤 01 点选 2 项看重条件带入核对 ↑</a></p>}
    <div className={ui.budget}><b>现实约束 · 可选</b>{fieldsLabels.map((label, i) => <label className={ui.field} key={label}>{label}
      <input value={fields[i]} maxLength={60} onChange={event => setFields(current => current.map((item, index) => index === i ? event.target.value : item))} /></label>)}</div>
    <table className={ui.balance}><thead><tr><th scope="col">决策问题</th>{slots.map(({ slot }) => <th scope="col" key={slot}>Plan {slot.toUpperCase()} · {slot === "a" ? "主试" : "备选"}
      <select aria-label={`选择 Plan ${slot.toUpperCase()}`} value={plans[slot]} onChange={event => onSelect(slot, event.target.value)}>
        <option value="">暂未选择</option>{preset.directions.filter(job => job.slug === plans[slot] || !removed(job.slug)).map(job => <option key={job.slug} value={job.slug}>{job.name}</option>)}
      </select></th>)}<th scope="col">Plan C · {none}</th></tr></thead>
      <tbody>
        <tr><th scope="row">核心交付与小样</th>{slots.map(({ slot, job }) => <td key={slot}>{job ? <><b>{job.tasks[0]}</b><p>小样 · {job.trial.title}</p></> : "从职业地图选一项。"}</td>)}<td>保留原安排，每周找一次低成本试做。</td></tr>
        <tr><th scope="row">兴趣与生活补偿</th>{slots.map(({ slot, job }) => {
          const gap = job && fitFor(preset.interest, job).gap;
          return <td key={slot}>{gap ? `较少兑现「${interests[gap.code][1]}」时，可以先从业余项目补足，观察是否还想把它变成主业。` : "做过小样后，再决定要把哪类兴趣留在业余。"}</td>;
        })}<td>给愿意做的活动留一个小时间段，观察持续性。</td></tr>
        <tr><th scope="row">入行门槛</th>{slots.map(({ slot, job }) => <td key={slot}>{job ? <>{job.categories.join("、")}<p>{job.preparation?.gate === "advanced" ? "可能需要对口专业、证照或更长训练，先核对实际准入。" : "证照、训练和作品要求待向目标雇主核实。"}</p><CareerLink job={job} /></> : "选岗后查看专业参照。"}</td>)}<td>先核对能否在当前安排中试到相近任务。</td></tr>
        <tr data-priority-active={active.length > 0}><th scope="row">锁定条件与实况</th>{slots.map(({ slot, job }) => <td key={slot}>
          {job && <div className={ui.findings}>{job.workConditions.map(item => <p key={item.text} className={ui.subtle}>待查 · {item.text}</p>)}
            {active.map(({ key, label }) => {
              const field = `${job.slug}:${key}`;
              const check = checks[field] ?? blank;
              return <div className={ui.verifyField} data-conflict={check.status === "conflict"} key={key}>
                <strong>{label}</strong><div className={ui.markGroup} role="group" aria-label={`${job.name} · ${label}`}>
                  {([["pending", "待查"], ["yes", "符合"], ["conflict", "实锤冲突"]] as const).map(([value, title]) =>
                    <button type="button" className={ui.chip} aria-pressed={check.status === value} key={value} onClick={() => changeCheck(field, { status: value, removed: false })}>{title}</button>)}
                </div>{check.status === "conflict" && <><label className={ui.field}>依据（例如招聘公告或访谈答复）
                  <input value={check.note} maxLength={180} onChange={event => changeCheck(field, { note: event.target.value, removed: false })} /></label>
                  {check.removed ? <button type="button" className={ui.chip} onClick={() => changeCheck(field, { removed: false })}>恢复到对比</button> :
                    <button type="button" className={ui.chip} disabled={!check.note.trim()} onClick={() => { changeCheck(field, { removed: true }); onRemove(slot); }}>按已核实冲突移出</button>}
                </>}
              </div>;
            })}</div>}
          {job && removed(job.slug) && <p role="status" className={ui.conflict}>此方向已暂停使用，可恢复继续核对。</p>}</td>)}
          <td>{active.length ? active.map(item => item.label).join("、") + "先作为留守时的检查项。" : "先选要守住的条件，其他缺失项保持待查。"}</td></tr>
        <tr><th scope="row">继续或切换</th>{slots.map(({ slot, job }) => <td key={slot}>{conflictFor(job, checks, active) ? "已有核实冲突，先暂停并比较备选。" : "确认核心条件可接受，且愿意重复核心交付，再继续投入。"}</td>)}<td>两案都有冲突、证据不足或暂时无空余时，先维持安排。</td></tr>
      </tbody></table>
      {preset.directions.some(job => removed(job.slug) && job.slug !== plans.a && job.slug !== plans.b) && <aside className={ui.stack} aria-label="已移出的方向">
        {preset.directions.filter(job => removed(job.slug) && job.slug !== plans.a && job.slug !== plans.b).map(job => <div key={job.slug} className={ui.linkRow}>
          <span>{job.name} · 已按核实冲突移出</span><button type="button" className={ui.chip} onClick={() => change(current =>
            Object.fromEntries(Object.entries(current).map(([field, check]) => [field, field.startsWith(`${job.slug}:`) ? { ...check, removed: false } : check]))
          )}>恢复 {job.name}</button></div>)}
      </aside>}
      <div className={ui.linkRow}>{canCompare ? <Link className={ui.inlineLink} prefetch={false} target="_blank" rel="noopener noreferrer" href={`${previewPath}/compare?${new URLSearchParams({ c1: plans.a, c2: plans.b })}`}>在新窗口打开 C1 两岗深度对比 ↗</Link> : <p className={ui.subtle}>两个有效方向都选好后，可打开 C1。</p>}</div>
  </section>;
}
