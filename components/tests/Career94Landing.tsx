import { ArrowRight, ArrowUpRight, Check, ClipboardList, Compass, Search } from "lucide-react";
import Link from "next/link";
import { TrackedEntryCtaLink } from "@/components/analytics/TrackedEntryCtaLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import { buildBreadcrumbJsonLd, buildFAQPageJsonLd, buildOrganizationJsonLd } from "@/lib/seo/generateSchema";
import { canonicalUrl } from "@/lib/site";
import { FOOTER_SOCIAL_ITEMS } from "@/lib/ui/footerSocialIcons";
import { hollandPoint } from "@/lib/tests/hollandLanding";
import type { Career94Block, Career94Card, Career94Cell, Career94FlagshipContent, Career94Link } from "@/lib/tests/career94Flagship";
import { career94SyntheticInterest, career94SyntheticProfile } from "@/lib/career/career94SyntheticSample";
import type { Career94FirstQuestion } from "@/lib/career/career94FirstQuestion";
import { AssessmentEditorialSlots } from "./AssessmentEditorialSlots";
import { Career94FirstAnswer } from "./Career94FirstAnswer";
import { Career94HeroReport } from "./Career94HeroReport";
import { HollandFlagshipHexagon, HollandFlagshipSticky } from "./HollandFlagshipInteraction";
import { HollandScrollRegion } from "./HollandScrollRegion";
import { CodeBadges } from "./HollandReportPreview";
import iq from "./trio/iq-an-landing.module.css";
import styles from "./holland-flagship.module.css";
import local from "./career94-holland-template.module.css";

function TextLink({ item, className }: { item: Career94Link; className?: string }) {
  return item.href.startsWith("/")
    ? <Link className={className} href={item.href} prefetch={false}>{item.label}</Link>
    : <a className={className} href={item.href}>{item.label}</a>;
}

function Start({ item, position = "" }: { item: Career94Link; position?: string }) {
  return <TrackedEntryCtaLink href={item.href} className={styles.primary} data-testid={`free-assessment-start${position}`} eventProperties={{}}>
    {item.label}<ArrowRight size={18} aria-hidden="true" />
  </TrackedEntryCtaLink>;
}

function Cell({ item }: { item: Career94Cell }) {
  return typeof item === "string" ? item : <TextLink item={item} />;
}

function Radar() {
  const { scores } = career94SyntheticInterest();
  const points = (values: readonly number[]) => values.map((value, i) => hollandPoint(i, .7 * value).join(",")).join(" ");
  return <svg className={styles.zhSampleRadar} viewBox="0 0 220 220" aria-hidden="true">
    {[25, 50, 75, 100].map(value => <polygon key={value} points={points(scores.map(() => value))} />)}
    {scores.map(({ axis }, i) => {
      const [x, y] = hollandPoint(i, 70);
      const [lx, ly] = hollandPoint(i, 95);
      return <g key={axis}><line x1="110" y1="110" x2={x} y2={y} /><text x={lx} y={ly} dominantBaseline="central" textAnchor="middle">{axis}</text></g>;
    })}
    <polygon className={styles.zhRadarProfile} points={points(scores.map(({ score }) => score))} />
  </svg>;
}

function ProfileBars({ values, name }: { values: readonly { label: string; code?: string; score: number }[]; name: string }) {
  return <div className={`${styles.zhCodeChart} ${local.profileBars}`}>
    <div className={styles.zhCodeAxis} aria-hidden="true"><span>0</span><span>50</span><span>100</span></div>
    <dl aria-label={name}>{values.map(({ label, code, score }) => <div key={label} data-letter={code}>
      <dt>{code && <b>{code}</b>}{label}</dt><dd><span aria-hidden="true"><i style={{ width: `${score}%` }} /></span><strong>{score}</strong></dd>
    </div>)}</dl>
  </div>;
}

