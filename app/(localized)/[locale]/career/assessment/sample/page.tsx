import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { canonicalUrl } from "@/lib/site";
import { Career94SyntheticReport } from "@/components/tests/Career94SyntheticReport";
import { Career94FreeReport } from "../Career94FreeReport";

const robots = { index: false, follow: true };
const samplePath = "/zh/reports/samples/career94";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return locale === "zh" ? {
    title: { absolute: "职业兴趣与工作方式报告样张｜费马测试" },
    description: "查看 Career94 的虚构 IRA 案例、六维兴趣分和并列、免费完整兴趣报告及可选深度报告示例。",
    alternates: { canonical: canonicalUrl(samplePath) },
    robots,
  } : { title: "Career interest report sample | FermatMind", robots };
}

export default async function Career94SamplePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "zh" && locale !== "en") notFound();
  if (locale === "en") return <main><Career94FreeReport locale={locale} sample /></main>;

  return Career94SyntheticReport();
}
