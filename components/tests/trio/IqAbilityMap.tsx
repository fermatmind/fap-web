"use client";

import { iqAnText, type IqAnLocale } from "@/lib/iq/landingAnPreview";
import { useState } from "react";
import styles from "./iq-an-landing.module.css";


export function IqAbilityMap({ locale }: { locale: IqAnLocale }) {
  const t = iqAnText(locale);
const paths = [
  { code: "Gf", broad: t("流体推理", "Fluid reasoning", "流體推理"), narrow: t("归纳推理", "Induction", "歸納推理"), task: t("找规律", "Find the rule", "找規律"), example: locale === "en" ? "2, 5, 9, 14, ?" : "2　5　9　14　？", explanation: t("相邻两项依次增加 3、4、5。沿用这个规律，下一步加 6，得到 20。关键在于从几个例子中归纳出规则。", "The gaps grow by one from 3 to 4 to 5. Following that pattern, add 6 to 14 to get 20. You’ve inferred a rule from examples.", "相鄰兩項依次增加 3、4、5。沿用這個規律，下一步加 6，得到 20。關鍵在於從幾個例子中歸納出規則。") },
  { code: "Gv", broad: t("视觉加工", "Visual processing", "視覺處理"), narrow: t("空间想象", "Visualization", "空間想像"), task: t("转图形", "Rotate a shape", "轉圖形"), example: t("↗　顺时针 90°　↘", "↗  90° clockwise  ↘", "↗　順時針 90°　↘"), explanation: t("想象把指向右上方的箭头顺时针转动四分之一圈，箭头就指向右下方。这里需要在脑中改变图形的朝向。", "Imagine turning an arrow pointing up and right a quarter turn clockwise. It now points down and right. You’ve changed its orientation in your mind.", "想像把指向右上方的箭頭順時針轉動四分之一圈，箭頭就指向右下方。這裡需要在腦中改變圖形的朝向。") },
  { code: "Gc", broad: t("理解与知识", "Knowledge", "理解與知識"), narrow: t("词汇知识", "Vocabulary", "詞彙知識"), task: t("辨词义", "Compare words", "辨詞義"), example: t("简明　≈　简洁明了", "Concise ≈ brief and clear", "簡明　≈　簡潔明瞭"), explanation: t("“简明”和“简短”都可以形容文字少，但“简明”还强调说得清楚。辨认这层差别，需要调用积累的词义知识。", "Both “short” and “concise” can mean few words, but “concise” also suggests clarity. Distinguishing them draws on accumulated word knowledge.", "“簡明”和“簡短”都可以形容文字少，但“簡明”還強調說得清楚。辨認這層差別，需要呼叫積累的詞義知識。") },
] as const;

  const [active, setActive] = useState(0);
  const item = paths[active];
  return (
    <figure className={styles.abilityMap} aria-labelledby="chc-title">
      <figcaption id="chc-title"><strong>{t("CHC 智力结构示意图", "CHC model of intelligence", "CHC 智力結構示意圖")}</strong><span>{t("选择下方分支，查看任务示例", "Choose a branch for an example", "選擇下方分支，查看任務範例")}</span></figcaption>
      <div className={styles.generalFactor}><b>{t("一般因素 g", "General factor g", "一般因素 g")}</b><span>{t("不同认知测验成绩中的共同成分", "What cognitive test scores have in common", "不同認知測驗成績中的共同成分")}</span></div>
      <div className={styles.branches} role="group" aria-label={t("三种广域能力示例", "Three examples of broad abilities", "三種廣域能力範例")}>
        {paths.map((path, index) => (
          <button type="button" key={path.code} aria-pressed={index === active} aria-controls="chc-example" onClick={() => setActive(index)}>
            <b>{path.code}</b><strong>{path.broad}</strong><span>{path.narrow}</span>
          </button>
        ))}
      </div>
      <div id="chc-example" aria-live="polite" aria-atomic="true">
        <div><strong>{item.task}</strong><b>{item.example}</b></div>
        <p>{item.explanation}</p>
      </div>
      <p>{t("从上到下依次为一般因素、广域能力和窄能力。图中只列三条分支，示例仅用来说明思考过程，不计入测试。", "Read down from the general factor to broad and narrow abilities. These three examples illustrate mental processes and are unscored.", "從上到下依次為一般因素、廣域能力和窄能力。圖中只列三條分支，範例僅用來說明思考過程，不計入測驗。")}</p>
    </figure>
  );
}
