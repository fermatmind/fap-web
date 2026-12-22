import { translations } from "@/content/tests/iq-master/entries/job.zh";
import type { JobBenefitsCopy } from "@/content/tests/iq-master/entries/schema";
import { Value } from "@/components/tests/master/Opening";
import { JobExampleLink } from "./Job45";
import s from "./job-benefits.module.css";

const shares = [40, 30, 20, 10] as const;

export function JobBenefits({ translation }: {translation?: JobBenefitsCopy}) {
  const copy = translation ?? translations.JobBenefits;
  const rows = shares.map((share, i) => [copy.names[i], share] as const);
  const [, , label, href] = copy.points[copy.points.length - 1];
  return <Value copy={copy} lastLink={<JobExampleLink label={label} href={href} />}>
    <figure className={s.report}>
      <figcaption>{copy.title}</figcaption>
      <p>{copy.caption}</p>
      <div className={s.bar} aria-hidden>{rows.map(([name, share]) =>
        <i key={name} style={{width: share + "%"}} />)}</div>
      <dl>{rows.map(([name, share]) =>
        <div key={name}><dt>{name}</dt><dd>{share}%</dd></div>)}</dl>
      <div className={s.pair}><span>{copy.assistance}<b>83 / 100</b></span><span>{copy.reliance}<b>33 / 100</b></span></div>
      <p>{copy.note}</p>
    </figure>
  </Value>;
}
