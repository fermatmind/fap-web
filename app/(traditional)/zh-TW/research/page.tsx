import { MonthlyResearchArchive } from "@/components/research/MonthlyResearchArchive";
import { monthlyResearchArchiveMetadata } from "@/lib/research/monthlyReport";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return monthlyResearchArchiveMetadata("zh-TW");
}

export default function TraditionalResearchArchivePage() {
  return <MonthlyResearchArchive locale="zh-TW" />;
}
