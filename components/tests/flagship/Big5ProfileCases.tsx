import {copy,type Big5Locale} from "@/content/tests/flagship/big5/copy";
import Link from "next/link";
import { Fragment } from "react";
import { ArrowUpRight, Check, Info } from "lucide-react";
import { editions } from "@/content/tests/flagship/big5";
import { ProfileColumns } from "./sections/EditorialSvg";
import base from "../holland-flagship.module.css";
import styles from "./big5.module.css";

export function Big5ProfileCases({lead,locale="zh"}:{lead:string;locale?:Big5Locale}) {
const words=copy[locale];
const { more, slots }=editions[locale];

  const { cases } = slots[5];
  const guide = more[5][0];
  const [social] = cases;
  const [group, voice, thrill] = social.facets;
  return <div className={base.zhEditorialBody}>
    <p><strong>{words.similarOverallScoresCanHide}</strong>{lead}</p>
    <p>{words.allScoresBelowComeFrom}<Link prefetch={false} className={base.zhInlineLink} href={`/${locale}/reports/samples/big5`}>{words.sampleReport}</Link>{words.theThreeScenariosIllustrateHow}</p>
    <figure className={base.zhLifeProfile}>
      <strong>{words.threeContrastsFromOneBig}</strong>
      <div className={`${base.zhLifeProfileGrid} ${styles.caseGrid}`}>
        {cases.map(({baseline, facets}) => <div className={base.zhLifeSnapshot} data-flagship-chart="profile" key={baseline.label}>
          <div className={styles.casePlot}>
            <ProfileColumns baseline={baseline} points={facets.map(p=>({...p,tone:p.value>baseline.value?"forest":"mist"}))}/>
          </div>
          <span className="sr-only">{baseline.label} {baseline.value}{words.referencePercentiles}</span>
          <div className={styles.caseLegend}>{facets.map(p=><span key={p.axis}>{p.axis} {p.label}<span className="sr-only"> {p.value}</span></span>)}</div>
        </div>)}
      </div>
      <figcaption className={styles.caseCaption}>{words.allScoresArePercentilesOn}<a className={base.zhInlineLink} href="#big5-standardization">{words.aboutTheReferenceGroupAnd}</a></figcaption>
    </figure>
    <aside className={base.zhEditorialCallout}>
      <h4><Info size={19} aria-hidden/>{words.extraversion}{social.baseline.value}{words.yetAssertiveness}{voice.value}{words.questionMark}</h4>
      <p>{words.eachScoreUsesItsOwn}{social.baseline.value}{words.assertivenessAtPercentile}{voice.value}{locale==="en"?", ":words.and}{group.label}{words.at}{group.value}{locale==="en"?" and ":words.comma}{thrill.label}{words.at}{thrill.value}{words.theSystemCombinesAllSix}</p>
      <ul className={base.zhCalloutLinks}><li><a href="#big5-scoring">{words.seeTheCalculation}<ArrowUpRight size={15} aria-hidden/></a></li></ul>
    </aside>
    {cases.map(c => <Fragment key={c.title}>
      <h3>{c.title}</h3>
      <p>{c.misconception}{locale==="en" && " "}<strong>{c.truth}</strong>{locale==="en" && " "}{c.scene}</p>
    </Fragment>)}
    <div className={base.zhEditorialCards}>
      <article><h4>{words.findTheTwoFacetsFurthest}</h4><p>{words.orderlinessAndSelfDisciplineFall}</p></article>
      <article><h4>{words.considerWhatTheChartLeaves}</h4><p>{words.allThreeOpennessBarsSit}</p></article>
    </div>
    <h3>{words.doesThisContrastSoundFamiliar}</h3>
    <p>{words.pickTheMostSurprisingFacet}<a className={base.zhInlineLink} href={guide.href}>{guide.label}</a></p>
    <ul className={base.zhEditorialChecks}>
      {cases.map(c=><li key={c.title}><Check size={17} aria-hidden/><span>{c.question}</span></li>)}
    </ul>
  </div>;
}
