"use client";

import { useEffect, useEffectEvent, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import type { ContentLocale } from "@/lib/i18n/locales";

const exposureMs = 5500;

export type MemoryCopy=Record<"answer"|"hidden"|"memorize"|"intro"|"show"|"seconds",string>;

export function IqMemoryOptions({ onBegin, native, stimulus, exposed, onExpose, locale, children }: {
  stimulus: string;
  exposed: boolean;
  onExpose?: () => void;
  locale: ContentLocale;
  native?: MemoryCopy;
  onBegin?:()=>boolean;
  children: ReactNode;
}) {
  const [stage, setStage] = useState(exposed ? "answer" : "ready");
  const [secondsLeft, setSecondsLeft] = useState(Math.ceil(exposureMs / 1000));
  const finishExposure = useEffectEvent(() => {
    onExpose?.();
    setStage("answer");
  });
  const text = (zh: string, tw: string, en: string) => locale === "en" ? en : locale === "zh-TW" ? tw : zh;
  useEffect(() => {
    if (stage !== "show") return;
    const deadline = Date.now() + exposureMs;
    const countdown = window.setInterval(() => {
      setSecondsLeft(Math.max(1, Math.ceil((deadline - Date.now()) / 1000)));
    }, 250);
    const hide = window.setTimeout(() => finishExposure(), exposureMs);
    return () => {
      window.clearInterval(countdown);
      window.clearTimeout(hide);
    };
  }, [stage]);

  const phaseLabel = "m-0 text-sm font-semibold text-[var(--fm-text)]";
  if (stage === "answer") return <div className="space-y-4">
    <div className="space-y-1" role="status">
      <p className={phaseLabel}>{native?.answer ?? text("第 2 步 · 根据记忆作答", "第 2 步 · 根據記憶作答", "Step 2 · Answer from memory")}</p>
      <p className="m-0 text-sm leading-6 text-[var(--fm-text-muted)]">
        {native?.hidden ?? text("序列已隐藏。请选择符合题意的一项。", "序列已隱藏。請選擇符合題意的一項。", "The sequence is hidden. Choose the option that answers the question.")}
      </p>
    </div>
    {children}
  </div>;

  return <div className="flex min-h-44 flex-col items-center justify-center gap-3 rounded-xl border border-[var(--fm-border)] bg-[var(--fm-surface-muted)] p-4 text-center sm:p-6">
    <p className={phaseLabel}>{native?.memorize ?? text("第 1 步 · 记住序列", "第 1 步 · 記住序列", "Step 1 · Memorize the sequence")}</p>
    {stage === "ready" ? <>
      <p className="m-0 max-w-md text-sm leading-6 text-[var(--fm-text-muted)]">
        {native?.intro ?? text("准备好后，点击下方按钮。序列会短暂显示一次，随后出现选项。", "準備好後，點選下方按鈕。序列會短暫顯示一次，接著出現選項。", "When you’re ready, select the button below. You’ll see the sequence once, then the answer choices will appear.")}
      </p>
      <Button type="button" onClick={() => { if (!onBegin || onBegin()) setStage("show"); }}>
        {native?.show ?? text("显示序列", "顯示序列", "Show sequence")}
      </Button>
    </> : <>
      <p className="m-0 whitespace-pre-wrap text-2xl font-semibold leading-tight text-[var(--fm-text)] tabular-nums min-[390px]:text-3xl sm:text-4xl" role="status">{stimulus}</p>
      <p className="m-0 text-sm tabular-nums text-[var(--fm-text-muted)]" aria-hidden="true">
        {native?.seconds.replace("{seconds}",String(secondsLeft)) ?? text(`剩余 ${secondsLeft} 秒`, `剩餘 ${secondsLeft} 秒`, `${secondsLeft}s remaining`)}
      </p>
    </>}
  </div>;
}
