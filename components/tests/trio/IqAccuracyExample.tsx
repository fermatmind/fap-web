"use client";

import { iqAnText, type IqAnLocale } from "@/lib/iq/landingAnPreview";
import { useState } from "react";
import styles from "./iq-an-landing.module.css";

type ExampleRow = { name: string; correct: number; total: number };

export function IqAccuracyExample({ locale, rows }: { locale: IqAnLocale; rows: ExampleRow[] }) {
  const t = iqAnText(locale);
  const [extra, setExtra] = useState("");
  return <figure className={styles.itemImpact} aria-label={t("各题型多答对一道题，正确率如何变化", "How one more correct answer changes accuracy", "各題型多答對一道題，答對率如何變化")}>
    <div role="group" aria-label={t("切换作答示例", "Choose a response pattern", "切換作答範例")}>
      <button type="button" aria-pressed={!extra} onClick={() => setExtra("")}>{t("原始样张", "Original", "原始範例")}</button>
      {rows.map(({name}) => <button type="button" key={name} aria-label={t(`${name}多答对一道题`, `One more correct answer in ${name}`, `${name}多答對一題`)}
        aria-pressed={extra === name} onClick={() => setExtra(name)}>{name === t("图形规律", "Visual patterns", "圖形規律") ? t("图形", "Patterns", "圖形") : t("记忆", "Memory", "記憶")} +1</button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">
      {rows.map(({ name, correct, total }) => {
        const count = correct + Number(extra === name);
        return <div key={name}>
          <span>{name} · {count}/{total}</span>
          <strong>{Number((100 * count / total).toFixed(1))}%</strong>
          <div aria-hidden="true">{Array.from({length:total}, (_, index) =>
            <i key={index} data-fill={index < correct ? "correct" : index < count ? "added" : "empty"} />)}</div>
        </div>;
      })}
    </div>
    <figcaption>{extra ? t("斜纹格表示假设多答对的一题。这里只比较正确率，不重新估算 IQ。", "Stripes mark one extra correct answer. Only accuracy changes here. IQ is not recalculated.", "斜紋格表示假設多答對的一題。這裡只比較答對率，不重新估算 IQ。") : t("每格代表一道题，蓝色为答对的题。选择「图形 +1」或「记忆 +1」，看多答对一题的影响。", "Each square represents a question. Blue means correct. Try Patterns +1 or Memory +1 to see the effect.", "每格代表一道題，藍色為答對的題。選擇「圖形 +1」或「記憶 +1」，看多答對一題的影響。")}</figcaption>
  </figure>;
}
