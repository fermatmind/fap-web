"use client";

import { useEffect, useState, type ComponentProps } from "react";
import { useResultCopyLoader } from "@/components/result/TaiwanResultMessages";
import { JungReportView } from "@/components/result/jung/JungReportView";

/** Private results only. Public archetype pages and samples keep their own readers. */
export function TaiwanArchetypeResult({ payload, pdfAction }: Pick<ComponentProps<typeof JungReportView>, "payload" | "pdfAction">) {
  const load = useResultCopyLoader();
  const [copy, setCopy] = useState<((text: string) => string) | "failed" | null>(null);
  useEffect(() => {
    let active = true;
    void load().then(
      translate => { if (active) setCopy(() => translate); },
      () => { if (active) setCopy("failed"); },
    );
    return () => { active = false; };
  }, [load]);
  if (copy === "failed") return <button type="button" onClick={() => window.location.reload()}>重新載入繁體報告</button>;
  if (!copy) return <p role="status">正在載入繁體報告…</p>;
  return <JungReportView scale="JUNG_ARCHETYPES" locale="zh" displayLocale="zh-TW" payload={payload} pdfAction={pdfAction} translate={copy} />;
}
