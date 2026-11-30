import Link from "next/link";
import { reportRoleLink } from "@/content/career94/localizedRoleCopy";
import type { Career94ReportLocale } from "@/content/career94/report-copy";
import { ArrowUpRight } from "lucide-react";
import { displayScore, interests, rankInterests, type BaseReport, type Job } from "./model";
import ui from "./result.module.css";

export function ProfileChart({ interest, job }: Pick<BaseReport, "interest"> & { job: Job }) {
  const profile = job.recommendation;
  if (!profile) return <p>本岗位的活动标签待核。</p>;
  return <div className={ui.miniChart} aria-label={`${job.name}个人兴趣与岗位活动参照`}>
    <p><b>职业档案活动</b>　{profile.activities.map(code => interests[code][1]).join(" · ")}</p>
    <p>{profile.basis}</p>
    <small>活动标签由费马依据职业任务编写。你的兴趣得分单独呈现。</small>
    <p>{rankInterests(interest).slice(0, 3).map(({ code, score }) => `${interests[code][1]} ${displayScore(score)}`).join(" · ")}</p>
  </div>;
}
export function fitFor(interest: BaseReport["interest"], job: Job) {
  const leading = rankInterests(interest).slice(0, 3);
  const activities = job.recommendation?.activities;
  return { shared: leading.filter(({ code }) => activities?.includes(code)),
    gap: activities ? leading.find(({ code }) => !activities.includes(code)) : undefined };
}
export function FitEvidence({ interest, job, flat }: Pick<BaseReport, "interest"> & { job: Job; flat: boolean }) {
  const fit = fitFor(interest, job);
  return <div className={ui.fitEvidence}>
    <p><b>契合点</b> {flat ? "用这张卡的任务验证实际意愿。" : fit.shared.length ? `${fit.shared.map(({ code }) => interests[code][1]).join("、")}能在档案任务里找到对应。` : "双方靠前维度交集有限，先核对任务。"}</p>
    <p><b>兴趣缺口</b> {fit.gap && !flat ? `档案活动标签未覆盖${interests[fit.gap.code][1]}，面谈时问这一类任务占多少。` : "档案反映职业常见任务，具体团队的分工仍要实地核对。"}</p>
  </div>;
}
export function Preparation({ job }: { job: Job }) {
  return <div className={ui.preparation}><p>国内学历、证照与行情以招聘和当地资料为准。</p>
    <details><summary>查看海外参照与数据口径</summary><div>
      {job.preparation?.reasons.map(line => <p key={line}>{line}</p>)}
      {job.preparation?.raw.map(line => <p key={line}>{line}</p>)}
      {job.pay && <p>海外薪资 · {job.pay}</p>}{job.outlook && <p>海外前景 · {job.outlook}</p>}
      {!job.preparation?.raw.length && !job.pay && !job.outlook && <p>当前档案没有可直接引用的海外口径。</p>}
    </div></details>
  </div>;
}
export function CareerLink({ job, locale = "zh" }: { job: Pick<Job, "slug">; locale?: Career94ReportLocale }) {
  return <Link prefetch={false} target="_blank" rel="noopener noreferrer" className={ui.inlineLink} href={`/${locale}/career/jobs/${job.slug}`}>{reportRoleLink[locale]} <ArrowUpRight size={15} aria-hidden="true" /></Link>;
}
