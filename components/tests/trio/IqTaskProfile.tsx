"use client";

import { iqAnText, type IqAnLocale } from "@/lib/iq/landingAnPreview";
import { useState } from "react";
import type { IqPerformanceDimension } from "@/lib/iq/presentation";
import styles from "./iq-an-landing.module.css";


export function IqTaskProfile({ locale, rows }: { locale: IqAnLocale; rows: IqPerformanceDimension[] }) {
  const t = iqAnText(locale);
const tasks = {
  VSPR: [t("图形规律", "Visual patterns", "圖形規律"), t("找出图形之间的变化", "Spot changes between images", "找出圖形之間的變化"), t("先只看数量，再看方向和位置。你发现的规律能同时解释每一行吗？", "Check quantity, then direction and position. Does the rule explain every row?", "先只看數量，再看方向和位置。你發現的規律能同時解釋每一行嗎？")],
  VSI: [t("视觉空间", "Spatial reasoning", "視覺空間"), t("在脑中转动图形", "Rotate shapes mentally", "在腦中轉動圖形"), t("选一个角做标记，想象它旋转后的位置。再检查旁边的图案是否也跟着移动。", "Mark one corner and picture where it moves. Check that neighboring details move with it.", "選一個角做標記，想像它旋轉後的位置。再檢查旁邊的圖案是否也跟著移動。")],
  NPR: [t("数字规律", "Number series", "數字規律"), t("推断数列的下一项", "Predict the next number", "推斷數列的下一項"), t("先写出相邻两项的差。如果变化忽大忽小，试着把奇数位和偶数位分开看。", "Write down consecutive differences. If they alternate, separate odd and even positions.", "先寫出相鄰兩項的差。如果變化忽大忽小，試著把奇數位和偶數位分開看。")],
  LGR: [t("逻辑推理", "Logic", "邏輯推理"), t("从给定条件推出结论", "Draw conclusions from the conditions", "從給定條件推出結論"), t("把“如果成立”和“一定成立”分开。能否找出一个符合所有条件、却不符合结论的例子？", "Distinguish what could be true from what must be true. Can you satisfy every condition while disproving the conclusion?", "把“如果成立”和“一定成立”分開。能否找出一個符合所有條件、卻不符合結論的例子？")],
  VRB: [t("语言推理", "Verbal reasoning", "語文推理"), t("辨认词语之间的关系", "Identify word relationships", "辨認詞語之間的關係"), t("先用一句话说清两个词的关系，再把另一组词放进同一句话里，看关系是否保持一致。", "Describe the relationship in one sentence. Substitute the second pair to see whether it still holds.", "先用一句話說清兩個詞的關係，再把另一組詞放進同一句話裡，看關係是否保持一致。")],
  WMR: [t("工作记忆", "Working memory", "工作記憶"), t("短暂记住并处理信息", "Hold and process information", "短暫記住並處理資訊"), t("回想自己是在材料消失时就忘了细节，还是在重排顺序时才漏掉一项。", "Did a detail vanish when the prompt disappeared, or did you lose it while reordering the items?", "回想自己是在材料消失時就忘了細節，還是在重排順序時才漏掉一項。")],
  PLN: [t("规划", "Planning", "規劃"), t("安排步骤，满足多个条件", "Plan steps under constraints", "安排步驟，滿足多個條件"), t("从目标倒推最后一步需要什么条件，再检查前面的选择有没有让这一步变得不可行。", "Work back from the final step. Did an earlier choice rule out something you needed?", "從目標倒推最後一步需要什麼條件，再檢查前面的選擇有沒有讓這一步變得不可行。")],
  ATN: [t("注意力", "Attention", "注意力"), t("在相似信息中找出差别", "Spot differences in similar details", "在相似資訊中找出差別"), t("尝试固定从左到右逐项核对。只有 3 道题，单次漏看就会明显影响这一组的正确率。", "Scan in a consistent direction. With just three questions, one missed detail changes accuracy considerably.", "嘗試固定從左到右逐項核對。只有 3 道題，單次漏看就會明顯影響這一組的答對率。")],
} as const;

  const [selected, setSelected] = useState<IqPerformanceDimension["code"]>("VSI");
  const [name, action, tip] = tasks[selected];
  return <figure className={styles.taskProfile} aria-labelledby="iq-profile-title">
    <figcaption id="iq-profile-title">{t("八类题型表现", "Results by task type", "八類題型表現")}<span>{t("公开报告样张", "Public sample report", "公開報告範例")}</span></figcaption>
    <p>{t("选择一行，查看这类题考什么、怎么练。", "Choose a row to explore the task and a practice tip.", "點選題型，看看這類題目測什麼、可以怎麼練習。")}</p>
    <div className={styles.taskHead} aria-hidden="true"><span>{t("题型", "Task", "題型")}</span><span>{t("答对 / 总题数", "Correct / total", "答對 / 總題數")}</span><span>{t("正确率", "Accuracy", "答對率")}</span></div>
    <div role="group" aria-label={t("选择题型", "Choose a task", "選擇題型")}>
      {rows.map(({code, correct, total, percentCorrect}) => {
        if (correct === null || !total || percentCorrect === null) return null;
        const rate = Number(percentCorrect.toFixed(1)) + "%";
        return <button type="button" key={code} aria-pressed={selected === code}
          aria-controls="iq-task-tip" aria-label={t(`${tasks[code][0]}，${total} 题答对 ${correct} 题，正确率 ${rate}`, `${tasks[code][0]}, ${correct} of ${total} correct, accuracy ${rate}`, `${tasks[code][0]}，${total} 題答對 ${correct} 題，答對率 ${rate}`)}
          onClick={() => setSelected(code)}>
          <span>{tasks[code][0]}</span><span>{correct}/{total}</span>
          <i aria-hidden="true"><i style={{width: rate}} /></i><b>{rate}</b>
        </button>;
      })}
    </div>
    <div id="iq-task-tip" aria-live="polite" aria-atomic="true">
      <strong>{name} · {action}</strong>
      <p>{tip}</p>
    </div>
  </figure>;
}
