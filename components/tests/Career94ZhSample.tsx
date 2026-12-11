"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import styles from "./career94-landing.module.css";
import zh from "./career94-zh-landing.module.css";

import { axisLabels, samples } from "@/content/tests/flagship/career94/zh-sample-presets";

function topCode(sample: (typeof samples)[number]) {
  return sample.scores.slice(0, 3).map(([axis]) => axis).join("");
}

export function Career94ZhSample({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 3 ? "h3" : "h2";
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % samples.length; break;
      case "ArrowLeft": next = (index + samples.length - 1) % samples.length; break;
      case "Home": next = 0; break;
      case "End": next = samples.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  }

  return (
    <section className={`${styles.sample} ${zh.sample}`} aria-labelledby="career94-sample-title">
      <div className={styles.sampleHeader}>
        <Heading id="career94-sample-title">结果样例</Heading>
      </div>
      <div className={styles.sampleTabs} role="tablist" aria-label="切换虚构结果样例">
        {samples.map((preset, index) => {
          const code = topCode(preset);
          return (
            <button key={code} id={`career94-tab-${code}`} ref={element => { buttons.current[index] = element; }}
              type="button" role="tab" aria-selected={active === index} aria-controls={`career94-panel-${code}`}
              tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => handleKey(event, index)}>
              {preset.label}
            </button>
          );
        })}
      </div>
      {samples.map((sample, index) => {
        const code = topCode(sample);
        return (
          <div key={code} id={`career94-panel-${code}`} role="tabpanel" aria-labelledby={`career94-tab-${code}`} tabIndex={0} hidden={index !== active}>
            {index === active && <>
              <p className={zh.sampleCode}>
                <b>{sample.label}</b>
                <span>兴趣底色：{sample.interest}</span>
                <span className={zh.codeBadges} aria-label={`三字代码 ${code}`}>
                  {sample.scores.slice(0, 3).map(([axis]) => <span className={styles.badge} data-code={axis} key={axis}>{axis}</span>)}
                </span>
                <span className={zh.fiction}>虚构示例</span>
              </p>
              <section className={zh.sampleFree} aria-labelledby={`career94-free-${code}`}>
                <h3 id={`career94-free-${code}`}>免费基础可见</h3>
                <p className={zh.sampleLabel}>初步候选方向</p>
                <ul className={zh.sampleCandidates}>
                  {sample.candidates.map(([name, task]) => <li key={name}><b>{name}</b><span>{task}</span></li>)}
                </ul>
                <p className={zh.sampleLabel}>核心活动兴趣 Top 3</p>
                <ul className={zh.scoreList} aria-label="核心活动兴趣 Top 3，0–100">
                  {sample.scores.slice(0, 3).map(([axis, score]) => <li data-code={axis} key={axis}>
                    <span className={styles.badge}>{axis}</span><span>{axisLabels[axis][0]}</span>
                    <span className={styles.track} aria-hidden><span style={{ width: `${score}%` }} /></span><b>{score}</b>
                  </li>)}
                </ul>
                <p className={zh.remainingScores}>
                  其余三维：{sample.scores.slice(3).map(([axis, score]) => `${axisLabels[axis][1]} ${axis} ${score}`).join(" · ")}
                </p>
              </section>
              <section className={zh.sampleDeep} aria-labelledby={`career94-deep-${code}`}>
                <div className={zh.sampleDeepHead}>
                  <h3 id={`career94-deep-${code}`}>深度报告展开（可选）</h3>
                  <p>候选按活动兴趣筛选</p>
                </div>
                <dl>
                  <div><dt>工作方式偏好</dt><dd>{sample.style.map(label => <span key={label}>{label}</span>)}</dd></div>
                  <div><dt>必核条件与底线</dt><dd>{sample.conditions.map(label => <span key={label}>{label}</span>)}</dd></div>
                </dl>
              </section>
            </>}
          </div>
        );
      })}
    </section>
  );
}