function Tradeoffs({ items, copy }: { items: readonly Career94Card[]; copy: Career94FlagshipContent }) {
  const { scores, code } = career94SyntheticInterest();
  const { value } = career94SyntheticProfile().axes;
  const values = [
    scores.map(({ axis, score }, index) => ({ label: copy.sampleLabels[index], code: axis, score })),
    [{ label: copy.tradeoffLabels.hours, score: value.predictable_hours.score ?? 0 }],
    [{ label: copy.tradeoffLabels.income, score: value.stable_income.score ?? 0 }, { label: copy.tradeoffLabels.learning, score: value.learning_support.score ?? 0 }],
  ];
  return <div className={styles.zhCodeGrid}>{items.map((item, index) => <article className={styles.zhCodeCard} key={item.title}>
    <header><span>{copy.samplePreview.example}</span><h3>{item.title}{index === 0 && <strong>{code}</strong>}</h3></header>
    <ProfileBars values={values[index]} name={item.title} />
    <dl className={styles.zhCodeActions}><div><dt>{copy.samplePreview.tip}</dt><dd>{item.text}</dd></div></dl>
  </article>)}</div>;
}

function Cards({ block, copy }: { block: Extract<Career94Block, { type: "cards" }>; copy: Career94FlagshipContent }) {
  const { items, tone } = block;
  if (tone === "tradeoffs") return <Tradeoffs items={items} copy={copy} />;
  if (tone === "steps") return <div className={styles.zhEditorialDark}><ol className={`${styles.zhFlowSteps} ${local.flow}`}>
    {items.map((item, i) => <li key={item.title}><span className={styles.zhFlowStepNumber}>{i + 1}</span><h3>{item.title}</h3><p>{item.text}</p></li>)}
  </ol></div>;
  if (tone === "jobs") return <ul className={`${styles.zhRoleGrid} ${local.roles}`}>{items.map(item => <li key={item.title}>
    {item.link && <Link href={item.link.href} prefetch={false}>
      <div className={styles.zhRolePortrait}><ClipboardList size={34} aria-hidden="true" /><h3>{item.title}</h3></div>
      <div className={styles.zhRoleCardCopy}><strong>{item.link.label}</strong><p>{item.text}</p></div>
    </Link>}
  </li>)}</ul>;
  if (tone === "matrix") return <div className={styles.jobGrid}>{items.map((item, i) => <article className={styles.job}
    key={item.title} data-letter={["R", "I", "A", "S", "E", "C"][i]}>
    <header><b aria-hidden="true">{i + 1}</b><h3>{item.title}</h3></header><p>{item.text}</p>
    {item.link && <TextLink item={item.link} />}
  </article>)}</div>;
  if (tone === "life") {
    const { scores } = career94SyntheticInterest();
    return <figure className={styles.zhLifeProfile}><div className={styles.zhLifeProfileGrid}>{items.map(item =>
      <article key={item.title} className={styles.zhLifeSnapshot}>
        <h3>{item.title}</h3><dl>{scores.map(({ axis, score }, index) => <div key={axis}>
          <dt>{axis} {copy.sampleLabels[index]}</dt><dd><span aria-hidden="true"><i style={{ width: `${score}%` }} /></span><b>{score}</b></dd>
        </div>)}</dl><p>{item.text}</p>
      </article>)}</div><figcaption>{copy.labels.retakeCaption}</figcaption></figure>;
  }
  const group = tone === "scope" ? styles.historyScope : tone === "pool" ? styles.pool
    : tone === "evidence" ? `${iq.equations} ${styles.slotResearch}` : styles.zhEditorialCards;
  const wrap = tone === "scope" ? local.scopeGrid : undefined;
  const cards = items.map(item => (tone === "pool" ? <div key={item.title}><h3>{item.title}</h3><p>{item.text}</p></div>
    : <article key={item.title} className={tone === "evidence" ? styles.evidence : undefined}>
      <h3>{item.title}</h3><p>{item.text}</p>{item.link && <TextLink item={item.link} />}
    </article>));
  return <div className={group}>{wrap ? <div className={wrap}>{cards}</div> : cards}</div>;
}

