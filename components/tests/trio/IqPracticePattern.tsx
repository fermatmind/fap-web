"use client";

import { iqAnText, type IqAnLocale } from "@/lib/iq/landingAnPreview";
import { useState } from "react";
import styles from "./iq-an-landing.module.css";


function Dial({ turn }: { turn: number }) {
  return <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden>
    <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeOpacity=".28" strokeWidth="2" />
    <g transform={`rotate(${90 * turn} 24 24)`}>
      <path d="M24 8L32 28L24 24L16 28Z" fill="currentColor"/>
      <circle cx="24" cy="34" r="3" fill="currentColor"/>
    </g>
  </svg>;
}

export function IqPracticePattern({ locale }: { locale: IqAnLocale }) {
  const t = iqAnText(locale);
const directions = [t("上", "up", "上"), t("右", "right", "右"), t("下", "down", "下"), t("左", "left", "左")];

  const [answer, setAnswer] = useState<number>();
  return <div className={styles.practice}>
    <strong>{t("模拟题 · 下一格选哪个？", "Practice · What comes next?", "模擬題 · 下一格選哪個？")}</strong>
    <div role="img" aria-label={t("指针依次朝上、朝右、朝下，下一格待选", "The pointer faces up, right, then down. Choose the next direction.", "指針依序朝上、朝右、朝下，請選出下一個方向")}>
      {[0,1,2].map(turn => <Dial key={turn} turn={turn} />)}
      <b>?</b>
    </div>
    <div role="group" aria-label={t("选择下一格的指针方向", "Choose the next direction", "選擇下一格的指針方向")}>
      {[0,3,1].map(turn => <button key={turn} type="button" aria-label={t(`朝${directions[turn]}`, `Point ${directions[turn]}`, `朝${directions[turn]}`)}
        aria-pressed={answer === turn} onClick={() => setAnswer(turn)}><Dial turn={turn} /></button>)}
    </div>
    <small aria-live="polite">{answer === undefined ? t("点选一个方向试试，练习不计分。", "Choose a direction. Practice won’t affect your score.", "點選一個方向試試，練習不計分。") : answer === 3 ? t("答对了！每次顺时针转 90°，下一格朝左。", "Correct! Each step turns 90° clockwise. Next comes left.", "答對了！每次順時針轉 90°，下一格朝左。") : t("再试试。观察指针每次转了多少度。", "Try again. How far does the pointer turn at each step?", "再試試。看看指針每次轉了幾度。")}</small>
  </div>;
}
