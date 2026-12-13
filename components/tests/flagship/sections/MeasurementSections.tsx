import type { EvidenceTimeline, MeasurementHierarchy } from "@/content/tests/flagship/editorial";
import { ArchitectureIcon } from "./EditorialSvg";
import styles from "./measurement-sections.module.css";

/**
 * 02 定义章（旗舰落地页 Skill → chapters.md「02 定义章的编排与选图」）。
 * 定义先说明任务和参照。历史起点交代需求，第二段解释方法的变化，再用带出处的节点定位证据。
 * 对照图紧接旧方法的局限，让读者看到比较对象如何改变。术语配问题，图后给单位和可核示例。
 * 易混的量尺条件放在例子后，最后说明测量边界和本站适用范围，再进入结果解读。
 * IQ 专页用两组独立示例，不能暗示换算。其他测评依各自的数据关系选图，不强制时间轴或正态分布。
 */
export function EvidenceTimelineFigure({ data }: { data: EvidenceTimeline }) {
  const comparison = data.reading?.comparison;
  return <>
    <div className={styles.context}>
      <h3>{data.question}</h3>
      <p>{data.context[0]}</p>
      <p>{data.context[1]}{data.reading && <a href={data.reading.historyLink.href}>{data.reading.historyLink.label}</a>}</p>
    </div>
    <figure className={styles.history} data-evidence-timeline="">
      <span className={styles.hint}>{data.scrollHint}</span>
      <div className={styles.viewport} tabIndex={0} role="region" aria-label={data.caption}>
        <ol>
          {data.nodes.map(({year, title, text, source}) => <li key={year}>
            <div>
              {comparison ? <a data-milestone="" href={source.href} title={title}>
                <strong>{year}</strong>
                <b>{source.label}</b>
                <span>{text}</span>
              </a> : <>
              <strong>{year}</strong>
              <h4>{title}</h4>
              <p>{text}</p>
              <a href={source.href}>{source.label}</a></>}
            </div>
          </li>)}
        </ol>
      </div>
      <figcaption>{data.caption}</figcaption>
    </figure>
    {data.reading && <div className={styles.context}>
      <h3>{data.reading.interpretation.title}</h3>
      <p>{data.reading.interpretation.text}</p>
    </div>}
    {comparison ? <figure data-reading-comparison="">
      <div>
        <article>
          <small>{comparison.labels[0]}</small>
          <h3>{data.measures.title}</h3>
          <div data-example="">{comparison.example}</div>
          <p>{data.measures.text}</p>
        </article>
        <span aria-hidden="true">→</span>
        <article>
          <small>{comparison.labels[1]}</small>
          <h3>{data.limits.title}</h3>
          <div data-ruler="">
            <b>{comparison.point.label} · {comparison.unit} {comparison.peer != null && comparison.peer+(comparison.peerJoiner ?? " 与 ")}{comparison.point.value}</b>
            <div>{comparison.peer != null && <i style={{left:comparison.peer+"%",top:"-7px"}} />}<i style={{left:comparison.point.value + "%",top:comparison.peer != null?"calc(100% + 7px)":undefined}} /></div>
            <span>0</span><span>50</span><span>100</span>
          </div>
          <p>{data.limits.text}</p>
        </article>
      </div>
      <figcaption>{comparison.caption}</figcaption>
    </figure> : <div className={styles.pair}>
      {[data.measures, data.limits].map(card => <article key={card.title}>
        <h3>{card.title}</h3><p>{card.text}</p>
      </article>)}
    </div>}
    {data.reading ? <>
      <aside>
        <h4>{data.design.title}</h4>
        <p>{data.design.text} <a href={data.scoring.href}>{data.scoring.label}</a></p>
      </aside>
      <div className={styles.context}>
        <h3>{data.reading.takeaway.title}</h3>
        <p>{data.reading.takeaway.text} <a href={data.reading.glossary.href}>{data.reading.glossary.label}</a></p>
      </div>
    </> : <div className={styles.context}>
      <h3>{data.design.title}</h3>
      <p>{data.design.text} <a href={data.scoring.href}>{data.scoring.label}</a></p>
    </div>}
  </>;
}

const icons = ["profile", "spectrum", "target"] as const;

export function MeasurementHierarchyCards({ data }: { data: MeasurementHierarchy }) {
  return <div className={styles.pair} data-measurement-hierarchy="">
    <article>
      <h3>{data.structure}</h3>
      <ol className={styles.levels}>
        {data.levels.map((level, index) => <li key={level.title}>
          <ArchitectureIcon kind={icons[index]}/>
          <p><strong>{level.title}</strong><br/>{level.text}</p>
        </li>)}
      </ol>
    </article>
    <article>
      <h3>{data.scope}</h3>
      <p><strong>{data.framework.title}</strong><br/>{data.framework.text} <a href={data.framework.source.href}>{data.framework.source.label}</a></p>
      {[data.implementation, data.reference].map(item => <p key={item.title}><strong>{item.title}</strong><br/>{item.text}</p>)}
    </article>
  </div>;
}
