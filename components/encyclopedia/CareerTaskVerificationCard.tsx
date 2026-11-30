"use client";

import { useState } from "react";
import { hasAnalyticsConsent } from "@/lib/consent/store";
import type { EvidenceCardItem } from "@/lib/encyclopedia/content";
import type { EncyclopediaLocale } from "@/lib/encyclopedia/registry";
import type { Market } from "@/core-encyclopedia-kb/schemas/entities";
import { trackClientEvent } from "@/lib/tracking/client";
import { TRACKING_EVENTS } from "@/lib/tracking/events";
import { shouldAllowBrowserAnalyticsRuntime } from "@/lib/tracking/internalTraffic";

const defaults: Record<EncyclopediaLocale, Market> = { zh: "cn", "zh-TW": "tw", en: "us" };
const labels = {
  zh: ["真实工作任务核对", "市场", "O*NET 兴趣代码", "准备度", "美国 BLS OEWS · 年薪 P25 / P50 / P75（USD）", "台湾劳动部门 PSDN · 经常性月薪（TWD）", "大陆人社公开职责及资格参照", "记录口径", "对比工作任务", "核对两种职业", "记录核对结果"],
  "zh-TW": ["真實工作任務查核", "市場", "O*NET 興趣碼", "職業準備分級", "美國 BLS OEWS · 年薪 P25／P50／P75（USD）", "臺灣勞動部 PSDN · 經常性月薪（TWD）", "中國大陸人社公開職務及資格參照", "查核口徑", "比較職務任務", "比較兩個職務", "記下查核結果"],
  en: ["Check real work tasks", "Market", "O*NET interest code", "Job Zone", "U.S. BLS OEWS · annual P25 / P50 / P75 (USD)", "Taiwan PSDN · regular monthly pay (TWD)", "Mainland China · public duties and entry references", "Read the methodology", "Compare related roles", "Compare two occupations", "Record what you verify"],
} as const;
const markets = ["us", "tw", "cn"] as const;
const marketSources = {
  us: "https://www.bls.gov/oes/",
  tw: "https://pswst.mol.gov.tw/psdn/",
  cn: "https://www.mohrss.gov.cn/",
};
const analyticsEnabled = process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true";

type Props = {
  locale: EncyclopediaLocale;
  family: string;
  slug: string;
  jobs: EvidenceCardItem[];
  comparison?: string;
};

export function CareerTaskVerificationCard({ locale, family, slug, jobs, comparison }: Props) {
  const [market, setMarket] = useState<Market>(defaults[locale]);
  const text = labels[locale];

  function track(kind: "job" | "compare" | "method" | "worksheet" | "tool") {
    if (!hasAnalyticsConsent() || !shouldAllowBrowserAnalyticsRuntime({ analyticsEnabled }).allowed) return;
    const path = window.location.pathname;
    void trackClientEvent({
      eventName: TRACKING_EVENTS.CAREER_SUPPORT_LINK_CLICK,
      anonymousId: "",
      path,
      payload: {
        locale, route_family: family, subject_key: slug,
        resource_key: kind, query_mode: market,
      },
    });
  }

  return (
    <section className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5 sm:p-7" aria-labelledby="career-task-title">
      <h2 id="career-task-title" className="text-xl font-bold text-slate-950">{text[0]}</h2>
      <fieldset className="mt-3 flex flex-wrap gap-2">
        <legend className="mb-2 text-sm font-medium text-slate-700">{text[1]}</legend>
        {markets.map(key => (
          <button key={key} type="button" aria-pressed={key === market} onClick={() => setMarket(key)}
            className={key === market ? "min-h-11 rounded-full bg-emerald-900 px-5 font-semibold text-white" :
              "min-h-11 rounded-full border border-emerald-300 bg-white px-5 font-semibold text-emerald-950"}>
            {key.toUpperCase()}
          </button>
        ))}
      </fieldset>
      <div className="mt-4 grid gap-3 md:grid-cols-2" aria-live="polite">
        {jobs.map(job => (
          <article key={job.jobSlug} className="rounded-xl border border-emerald-100 bg-white p-4 text-sm text-slate-800">
            <h3 className="text-base font-bold"><a href={job.canonicalJobPath} className="underline" onClick={() => track("job")}>{job.title}</a></h3>
            <p className="mt-2">{text[2]} {job.riasecCode} · O*NET {text[3]} {job.jobZone ?? "Unknown"}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {job.coreTasks.map(task => <li key={task}>{task}</li>)}
            </ul>
            <p className="mt-3 font-medium">{text[market === "us" ? 4 : market === "tw" ? 5 : 6]}</p>
            <p>{job.facts[market][0]}{job.facts[market][1] !== "Unknown" ? " · " + job.facts[market][1] : ""}</p>
            {job.facts[market][2] && <p className="text-slate-600">{job.facts[market][2]}</p>}
            <p className="mt-2">{job.verificationAction}</p>
          </article>
        ))}
      </div>
      <p className="mt-4 text-sm">
        <a className="underline" href={marketSources[market]} onClick={() => track("method")}>{text[market === "us" ? 4 : market === "tw" ? 5 : 6]}</a>
      </p>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
        <a className="underline" href={"/" + locale + "/learn/career-planning/salary-and-working-conditions-comparison#" + market} onClick={() => track("method")}>{text[7]}</a>
        {comparison && <a className="underline" href={"/" + locale + "/career-compare/" + comparison} onClick={() => track("compare")}>{text[8]}</a>}
        <a className="underline" href={"/" + locale + "/career/compare"} onClick={() => track("tool")}>{text[9]}</a>
        <a className="underline" href={"/" + locale + "/career/interest-worksheet"} onClick={() => track("worksheet")}>{text[10]}</a>
      </div>
    </section>
  );
}
