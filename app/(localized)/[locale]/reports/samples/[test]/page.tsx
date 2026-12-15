import type { ReactNode } from "react";
import { localA4Label, localCoreA4Href } from "@/lib/result-export/localCoreA4Samples";
import { IqResultShell } from "@/components/result/iq/IqResultShell";
import { buildIqMixed52Example } from "@/lib/iq/resultPreviewSamples";
import { EQResultPage } from "@/components/result/eq/EQResultPage";
import { notFound } from "next/navigation";
import { MainstreamSampleReport } from "@/components/commerce/MainstreamSampleReport";
import { loadFixedSample, loadFixedMbtiSampleContent } from "@/lib/reports/fixedSamples";
import { LocalizedJungSample } from "@/components/result/jung/JungReportPreview";
import { loadTraditionalReportText, projectTraditionalResultDisplay } from "@/lib/tests/traditionalAssessmentDisplay";
import { findDiscPreviewProfile } from "@/components/result/disc/discPreviewProfiles";
import { DiscResultDesignPreview } from "@/components/result/disc/DiscResultDesignPreview";
import { Career94PublicSample, career94SampleMetadata } from "@/components/tests/Career94PublicSample";

import { EnneagramPublicSample } from "@/components/tests/flagship/EnneagramPublicSample";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; test: string }> }) {
 const { locale, test } = await params;
 if (test === "career94") {
  return career94SampleMetadata(locale === "en" || locale === "zh-TW" ? locale : "zh");
 }
 if (locale === "en" && test === "enneagram") return { title: "Enneagram Sample Report (105 Questions)", description: "Compare all nine motivation scores and explore Types 5, 1 and 9 in a seven-chapter sample report.", robots: { index: false, follow: false } };
 if (locale === "zh-TW" && test === "enneagram") return { title: "九型人格測驗報告範例（105 題）", description: "透過七章報告範例，對照九種動機的分數，探索第五型、第一型與第九型在生活中的差異。", robots: { index: false, follow: false } };
 if (locale === "zh" && test === "enneagram") return { title: "九型人格测试报告样张（105 题）", description: "用一份固定样张对照九项动机分数，阅读五号、一号与九号候选的证据、反例和行动建议。", robots: { index: false, follow: false } };
 return { robots: { index: false, follow: false } };
}
export default async function Sample({params,searchParams}:{params:Promise<{locale:string,test:string}>,searchParams?:Promise<{lang?:string,result?:string,sample?:string,focus?:string,version?:string}>}) {
 const {locale,test}=await params;if(test === "cognitive"){
   const { SamplePage }=await import("@/components/cognitive/Sample");
   return <SamplePage locale={locale==="zh-TW"||locale==="en"?locale:"zh"}/>;
 }const query=await searchParams;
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
 if (test === "archetypes" && (display === "en" || display === "zh-TW")) {
   const copy = display === "en"
     ? (await import("@/components/result/jung/assets/publicSample.en.json")).default
     : (await import("@/components/result/jung/assets/publicSample.zh-TW.json")).default;
   // The local PDF renderer takes Traditional Chinese via its language parameter.
   const samplePdf = display === "zh-TW" ? localCoreA4Href("zh", test, { ...query, lang: display }) : pdfHref;
   return wrap(<LocalizedJungSample locale={display} copy={copy} pdfHref={samplePdf} />, true);
 }
 if (test === "enneagram") {
   const translate = display === "zh-TW" ? await loadTraditionalReportText() : undefined;
   return wrap(<EnneagramPublicSample locale={display} translate={translate} />);
 }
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
  return wrap(<>
    {display !== "en" && <p className="mx-auto max-w-6xl px-4 py-3 text-sm">
      {display === "zh-TW" ? "舊版 24 題報告範例" : "旧版 24 题报告示例"} · {" "}
      <a className="underline" href={`/${display}/reports/samples/disc?version=2`}>
        {display === "zh-TW" ? "查看現行 60 題範例" : "查看现行 60 题示例"}
      </a>
    </p>}
    <DiscResultDesignPreview key={profile.id} profileId={profile.id} counts={profile.scores} locale={display} mode={process.env.NODE_ENV === "development" ? "preview" : "sample"} pdfHref={pdfHref} />
  </>, true);
 }
 const displayData = await projectTraditionalResultDisplay(data, display);
 return wrap(<MainstreamSampleReport mbtiContent={test === "mbti" ? await loadFixedMbtiSampleContent(display) : null}
   data={displayData} locale={display} />);
}