function ScrollBlock({ block, copy, id }: { block: Extract<Career94Block, { type: "rail" | "table" }>; copy: Career94FlagshipContent; id: string }) {
  const labelId = `${id}-title`;
  const scroll = { labelId, locale: copy.locale, assessment: "career94" as const };
  if (block.type === "table") {
    const design = {
      science: [styles.zhScienceTableWrap, styles.zhScienceTable],
      scoring: [styles.zhScoringTableSection, styles.zhScoringTable],
      career: [styles.zhCareerRoleExample, styles.zhCareerRoleTable],
      tools: [styles.zhCareerToolWrap, styles.table],
    }[block.layout];
    return <div className={design[0]}><HollandScrollRegion {...scroll} kind="table" hint={copy.swipe.table}>
      <table className={design[1]}>
        <caption id={labelId}>{block.title}</caption>
        <thead><tr>{block.columns.map(col => <th scope="col" key={col}>{col}</th>)}</tr></thead>
        <tbody>{block.rows.map((row, index) => <tr key={index} data-current={block.layout === "tools" && index === 0 || undefined}>
          {row.map((cell, col) => col === 0 ? <th key={col} scope="row"><Cell item={cell} /></th> : <td key={col}><Cell item={cell} /></td>)}
        </tr>)}</tbody>
      </table>
    </HollandScrollRegion></div>;
  }

  const props = { ...scroll, hint: copy.swipe.cards };
  if (block.layout === "timeline") return <figure className={styles.zhHistoryFigure}>
    <HollandScrollRegion {...props}><ol className={`${styles.zhHistoryTimeline} ${local.timeline}`}>
      {block.items.map(item => <li key={item.title}>
        <div><strong>{item.note}</strong><h4>{item.title}</h4><p>{item.text}</p></div><span aria-hidden="true" />
      </li>)}
    </ol></HollandScrollRegion>
    <figcaption id={labelId}>{block.title}{block.note && <p>{block.note}</p>}</figcaption>
  </figure>;

  if (block.layout === "decision") {
    const icons = [ClipboardList, Compass, Search];
    return <figure className={styles.zhCareerDecision}>
      <figcaption id={labelId}>{block.title}</figcaption>
      <HollandScrollRegion {...props}><ol className={styles.zhCareerDecisionList}>{block.items.map((item, index) => {
        const Icon = icons[index];
        return <li key={item.title}><span className={styles.zhCareerDecisionIcon}>{Icon && <Icon size={19} aria-hidden="true" />}</span>
          <h4>{item.title}</h4><p>{item.text}</p></li>;
      })}</ol></HollandScrollRegion>
    </figure>;
  }

  return <section className={styles.classroom} aria-labelledby={labelId}>
    <h3 id={labelId}>{block.title}</h3>
    {block.durations && <div className={styles.timebar} aria-hidden="true">{block.durations.map((days, i) => <span key={i} style={{ flex: days }}>{days}</span>)}</div>}
    <HollandScrollRegion {...props}><ol>{block.items.map(item => <li key={item.title}><h4>{item.title}</h4><p>{item.text}</p></li>)}</ol></HollandScrollRegion>
    {block.note && <p>{block.note}</p>}
  </section>;
}

