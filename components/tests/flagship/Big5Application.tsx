import {copy,type Big5Locale} from "@/content/tests/flagship/big5/copy";
import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ClipboardCheck, FlaskConical, MessageCircleQuestion } from "lucide-react";
import { editions } from "@/content/tests/flagship/big5";
import { HollandScrollRegion } from "../HollandScrollRegion";
import base from "../holland-flagship.module.css";

export function Big5Application({lead,locale="zh"}:{lead:string;locale?:Big5Locale}) {
const words=copy[locale];
const { slots, toolLinks }=editions[locale];
const choices = [
  [FlaskConical, words.theSameDifficultyKeepsRecurring, words.changeOneStep, words.pickAFamiliarSettingIn],
  [MessageCircleQuestion, words.youReUnsureWhatSomeone, words.askFirst, words.describeWhatYouSawAnd],
  [ClipboardCheck, words.theDifficultyBeganInA, words.checkTheConditions, words.whatChangedInTheTiming],
] as const;

const { scenes, tools, headers } = slots[9];
const fields = ["tool", "question", "difference", "use"] as const;
const rows = [["explanation", words.possibleExplanation], ["boundary", words.whatToCheck], ["action", words.whatToTryNext]] as const;
const comparisons = [
  {
    id: "big5-silence", title: words.howDoYouSetLimits,
    intro: words.anotherTeamWantsDeliveryA,
    caption: words.oneRushRequestTwoThings, pair: [scenes[0], scenes[1]],
    note: words.ifBothTeamsAreOpen, href: "#trio-exploration", link: words.compareTheFiveTraits,
  },
  {
    id: "big5-progress", title: words.whyDoesOneWriterStall,
    intro: words.twoColleaguesOweUpdatesOn,
    caption: words.oneTaskTwoChallengesIn, pair: [scenes[2], scenes[3]],
    note: words.orderlinessAndSelfDisciplineBoth, href: "#big5-action", link: words.tryASevenDayLog,
  },
  {
    id: "big5-relationship", title: words.howCanYouCoolAn,
    intro: words.iVeBeenDoingAll,
    caption: words.oneComplaintTwoQuestionsAbout, pair: [scenes[4], scenes[5]],
    note: words.checkLaterWhetherTheArrangement, href: "#big5-standardization", link: words.seeInterpretationLimits,
  },
] as const;


  return <div className={base.zhEditorialBody}>
    <p><strong>{words.thinkOfTheLastTime}</strong>{lead}</p>
    <h3 id="trio-scenario-heading">{words.whenCanYouTryA}</h3>
    <figure className={base.zhCareerDecision}>
      <figcaption id="big5-decision-caption">{words.considerWhatYouAlreadyKnow}</figcaption>
      <HollandScrollRegion labelId="big5-decision-caption" locale={locale}>
        <ul className={base.zhCareerDecisionList}>
          {choices.map(([Icon,condition,title,detail])=><li key={title}>
            <span className={base.zhCareerDecisionIcon}><Icon size={21} aria-hidden/></span>
            <span className={base.zhCareerDecisionCondition}>{condition}</span>
            <h4>{title}</h4><p>{detail}</p>
          </li>)}
        </ul>
      </HollandScrollRegion>
    </figure>
    {comparisons.map(({id,title,intro,caption,pair,note,href,link})=><Fragment key={id}>
      <h3>{title}</h3>
      <p>{intro}</p>
      <figure className={base.zhCareerRoleExample}>
        <HollandScrollRegion labelId={id} locale={locale} kind="table">
          <table className={base.zhCareerRoleTable}>
            <caption id={id}>{caption}</caption>
            <thead><tr><th scope="col">{words.focus}</th>{pair.map((scene,i)=><th scope="col" key={scene.dilemma}><span>{i ? words.situationB : words.situationA}</span>{scene.dilemma}</th>)}</tr></thead>
            <tbody>{rows.map(([key,label])=><tr key={key}><th scope="row">{label}</th>{pair.map(scene=><td key={scene.dilemma}>{scene[key]}</td>)}</tr>)}</tbody>
          </table>
        </HollandScrollRegion>
        <figcaption>{note} <a className={base.zhInlineLink} href={href}>{link}<ArrowRight size={15} aria-hidden/></a></figcaption>
      </figure>
    </Fragment>)}
    <h3 className={base.zhCareerToolHeading} id="trio-choice-heading">{words.shouldYouTakeTheBig}</h3>
    <p>{words.startWithTheQuestionYou}</p>
    <div className={base.zhCareerToolWrap}>
      <HollandScrollRegion labelId="big5-tools-caption" locale={locale} kind="table">
        <table className={base.table}>
          <caption id="big5-tools-caption">{words.sixAssessmentsComparedByLength}</caption>
          <thead><tr>{fields.map(key=><th scope="col" key={key}>{headers[key]}</th>)}</tr></thead>
          <tbody>{tools.map((row,i)=><tr key={row.tool} data-current={i===0 || undefined}>
            <th scope="row">{toolLinks[i] ? <Link href={toolLinks[i]} prefetch={false}>{row.tool} <ArrowUpRight size={14} aria-hidden/></Link> : row.tool}</th>
            <td>{row.question}</td><td>{row.difference}</td><td>{row.use}</td>
          </tr>)}</tbody>
        </table>
      </HollandScrollRegion>
    </div>
    <a className={base.textLink} href="#big5-start">{words.howToTakeTheBig}<ArrowRight size={16} aria-hidden/></a>
  </div>;
}
