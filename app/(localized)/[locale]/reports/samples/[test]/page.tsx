import type { ReactNode } from "react";
import { localA4Label, localCoreA4Href } from "@/lib/result-export/localCoreA4Samples";
import { IqResultShell } from "@/components/result/iq/IqResultShell";
import { buildIqMixed52Example, buildIqResultExample } from "@/lib/iq/resultPreviewSamples";
import { EQResultPage } from "@/components/result/eq/EQResultPage";
import { notFound } from "next/navigation";
import { MainstreamSampleReport } from "@/components/commerce/MainstreamSampleReport";
import { loadFixedSample, loadFixedMbtiSampleContent } from "@/lib/reports/fixedSamples";
import { projectTraditionalResultDisplay } from "@/lib/tests/traditionalAssessmentDisplay";
import { findDiscPreviewProfile } from "@/components/result/disc/discPreviewProfiles";
import { DiscResultDesignPreview } from "@/components/result/disc/DiscResultDesignPreview";
export const metadata={robots:{index:false,follow:false}};
export default async function Sample({params,searchParams}:{params:Promise<{locale:string,test:string}>,searchParams?:Promise<{lang?:string,result?:string,sample?:string,focus?:string}>}) {
 const {locale,test}=await params;if(test === "cognitive")notFound();const query=await searchParams;
 const display=locale==="zh-TW" || query?.lang==="zh-TW"?"zh-TW":locale==="en"?"en":"zh";
 const pdfHref = localCoreA4Href(locale, test, query);
 const wrap = (report: ReactNode, integratedControl = false) => pdfHref ? <>
   {!integratedControl && <div className="mx-auto flex max-w-6xl justify-end px-4 pt-4">
     <a href={pdfHref} download className="rounded-lg border border-current px-4 py-2 text-sm font-semibold">{localA4Label(display)}</a>
   </div>}
   <div data-local-a4-report>{report}</div>
 </> : report;
 if (test === "big5" && pdfHref && display === "zh") {
  const { LocalBigFiveSample } = await import("./LocalBigFiveSample");
  return wrap(<LocalBigFiveSample focus={query?.focus} />);
 }
 if (test === "iq52") {
  const label = display === "en" ? "52-question IQ test · Sample results"
    : display === "zh-TW" ? "52 題智商測驗 · 結果範例" : "52 题智商测试 · 结果样张";
  return <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
    <h1 className="text-lg font-semibold">{label}</h1>
    <IqResultShell locale={display === "en" ? "en" : "zh"} displayLocale={display}
      reportData={buildIqMixed52Example()} resultData={null} accessView={null} />
  </main>;
 }
 if (test === "iq30" && query?.sample === "middle") {
  const label = display === "en" ? "IQ 30-question report example · Sample data"
    : display === "zh-TW" ? "IQ 30 題結果示例 · 模擬資料" : "IQ 30 题结果示例 · 模拟数据";
  return wrap(<main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
   <h1 className="text-lg font-semibold">{label}</h1>
   <IqResultShell locale={display === "en" ? "en" : "zh"} displayLocale={display}
    reportData={buildIqResultExample("middle")} resultData={null} accessView={null} />
  </main>);
 }
 if (test === "eq" && pdfHref) {
  const { loadEqRedesignPreview } = await import("@/lib/eq/loadRedesignPreview");
  const { EQResultRedesign } = await import("@/components/result/eq/preview/EQResultRedesign");
  const { candidate } = await loadEqRedesignPreview();
  return wrap(<EQResultRedesign candidate={candidate} locale={display === "zh" ? "zh-CN" : display} preview={false} sample />);
 }
 if(test === "eq") {
  const { loadEqResultSample } = await import("@/lib/eq/loadResultSample");
  return wrap(<EQResultPage page={await loadEqResultSample()} locale={display} sample/>);
 }
 if (test === "career94" && display === "zh") {
  const { Career94FreeReport } = await import("../../../career/assessment/Career94FreeReport");
  return <main><Career94FreeReport locale="zh" sample /></main>;
 }
 const data=await loadFixedSample(test,locale==="en"?"en":"zh");if(!data)notFound();
 if (test === "disc") {
  const profile = findDiscPreviewProfile(query?.result ?? "single-d");
  if (!profile) notFound();
  return wrap(<DiscResultDesignPreview key={profile.id} profileId={profile.id} counts={profile.scores} locale={display} mode={process.env.NODE_ENV === "development" ? "preview" : "sample"} pdfHref={pdfHref} />, true);
 }
 return wrap(<MainstreamSampleReport mbtiContent={test === "mbti" ? await loadFixedMbtiSampleContent(display) : null} data={await projectTraditionalResultDisplay(data,display)} locale={display}/>);
}
