import { discPreviewLocales } from "../result/disc/discPreviewLocale";
import type { DiscPreviewId } from "../result/disc/discPreviewProfiles";
import type { DisplayLocale } from "@/lib/i18n/locales";

// Shared editorial allowlist. Do not render the old titles, introductions,
// score readings or paragraphs that rely on exact v1 counts.
export function readings(locale: DisplayLocale, id: DiscPreviewId) {
  const p = discPreviewLocales[locale].profiles[id];
  const titles = {
    zh: ["行为画像", "可以发挥的优势", "容易忽略的地方", "一起工作时", "日常相处", "一次小练习"],
    "zh-TW": ["行為輪廓", "可以發揮的優勢", "容易忽略的地方", "一起工作時", "日常相處", "試做一次"],
    en: ["In practice", "Strengths to draw on", "Watch for", "Working together", "Relationships", "An experiment"],
  }[locale];
  const cards = (rows: readonly {title:string; body:string}[]) => rows.map(r => r.title+" — "+r.body);
  const four = id === "tied-d-i-s-c";
  const e = p.experiment;
  return [
    [locale==="zh-TW" && id==="single-d" ? p.portrait[1].replace("請大傢俱體回應","請大家具體回應") : p.portrait[1], p.portrait[3]],
    cards(four ? p.strengths.slice(0,4) : p.strengths),
    cards(p.edges.slice(four ? 1 : 0)),
    four ? [p.work[1]] : id === "tied-d-i-s" ? [p.work[0]] : [...p.work],
    four ? [p.relationships[1]] : [...p.relationships],
    [e.title,e.body,e.phrase,e.review],
  ].map((paragraphs,i)=>({title:titles[i], paragraphs}));
}
