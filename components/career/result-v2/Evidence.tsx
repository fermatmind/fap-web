import Link from "next/link";
import ui from "./result.module.css";

export function Support({ links = true }: { links?: boolean }) {
  return <div className={ui.support}><h3>可以找谁一起核对？</h3>
    <p>这是在线自助职业探索规划工具。专业生涯咨询与临床评估需要由合格人员提供。持续困惑时，可以带着你最想核实的一件事寻求真人支持。</p>
    <ul className={ui.simpleList}>
      <li>在校或应届：联系校园生涯中心，或约本专业学长聊一次实际任务。</li>
      <li>正在求职或在职：联系当地公共就业服务，或询问目标方向的从业者。</li>
      <li>需要系统梳理：向合格生涯咨询师咨询，先了解其资历、服务范围与隐私规则。</li>
    </ul>
    {links && <div className={ui.linkRow}><Link prefetch={false} target="_blank" rel="noopener noreferrer" href="/zh/career/compare">C1 两岗对比</Link><Link prefetch={false} target="_blank" rel="noopener noreferrer" href="/zh/career/interest-worksheet">C2 职业探索工作表</Link><Link prefetch={false} target="_blank" rel="noopener noreferrer" href="/zh/career">1,046 份职业档案</Link></div>}
  </div>;
}

export type Response = "yes" | "no" | "unknown";
const options = [["yes", "✓ 确实像我"], ["no", "✕ 有反例"], ["unknown", "? 没做过"]] as const;
const feedback = { yes: "保留这条线索，用做过的任务继续核实。", no: "以真实经历为准，把这条留作待复核。", unknown: "可以先做一次短任务，再看感受。" };

export function InterestCheck({ value, choose, note, writeNote }: {
  value?: Response; choose: (value: Response) => void; note?: string; writeNote?: (value: string) => void;
}) {
  return <div className={ui.stack} data-interest-check>
    <div className={ui.linkRow} role="group" aria-label="用经历核实核心兴趣">{options.map(([key, label]) =>
      <button className={ui.chip} type="button" aria-pressed={value === key} key={key} onClick={() => choose(key)}>{label}</button>)}</div>
    {value && <p role="status" className={ui.taskNote}>{feedback[value]}</p>}
    {writeNote && (value === "yes" || value === "no") && <label className={ui.field}>记一件支持或推翻它的小事（可选）
      <input value={note ?? ""} onChange={event => writeNote(event.target.value)} maxLength={180} /></label>}
  </div>;
}