function ChapterBlock({ block, copy, id }: { block: Career94Block; copy: Career94FlagshipContent; id: string }) {
  switch (block.type) {
    case "cards": return <Cards block={block} copy={copy} />;
    case "rail":
    case "table": return <ScrollBlock block={block} copy={copy} id={id} />;
    case "theory": return <div className={`${styles.zhScienceDiagram} ${local.theory}`}>
      <div className={styles.zhScienceTracks}>{[block.left, block.right].map(item => <article key={item.title}><h4>{item.title}</h4><p>{item.text}</p></article>)}</div>
      <div className={styles.zhScienceShared}><h4>{block.title}</h4><HollandFlagshipHexagon locale={copy.locale} /></div>
    </div>;
    case "formula":
      return <div className={styles.zhScoringMethod}>
        <figure className={styles.zhScoringPlot} aria-label={block.title}>
          <div className={styles.zhScoringFormula}><p>{block.title}</p><p className={styles.formula}>{block.formula}</p></div>
          {block.scale && <svg viewBox="0 0 460 190" aria-hidden="true">
            {[0, 25, 50, 75, 100].map(value => <g key={value}>
              <line className={styles.zhScoringGridLine} x1="58" x2="417" y1={155 - value * 1.3} y2={155 - value * 1.3} />
              <text x="45" y={155 - value * 1.3} textAnchor="end" dominantBaseline="central">{value}</text>
              <text x={58 + value * 3.59} y="182" textAnchor="middle">{1 + value / 25}</text>
            </g>)}
            <path className={styles.zhScoringArea} d="M58 155 417 25 417 155Z" />
            <path className={styles.zhScoringDiagonal} d="M58 155 417 25" />
            <path className={styles.zhScoringMarkerGuide} d="M58 57.5h269.25v97.5" />
            <circle className={styles.zhScoringDot} cx="327.25" cy="57.5" r="5" />
          </svg>}
          <figcaption>{block.text}</figcaption>
        </figure>
        <ol className={styles.zhScoringSteps}>{copy.labels.scoringSteps.map((step, index) => <li key={step.title}>
          <Link href={step.link?.href ?? "#career-scoring"} prefetch={false}>
            <span className={styles.zhScoringStepBadge} aria-hidden="true">{index + 1}</span>
            <div><h4>{step.title}</h4><p>{step.text}</p><span className={styles.zhScoringStepLink}>{step.link?.label}<ArrowRight size={15} aria-hidden="true" /></span></div>
          </Link>
        </li>)}</ol>
      </div>;
    case "scale":
      return <figure className={styles.zhAccuracyFigure}><strong>{block.title}</strong>
        <div className={`${styles.zhAccuracyPlot} ${local.axis}`}>
          <span className={styles.zhAccuracyChange}>{copy.labels.scoreGap}</span>
          <div className={styles.zhAccuracyScale}>{[0, 25, 50, 75, 100].map(value => {
            const point = block.points.find(point => point.value === value);
            return <div key={value} data-point={point ? value === block.points[0].value ? "from" : "to" : undefined}>
              <i aria-hidden="true" /><span>{value}</span>{point && <small>{point.label}</small>}
            </div>;
          })}</div>
        </div>
        <figcaption>{block.text}</figcaption>
      </figure>;
    case "links":
      return <ul className={styles.zhCalloutLinks}>{block.items.map(item => <li key={item.href}><TextLink item={item} /></li>)}</ul>;
    case "sample": {
      const { scores, code } = career94SyntheticInterest();
      return <div className={`${iq.split} ${styles.zhResultOverview}`}>
        <div className={styles.zhResultCopy}>
          <ul className={iq.checks}>{block.checklist.map(item => <li key={item}><Check size={19} aria-hidden="true" /><span>{item}</span></li>)}</ul>
          <TextLink item={copy.sample} className={styles.textLink} />
        </div>
        <figure className={`${iq.instrument} ${styles.zhResultFigure}`} data-tone="dark">
          <figcaption><h3>{block.title}</h3><p>{copy.sampleCaption}</p></figcaption>
          <Radar />
          <div className={`${styles.sampleCode} ${local.sampleScores}`}>{scores.map(({ axis, score }, i) => <div key={axis} data-score-axis={axis} data-letter={axis}>
            <span>{axis} {copy.sampleLabels[i]}</span><b>{score}</b>
          </div>)}</div>
          <p className={styles.zhFigureNote}><strong>{code}</strong> · {copy.sampleCodeNote}</p>
        </figure>
      </div>;
    }
    case "start": return <div className={styles.zhFlowStart}><Start item={copy.start} position="-mid" /></div>;
    case "faq": return <>
      <div className={iq.faqGroup}>{copy.faq.map(item => <details key={item.question} open>
        <summary>{item.question}</summary><p>{item.answer}</p>
      </details>)}</div>
      <div className={styles.zhFinish}>
        <h3>{copy.closing}</h3><Start item={copy.start} position="-closing" />
        <ul>{[...copy.promises].sort((a, b) => a.length - b.length).map(promise => <li key={promise}><Check size={17} aria-hidden="true" />{promise}</li>)}</ul>
      </div>
    </>;
  }
}

