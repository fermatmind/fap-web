"use client";

import { reportChrome, type Career94ReportLocale } from "@/content/career94/report-copy";
import { useState } from "react";
import { Check, Clipboard, Printer } from "lucide-react";
import ui from "./result.module.css";

export function SectionHeading({ title, detail, number }: { title: string; detail?: string; number: string }) {
  return <div className={ui.sectionHeading}><span className={ui.sectionNumber} aria-hidden="true">{number}</span><div><h2>{title}</h2>{detail && <p>{detail}</p>}</div></div>;
}

export function CopyButton({ text, children, locale = "zh" }: { text: string; children: string; locale?: Career94ReportLocale }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  return <div className={ui.copy}><button className={ui.secondary} type="button" onClick={async () => {
    try { await navigator.clipboard.writeText(text); setState("copied"); }
    catch { setState("failed"); }
  }}>{state === "copied" ? <Check size={16} /> : <Clipboard size={16} />}{children}</button><span role="status">{state === "copied" ? reportChrome[locale].copied : state === "failed" ? reportChrome[locale].copyFailed : ""}</span></div>;
}

export function PrintButton({ locale = "zh", pdfHref }: { locale?: Career94ReportLocale; pdfHref?: string } = {}) {
  if (pdfHref) return <a className={ui.secondary} href={pdfHref} download><Printer size={16} />{locale === "en" ? "Download PDF" : locale === "zh-TW" ? "下載 PDF" : "下载 PDF"}</a>;
  return <button className={ui.secondary} type="button" onClick={() => window.print()}><Printer size={16} />{reportChrome[locale].print}</button>;
}
