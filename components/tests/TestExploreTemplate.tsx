import { VisualFAQ, VisualQuestion, VisualFinish, faqTitle, faqCaption } from "@/components/entertainment/landing/VisualSections";
import { VisualHero } from "@/components/entertainment/landing/VisualHero";
import { CollectionLayout } from "@/components/entertainment/landing/CollectionLayout";
import { collectionEntry } from "@/components/entertainment/landing/collection";
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { StartTestButton } from "@/components/tests/StartTestButton";
import styles from "./test-explore-template.module.css";

type ExploreLink = { href: string; label: string };
type ExploreProfile = {
  id?: string;
  guideSummary?: string;
  descriptionSupplement?: ReactNode;
  range: string;
  title: string;
  lead: string;
  scene?: string;
  friction?: string;
  image?: { src: string; alt: string };
  link?: ExploreLink;
  followUp?: ExploreLink;
  badges?: readonly string[];
};
type ExploreCopy = {
  title: string; headline: string; description: string; start: string; stylesLink: string; trust: string;
  benefitsTitle: string; facts: string; benefits: readonly (readonly [string, string])[];
  stylesTitle: string; scene: string; friction: string;
  exploreTitle: string; explore: readonly (readonly [string, string, string])[];
  compareTitle: string; columns: readonly string[]; compare: readonly (readonly string[])[];
  faqTitle: string; faq: readonly (readonly [string, string])[];
  method: string; formula: string; guide: string;
};

type ExploreTemplateProps = {
  inlineStart?: ReactNode;
  copy: ExploreCopy;
  start: string;
  guideHref: string;
  sample: ReactNode;
  insight: ReactNode;
  afterProfiles?: ReactNode;
  profilesIntro?: ReactNode;
  rules: ReactNode;
  characterSlot?: boolean;
  slot?: "A" | "B" | "C";
  heading?: ReactNode;
  endStartLabel?: string;
  heroLinks?: ReactNode;
  methodSupplement?: ReactNode;
  relatedSupplement?: ReactNode;
  profilesId: string;
  profiles: readonly ExploreProfile[];
  exploreLinks: readonly string[];
  compareLinks: readonly (string | null)[];
  rootAttributes?: Record<`data-${string}`, string>;
};

export function TestExploreMethod({ children, mark, supplement }: { children: ReactNode; mark?: boolean; supplement?: ReactNode }) {
  return <section className={styles.insightBand} data-ent-module={mark ? "method" : undefined}>
    <div className={styles.insightInner}>{children}</div>
    {supplement}
  </section>;
}

