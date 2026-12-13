import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { DiscChapter, DiscFlagshipContent } from "@/content/tests/flagship/schema";
import { evidenceGuide } from "@/content/tests/flagship/disc/evidenceGuide";
import { HollandScrollRegion } from "../../HollandScrollRegion";
import { DiscBlocks } from "./DiscBlocks";
import { Plot } from "./EditorialSvg";
import base from "../../holland-flagship.module.css";
import iq from "../../trio/iq-an-landing.module.css";
import s from "./disc-evidence.module.css";

const minutes = [3, 5, 8, 4] as const;

function StudyDesign({ labels, caption }: { labels: readonly string[]; caption: string }) {
  const [group, first, second] = labels;
  return <figure data-flagship-chart="evidence-scope">
    <Plot width={320} height={88} label={group + " · " + first + " / " + second}>
      <path d="M160 28V42H78V55M160 42H242V55" fill="none" stroke="#709488" strokeWidth="1.5"/>
      <rect x="80" y="1" width="160" height="30" rx="8" fill="#164537"/>
      <text x="160" y="21" textAnchor="middle" style={{fill:"#fff"}}>{group}</text>
      {[first, second].map((name, i) => <g key={name} transform={`translate(${i*164} 55)`}>
        <rect width="154" x="1" height="31" rx="7" fill={i ? "#f8e4c4" : "#cbe5da"}/>
        <text x="78" y="20" textAnchor="middle">{name}</text>
      </g>)}
    </Plot>
    <figcaption>{caption}</figcaption>
  </figure>;
}

export function DiscEvidence({ chapter, copy }: { chapter: DiscChapter; copy: DiscFlagshipContent }) {
  const { locale, hero } = copy;
  const words = evidenceGuide[locale];
  const studies = chapter.blocks.find(b => b.type === "evidenceScope");
  const note = chapter.blocks.find(b => b.type === "note");
  const references = chapter.blocks.find(b => b.type === "readingList");
  if (!studies || !note || !references) throw new Error("Incomplete DISC evidence chapter");

  return <div className={base.zhEditorialBody}>
    <p><strong>{chapter.lead}</strong></p>
    <h3>{words.heading}</h3>
    <p>{words.intro}</p>
    <div className={[iq.equations,base.slotResearch,s.studies].join(" ")}>
      {studies.items.map((study,i) => <article key={study.source.href} className={base.evidence}>
        <p className={base.overline}>{study.source.label}</p>
        <strong>{study.sample}</strong>
        <h3>{study.title}</h3>
        <StudyDesign labels={words.diagrams[i]} caption={study.contrast}/>
        <p>{study.finding}</p>
        <p>{study.limit}</p>
        <a href={study.source.href}>{words.diagrams[i][3]} · {i === 0 ? "DISCUS" : "MFI-20"}<ArrowUpRight size={15} aria-hidden/></a>
      </article>)}
    </div>
    <p className={base.note}>{words.warning}</p>
    <aside className={base.zhEditorialCallout}>
      <h4>{note.title}</h4>
      <p>{note.text}</p>
      <div className={s.checks}>{words.checks.map(check => <span key={check}>{check}</span>)}</div>
    </aside>
    <article className={base.slotSubsection} aria-labelledby="disc-practice-heading">
      <h3 id="disc-practice-heading">{words.practice}</h3>
      <p>{words.setup}</p>
      <div className={base.classroom}>
        <p>{words.timing}</p>
        <div className={base.timebar} aria-hidden>{minutes.map(n => <span key={n} style={{flex:n}}>{n}</span>)}</div>
        <HollandScrollRegion labelId="disc-practice-heading" locale={locale}>
          <ol>{words.steps.map(([title,detail],i) => <li key={title}>
            <span>{minutes[i]}{words.unit}</span><h4>{title}</h4><p>{detail}</p>
          </li>)}</ol>
        </HollandScrollRegion>
        <div className={base.links}>
          <Link className={base.zhInlineLink} prefetch={false} href={hero.secondaryCta.href}>{words.links[0]}</Link>
          <a className={base.zhInlineLink} href="#disc-examples">{words.links[1]}</a>
          <a className={base.zhInlineLink} href="#disc-cooperation">{words.links[2]}</a>
        </div>
      </div>
    </article>
    <h3>{words.follow}</h3>
    <p>{words.choose}</p>
    <div className={base.zhEditorialCards+" "+s.trials}>
      {words.trials.map(([title,example,record,review]) => <article key={title}>
        <h4>{title}</h4><blockquote>{example}</blockquote><p>{record}</p><p>{review}</p>
      </article>)}
    </div>
    <p><a href="#questionnaire-reading-scope" className={base.zhInlineLink}>{words.links[3]}</a></p>
    <DiscBlocks block={references} locale={locale} sample={hero.secondaryCta}/>
  </div>;
}
