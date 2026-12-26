"use client";

import { DISPLAY_LOCALES, type ContentLocale } from "@/lib/i18n/locales";
import { useRef, useState, type KeyboardEvent } from "react";
import styles from "./career94-landing.module.css";
import zh from "./career94-zh-landing.module.css";

import type { Career94HeroSample } from "@/content/tests/flagship/schema";

type HeroData = Omit<Career94HeroSample, "labels" | "locale"> & {
  locale: ContentLocale;
  labels: Omit<Career94HeroSample["labels"], "deep"> & { deep?: string };
};

function topCode(sample: Career94HeroSample["samples"][number]) {
  return sample.scores.slice(0, 3).map(([axis]) => axis).join("");
}

export function Career94Sample({ data, headingLevel = 2 }: { data: HeroData; headingLevel?: 2 | 3 }) {
  const { labels, samples, axisLabels } = data;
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
        <Heading id="career94-sample-title">{labels.title}</Heading>
      </div>
      <div className={styles.sampleTabs} role="tablist" aria-label={labels.switcher}>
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
                <span>{labels.interest}{sample.interest}</span>
                <span className={zh.codeBadges} aria-label={`${labels.code} ${code}`}>
                  {sample.scores.slice(0, 3).map(([axis]) => <span className={styles.badge} data-code={axis} key={axis}>{axis}</span>)}
                </span>
                <span className={zh.fiction}>{labels.fiction}</span>
              </p>
              <section className={zh.sampleFree} aria-labelledby={`career94-free-${code}`}>
                <h3 id={`career94-free-${code}`}>{labels.free}</h3>
                <p className={zh.sampleLabel}>{labels.candidates}</p>
                <ul className={zh.sampleCandidates}>
                  {sample.candidates.map(([name, task]) => <li key={name}><b>{name}</b><span>{task}</span></li>)}
                </ul>
                <p className={zh.sampleLabel}>{labels.top}</p>
                <ul className={zh.scoreList} aria-label={`${labels.top}${data.locale.startsWith("zh") ? "，" : ","} 0–100`}>
                  {sample.scores.slice(0, 3).map(([axis, score]) => <li data-code={axis} key={axis}>
                    <span className={styles.badge}>{axis}</span><span>{axisLabels[axis][0]}</span>
                    <span className={styles.track} aria-hidden><span style={{ width: `${score}%` }} /></span><b>{score}</b>
                  </li>)}
                </ul>
                <p className={zh.remainingScores}>
                  {labels.remaining}{sample.scores.slice(3).map(([axis, score]) => `${axisLabels[axis][1]} ${axis} ${score}`).join(" · ")}
                </p>
              </section>
              {DISPLAY_LOCALES.some(locale => locale === data.locale) && labels.deep && <section className={zh.sampleDeep} aria-labelledby={`career94-deep-${code}`}>
                <div className={zh.sampleDeepHead}>
                  <h3 id={`career94-deep-${code}`}>{labels.deep}</h3>
                  <p>{labels.filter}</p>
                </div>
                <dl>
                  <div><dt>{labels.style}</dt><dd>{sample.style.map(label => <span key={label}>{label}</span>)}</dd></div>
                  <div><dt>{labels.conditions}</dt><dd>{sample.conditions.map(label => <span key={label}>{label}</span>)}</dd></div>
                </dl>
              </section>}
            </>}
          </div>
        );
      })}
    </section>
  );
}
