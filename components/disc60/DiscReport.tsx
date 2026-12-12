import Image from "next/image";
import type { ReactNode } from "react";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { discPreviewProfiles, findDiscPreviewProfile } from "../result/disc/discPreviewProfiles";
import { discPreviewLocales } from "../result/disc/discPreviewLocale";
import { DiscBars, labels, axes } from "./DiscBars";
import { readings } from "./readings";
import { discModel } from "./model";

export function DiscReport({payload,locale,mode,pdfAction}:{payload:unknown;locale:DisplayLocale;mode:"free"|"full"|"sample";pdfAction?:ReactNode}) {
  const t=(zh:string,en:string,tw:string)=>locale==="en"?en:locale==="zh-TW"?tw:zh;
  const report=discModel.safeParse(payload).data;
  const profile=findDiscPreviewProfile(report?.profile_id);
  if(!report||!profile) return <p role="alert">{t("暂时无法读取报告，请刷新重试。","Report unavailable. Please reload.","目前無法讀取報告，請重新整理。")}</p>;
  const {scores_100:s,exact_leaders:top,interpretation_leaders:near,quality}=report;
  const low=quality.level==="low_information";
  const sorted=[...axes].sort((a,b)=>s[b]-s[a]);
  const difference = sorted.filter(k => !top.includes(k)).map(k => {
    const gap = (s[sorted[0]] - s[k]).toFixed(1);
    return t(`${k} 低 ${gap} 分`, `${k} is ${gap} points lower`, `${k} 低 ${gap} 分`);
  }).join(" · ");
  const heading=low?t("建议重新作答","Consider trying again","建議重新作答"):
    top.length===4?t("四项同分","All four scores are equal","四項同分"):
    near.length===4?t("四个方向差距较小","Four closely spaced scores","四個方向分數接近"):
    near.length===1?t("相对突出","Most prominent","相對突出"):
    near.length===top.length?t("同分最高","Joint highest","同分最高"):t("得分接近","Close scores","得分接近");
  const path="/"+locale+"/tests/explore/disc";
  return <article data-disc60-report={mode} data-profile={profile.id} className="mx-auto max-w-3xl space-y-7 bg-white p-4 leading-7 text-[#182e2a] sm:p-8">
    <header className="flex items-center justify-between gap-3 border-b border-[#d9e4d8] pb-5">
      <div><p className="text-sm font-semibold tracking-wide">DISC · 60 / {mode==="sample"?t("合成样张","Synthetic example","模擬範例"):mode==="free"?t("基础结果","Free results","基本結果"):t("深度报告","Full report","深入報告")}</p>
      <h1 className="my-3 text-2xl font-bold sm:text-4xl">{near.join(" / ")} · {heading}</h1>{pdfAction}</div>
      <Image src={profile.artwork} alt="" width={144} height={144} unoptimized className="w-1/4 max-w-36"/>
    </header>
    {quality.level!=="standard" && <aside role="status" className="rounded-xl bg-[#fff2d9] p-4">
      {low?t("回答高度重复，可用于区分行为的信息有限。请换个时间回想具体经历再答。","Repeated answers give little information. Try again with specific events in mind.","回答高度重複，可供辨別行為的資訊有限。請換個時間回想具體經驗再答。"):t("作答节奏或选项分布值得回顾。请对照最近的经历再看结果。","Check the pace or pattern of your answers against recent experiences.","請回顧作答速度或選項分布，並對照近期經驗。")}
      <a className="block py-2 underline" href={path+"/take"}>{t("重新作答","Retake","重新作答")}</a></aside>}
    <DiscBars locale={locale} scores={s}/>
    <div><strong>{t("最高方向","Highest","最高方向")} {top.join(" / ")}</strong>
      <p>{difference || t("四项分差为 0，建议结合具体情境阅读。","There is no gap between scores. Consider how your behavior varies by situation.","四項分數相同，建議搭配具體情境來看。")}</p>
      <p className="mt-3 text-sm">{t("每项独立计分，0–100 表示自报行为频率。距最高分不超过 6.25 分的方向一起阅读。分差按未舍入值计算。分数不代表人群排名或能力。","Each 0–100 score reflects self-reported frequency. Read directions within 6.25 points of the peak together. Gaps use unrounded values. Scores do not measure ability or population rank.","各項獨立計分，0–100 表示自陳行為頻率。與最高分相差 6.25 分以內的方向一起看。差距以未四捨五入的數值計算。分數不代表群體排名或能力。")}</p></div>
    {!low && <section className="space-y-3">
      {near.map(k=><p key={k}><b>{labels[locale][axes.indexOf(k)]} · </b>{discPreviewLocales[locale].directions[axes.indexOf(k)].body}</p>)}
      <p className="border-l-4 border-[#17553e] pl-4">{t("回想最近一次合作，写下你先做了什么，再问一位同伴当时还需要什么。","Recall your last collaboration. Write down your first move and ask a teammate what else was needed.","回想最近一次合作，寫下自己先做了什麼，再問一位夥伴當時還需要什麼。")}</p>
    </section>}
    {mode!=="free" && readings(locale,profile.id).map(row=><section key={row.title} className="space-y-4 border-t border-[#d9e4d8] pt-5">
      <h2 className="text-xl font-bold">{row.title}</h2>
      {row.paragraphs.map(p=><p key={p}>{p}</p>)}
    </section>)}
    <footer className="space-y-3 text-sm">
      <a href={path+"/results/"+profile.id} className="block underline">{t("查看对应行为指南（其中计次示例来自旧版 24 题）","Read the related guide (counts refer to the earlier 24-item form)","查看相關行為指南（次數範例來自舊版 24 題）")}</a>
      {mode==="sample" && <details className="border-t border-[#d9e4d8] pt-3">
        <summary className="cursor-pointer py-3 font-semibold">{t("浏览全部 15 种合成样张","Browse all 15 synthetic examples","查看全部 15 種模擬範例")}</summary>
        <nav className="grid grid-cols-2 gap-2 py-3 sm:grid-cols-3" aria-label={t("选择样张","Select an example","選擇範例")}>
          {discPreviewProfiles.map(example => <a key={example.id}
            aria-current={example.id===profile.id ? "page" : undefined}
            className="flex min-h-12 items-center justify-center rounded-lg border border-[#d9e4d8] px-2 aria-[current=page]:bg-[#173f35] aria-[current=page]:text-white"
            href={`/${locale}/reports/samples/disc?version=2&result=${example.id}`}>
            {example.leaders.join(" / ")}
          </a>)}
        </nav>
      </details>}
      {mode==="sample" && <a className="block py-2 underline" href={path+"/take"}>{t("开始免费测试","Start the free assessment","開始免費測驗")}</a>}
    </footer>
  </article>;
}
