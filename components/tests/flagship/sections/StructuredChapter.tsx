import {EqReading} from "./SelfReportBlocks";
import {CareerReading} from "../../master/CareerReading";
import {ArchetypePractice} from "../../master/ArchetypePractice";
import {EqPractice} from "../../master/EqPractice";
import {CareerPracticeTw,CareerPracticeEn} from "../../master/LocalizedCareerPractice";
import {CareerPractice} from "../../master/CareerPractice";
import {EqScience} from "../../master/EqScience";
import {EqAccuracy} from "../../master/EqAccuracy";
import {CareerAccuracy} from "../../master/CareerAccuracy";
import {DiscJourney} from "../../master/DiscJourney";
import {EqJourney} from "../../master/EqJourney";
import {CareerJourney} from "../../master/CareerJourney";
import { CareerDecision, CareerDecisionTw, CareerDecisionEn } from "../../master/CareerDecision";
import { RoleRetest } from "../../master/RoleRetest";
import change from "../../master/changeGuide.module.css";
import { ChangeGuide } from "../../master/ChangeGuide";
import { CareerCases, HistoryCases } from "../../master/HistoryCases";
import { ArchetypeScoring } from "../../master/ArchetypeScoring";
import { CareerScoring, CareerScoringEn, CareerScoringTw } from "../../master/Scoring";
import { archetypeContent } from "@/content/tests/flagship/jung-test";
import { RoleGroups } from "../../master/RoleGroups";
import matrix from "../../master/dimensions.module.css";
import { CareerMatrix } from "../../master/CareerMatrix";
import careerOpening from "@/content/tests/iq-master/opening.zh.json";
import openingLayout from "../../master/opening.module.css";

import { CareerDefinition, LocalizedCareerDefinition } from "../../master/CareerDefinition";
import { CareerTrial, impactLabel } from "@/components/tests/decision/Example";
import { FrequencyChapter, type FrequencyChapterProps } from "./FrequencyChapter";
import type {SelfReportBlock,SelfReportChapter} from "@/content/tests/flagship/schema";
import { SelfReportBlocks } from "./SelfReportBlocks";
import { EvidenceTimelineFigure } from "./MeasurementSections";
type ReportCopy = Pick<DiscFlagshipContent,"locale"|"hero"|"swipe">;
import { DiscBlocks } from "./DiscBlocks";
import type { ArchetypeChapter, ArchetypeLandingContent, ArchetypePlot, ProfileBlock, ProfileChapters, ProfileLandingContent } from "@/content/tests/flagship/schema";
import { Career94Blocks } from "./Career94Blocks";
import { ArrowRight, ClipboardList, FileChartColumn, GitCompareArrows, ListChecks, Workflow } from "lucide-react";
import type { FlagshipBlock, DiscBlock, DiscChapter, DiscFlagshipContent, Career94FlagshipContent, FlagshipPrimaryCta, Chapter } from "@/content/tests/flagship/schema";
import { FlagshipCardVisual, FlagshipScoreBands, FlagshipTrend } from "./FlagshipVisuals";
import { AllocationChart, ArchitectureIcon, CountScale, FlowConnector } from "./EditorialSvg";
import { HistoryPortraitGrid } from "./HistoryPortraitGrid";
import { FlagshipTextLink as TextLink, FlagshipPrimaryLink } from "../FlagshipHero";
import flow from "@/components/tests/holland-flagship.module.css";
import local from "@/components/tests/career94-rebuild.module.css";

type ProfileRenderer = (block: ProfileBlock) => React.ReactNode;

type CardsBlock = Extract<FlagshipBlock, { type: "cards" }>;
type Card = CardsBlock["items"][number];
function Fields({ fields }: { fields: NonNullable<Card["fields"]> }) {
  return <dl className={local.fields}>{fields.map(({ label, text, tag }) => <div key={label}><dt>{label}</dt><dd>{text}{tag && <small data-observation>{tag}</small>}</dd></div>)}</dl>;
}

function CardContent({ item, activity = false }: { item: Card; activity?: boolean }) {
  const [axis, axisLabel] = activity ? item.badge?.split(" · ") ?? [] : [];
  return <>
    {item.visual && <FlagshipCardVisual visual={item.visual} />}
    {item.badge && (axis && axisLabel
      ? <span className={local.axisBadge}><b>{axis}</b>{axisLabel}</span>
      : <span className={local.badge}>{item.badge}</span>)}
    {item.chips && <div className={local.chips}>{item.chips.map(chip => <span key={chip.label} data-tone={chip.tone}>{chip.label}</span>)}</div>}
    <h3>{item.title}</h3>
    {item.text && <p>{item.text}</p>}
    {item.fields && <Fields fields={item.fields} />}
    {item.link && <TextLink item={item.link} className={local.cardLink} />}
  </>;
}

const taskIcons = [Workflow, GitCompareArrows, ListChecks, FileChartColumn, ClipboardList, Workflow, ListChecks, ClipboardList];

