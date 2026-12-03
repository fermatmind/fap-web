import { MonthlyResearchArchive } from "@/components/research/MonthlyResearchArchive";
import { resolveLocale } from "@/lib/i18n/getDict";
import { monthlyResearchArchiveMetadata } from "@/lib/research/monthlyReport";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return monthlyResearchArchiveMetadata(resolveLocale((await params).locale));
}

export default async function ResearchPage({ params }: { params: Promise<{ locale: string }> }) {
  return <MonthlyResearchArchive locale={resolveLocale((await params).locale)} />;
}
