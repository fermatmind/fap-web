"use client";

import { useState } from "react";
import type { DiscExample, DiscFlagshipContent, Three } from "@/content/tests/flagship/schema";
import { ExampleChart } from "./DiscBlocks";
import s from "./flagship-visuals.module.css";

export function DiscPreview({ locale, preview, items }: Pick<DiscFlagshipContent, "locale" | "preview"> & { items: Three<DiscExample> }) {
  const [selected, select] = useState(1);
  return <div className={s.discSheet} data-disc-preview>
    <strong>{preview.title}</strong>
    <div role="group" aria-label={preview.title} className={s.discTabs}>
      {preview.tabs.map((label, i) => <button type="button" key={label}
        aria-pressed={selected === i} onClick={() => select(i)}>{label}</button>)}
    </div>
    <div aria-live="polite"><ExampleChart item={items[selected]} locale={locale} /></div>
  </div>;
}
