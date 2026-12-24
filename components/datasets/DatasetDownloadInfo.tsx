import Link from "next/link";

type DatasetDownloadInfoProps = {
  publisherName: string;
  locale: string;
  licenseName: string;
  usageSummary: string;
};

export function DatasetDownloadInfo({ publisherName, locale, licenseName, usageSummary }: DatasetDownloadInfoProps) {
  const zh = locale === "zh";
  const terms = zh && usageSummary === "Public viewing and on-site exploration allowed; redistribution, bulk extraction, and mirrored republication require explicit permission."
    ? "允许公开查阅和站内浏览。再分发、批量提取或镜像转载须取得明确许可。"
    : usageSummary;
  return (
    <section id="license" className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-6" data-testid="dataset-download-info">
      <div className="space-y-2">
        <h2 className="m-0 text-2xl font-semibold tracking-tight text-slate-950">{zh ? "使用许可与访问方式" : "License and access"}</h2>
        <p className="m-0 text-sm leading-6 text-slate-500">{terms}</p>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        <Info label={zh ? "发布方" : "Publisher"} href={`/${locale}`} value={publisherName} />
        <Info label={zh ? "许可" : "License"} value={licenseName} />
        <div id="download"><Info label={zh ? "下载" : "Download"} value={zh ? "目前不提供公开批量下载" : "No public bulk download is currently available."} /></div>
      </div>
      <Link href={`/${locale}/career`} prefetch={false} className="mt-5 inline-flex min-h-[42px] items-center rounded-full bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700">
        {zh ? "浏览职业目录" : "Browse occupations"}
      </Link>
    </section>
  );
}

function Info({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <p className="m-0 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">{label}</p>
      {href ? (
        <Link href={href} className="mt-2 inline-flex text-sm font-medium text-slate-950 hover:text-orange-600">
          {value}
        </Link>
      ) : (
        <p className="m-0 mt-2 text-sm font-medium text-slate-950">{value}</p>
      )}
    </div>
  );
}
