import { useState } from "react";
import { conflictFor, checkDefaults } from "./DecisionPlans";
import { interviewQuestions } from "./engine";
import { hardLimits, type ConditionId, type DeepReportData, type Direction } from "./model";
import { CopyButton, SectionHeading } from "./ReportControls";
import { useSessionField } from "./session";
import ui from "./result.module.css";

const tabs = ["过来人约聊", "面试与 JD 五问", "改写项目经历"] as const;
const greeting = { S: "你好，想请教一位同专业近届毕业生", G: "你好，想请教同领域的前辈", T: "你好，想请教一位从相近背景转型的前辈" };
const interviewTargets = {
  S: "找经历相近的学长、实习导师或同专业的近届毕业生。",
  G: "找同一领域、在不同分工里工作的同事或 IC 专家。",
  T: "找从相近背景完成转型的从业者，先核对双方经历是否可比较。",
};

export function TrialStep({ preset, job, alternate }: { preset: DeepReportData; job?: Direction; alternate?: Direction }) {
  const [tab, setTab] = useState(0);
  const [record, changeRecord] = useSessionField<Record<string, { friction: string; willingness: string }>>("trial-record", {});
  const [priorities] = useSessionField<ConditionId[]>("conditions", []);
  const [checks] = useSessionField("job-checks", checkDefaults);
  const [friction, willingness] = [record[job?.slug ?? ""]?.friction ?? "", record[job?.slug ?? ""]?.willingness ?? ""];
  const active = [...priorities.map(key => ({ key })), ...hardLimits(preset.answers.context)];
  const blocked = conflictFor(job, checks, active);
  const canTryAlternate = alternate && !conflictFor(alternate, checks, active);
  const recommendation = !job ? "先选一个主试方向；当前先留守 C。" : blocked || (friction === "task" && willingness === "no")
    ? canTryAlternate ? "暂缓 A，切到 B 做一次同等成本的小样。" : "先守住 C，等有可验证的备选再继续。"
    : friction && willingness ? willingness === "yes" ? "继续 A：再找一份真实岗位材料，验证是否能持续做。"
    : "先守住 C：少量核实后再追加准备成本。" : "两次点击区分工具问题与任务意愿，帮你决定下一步。";
  function mark(key: "friction" | "willingness", value: string) {
    if (job) changeRecord(current => ({ ...current, [job.slug]: { friction, willingness, [key]: value } }));
  }
  const messages = [
    `${greeting[preset.track]}。我正在核实${job?.name ?? "一个方向"}的日常工作。`,
    "如果方便，可以约 15 分钟聊一次最近真实交付吗？我想问交付物、常见卡点和新人负责的部分。",
    "不方便也完全没关系。我会先看公开资料，不需要提供任何内部信息。",
  ];
  const questions = interviewQuestions(priorities, preset.answers.context, job);
  const rewrite = "在[真实项目与约束]中，我负责[实际执行动作]，用[可查看的产物或证据]证明[实际结果]。把缺少证据的描述留空。";
  return <section className={ui.section} id="d4">
    <SectionHeading number="04" title="未来七天最小验证行动包" detail="先做小样收证据，再投入报名、培训或换岗的成本。" />
    <div className={ui.two}>
      <article className={ui.card}><p className={ui.micro}>来自职业档案任务</p><h3>{job?.trial.title ?? "选定 Plan A 后生成专属小样"}</h3>
        {job && <><p>{job.trial.instruction}</p><ol className={ui.ordered}><li>15 分钟找 3 份本地近期 JD，圈出反复出现的一项交付。</li>
          <li>45 分钟做一个可复查的小样，标记卡住的步骤。</li><li>15 分钟向相近起点的过来人核实，能否把它作为尝试入口。</li></ol><p className={ui.subtle}>{job.trial.reflection}</p></>}
      </article>
      <article className={ui.card}><p className={ui.micro}>基于你的试做记录</p><h3>10 秒给这次试做做个复盘</h3>
        <strong>卡在哪？</strong><div className={ui.linkRow} role="group" aria-label="卡住点属性">{[["tools", "工具还不熟"], ["task", "任务本身烦躁"], ["none", "基本顺手"]].map(([key, title]) =>
          <button type="button" className={ui.chip} disabled={!job} aria-pressed={friction === key} key={key} onClick={() => mark("friction", key)}>{title}</button>)}</div>
        <strong>如果每周做三天，还愿意做吗？</strong><div className={ui.linkRow} role="group" aria-label="每周三天谋生意愿">{[["yes", "愿意"], ["unsure", "还不确定"], ["no", "不愿意"]].map(([key, title]) =>
          <button type="button" className={ui.chip} disabled={!job} aria-pressed={willingness === key} key={key} onClick={() => mark("willingness", key)}>{title}</button>)}</div>
        <p role="status" className={ui.taskNote}>{recommendation}</p>
      </article>
    </div>
    <div className={`${ui.card} ${ui.toolBox}`}><h3>一键复制话术库</h3>
      <div className={ui.switch} role="tablist" aria-label="话术库">{tabs.map((title, index) => <button type="button" id={`tool-tab-${index}`} aria-controls="trial-panel" role="tab" key={title}
        aria-selected={tab === index} tabIndex={tab === index ? 0 : -1} onClick={() => setTab(index)} onKeyDown={event => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            const next = (index + (event.key === "ArrowRight" ? 1 : 2)) % 3;
            setTab(next);
            document.getElementById(`tool-tab-${next}`)?.focus();
          }
        }}>{title}</button>)}</div>
      <div id="trial-panel" role="tabpanel" aria-labelledby={`tool-tab-${tab}`} className={ui.toolPanel}>
        {tab === 0 && <><p><b>{interviewTargets[preset.track]}</b> 先核对城市、入行年份和起点是否可比。</p>{messages.map(message => <p key={message}>{message}</p>)}</>}
        {tab === 1 && <ol className={ui.askList} data-jd-questions>{questions.map(question => <li key={question}>{question}</li>)}</ol>}
        {tab === 2 && <p>{rewrite}</p>}
        <CopyButton key={tab} text={tab === 0 ? messages.join("\n") : tab === 1 ? questions.map((item, index) => `${index + 1}. ${item}`).join("\n") : rewrite}>{`复制${tabs[tab]}`}</CopyButton>
      </div>
    </div>
  </section>;
}
