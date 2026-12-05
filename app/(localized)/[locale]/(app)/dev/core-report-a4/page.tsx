import Link from "next/link";
import { notFound } from "next/navigation";
import { localCoreA4Index } from "@/lib/result-export/localCoreA4Samples";

export const metadata = { title: "核心测评 PDF · 本地预览", robots: { index: false, follow: false } };

export default async function CoreReportA4Index({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (process.env.NODE_ENV !== "development" || locale !== "zh") notFound();
  const reports = [
    ...localCoreA4Index.map(([test, sample]) => [`/zh/reports/samples/${test}`, sample.label]),
    ["/zh/dev/riasec-reading?mode=profiles&profile=CER", "霍兰德职业兴趣"],
    ["/zh/career/assessment/preview-v2?preset=low", "费马职业测试"],
  ];
  return <main className="mx-auto max-w-5xl px-4 py-8">
    <h1 className="text-3xl font-semibold">九项核心测评的完整报告</h1>
    <p className="mt-2 text-sm">打开评分样本，使用结果页上的 PDF 下载按钮。</p>
    <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {reports.map(([href, title]) => (
        <li key={href}>
          <Link className="block rounded-xl border border-slate-300 p-4 font-semibold hover:underline" href={href} prefetch={false}>{title}</Link>
        </li>
      ))}
    </ul>
  </main>;
}