export function TestExploreTemplate({
  inlineStart, copy, start, guideHref, sample, insight, afterProfiles, profilesIntro, rules, profilesId, profiles, exploreLinks, compareLinks, rootAttributes, characterSlot, heading, endStartLabel, heroLinks, methodSupplement, relatedSupplement, slot,
}: ExploreTemplateProps) {
  const activeSlot = slot ?? (characterSlot ? "C" : undefined);
  const contractMarker = (name: string) => activeSlot ? name : undefined;
  const route = /^\/(en|zh|zh-TW)\/tests\/explore\/([a-z0-9-]+)\/take(?:[?#]|$)/.exec(start);
  const [,lang,slug] = route ?? ["","",""];
  const entry = collectionEntry(slug,lang);
  const t=(en:string,zh:string,tw:string)=>lang==="en"?en:lang==="zh-TW"?tw:zh;
  const finishTitle = entry?.family==="practice" ? t("Which questions will make you pause?","哪一道题会让你多想一下？","哪一道題會讓你多想一下？")
    : entry?.family==="dimensions"||entry?.family==="scale"||entry?.family==="typing" ? t("Which part of your result will surprise you?","哪一项结果会让你意外？","哪一項結果會讓你意外？")
    : slug==="aura-color"?t("Which colors will you get?","你的光环会是哪几种颜色？","你的光環會是哪幾種顏色？")
    :t("Can you predict your match?","你能猜中自己的结果吗？","你能猜中自己的結果嗎？");
  const lead = <>
          {!entry && copy.headline && <p className={styles.eyebrow}>{copy.headline}</p>}
          <h1>{heading ?? copy.title}</h1>
          <p className={styles.lead}>{copy.description}</p>
          {entry && slug==="my-little-pony-character-quiz" && lang==="en" && <p>In this My Little Pony test, your choices between friends shape your pony match.</p>}
          {entry && slug==="hogwarts-house-quiz" && lang==="zh-TW" && <p>這份哈利波特學院分類測驗會保留所有並列最高的學院。</p>}
          <div id="take-test" className={styles.actions} data-questionnaire-take-entry>
            <StartTestButton href={start} className={styles.primary} characterLanding={Boolean(activeSlot)}>{copy.start}<span aria-hidden> →</span></StartTestButton>
            <a href={`#${profilesId}`}>{copy.stylesLink}<span aria-hidden> ↓</span></a>
          </div>
          {entry ? <div data-hero-facts="">
            {copy.trust.split(/\s*[·•✓]\s*/u).filter(Boolean).map((fact, i) => <span key={i}>{fact}</span>)}
          </div> : <p className={styles.trust}>{copy.trust}</p>}
          {heroLinks}
  </>;
  const hero = entry ? (
    <VisualHero moduleName={contractMarker("hero")} lead={lead} deck={sample} />
  ) : (
    <section className={styles.hero} data-ent-module={contractMarker("hero")}>
      <div className={styles.heroInner}><div>{lead}</div>{sample}</div>
    </section>
  );
  const sections = <>
    <section className={styles.section} data-ent-module={contractMarker("summary")}>
      <h2>{copy.benefitsTitle}</h2>
      <p className={styles.facts} data-ent-summary={contractMarker("")}>{copy.facts}</p>
      <div className={styles.threeColumns}>{copy.benefits.map(([title, body]) =>
        <article key={title} data-ent-deliverable={contractMarker("")}><h3>{title}</h3><p>{body}</p></article>
      )}</div>
    </section>

    <TestExploreMethod mark={Boolean(activeSlot)} supplement={methodSupplement}>{insight}
      {entry && <div id="questionnaire-method">
        {!characterSlot && <p className={styles.formula} data-ent-formula={contractMarker("")}>{copy.formula}</p>}
        {copy.headline && /IPIP|MFQ|SECS|PPS|同人|粉絲|非官方|fan (edition|quiz)|unofficial|adult|成年|18\+/i.test(copy.headline) && <p>{copy.headline}</p>}
        {rules}</div>}
    </TestExploreMethod>

    <section id={profilesId} className={styles.section} data-ent-module={contractMarker("profiles")}>
      <h2>{copy.stylesTitle}</h2>
      {profilesIntro}
      <div className={styles.styleGrid}>{profiles.map(({ id, range, title, lead, scene, friction, image, link, followUp, badges, guideSummary, descriptionSupplement }) =>
        <article key={id ?? title} className={styles.styleCard} data-ent-result-id={id}>
          {image && !guideSummary && <Image className={styles.profileImage} src={image.src} alt={image.alt} width={540} height={540} unoptimized />}
          <p className={styles.range}>{range}</p>
          <h3 data-ent-title={contractMarker("")}>{title}</h3><p data-ent-hook={contractMarker("")}>{lead}</p>
          {badges && <ul className={styles.profileBadges}>{badges.map(badge => <li key={badge}>{badge}</li>)}</ul>}
          {(scene || friction) && <dl>
            {scene && <div data-ent-scene={contractMarker("")}><dt>{copy.scene}</dt><dd>{scene}</dd></div>}
            {friction && <div><dt>{copy.friction}</dt><dd>{friction}</dd></div>}
          </dl>}
          {descriptionSupplement}
          {(link || followUp) && <div className={styles.profileLinks}>
            {link && <Link href={link.href} prefetch={false} data-ent-guide={contractMarker("")}>
              {guideSummary && image && <Image className={styles.profileImage} src={image.src} alt={image.alt} width={540} height={322} unoptimized />}
              <span>{link.label}<span aria-hidden> →</span></span>
              {guideSummary && <p>{guideSummary}</p>}
            </Link>}
            {followUp && <Link href={followUp.href} data-ent-assessment={contractMarker("")}>{followUp.label}<span aria-hidden> →</span></Link>}
          </div>}
        </article>
      )}</div>
    </section>

    {afterProfiles && <div data-test-explore-editorial data-ent-module={contractMarker("interpretation")}>{afterProfiles}</div>}

    <section className={styles.section} data-ent-module={contractMarker("related")}>
      <h2>{copy.exploreTitle}</h2>
      <div className={styles.threeColumns}>{copy.explore.map(([title, body, label], index) =>
        <article key={title}><h3>{title}</h3><p>{body}</p><Link href={exploreLinks[index]}>{label}<span aria-hidden> →</span></Link></article>
      )}</div>
      {relatedSupplement}
    </section>

    <section className={styles.section} aria-labelledby="test-explore-compare" data-ent-module={contractMarker("comparison")}>
      <h2 id="test-explore-compare">{copy.compareTitle}</h2>
      <table className={styles.compare} role="table" aria-labelledby="test-explore-compare">
        <thead role="rowgroup"><tr role="row">{copy.columns.map(label => <th role="columnheader" scope="col" key={label}>{label}</th>)}</tr></thead>
        <tbody role="rowgroup">{copy.compare.map(([name, ...cells], index) => {
          const target = compareLinks[index];
          return <tr role="row" key={name}>
            <th role="rowheader" scope="row">{target ? <Link href={target}>{name}</Link> : name}</th>
            {cells.map((cell, column) => <td role="cell" key={cell}><span className={styles.mobileLabel} aria-hidden>{copy.columns[column + 1]}</span>{cell}</td>)}
          </tr>;
        })}</tbody>
      </table>
    </section>
  </>;
  const actions = (
          <div className={styles.actions}>
            <StartTestButton href={start} className={styles.primary}>{endStartLabel ?? copy.start}<span aria-hidden> →</span></StartTestButton>
            <Link href={guideHref}>{copy.guide}<span aria-hidden> →</span></Link>
          </div>
  );
  const questions = entry ? (
    <div data-test-explore-reference data-ent-module={contractMarker("reference")}>
      <VisualFAQ id="questionnaire-faq" caption={faqCaption(lang)} title={copy.faqTitle===faqCaption(lang)?faqTitle(lang,copy.title):copy.faqTitle}>
        {copy.faq.map(([question,answer],i)=><VisualQuestion key={question} marker={contractMarker("")} open={i<3} question={question}>{answer}</VisualQuestion>)}
      </VisualFAQ>
    </div>
  ) : (
    <div data-test-explore-reference data-ent-module={contractMarker("reference")}>
      <section className={styles.section}>
        <h2 id="questionnaire-faq">{copy.faqTitle}</h2>
        <div className={styles.faq}>{copy.faq.map(([question, answer], index) =>
          <VisualQuestion key={question} marker={contractMarker("")} open={index < 3} question={question}>{answer}</VisualQuestion>
        )}</div>
      </section>

      <section className={styles.method} aria-labelledby="questionnaire-method">
        <div className={styles.section}>
          <h2 id="questionnaire-method">{copy.method}</h2>
          <p className={styles.formula} data-ent-formula={contractMarker("")}>{copy.formula}</p>
          {rules}
          {actions}
        </div>
      </section>
    </div>
  );
  if(!entry) return <main className={styles.page} data-test-explore-template data-ent-landing={contractMarker("")} data-ent-slot={activeSlot} {...rootAttributes}>{hero}{sections}{questions}</main>;
  // Keep all combinations in the authored section. Summarize just the five base traits.
  const traits = slug === "likable-person-test";
  const summary = traits ? profiles.filter(({id}) => id && ["warmth", "follow-through", "lightness", "curiosity", "boundaries"].includes(id)) : profiles;
  const rows=summary.map(({id,title,range,lead},index)=>({
    id:id ?? "profile-"+(index+1), name: range || title, detail:lead || title
  }));
  return <CollectionLayout slug={slug} lang={lang}
    attributes={{className:styles.page,"data-test-explore-template":true,"data-ent-landing":contractMarker(""),"data-ent-slot":activeSlot,...rootAttributes}}
    hero={hero} start={inlineStart} sections={<>{sections}<div className={styles.section}><Link href={guideHref}>{copy.guide} →</Link></div></>} questions={questions}
    closing={<VisualFinish title={finishTitle} intro={slug==="aura-color"?t("Choose your response to 21 everyday moments and see which colors share the lead.","凭直觉选完 21 个日常场景，看看哪几种颜色最能代表你的表达方式。","憑直覺選完 21 個日常情境，看看哪幾種顏色最能代表你的表達方式。"):copy.title+" · "+copy.compare[0][3]}
      action={<StartTestButton href={start} className={styles.primary}>{endStartLabel??copy.start} →</StartTestButton>}
      facts={copy.trust.split(/\s*[·•✓]\s*/u).filter(Boolean)} />}
    links={[[profilesId,copy.stylesLink],["test-explore-compare",copy.compareTitle],["questionnaire-faq",copy.faqTitle]]}
    columns={traits ? (lang === "en" ? ["Traits", "At a glance"] : lang === "zh-TW" ? ["特質", "快速查閱"] : ["特质", "快速查阅"]) : undefined}
    rows={rows} />;
}
