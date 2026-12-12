import type { ReactNode } from "react";
import { localA4Label, localCoreA4Href } from "@/lib/result-export/localCoreA4Samples";
import { IqResultShell } from "@/components/result/iq/IqResultShell";
import { buildIqMixed52Example } from "@/lib/iq/resultPreviewSamples";
import { EQResultPage } from "@/components/result/eq/EQResultPage";
import { notFound } from "next/navigation";
import { MainstreamSampleReport } from "@/components/commerce/MainstreamSampleReport";
import { loadFixedSample, loadFixedMbtiSampleContent } from "@/lib/reports/fixedSamples";
import { JungReportView } from "@/components/result/jung/JungReportView";
import { loadTraditionalAssessmentText, projectTraditionalResultDisplay } from "@/lib/tests/traditionalAssessmentDisplay";
import { findDiscPreviewProfile } from "@/components/result/disc/discPreviewProfiles";
import { DiscResultDesignPreview } from "@/components/result/disc/DiscResultDesignPreview";
import { Career94PublicSample, career94SampleMetadata } from "@/components/tests/Career94PublicSample";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; test: string }> }) {
 const { locale, test } = await params;
 if (test === "career94") {
  return career94SampleMetadata(locale === "en" || locale === "zh-TW" ? locale : "zh");
 }
 return { robots: { index: false, follow: false } };
}
export default async function Sample({params,searchParams}:{params:Promise<{locale:string,test:string}>,searchParams?:Promise<{lang?:string,result?:string,sample?:string,focus?:string,version?:string}>}) {
 const {locale,test}=await params;if(test === "cognitive")notFound();const query=await searchParams;
 const display=locale==="zh-TW" || query?.lang==="zh-TW"?"zh-TW":locale==="en"?"en":"zh";
 if(test==="disc" && query?.version==="2") {
   const {samples}=await import("@/components/disc60/samples");
   const {DiscReport}=await import("@/components/disc60/DiscReport");
   const profile=findDiscPreviewProfile(query.result ?? "tied-d-i");
   if(!profile) notFound();
   return <main><DiscReport mode="sample" locale={display} payload={samples[profile.id]}/></main>;
 }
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
  return wrap(<main><IqResultShell sample samplePdfHref={pdfHref ?? undefined}
    locale={display === "en" ? "en" : "zh"} displayLocale={display}
    reportData={buildIqMixed52Example()} resultData={null} accessView={null} /></main>, true);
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
 if (test === "career94") {
  return <Career94PublicSample locale={locale === "en" || locale === "zh-TW" ? locale : "zh"} />;
 }
 const data=await loadFixedSample(test,locale==="en"?"en":"zh");if(!data)notFound();
 if (test === "disc") {
  const profile = findDiscPreviewProfile(query?.result ?? "single-d");
  if (!profile) notFound();
  return wrap(<DiscResultDesignPreview key={profile.id} profileId={profile.id} counts={profile.scores} locale={display} mode={process.env.NODE_ENV === "development" ? "preview" : "sample"} pdfHref={pdfHref} />, true);
 }
 const displayData = await projectTraditionalResultDisplay(data, display);
 const jungSample = locale === "zh-TW" && test === "archetypes" ? (
   <JungReportView scale="JUNG_ARCHETYPES" locale="zh" displayLocale="zh-TW"
     payload={displayData.report?.jung} translate={await loadTraditionalAssessmentText()} />
 ) : undefined;
 return wrap(<MainstreamSampleReport mbtiContent={test === "mbti" ? await loadFixedMbtiSampleContent(display) : null}
   data={displayData} locale={display} jungSample={jungSample} />);
}
