import { notFound } from "next/navigation";
import { JungReport } from "@/components/result/jung/JungReportPreview";
import { localCoreA4Href } from "@/lib/result-export/localCoreA4Samples";
import { jungSampleScores } from "@/components/result/jung/jungReportAssets";

export const metadata = {
  title: "荣格十二原型示例报告 | 费马测试",
  robots: { index: false, follow: false },
};

export default async function JungSamplePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "zh") notFound();
  const pdfHref = localCoreA4Href(locale, "archetypes", undefined);
  const report = <JungReport mode="sample" scores={jungSampleScores} referenceId="sage" pdfHref={pdfHref} />;
  return pdfHref ? <div data-local-a4-report>{report}</div> : report;
}
