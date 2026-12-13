import { samples } from "@/components/disc60/samples";
import type { DiscBlock } from "@/content/tests/flagship/schema";
import type { DisplayLocale } from "@/lib/i18n/locales";
import s from "./disc-dimensions.module.css";

const names = { D: "Dominance", I: "Influence", S: "Steadiness", C: "Conscientiousness" };
const profiles = [
  ["tied-d-i", "D", "I"],
  ["tied-s-c", "S", "C"],
] as const;

export function DiscDimensions({ block, locale }: {
  block: Extract<DiscBlock, { type: "discDimensions" }>;
  locale: DisplayLocale;
}) {
  const [sample, higher, lower, expand, collapse] = locale === "en"
    ? ["Sample", "Higher", "Lower", "Expand", "Close"]
    : locale === "zh-TW" ? ["模擬答卷", "較高", "較低", "展開", "收合"]
    : ["模拟答卷", "较高", "较低", "展开", "收起"];
  return <div className={s.guide}>
    <div className={s.grid} data-dimension-guide="">
      {block.items.map(({ axis, name, href, question, text, prompt }) =>
        <article key={axis}>
          <h3><span>{axis}</span><a href={href}>{name} ↗</a>{locale !== "en" && <small lang="en">{names[axis]}</small>}</h3>
          <strong>{question}</strong>
          <p>{text}</p>
          <footer>{prompt}</footer>
        </article>
      )}
      {profiles.map(([id, a, b], i) => {
        const { question, text, prompt } = block.examples[i];
        const scores = samples[id].scores_100;
        return <article key={id} data-example={id}>
          <h3><span aria-hidden="true">↳</span>{a} / {b}<small>{sample}</small></h3>
          <strong>{question}</strong>
          <p><b>{a} {scores[a].toFixed(1)} · {b} {scores[b].toFixed(1)}</b> {text}</p>
          <footer>{prompt}</footer>
        </article>;
      })}
    </div>
    <details className={s.details}>
      <summary><span>{block.summary}<small>{block.hint}</small></span>
        <span className={s.expand}>{expand} ⌄</span><span className={s.collapse}>{collapse} ⌃</span>
      </summary>
      <p>{block.description}</p>
      {block.contexts.map(({ title, pairs }) => <section key={title}>
        <h3>{title}</h3>
        <div className={s.contrasts}>
          {pairs.map(([high, low], index) => {
            const { axis, name } = block.items[index];
            return <article key={axis}>
              <h4>{axis} · {name}</h4>
              <p><b>{higher}</b>{high}</p>
              <p><b>{lower}</b>{low}</p>
            </article>;
          })}
        </div>
      </section>)}
    </details>
    <p className={s.legacy}>{block.legacy}</p>
  </div>;
}
