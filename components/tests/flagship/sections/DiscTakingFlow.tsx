import Link from "next/link";
import type { DiscChapter, FlagshipLink, FlagshipPrimaryCta } from "@/content/tests/flagship/schema";
import { FlagshipPrimaryLink } from "../FlagshipHero";
import base from "../../holland-flagship.module.css";
import styles from "./disc-taking-flow.module.css";

export function DiscTakingFlow({ chapter, sample, cta }: {
  chapter: DiscChapter;
  sample: FlagshipLink;
  cta: FlagshipPrimaryCta;
}) {
  const steps = chapter.blocks.find(block => block.type === "cards");
  const start = chapter.blocks.find(block => block.type === "start");
  if (!steps || steps.variant !== "steps" || steps.items.length !== 3 || !start) {
    throw new Error("Incomplete DISC taking flow");
  }

  return <div className={base.zhEditorialBody + " " + base.zhEditorialDark}>
    <p className={base.zhFlowIntro}>{chapter.lead}</p>
    <ol className={base.zhFlowSteps + " " + styles.steps} aria-label={chapter.label}>
      {steps.items.map(({ title, text, fields, link }, index) => (
        <li key={title}>
          <span className={base.zhFlowStepNumber} aria-hidden="true">{index + 1}</span>
          <h3>{title}</h3>
          <p>{text}{link && <> <a className={base.zhInlineLink} href={link.href}>{link.label}</a></>}</p>
          {fields?.map(field => (
            <div className={base.zhFlowExample} key={field.label}>
              <span>{field.label}</span>
              <p>{field.text}{index === 2 && <> <Link prefetch={false} className={base.zhInlineLink} href={sample.href}>{sample.label}</Link></>}</p>
            </div>
          ))}
        </li>
      ))}
    </ol>
    <div className={base.zhFlowStart}><FlagshipPrimaryLink cta={{ ...cta, testId: "disc-entry-mid" }} /></div>
    {cta.href && <div className={styles.trust} data-start-note>{start.reassurance}</div>}
  </div>;
}
