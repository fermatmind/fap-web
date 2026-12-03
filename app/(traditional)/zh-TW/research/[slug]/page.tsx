import { notFound } from "next/navigation";
import { MonthlyResearchArticle } from "@/components/research/MonthlyResearchArticle";
import { getMonthlyResearchReport, isMonthlyResearchReport, monthlyResearchMetadata } from "@/lib/research/monthlyReport";

export const dynamic = "force-dynamic";

type RouteProps = { params: Promise<{ slug: string }> };

async function load(params: RouteProps["params"]) {
  if (!isMonthlyResearchReport((await params).slug)) notFound();
  const report = await getMonthlyResearchReport("zh-TW");
  if (!report?.bodyMd) notFound();
  return report;
}

export async function generateMetadata({ params }: RouteProps) {
  return monthlyResearchMetadata(await load(params));
}

export default async function TraditionalResearchReportPage({ params }: RouteProps) {
  return <MonthlyResearchArticle report={await load(params)} />;
}
