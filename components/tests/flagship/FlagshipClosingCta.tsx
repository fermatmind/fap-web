import { Check } from "lucide-react";
import type { FlagshipClosingCopy, FlagshipPrimaryCta } from "@/content/tests/flagship/schema";
import { FlagshipPrimaryLink } from "./FlagshipHero";
import styles from "../holland-flagship.module.css";

export function FlagshipClosingCta({ title, subtitle, primaryCta, trustBadges, id }: FlagshipClosingCopy & {
  primaryCta: FlagshipPrimaryCta; id?: string;
}) {
  return <div className={styles.zhFinish} id={id}>
    <h3>{title}</h3>
    <p>{subtitle}</p>
    <FlagshipPrimaryLink cta={primaryCta} />
    <ul>{[...trustBadges].sort((first, second) => first.length - second.length).map(benefit =>
      <li key={benefit}><Check size={17} aria-hidden />{benefit}</li>)}</ul>
  </div>;
}