function Cards({ block }: { block: CardsBlock }) {
  const { variant = "standard", columns, items } = block;
  if (block.variant === "steps" && block.columns === 3 && block.layout === "takingFlow") {
    return <ol className={flow.zhFlowSteps}>
      {block.items.map((item, index) => (
        <li key={item.title}>
          <span className={flow.zhFlowStepNumber} aria-hidden="true">{index + 1}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          {item.fields?.map(({ label, text }) => (
            <div key={label} className={flow.zhFlowExample}><span>{label}</span><p>{text}</p></div>
          ))}
        </li>
      ))}
    </ol>;
  }
  const columnCount = variant === "steps" ? items.length : columns;
  const List = variant === "steps" || variant === "days" ? "ol" : "ul";
  return <div id={variant === "jobs" ? "career-trial-jobs" : "anchor" in block ? block.anchor : undefined} className={local.cardGroup} data-career-group={variant} tabIndex={variant === "jobs" ? 0 : undefined} role={variant === "jobs" ? "region" : undefined} aria-label={variant === "jobs" ? block.title : undefined}>
    {block.title && <h3 className={local.groupHeading}>{block.title}</h3>}
    {block.caption && <p className={local.caption}>{block.caption}</p>}
    {variant === "jobs" && items[0]?.link?.href.match(/^\/(zh|zh-TW|en)\//) && <CareerTrial href={items[0].link.href}/>}
    <List className={local.grid} data-columns={columnCount} data-variant={variant}
      data-flagship-dimension-rail={variant === "activities" ? "activities" : undefined}
      tabIndex={variant === "activities" ? 0 : undefined} aria-label={variant === "activities" ? block.title : undefined}>
      {items.map((item, index) => {
        const Icon = taskIcons[index % taskIcons.length];
        return <li key={item.title} className={local.card}>
          {variant === "jobs" && <div className={local.taskHeader}>
            <Icon className={local.taskIcon} size={24} aria-hidden="true" />
            {item.interestCode && <span className={local.interestBadge} data-career-interest-code title="RIASEC">{item.interestCode.join("·")}</span>}
          </div>}
          {variant === "steps" && <span className={local.stepNumber} aria-hidden="true">{index + 1}</span>}
          {variant === "scoreReadings" ? (
            <>
              <h3><b>{item.badge}</b>{item.title}</h3>
              <p>{item.text}</p>
            </>
          ) : <CardContent item={item} activity={variant === "activities"} />}
          {variant==="jobs" && index===0 && item.link?.href.match(/^\/(zh|zh-TW|en)\//) && <a className={local.cardLink} href={item.link.href+"#career-content-ai-impact"}>{impactLabel(item.link.href)} ↗</a>}
        </li>;
      })}
    </List>
  </div>;
}

function ChapterBlock({ block, copy, id, primaryCta, renderProfile }: {
  renderProfile?: ProfileRenderer;
  block: FlagshipBlock | DiscBlock | ProfileBlock | SelfReportBlock; copy: Career94FlagshipContent | DiscFlagshipContent | ProfileLandingContent | ArchetypeLandingContent | ReportCopy; id: string; primaryCta: FlagshipPrimaryCta;
}) {
  switch (block.type) {
    case "timeline":
      return "counts" in block
        ? <DiscBlocks block={block} locale={copy.locale} sample={copy.hero.secondaryCta} />
        : <EvidenceTimelineFigure data={block}/>;
    case "reportLayers": case "keyBalance": case "pairedReading": case "referenceScale":
    case "evidenceIntervals": case "scorePaths": case "guidance": case "trust":
      return <SelfReportBlocks block={block} locale={copy.locale}/>;
    case "sample":
    case "spectra":
    case "conditions":
    case "formula":
      if (!("heroSample" in copy)) throw new Error("Unexpected Career94 chapter");
      return <Career94Blocks block={block} copy={copy} />;
    case "discDimensions":
    case "profilePreview":
    case "profileCases":
    case "contextComparison":
    case "stepRuler":
    case "transformScore":
    case "readingList":
    case "evidenceScope":
      if ("scores" in block || "cases" in block || "states" in block || "studies" in block) {
        if (!renderProfile) throw new Error("Missing renderer for " + block.type);
        return renderProfile(block);
      }
      return <DiscBlocks block={block} locale={copy.locale} sample={copy.hero.secondaryCta} />;
    case "cards":
      if (id.startsWith("jung-evidence-") && block.variant === "days") {
        return <details data-jung-journal><summary>{copy.locale === "en" ? "View the seven-day journal · Fictional example" : copy.locale === "zh-TW" ? "查看七天觀察紀錄 · 虛構練習範例" : "查看七天观察记录 · 虚构练习示范"}</summary><Cards block={block} /></details>;
      }
      return "disclosure" in block && block.disclosure ? (
        <details className={local.cardDisclosure}>
          <summary>{block.disclosure}</summary>
          <Cards block={block} />
        </details>
      ) : <Cards block={block} />;
    case "modules": return <figure className={local.modules} data-career-modules>
      <figcaption className={local.groupHeading}>{block.label}</figcaption>
      <AllocationChart counts={block.items.map(item => item.count)} groups={block.groups ?? [{ size: block.items.length, label: block.label }]} />
      <ul className={local.grid} data-columns="4" data-variant="modules">{block.items.map(item => <li key={item.title} className={local.card}>
        <strong className={local.moduleCount}>{item.countLabel}</strong><CardContent item={item} />
      </li>)}</ul>
    </figure>;
    case "funnel": return <div className={local.funnelLayout} data-career-funnel>
      <ol className={local.funnel}>{block.items.map((item, index) => <li key={item.title}>
        <div className={local.funnelIcon}><ArchitectureIcon kind={index === 0 ? "profile" : index === 1 ? "spectrum" : "target"} /></div>
        <div className={local.funnelContent}><CardContent item={item} /></div>
        {index < block.items.length - 1 && <span className={local.funnelArrow}><FlowConnector /></span>}
      </li>)}</ol>
      <ul className={local.sources}>{block.sources.map(item => <li className={local.card} key={item.title}><CardContent item={item} /></li>)}</ul>
    </div>;
    case "coverage": {
      const maximum = Math.max(...block.items.map(({ count }) => count));
      return <div className={local.coverage} data-career-coverage>
        <p className={local.caption}>{block.scaleLabel}</p>
        <ul className={local.grid} data-columns="3">{block.items.map((item, index) => <li key={item.title} className={local.card}>
          <CountScale value={item.count} maximum={maximum} tone={index === 0 ? "forest" : index === 1 ? "teal" : "slate"} />
          <strong className={local.moduleCount}>{new Intl.NumberFormat(copy.locale).format(item.count)}</strong>
          {id.startsWith("career-scoring-") ? <><h4>{item.title}</h4><p>{item.text}</p></> : <CardContent item={item} />}
        </li>)}</ul>
      </div>;
    }
    case "portraits": return <HistoryPortraitGrid locale={copy.locale} stories={block.items} layout={block.layout} />;
    case "trend": return <FlagshipTrend block={block} />;
    case "scoreBands": return <FlagshipScoreBands block={block} />;
    case "featureLink": return <aside className={local.featureLink}>
      <div><TextLink item={block.item} /><p>{block.description}</p></div><ArrowRight aria-hidden="true" size={22} />
    </aside>;
    case "table": {
      const table = <div className={local.tableFrame}>
      <div className={local.scroll} tabIndex={0} role="region" aria-labelledby={id} aria-describedby={`${id}-hint`} data-career-scroll>
        <table>
          <caption id={id}>{block.title}</caption>
          <thead><tr>{block.columns.map(col => <th key={col} scope="col">{col}</th>)}</tr></thead>
          <tbody>{block.rows.map((row, index) => <tr key={index}>{row.map((cell, col) => {
            const Tag = col === 0 ? "th" : "td";
            return <Tag key={col} data-heading={"examples" in copy && col > 0 ? block.columns[col] : undefined} scope={col === 0 ? "row" : undefined}>{typeof cell === "string" ? cell : <TextLink item={cell} />}</Tag>;
          })}</tr>)}</tbody>
        </table>
      </div>
      <p className={local.swipe} id={`${id}-hint`}>{copy.swipe}<span aria-hidden="true">↔</span></p>
    </div>;
      return block.collapsible ? <details data-scenario-table><summary>{block.title}</summary>{table}</details> : table;
    }
    case "note": return <aside className={local.note}><strong>{block.title}</strong><p>{block.text}</p></aside>;
    case "links": return <ul className={local.links}>{block.items.map(item => <li key={item.href}><TextLink item={item} /></li>)}</ul>;
    case "start": return <div className={local.startRow}><FlagshipPrimaryLink cta={{ ...primaryCta, testId: primaryCta.testId === "disc-entry" ? "disc-entry-mid" : "free-assessment-start-mid" }} />{block.reassurance && primaryCta.href && <small data-start-note>{block.reassurance}</small>}</div>;
    default:
      if (!renderProfile) throw new Error("Missing renderer for " + block.type);
      return renderProfile(block);
  }
}

type ChapterProps = { careerLanding?: boolean; primaryCta: FlagshipPrimaryCta; blockIds?: readonly string[] } & (
  | { chapter: ArchetypeChapter; copy: ArchetypeLandingContent; renderPlot: (plot: ArchetypePlot,readings?:React.ReactNode) => React.ReactNode; renderProfile?: never }
  | { chapter: SelfReportChapter; copy: ReportCopy; renderProfile?: never }
  | { chapter: DiscChapter; copy: DiscFlagshipContent; renderProfile?: never }
  | { chapter: Chapter; copy: Career94FlagshipContent; renderProfile?: never }
  | { chapter: ProfileChapters[number]; copy: ProfileLandingContent; renderProfile: ProfileRenderer }
);

export function StructuredChapter(props: ChapterProps | FrequencyChapterProps) {
  if ("cognitive" in props) return <FrequencyChapter {...props} />;
  const { chapter, copy, primaryCta, renderProfile } = props;
  if(copy.locale==="zh" && chapter.id==="trio-method" && chapter.blocks[0]?.type==="keyBalance")return <EqScience/>;
  if(chapter.id==="eq-standardization")return <EqAccuracy locale={copy.locale} action={<FlagshipPrimaryLink cta={{...primaryCta,testId:"eq-accuracy-start"}}/>}/>;
  if(chapter.id==="eq-start"){
    const examples=chapter.blocks.find(block=>block.type==="cards" && "disclosure" in block && block.disclosure);
    return <EqJourney locale={copy.locale} action={<FlagshipPrimaryLink cta={{...primaryCta,testId:"free-assessment-start-mid"}}/>}
      examples={examples?.type==="cards" && "disclosure" in examples && <details><summary>{examples.disclosure}</summary>
        {examples.items.map(item=><p key={item.title}><strong>{item.title}{copy.locale==="en"?". ":"。"}</strong>{item.text}</p>)}
      </details>}/>;
  }
  if(copy.locale==="zh" && chapter.id==="disc-steps")return <DiscJourney action={<FlagshipPrimaryLink cta={{...primaryCta,testId:"disc-entry-mid"}}/>}/>;
  if(chapter.id==="career-start")return <CareerJourney locale={copy.locale} action={<FlagshipPrimaryLink cta={{...primaryCta,testId:"free-assessment-start-mid"}}/>}/>;
  if(chapter.id==="career-tradeoffs"){
    const cards=(chapter as Chapter).blocks[0];
    if(cards.type!=="cards")throw Error("Career comparisons require three charts");
    return <CareerReading locale={copy.locale} charts={cards.items.map(item=>{
      if(!item.visual)throw Error("Missing career comparison chart");
      return item.visual;
    })}/>;
  }
  if(copy.locale==="zh" && chapter.id==="career-matrix-title")return <CareerMatrix lead={chapter.lead} blocks={(chapter as Chapter).blocks} />;
  const blocks = chapter.blocks.map((block, index) => {
      if (props.careerLanding && copy.locale === "zh" && block.type === "sample" && "heroSample" in copy) {
        return <Career94Blocks key={index} block={block} copy={copy} overview={careerOpening.career} />;
      }
      if (block.type === "archetypePlot") {
        if (!("renderPlot" in props)) throw new Error("Missing archetype plot renderer");
        return <div key={block.view} data-flagship-chart={block.view}>{props.renderPlot(block)}</div>;
      }
      return <ChapterBlock key={index} renderProfile={renderProfile} block={block} copy={copy}
        id={props.blockIds?.[index] ?? `${chapter.id}-${index}`} primaryCta={primaryCta} />;
  });
  if (props.careerLanding && chapter.id === "career-seven-days") {
    const days = blocks[chapter.blocks.findIndex(block => block.type === "cards" && block.variant === "days")];
    if (!days) throw new Error("Missing Career94 trial plan");
    const Practice = copy.locale === "en" ? CareerPracticeEn : copy.locale === "zh-TW" ? CareerPracticeTw : CareerPractice;
    return <Practice days={days}/>;
  }
  if(chapter.id==="career-evidence")return <CareerAccuracy locale={copy.locale} ruler={blocks[0]} action={<FlagshipPrimaryLink cta={{...primaryCta,testId:"career-accuracy-start"}}/>}/>;
  if(chapter.id==="contexts" && "renderPlot" in props) {
    const {sources,retest}=archetypeContent[copy.locale];
    if(copy.locale==="en") return <ChangeGuide intro={chapter.lead}
      chart={<div className={change.rolePair}>{blocks[0]}<RoleRetest entries={retest} prompt="Choose an archetype to compare the two scores and explore a possible explanation."/></div>}
      examples={[
        ["Why double-check every arrival time on a work trip?", "You send the itinerary to your colleagues. If someone else has arranged the pickup, do you still check every connection, or just make sure nobody gets left behind? The Ruler values order. The Caregiver may be looking out for a colleague traveling alone."],
        ["Why take a detour when you travel alone?", "You leave an afternoon free and follow an unfamiliar street to a historic house. Would you take the same route if you knew what was around the corner? The Explorer might enjoy the surprise. The Sage might want to find out who built the house."],
      ]} question="When should I retake the test after changing roles?" caption="How two answers can change the ranking" rows={[
        ["Ruler · one answer down one step","75 → 68.75"],["Explorer · one answer up two steps","62.5 → 75"],["Sage · same answers","68.75 → 68.75"],["Tied for second on the retest","Ruler and Sage"],
      ]} note={<>In the example above, one step on a single item changes the score by 6.25 points. See how <a href="#why-choose">measurement error affects comparisons</a>.</>}>
      <p><strong>Separate what your role requires from what you choose to do.</strong> The chart uses <a href="#trio-method">four questions per archetype</a> to show how rankings shift. Pearson’s <a href={sources[1].href}>archetype framework</a> offers one way to explore your motives. If your new job involves scheduling shifts, do you also volunteer to plan weekends with friends?</p>
      <p>After a stretch of business travel, let your routine settle and notice a few choices you make freely. Use the same 48-item test both times. Recall a typical weekday and weekend from the previous three months each time. Compare scores for the same role and note any job changes, moves or caregiving duties. Rank alone can’t tell a recent experience from a lasting habit.</p>
    </ChangeGuide>;
    if(copy.locale==="zh-TW") return <ChangeGuide intro={chapter.lead}
      chart={<div className={change.rolePair}>{blocks[0]}<RoleRetest entries={retest} prompt="選一個原型，比較兩次分數，看看有哪些可能的原因"/></div>}
      examples={[
        ["和同事出差，你為什麼一再確認行程？", "你把路線傳到群組，逐一確認大家的抵達時間。如果同事已經安排好接送，你還會核對每一段車程，還是只想確認沒有人落單？前者像統治者重視秩序，後者則可能出於照顧者對同伴的關心。"],
        ["一個人旅行，你為什麼想繞遠路？", "你留了半天，沿著陌生的巷子走到一棟老屋前。要是早就知道巷底有什麼，你還會特地走這一趟嗎？你可能像探索者一樣享受未知，也可能像智者一樣，想查清楚老屋的來歷。"],
      ]} question="剛換了角色，什麼時候適合再測？" caption="改了兩題，三個原型的排名怎麼變？" rows={[
        ["統治者・一題低一級","75 → 68.75"],["探索者・一題高兩級","62.5 → 75"],["智者・作答相同","68.75 → 68.75"],["第二次並列第二名","統治者和智者"],
      ]} note={<>沿用上圖的模擬答卷。每題相差一級，換算後就差 6.25 分。想知道這個分差能說明什麼，請看<a href="#why-choose">測量誤差與再測說明</a>。</>}>
      <p><strong>先分清楚哪些事是職責所在，哪些事是你主動選的。</strong>上圖依照<a href="#trio-method">每個原型四題的計分方式</a>示範排名變化。皮爾森的<a href={sources[1].href}>原型架構</a>提供一個理解角色的角度。剛開始帶團隊，每天都得排班，到了週末，你也會主動安排朋友的行程嗎？</p>
      <p>連續出差後，等生活恢復平常的步調，觀察幾次自己能作主的選擇。兩次都用費馬 48 題，分別回想過去三個月裡一個平常的工作日和週末。把同一個原型的兩次分數並排寫下，註記期間是否換工作、搬家或開始照顧家人。光看排名，很難分辨近期經驗和長期習慣的影響。</p>
    </ChangeGuide>;
    return <ChangeGuide intro={chapter.lead}
      chart={<div className={change.rolePair}>{blocks[0]}<RoleRetest entries={retest}/></div>}
      examples={[
        ["一起出差时，你为什么反复确认行程？",<>你把路线发到群里，逐一确认到达时间。若同事已负责接站，你还会核对每一段行程，还是只想知道有没有人落单？前者像统治者重视秩序，后者也可能出于照顾者的关心。</>],
        ["独自旅行时，你为什么想绕一段路？",<>你留出半天，沿陌生小街走到一座老建筑前。如果出发前就知道街道尽头有什么，你还想绕这一趟吗？除了探索者对未知的好奇，也可以看看智者想查清建筑来历的动机。</>],
      ]} question="刚换了角色，什么时候值得复测？" caption="两道题怎样改变前三项的次序？" rows={[
        ["统治者 · 一题低一档","75 → 68.75"],["探索者 · 一题高两档","62.5 → 75"],["智者 · 回答不变","68.75 → 68.75"],["第二次并列第二","统治者和智者"],
      ]} note={<>沿用上图的教学示例。分数每档相差 6.25 分，想了解这个差距能说明什么，可以查看<a href="#why-choose">测量误差与复测说明</a>。</>}>
      <p><strong>先分清哪些事是职责要求，哪些事是你主动选的。</strong>上图按<a href="#trio-method">四题计分规则</a>演示名次变化。皮尔逊的<a href={sources[1].href}>原型框架</a>提供了一种理解角色的角度。刚开始带团队，天天排班的你，周末也会抢着安排朋友的行程吗？</p>
      <p>密集出差后，等生活节奏恢复，观察几次自己能做主的选择。两次都用费马 48 题，分别回顾此前三个月里一个普通的工作日和周末。把同一项分数并排写下，再标出期间的换岗、搬家或照护任务。名次本身分不清近期经历和长期习惯。</p>
    </ChangeGuide>;
  }
  if (chapter.id === "history" && "renderPlot" in props && chapter.blocks[0]?.type === "portraits" && chapter.blocks[0].layout === "archetypeCases") {
    const exercise = chapter.blocks[1];
    if (exercise?.type !== "note" || !exercise.title) throw Error("Missing role comparison");
    if (copy.locale === "en") return <HistoryCases intro={<>
      <p>{chapter.lead}</p>
      <p>Each of the four themes below pairs two historical accounts. Select a name to check the source, then try the scenario at the end of each card. You might do both things. Which usually comes first? A single event can’t tell us someone’s archetype.</p>
    </>} title={exercise.title} practice={<p>{exercise.text}</p>} topics={[
      ["Stability and order","When handing over a project, would you first spell out who makes decisions or walk a new teammate through a task?",["Compare archetype groups","#trio-insight"]],
      ["Independence and exploration","You spot an unnamed trail on a map. Do you want to walk it right away or find out where it leads first?",["Meet the 12 archetypes","#trio-exploration"]],
      ["Change and breakthrough","A rule seems unfair. Would you ask for an exception or push to change the rule for everyone?",["Try a workplace scenario","#jung-application"]],
      ["Belonging and connection","At a book club, would you rather delve into a novel with a close friend or bring a newcomer into the conversation?",["Revisit the sample report","#profiles"]],
      ["What if both roles fit?","You might wander through unfamiliar streets and then look up their history. The Explorer and the Sage can both play a part in one afternoon.",["See how each role is scored","#trio-method"]],
      ["What changes with your role?","You start paying closer attention to workloads when you manage the schedule. Do you still suggest ground rules after someone else takes over?",["Explore changes on a retest","#contexts"]],
    ]}>{blocks[0]}</HistoryCases>;
    if (copy.locale === "zh-TW") return <HistoryCases intro={<>
      <p>{chapter.lead}</p>
      <p>以下四組故事各有兩個例子。點選姓名查閱史料，再讀卡片末尾的情境。兩種做法你可能都會採用，想想自己通常先做哪一件。單憑一段史料，無法判定當事人屬於哪個原型。</p>
    </>} title={exercise.title} practice={<p>{exercise.text}</p>} topics={[
      ["穩定與秩序","交接時，你會先寫清楚誰能做決定，還是陪新同事實際操作一次？",["對照原型分組","#trio-insight"]],
      ["獨立與探索","地圖上有條沒標名字的小路。你想先走一趟，還是先查清楚它通往哪裡？",["認識十二種角色","#trio-exploration"]],
      ["變革與突破","遇到不合理的限制，你會先爭取一次通融，還是提議修改規定？",["看看職場情境","#jung-application"]],
      ["歸屬與聯結","辦讀書會時，你比較想跟知己深入聊一本書，還是讓第一次來的人也有機會發言？",["回看報告範例","#profiles"]],
      ["兩種角色都像我，怎麼看？","走訪陌生巷弄，回家再查資料。探索和求知可以在同一件事裡先後出現。",["了解各原型如何分別計分","#trio-method"]],
      ["換了角色，做法也會變嗎？","輪到你排班時，你開始留意大家的分工。換別人排班後，你還會主動訂規則嗎？",["了解重測時的變化","#contexts"]],
    ]}>{blocks[0]}</HistoryCases>;
    return <HistoryCases intro={<>
      <p>{chapter.lead}</p>
      <p>下面四组故事各有两个例子。点开姓名核对史料，再看卡片末尾的情境。两种角色供你比较自己的选择，不能凭一段记录判定历史人物的原型。</p>
    </>} title={exercise.title} practice={<p>{exercise.text}</p>} topics={[
      ["稳定与秩序","交班时，写下决策规则和陪新人试一次，你更习惯先做哪件事？",["对照原型分组","#trio-insight"]],
      ["独立与探索","地图上有一条没标名的小路。你想去走一遍，还是先弄清它通向哪里？",["看十二种角色","#trio-exploration"]],
      ["变革与突破","碰到不合理的限制，你会先争取一次例外，还是推动修改规则？",["放进工作中试试","#jung-application"]],
      ["归属与联结","办一次读书会，你更想和知己深入交流，还是让新来的人也有机会参与？",["回看报告样张","#profiles"]],
      ["两种角色都像我","先走访陌生街巷，再核对资料，探索和求知可以在同一件事里接连出现。",["理解独立计分","#trio-method"]],
      ["换了角色以后","轮到你负责排班时，你开始在意分工。交回这项职责后，你还会主动订规则吗？",["看重测时的变化","#contexts"]],
    ]}>{blocks[0]}</HistoryCases>;
  }
  if (chapter.id === "eq-retest") {
    const [ages,,effects,ratings,practice]=chapter.blocks;
    if(ages.type!=="cards" || effects.type!=="cards" || ratings.type!=="cards" || practice.type!=="cards" || !ages.items[2]?.link || !practice.title) throw Error("Missing EQ retest evidence");
    if(copy.locale==="en") return <ChangeGuide intro={chapter.lead} chart={blocks[1]} examples={[
      ["Why might I rate myself lower after practicing listening?",<>{ratings.items[1].text} Think back to the last time someone criticized your work. Did you sum up their concern in your own words and check that you’d understood?</>],
      ["Does one argument tell me how I usually react?",<>{ratings.items[0].text} If you were up late meeting a deadline, try answering the same question once you’re back to your usual sleep schedule.</>],
    ]} question={practice.title} caption={ages.title || "Age and emotional skills"} rows={[
      ["Canadian youth study",<a key="study" href={ages.items[2].link.href}>773 participants assessed four times over six years</a>],
      ["Questionnaire","EQ-i:YV-Brief"],["Rank among peers","Grew more stable with age"],["Group average","No steady annual increase"],
    ]} note="The study followed children into adolescence. It can’t provide age norms for adults taking EQ60.">
      <p><strong>Wait until you have a few similar experiences to compare.</strong> The 0.97 in the chart is the standardized mean difference between follow-up and the start of training. The wider confidence interval at follow-up means the estimate is less precise. You can’t convert it into EQ60 points or use it to set a retest date.</p>
      <p><a href="#eq-practice">Choose a seven-day exercise</a> and keep notes when someone disagrees with you. Did you defend your idea right away or ask what worried them first? Retake the same version and check the <a href="#eq-scoring">scoring units and reference values</a>. Without an estimate of measurement error, a few points alone can’t establish lasting change.</p>
    </ChangeGuide>;
    if(copy.locale==="zh-TW") return <ChangeGuide intro={chapter.lead} chart={blocks[1]} examples={[
      ["練習傾聽後，為什麼自評分數反而降低了？",<>{ratings.items[1].text}回想上次聽到批評時，你有沒有用自己的話重述對方的意見，請對方確認？</>],
      ["一次爭執能代表平常的反應嗎？",<>{ratings.items[0].text}如果前一晚還在熬夜趕工，可以等作息恢復正常，再想想自己會怎麼回答。</>],
    ]} question={practice.title} caption={ages.title || "年齡與情緒能力"} rows={[
      ["加拿大青少年追蹤研究",<a key="study" href={ages.items[2].link.href}>773 人，6 年內測量 4 次</a>],
      ["使用的問卷","EQ-i:YV-Brief"],["同儕間的相對排名","隨年齡增長逐漸穩定"],["全組平均分數","沒有固定的年度增幅"],
    ]} note="這項研究從兒童後期追蹤到青春期，無法據此推算成人的 EQ60 年齡常模。">
      <p><strong>先累積幾次能和上次對照的經驗。</strong>圖中的 0.97 是追蹤時和訓練前的標準化平均差。追蹤時的信賴區間較寬，估計也較不精確。這個數值無法換算成你的 EQ60 進步幅度，也無法告訴你該隔幾週重測。</p>
      <p>先<a href="#eq-practice">選一項七天練習</a>，記下幾次聽到不同意見時，你是立刻解釋，還是先問清楚對方擔心什麼。重測時用同一版本，核對<a href="#eq-scoring">分數單位和參考參數</a>。缺少測量誤差資料時，光靠幾分的差距很難判斷是否進步。</p>
    </ChangeGuide>;
    return <ChangeGuide intro={chapter.lead} chart={blocks[1]} examples={[
      ["练习倾听后，为什么自评分反而低了？",<>{ratings.items[1].text}回想上次听到批评时，你有没有用自己的话复述对方的意见，请他确认？</>],
      ["一次争执，能代表平时的反应吗？",<>{ratings.items[0].text}如果前一晚还在赶工，可以等作息恢复，再看自己会怎么回答。</>],
    ]} question={practice.title} caption={ages.title || "年龄和情绪能力"} rows={[
      ["加拿大青少年追踪",<a key="study" href={ages.items[2].link.href}>773 人，6 年测量 4 次</a>],
      ["所用问卷","EQ-i:YV-Brief"],["同伴间的相对位置","随年龄增长趋于稳定"],["整组人的平均分","没有固定的年增长幅度"],
    ]} note={<>这项研究从儿童后期跟踪到青春期，无法用来推算成年人的 EQ60 年龄常模。</>}>
      <p><strong>先积累几次能和上次比较的经历。</strong>图中的 0.97 比较的是随访与训练前的表现。随访的置信区间更宽，估计也更不精确。这个数既不能换算成你能提高的 EQ60 分数，也不能告诉你该隔几周再测。</p>
      <p>可以先<a href="#eq-practice">选一项七天练习</a>，记下几次听到异议时，你是立刻解释，还是先问清对方的担心。复测时用同一版本，核对<a href="#eq-scoring">分数单位和参考参数</a>。缺少测量误差资料时，别只凭几分之差判断进步。</p>
    </ChangeGuide>;
  }
  if ((copy.locale === "zh" || copy.locale === "zh-TW" || copy.locale === "en") && chapter.id === "eq-stories") {
    const tw = copy.locale === "zh-TW";
    const en = copy.locale === "en";
    const checks = chapter.blocks[1];
    if (checks?.type !== "cards" || !checks.title) throw Error("Missing EQ self-check questions");
    return <HistoryCases intro={<>
      <p>{chapter.lead}</p>
      <p>{en ? "Each pair of portraits explores a different skill. Select a portrait to check the record, then answer the question about your own experience. Someone else can see that you stopped arguing. Only you know whether you still felt angry." : tw ? "下面八份史料，每兩張人物卡對應一種練習。點選頭像核對當事人的言行，再回答卡片上的問題。例如，別人看得出你停止爭辯，只有你知道自己還生不生氣。" : "下面八份档案，每两张卡对应一种练习。点开头像核对当事人的言行，再回答卡上的问题。比如，别人能看见你停下了争论，只有你知道当时的火气消了没有。"}</p>
    </>} title={checks.title} practice={<p>{checks.caption}</p>} topics={[
      ...checks.items.map((item: Card) => {
        if (!item.text || !item.link) throw Error("Missing EQ practice link");
        return [item.title, item.text, [item.link.label, item.link.href]] as const;
      }),
      en ? ["Does it matter who asks?", "Imagine a relative asking “Are you done yet?” Now picture a colleague asking the same thing. Which makes you feel more rushed? What else changed?", ["Compare situations","#eq-retest"]] :
      tw ? ["換個人說，你的反應會一樣嗎？","同樣一句「還沒好嗎？」家人問和同事問，哪一次讓你比較著急？當時還有哪些情況不同？",["比較不同情境","#eq-retest"]] :
      ["换个人说，还会这样吗？","同样一句“还没好吗”，家人说和同事说，哪一次你更容易着急？想想当时还有什么不同。",["对照不同情境","#eq-retest"]],
      en ? ["How did you sound to them?", "You thought your voice sounded calmer, but the other person felt dismissed. Ask which words gave them that impression.", ["Explore the limits of self-report","#eq-standardization"]] :
      tw ? ["對方聽起來是什麼感覺？","你以為自己的語氣已經緩和了，對方卻覺得你在敷衍。試著問他，哪一句話讓他有這種感覺？",["了解自評的限制","#eq-standardization"]] :
      ["对方听到了什么？","你以为语气已经放缓，对方却觉得你在敷衍。试着请他指出，哪句话让他有这种感觉。",["了解自评的局限","#eq-standardization"]],
    ]}>{blocks[0]}</HistoryCases>;
  }
  if(copy.locale==="en" && chapter.id==="sample-comparison") return <CareerDecisionEn lead={chapter.lead}>{blocks[0]}</CareerDecisionEn>;
  if(copy.locale==="zh-TW" && chapter.id==="sample-comparison") return <CareerDecisionTw lead={chapter.lead}>{blocks[0]}</CareerDecisionTw>;
  if(copy.locale==="zh" && chapter.id==="sample-comparison") return <CareerDecision lead={chapter.lead}>{blocks[0]}</CareerDecision>;
  if(chapter.id==="career-scenario-title") {
    const [,cases,,links]=(chapter as Chapter).blocks;
    if(cases.type!=="cards"||links.type!=="links") throw Error("Missing career stage examples");
    const [guide,sheet,comparison]=links.items;
    const [first,later]=cases.items;
    if(copy.locale==="en") return <ChangeGuide intro={chapter.lead} chart={blocks[0]} variant={cases.variant} examples={[
      [first.title,"Meet Sam, a fictional job seeker with an IRA interest code. Artistic and Conventional tie for third place. Sam wants to learn data analysis and can afford the lower of two salaries. That job comes with a project Sam can run from start to finish and weekly feedback from a mentor."],
      [later.title,<>Sam still likes tracking down errors in data, but last-minute overtime makes it hard to care for a family member. Sam uses a recent process improvement project to <a href="#sample-comparison">compare internal openings</a>. After checking base pay and night shifts, Sam finds a way to keep doing analysis on a different team.</>],
    ]} question="If my interests are stable, should I retake a career test?" caption="What evidence can help you decide?" rows={[
      ["Choosing a major","Required courses and projects from the past two years"],["First job","Ten job postings for the same role"],["Changing roles","Project results, pay details and shift schedules"],["Retaking the test","Both reports and notes on what changed between tests"],
    ]} note={<>Use these suggestions as a starting point. On the <a href={sheet.href}>career exploration worksheet</a>, note questions like “What would I finish independently in my first 90 days? Who would review my first draft?”</>}>
      <p><strong>Ask what changed. Do you want different tasks or different working conditions?</strong> Low and colleagues found an interest stability coefficient of 0.70 for ages 22 to 24, based on seven samples totaling 5,136 people. This correlation describes how closely interest measurements agreed over time. It can’t tell us how likely Sam is to change careers.</p>
      <p>If only your schedule changed, check the hours a new team expects. If you’ve volunteered to interview customers on several projects and keep putting off data analysis, it may be worth retesting. Compare the two reports and use the <a href={guide.href}>career exploration guide</a> to pick a task to try.</p>
    </ChangeGuide>;
    if(copy.locale==="zh-TW") return <ChangeGuide intro={chapter.lead} chart={blocks[0]} variant={cases.variant} examples={[
      [first.title,"以虛構的小林為例。他的興趣代碼是 IRA，藝術型和常規型並列第三。他想練習資料分析，生活開銷也還負擔得起。兩份工作中，他選了起薪稍低的那份，因為能獨立完成分析，每週還能跟帶他的前輩討論成果。"],
      [later.title,<>小林還是喜歡追查數據異常的原因，但臨時加班讓他很難照顧家人。他帶著過去改善流程的成果，先在公司內<a href="#sample-comparison">比較職缺</a>。問清楚底薪、夜班頻率和多久前能拿到班表後，他發現換個團隊就能繼續做喜歡的事。</>],
    ]} question="職業興趣逐漸穩定，還需要重做職涯測驗嗎？" caption="做決定前，可以找哪些資料來核對？" rows={[
      ["選科系","近兩年的必修課綱和期末專題"],["找第一份工作","10 則相同職務的徵才資訊"],["轉調或轉職","專案成果、薪資明細和班表"],["重新測驗","兩份報告和這段期間的經歷"],
    ]} note={<>這些是準備資料的建議。可以用<a href={sheet.href}>職涯探索工作表</a>記下想問的事，例如到職前三個月要獨立完成什麼？誰會看初稿、給意見？</>}>
      <p><strong>先釐清改變的是你想做的事，還是你能接受的工作條件。</strong>Low 等人整理多項追蹤研究，發現 22 歲到未滿 25 歲這一組的興趣穩定係數為 0.70。這是根據 7 組樣本、共 5,136 人估計的相關係數，用來描述前後兩次測得的興趣有多一致，無法推算小林轉職的機率。</p>
      <p>如果只有班表變了，先問清楚新職務的工時。若輪調後連續做了幾個專案，你總是主動約客戶訪談，卻把整理資料拖到最後，就值得再測一次。對照兩份結果，參考<a href={guide.href}>職涯探索指南</a>，挑一項能實際試做的任務。</p>
    </ChangeGuide>;
    return <ChangeGuide intro={chapter.lead} chart={blocks[0]} variant={cases.variant} examples={[
      [first.title,<>以虚构的求职者小林为例。他的兴趣代码是 IRA，艺术型和常规型并列第三。他想学数据分析，暂时没有太大的生活负担。两份录用通知里，他选了起薪略低的一份，因为能独立做完一份分析，还能每周跟导师复盘。</>],
      [later.title,<>小林依然喜欢追查数据异常，但临时加班让他很难照顾家人。他拿着做过的流程分析，先在公司里<a href={comparison.href}>比较岗位</a>。问清固定工资和夜班安排后，他发现换个团队就能继续做喜欢的事。</>],
    ]} question="兴趣挺稳定，还需要重做职业测试吗？" caption="选择变了，拿什么来核实？" rows={[
      ["选专业","近两年必修课和大作业"],["校招选岗","10 份同岗招聘说明"],["转岗或转行","旧项目成果、工资和排班表"],["重新测评","两份报告和期间的经历"],
    ]} note={<>以上是准备建议。用<a href={sheet.href}>职业探索工作表</a>记下待核实的问题，例如入职前 90 天要独立交什么，谁会看第一版？</>}>
      <p><strong>先看改变的是任务偏好，还是能接受的工作条件。</strong>Low 等人汇总多项追踪研究，22 至不足 25 岁组的兴趣稳定系数为 0.70。这个数描述一群人两次测量中相对位置的一致程度。单凭它，算不出小林有多大概率会转行。</p>
      <p>如果只是排班变了，先核对新岗位的作息。若轮岗后你连续做了几个项目，发现自己更愿意访谈客户，整理数据反倒常拖到最后，就值得重测。带着两份结果看<a href={guide.href}>职业探索指南</a>，找一项能实际试做的任务。</p>
    </ChangeGuide>;
  }
  if(copy.locale==="en" && chapter.id==="career-jobs") return <HistoryCases intro={<>
    <p>{chapter.lead}</p>
    <p>Select a portrait to check the sources. As you read, list the tasks you’d enjoy and the conditions you’d need. If you like investigating unusual results, would you be happy repeating the same measurements for weeks?</p>
  </>} title="Try a 30-second work-style check" topics={[
    ["Pick a task","The Curies tracked down an anomaly. Nightingale made a pattern easy to see. Given the same data, which would you try first?",["Compare six career interests","#career-matrix-title"]],
    ["Find out who chooses the method","A client sets the goal and deadline. Would you prefer to pick your own tools and methods or follow the team’s process?",["Explore work styles","#career-definition"]],
    ["Consider how you collaborate","Would you rather write up a problem and wait for a reply or talk it through in a meeting? Which helps you think more clearly?",["Compare daily tasks","#career-trial-jobs"]],
    ["Identify a deal breaker","Two lab jobs involve the same measurements. One has fixed hours and the other rotates shifts. Would that change your choice?",["See trade-offs in the report","#career-tradeoffs"]],
    ["Write an interview question","Find a task you like in a job posting. What do you need to know before applying? For instance, who takes over when an experiment runs overnight?",["Open the career worksheet","/en/career/interest-worksheet"]],
    ["Try both tasks","Pick a public dataset, investigate one unusual value and chart the difference for someone else. Which part would you do again?",["Plan a seven-day trial","#career-seven-days"]],
  ]}>{blocks[0]}</HistoryCases>;
  if(copy.locale==="zh-TW" && chapter.id==="career-jobs") return <HistoryCases intro={<>
    <p>{chapter.lead}</p>
    <p>點選頭像可以查閱史料。閱讀時，把你願意反覆做的事和你需要的工作條件分開寫。例如，你喜歡追查數據異常的原因，也能接受連續好幾週做相同的測量嗎？</p>
  </>} title="用 30 秒想想你的工作選擇" topics={[
    ["挑一項想做的任務","居禮夫婦追查異常，南丁格爾讓人一眼看出差異。拿到同一份資料，你想先做哪件事？",["對照六類興趣","#career-matrix-title"]],
    ["問清楚誰決定做法","委託人已訂好目標和交件日期。你希望自己挑工具、排步驟，還是沿用團隊的流程？",["了解工作方式","#career-definition"]],
    ["比較合作的節奏","遇到難題時，寫信說明後等對方回覆，或約大家當面討論，哪一種比較能幫你釐清思緒？",["比較職務的日常工作","#career-trial-jobs"]],
    ["分清楚偏好與必要條件","同樣在實驗室做測量，一份工作上下班時間固定，另一份得輪班。這項差異會改變你的選擇嗎？",["看報告中的取捨","#career-tradeoffs"]],
    ["記下一個面試問題","讀一則職缺，寫下想做的任務和需要確認的條件。例如，實驗得做一整晚時，誰來接班？",["開啟職涯探索工作表","/zh-TW/career/interest-worksheet"]],
    ["實際試做一次","找一份開放資料，先查一筆異常紀錄，再畫圖讓別人看出差異。哪一步你願意再做一次？",["安排七天試做","#career-seven-days"]],
  ]}>{blocks[0]}</HistoryCases>;
  if(copy.locale==="zh" && chapter.id==="career-jobs") return <CareerCases lead={chapter.lead}>{blocks[0]}</CareerCases>;
  if(copy.locale!=="zh" && chapter.id==="career-scoring") {
    const notes = chapter.blocks.find(b=>b.type==="cards");
    if(!notes || notes.type!=="cards") throw new Error("Missing Career94 scoring notes");
    const LocalizedScore = copy.locale==="en" ? CareerScoringEn : CareerScoringTw;
    return <LocalizedScore formula={blocks[0]} coverage={blocks[2]} notes={notes.items} />;
  }
  if(copy.locale==="zh" && chapter.id==="career-scoring") return <CareerScoring formula={blocks[0]} coverage={blocks[2]} />;
  if(chapter.id==="career-definition"){
    const modules = blocks[chapter.blocks.findIndex(block => block.type === "modules")];
    if(copy.locale!=="zh") return <LocalizedCareerDefinition locale={copy.locale}>{modules}</LocalizedCareerDefinition>;
    return <CareerDefinition>{modules}</CareerDefinition>;
  }
  if(chapter.id==="trio-exploration" && "renderPlot" in props){
    const {families,names,jung}=archetypeContent[copy.locale];
    const scores=new Map<string,number>(names.map((name,i)=>[name,jung.examples[0].scores[i]]));
    const groups=families.map(([label,question,...members])=>({label,question,roles:members.map(name=>{
      const score=scores.get(name);
      if(score===undefined)throw Error("Missing archetype score "+name);
      return {name,score};
    })}));
    return <div>
      {props.chapter.aliases?.map(id=><span key={id} id={id} className="absolute"/>)}
      <p className={matrix.roleIntro}>{chapter.lead}</p>
      <RoleGroups groups={groups} locale={copy.locale}/>
      {blocks[0]}
      <div className={matrix.roleRead}>
        {copy.locale==="en"?<>
          <h3>Why would both the Sage and the Explorer try evening hours?</h3>
          <p><strong>Ask what you’d most like to learn from the trial.</strong> The Sage might want to know how many readers can only visit after work. They could record arrival times and compare them with requests for evening visits. The Explorer might be curious about breaking the daytime routine and meeting people who have never come in before.</p>
          <p>In the sample, the Sage scores {scores.get("Sage")} and the Explorer scores {scores.get("Explorer")}. You can feel both pulls. Compare <a href="#profiles">three sample profiles</a> and recall a time you changed your approach. Did you want to check an assumption, open up another option or do both?</p>
          <details><summary>Should I add up the three scores in a group?</summary>
            <p>No. The groups help you find related motivations. Each archetype has its own four questions. Try the <a href="#trio-method">four-item scoring example</a> for one of them. A group total would hide which of the three roles appealed to you most.</p>
          </details>
        </>:copy.locale==="zh-TW"?<>
          <h3>智者和探索者都想試辦夜間開放，動機有什麼不同？</h3>
          <p><strong>先想想，試辦結束時你最想知道什麼。</strong>智者可能想查證有多少人下班後才有空看書，會記下讀者到訪的時間，再和原先的預約紀錄比對。探索者可能更想打破只在白天開門的慣例，親自看看晚上會遇見哪些新讀者。</p>
          <p>這份範例中，智者是 {scores.get("智者")} 分，探索者是 {scores.get("探索者")} 分。兩種動機可以同時出現。對照<a href="#profiles">三種分數分布</a>，回想一次自己改變做法的經驗。當時你想把事情弄清楚，還是想多試一種選擇？</p>
          <details><summary>同一組的三個原型要加總嗎？</summary>
            <p>不用。分組是為了方便查找相近的動機。每個原型各有四道題，可以照著<a href="#trio-method">四題計分範例</a>算一次。把三項加在一起，反而看不出你對各種做法的偏好。</p>
          </details>
        </>:<>
        <h3>智者和探索者都想试开夜场，差别在哪里？</h3>
        <p><strong>可以先问自己，试完以后最想知道什么。</strong>智者可能想核实有多少人下班后才有空读书，会记下到访时间，再对照平日晚间的预约数。探索者可能更想打破白天开门的惯例，亲自看看夜里会遇到哪些新读者。</p>
        <p>这份样张里智者为 {scores.get("智者")} 分，探索者为 {scores.get("探索者")} 分。两种动机可以一起出现。再<a href="#profiles">对照三种分数分布</a>，试着找一次自己换了做法的经历，看看当时是想弄清事实，还是想给自己多一种选择。</p>
        <details><summary>同组的三个原型要合在一起算吗？</summary><p>四组方便查找相近的动机。每个原型有自己的四道题，可以用<a href="#trio-method">四题计分示例</a>复算一项。把同组三个分数相加，会掩盖你对三种做法的不同偏好。</p></details>
        </>}
      </div>
    </div>;
  }
  if(chapter.id==="trio-method" && "renderPlot" in props) return <ArchetypeScoring locale={copy.locale} chart={blocks[0]}/>;
  if(chapter.id==="profiles" && "renderPlot" in props && chapter.blocks[1]?.type==="archetypePlot")return <div data-role-reading="" data-flagship-chart="caseComparison">
    {props.renderPlot(chapter.blocks[1],<div className={local.chapter}><h3>{copy.locale==="en"?"All twelve archetypes in the sample report":copy.locale==="zh-TW"?"逐一對照公開範例中的十二種原型":"逐项对照公开样张中的十二种角色"}</h3>{blocks[0]}</div>)}
  </div>;
  if(chapter.id==="jung-application")return <ArchetypePractice locale={copy.locale}>
    <div className={local.chapter}>
      <div id="trio-scenario-heading">{blocks[0]}</div>
      {blocks.slice(1,4)}
      <div id="trio-choice-heading">{blocks[4]}</div>
      {blocks[5]}
    </div>
  </ArchetypePractice>;
  if(chapter.id==="trio-insight" && chapter.blocks[0]?.type==="pairedReading")return <EqReading locale={copy.locale} block={chapter.blocks[0]}/>;
  if(chapter.id==="eq-application")return <EqPractice locale={copy.locale}>
    <div className={local.chapter}>
      {blocks.map((block,i)=>chapter.blocks[i].type==="links"?null:<div key={i} id={i===0?"trio-scenario-heading":i===7?"trio-choice-heading":undefined}>{block}</div>)}
    </div>
  </EqPractice>;
  if(copy.locale==="zh" && chapter.id==="jung-evidence")return <div className={local.chapter}>{blocks}</div>;
  if(chapter.id==="what-is-jung"){
    return <div className={openingLayout.definition}><p>{chapter.lead}</p>{blocks}</div>;
  }
  return <div className={local.chapter}>
    {"aliases" in chapter && chapter.aliases?.map(id=><span key={id} id={id} className="absolute" />)}
    {!(copy.locale==="zh" && chapter.id==="career-results-title") && chapter.id!=="jung-evidence" && <p className={local.lead}>{chapter.lead}</p>}
    {copy.locale==="zh" && chapter.id==="career-results-title" ? blocks.filter((_,index)=>chapter.blocks[index].type==="sample") : blocks}
  </div>;
}
