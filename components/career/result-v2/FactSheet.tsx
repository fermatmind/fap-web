import { InterestCheck, type Response } from "./Evidence";
import { InterestBars } from "./InterestBars";
import { band, conditions, contextKeys, contextLabel, contextNames, displayScore, styles, type ConditionId, type DeepReportData } from "./model";
import { SectionHeading } from "./ReportControls";
import { useSessionField } from "./session";
import ui from "./result.module.css";

export function FactSheet({ preset }: { preset: DeepReportData }) {
  const { answers } = preset;
  const [answer, choose] = useSessionField<Response | "">("interest-check", "");
  const [note, writeNote] = useSessionField("interest-note", "");
  const [locked, lock] = useSessionField<ConditionId[]>("conditions", []);
  const [expectations, setExpectations] = useSessionField("expectations", "");
  const values = [...conditions].sort((a, b) => (answers.value[b.id] ?? -1) - (answers.value[a.id] ?? -1));
  return <section className={ui.section} id="d1">
    <SectionHeading number="01" title="你的 94 题立体工作画像" detail="基于本次自评 · 用真实任务进一步校正" />
    <p className={ui.crossDiagnosis}>{preset.diagnosis}</p>
    <div className={`${ui.two} ${ui.factGrid}`} data-fact-grid>
      <article className={ui.card}><h3>活动兴趣 <small>42 题</small></h3><InterestBars interest={answers.interest} />
        <InterestCheck value={answer || undefined} choose={choose} note={note} writeNote={writeNote} /></article>
      <article className={ui.card}><h3>日常工作方式双极谱 <small>20 题</small></h3>
        <p className={ui.subtle}>费马呈现规则 · ≤35 偏左，35–65 之间有弹性，≥65 偏右。两端都可以成为有效的工作方式。</p>
        {styles.map(axis => {
          const score = answers.style[axis.id];
          return <div className={ui.finalAxis} key={axis.id} data-style-axis={axis.id} data-band={score == null ? "missing" : band(score)}>
            <b>{axis.name}</b>{score == null ? <p className={ui.subtle}>有效作答不足 · 未计分</p> : <div className={ui.axis}>
              <div className={ui.spectrumTrack}><strong style={{ left: `${Math.min(96, Math.max(4, score))}%` }}>{displayScore(score)}</strong></div>
              <div><span>{axis.low}</span><span>{axis.high}</span></div></div>}
          </div>;
        })}
      </article>
      <article className={ui.card}><h3>工作条件优先级 <small>24 题</small></h3>
        <p className={ui.subtle}>费马把 ≥75 标为高重视。点选最多两项带入对账单，选第三项会换掉最早的一项。</p>
        {values.map(({ id, name }) => <div key={id} className={ui.conditionPick}>
          <button aria-pressed={locked.includes(id)} type="button" className={ui.chip} onClick={() => lock(list => list.includes(id) ? list.filter(key => key !== id) : [...list, id].slice(-2))}>{name}</button>
          <span className={ui.track} aria-hidden="true"><i style={{ width: `${answers.value[id] ?? 0}%` }} /></span>
          <strong>{answers.value[id] == null ? "未计分" : displayScore(answers.value[id])}</strong></div>)}
        {values.filter(({ id }) => (answers.value[id] ?? -1) >= 75).length >= 5 && <p className={ui.callout}>好几项都重要。先选缺了就会改变决定的两项，其余等拿到实际信息再权衡。</p>}
        <div className={ui.linkRow} role="group" aria-label="重新核对期待来源">
          {["这是我眼下的自身刚需", "其中混入了家人或同辈期待"].map(option => <button type="button" className={ui.chip} key={option} aria-pressed={expectations === option} onClick={() => setExpectations(option)}>{option}</button>)}
        </div>
        {expectations && <p role="status" className={ui.subtle}>{expectations.startsWith("其中") ? "问自己：没有人评价这次决定时，我依然愿意为哪一项付出时间或成本？" : "把刚需写成一个可以向雇主验证的具体问题。"}</p>}
      </article>
      <article className={ui.card}><h3>当前处境与硬底线 <small>8 题 · 自述</small></h3>
        <dl className={ui.context}>{contextKeys.map(key => <div key={key}><dt>{contextNames[key]}</dt><dd>{contextLabel(key, answers.context[key])}{(key === "night_shifts" || key === "travel") && answers.context[key] === "cannot" ? " · 硬底线" : ""}</dd></div>)}</dl>
      </article>
    </div>
  </section>;
}