export function Career94Landing({ copy, question }: { copy: Career94FlagshipContent; question?: Career94FirstQuestion }) {
  const path = `/${copy.locale}${CAREER_ASSESSMENT_LANDING_PATH}`;
  const publisher = buildOrganizationJsonLd({ path: "/", ...copy.publisher, locale: copy.locale === "en" ? "en" : "zh" });
  const sameAs = FOOTER_SOCIAL_ITEMS.flatMap(({ key, href }) => {
    if (!href || !["x", "yt", "ig"].includes(key)) return [];
    const { origin, pathname } = new URL(href);
    return [origin + pathname];
  });
  const { scores, code, tie } = career94SyntheticInterest();
  const slots = copy.chapters.map((chapter, i) => ({
    id: chapter.id, title: chapter.title, question: chapter.label, tone: chapter.tone,
    number: String(i + 1).padStart(2, "0"),
  }));
  const content = Object.fromEntries(copy.chapters.map(chapter => [chapter.id, <div className={local.chapter} key={chapter.id}>
    <p className={styles.zhCareerIntro}>{chapter.lead}</p>
    {chapter.blocks.map((block, index) => <ChapterBlock key={index} block={block} copy={copy} id={`${chapter.id}-${index}`} />)}
  </div>]));
  return <main className={`${iq.page} ${styles.page} ${local.landing}`} data-career94-landing data-landing-locale={copy.locale}>
    <JsonLd id="free-assessment-page" data={{
      "@context": "https://schema.org", "@type": "WebPage", url: canonicalUrl(path),
      name: copy.heading.join(""), description: copy.description, inLanguage: copy.language, isAccessibleForFree: true, publisher: { "@id": publisher["@id"] },
    }} />
    <JsonLd id="free-assessment-breadcrumb" data={buildBreadcrumbJsonLd([
      ...[copy.breadcrumb.home, copy.breadcrumb.tests].map(item => ({ name: item.label, path: item.href })),
      { name: copy.brand, path },
    ])} />
    <JsonLd id="career94-organization" data={{ ...publisher, alternateName: copy.brand, sameAs }} />
    <JsonLd id="free-assessment-faq" data={buildFAQPageJsonLd([...copy.faq])} />
    <header className={`${iq.hero} ${styles.hero}`} data-career-hero>
      <div className={iq.wrap}>
        <nav aria-label={copy.brand}><TextLink item={copy.breadcrumb.home} /><span aria-hidden="true">/</span><TextLink item={copy.breadcrumb.tests} /><span aria-hidden="true">/</span><span aria-current="page">{copy.brand}</span></nav>
        <div className={iq.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{copy.eyebrow}</p>
            <h1>{copy.heading[0]}<span className={styles.heroSubtitle}>{copy.heading.slice(1).join("")}</span></h1>
            <p className={iq.heroIntro}>{copy.intro}</p>
            <div className={styles.actions}><Start item={copy.start} />
              <Link href={copy.sample.href} className={styles.heroLink} prefetch={false}>{copy.sample.label}<ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
            <div className={iq.trust}>{copy.promises.map(item => <span key={item}><Check size={15} aria-hidden="true" />{item}</span>)}</div>
            {copy.entryNote && <p className={styles.eyebrow}>{copy.entryNote}</p>}
          </div>
          <Career94HeroReport language={copy.language} profile={copy.sampleCaption} code={code} tie={tie.join("/")} labels={copy.samplePreview}
            scores={scores.map(({ axis, score }, i) => ({ code: axis, score, label: copy.sampleLabels[i] }))} />
        </div>
      </div>
    </header>
    {question && <Career94FirstAnswer question={question} href={copy.start.href} {...copy.first} resume={copy.resume} />}
    <AssessmentEditorialSlots slots={slots} content={content} labels={{
      navigation: copy.toc, sectionCount: count => `${count} ${copy.labels.sections}`,
    }} />
    <div className={`${iq.wrap} ${local.editorial}`}>
      <aside data-career94-editorial>
        <p>{copy.editorial.team}</p><p>{copy.editorial.version} · <time dateTime={copy.editorial.reviewed}>{copy.editorial.reviewed}</time></p>
        <ul className={styles.zhCalloutLinks}>{copy.editorial.links.map(item => <li key={item.href}><TextLink item={item} /></li>)}</ul>
      </aside>
    </div>
    <HollandFlagshipSticky href={copy.start.href} label={copy.start.label} name={copy.brand} eventProperties={{}} />
  </main>;
}
