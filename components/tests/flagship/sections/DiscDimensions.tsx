import { DiscProfiles } from "../../master/DiscProfiles";
import matrix from "../../master/dimensions.module.css";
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
  return <div className={s.guide} data-disc-guide>
      <DiscProfiles locale={locale} names={block.items.map(item=>item.name)} scores={profiles.map(([id])=>samples[id].scores_100)}/>
      <p className={s.legacy}>{block.legacy}</p>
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
          <h3><span aria-hidden="true">↳</span>{a} / {b}<small>{sample}{locale!=="en" ? (i===0?"甲":"乙") : (i===0?" A":" B")}</small></h3>
          <strong>{question}</strong>
          <p><b>{a} {scores[a].toFixed(1)} · {b} {scores[b].toFixed(1)}</b> {text}</p>
          <footer>{prompt}</footer>
        </article>;
      })}
    </div>
    {locale==="zh" && <div className={matrix.discRead}>
      <h3>两份答卷的前两项都相差 5 分，处理方式一样吗？</h3>
      <p><strong>相同的分差只说明前两项靠得一样近。</strong>甲常用的两种做法是定方向、邀人参与，乙更常做的是支持接班人、核实细节。读<a href="#disc-examples">四维报告</a>时，先看是哪两项接近，再想想自己在实际分工里做了什么。</p>
      <p>假如两个人都说「我来处理」，不妨追问一句「你打算先联系谁，接下来要确认什么？」同样是主动接手，甲可能需要别人帮忙复核名单，乙则可能需要有人尽早定下方案。也可以对照<a href="#questionnaire-reading-scope">组合判读规则</a>看另外两项离最高分有多远。</p>
    </div>}
    {locale==="zh-TW" && <div className={matrix.discRead}>
      <h3>兩份答卷的前兩項都差 5 分，做事方式也一樣嗎？</h3>
      <p><strong>分差一樣，只能看出前兩項同樣接近。</strong>甲習慣先定方向，再邀請大家參與。乙比較常協助代班的夥伴，一起核對細節。讀<a href="#disc-examples">四向度報告</a>時，先看是哪兩項接近，再回想自己上次怎麼分工。</p>
      <p>如果兩個人都說「我來處理」，可以接著問「你打算先聯絡誰？接下來要確認什麼？」甲可能需要有人幫忙核對名單，乙則希望有人早點決定方案。再對照<a href="#questionnaire-reading-scope">組合判讀方式</a>，看看另外兩項和最高分差多少。</p>
    </div>}
    {locale==="en" && <div className={matrix.discRead}>
      <h3>Both pairs are five points apart. Would they handle the problem the same way?</h3>
      <p><strong>The gap tells you how close the two scores are.</strong> A tends to set a direction and invite suggestions. B tends to help the next person take over and check the details. When you read a <a href="#disc-examples">four-score DISC report</a>, notice which two behaviors scored highest. Think about the last time you divided up a task.</p>
      <p>If both volunteers say “I’ll handle it,” ask who they’ll contact first and what they’ll check next. A might need someone to double-check the list. B might want someone to settle the date. See <a href="#questionnaire-reading-scope">how to read a combination</a> to check how far the other two scores fall below the highest one.</p>
    </div>}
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

  </div>;
}
