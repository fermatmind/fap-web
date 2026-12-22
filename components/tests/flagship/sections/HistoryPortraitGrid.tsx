import { landingPortraits } from "@/content/tests/iq-master/entries/media";
import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import { validatePortraits } from "@/lib/tests/flagshipValidation";
import Image from "next/image";
import Link from "next/link";
import type { FlagshipPortrait } from "@/content/tests/flagship/schema";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { globalHistoryResultPath } from "@/lib/entertainment/global-history/config";
import { findHistoryPerson } from "@/lib/entertainment/global-history/people";
import styles from "@/components/tests/holland-flagship.module.css";

export function HistoryPortraitGrid({ locale, stories, layout, holland = false }: {
  locale: DisplayLocale;
  stories: readonly FlagshipPortrait[];
  layout?: "archetypeCases";
  holland?: boolean;
}) {
  const t = wording(locale);
  validatePortraits(stories, layout);
  return <ul className={styles.zhRoleGrid}>
    {stories.map(({ personId, evidenceId, activity, interest, displayName, reflection, alternatives, prompt }) => {
      const person = findHistoryPerson(personId);
      if (!person) throw new Error(`Unknown history person: ${personId}`);
      if (layout === "archetypeCases") return (
        <li key={personId} data-flagship-portrait={personId}>
          <header>
            <small>{interest}</small>
            <h3>{t("对照视角　", "對照視角　", "Compare · ")}{alternatives}</h3>
          </header>
          <div>
            <Image src={landingPortraits.history.src(personId)} alt={landingPortraits.history.alt} width={52} height={52} />
            <div>
              <Link href={`${globalHistoryResultPath(locale, personId)}#${evidenceId}`} prefetch={false}>
                {displayName ?? person.name.zh}{t(" · 查看站内史料", " · 查看站內史料", " · View the documented episode")}
              </Link>
              <p>{activity}</p>
            </div>
          </div>
          <p>{prompt}</p>
        </li>
      );
      return <li key={personId} data-holland-role-person={holland ? personId : undefined} data-flagship-portrait={holland ? undefined : personId}>
        <Link href={`${globalHistoryResultPath(locale, personId)}#${evidenceId}`} prefetch={false}>
          <div className={styles.zhRolePortrait}>
            <Image src={landingPortraits.history.src(personId)} alt={landingPortraits.history.alt} width={108} height={108} />
            <h3>{displayName ?? (locale === "zh-TW" ? person.name["zh-TW"] ?? person.name.zh : person.name[locale])}</h3>
          </div>
          <div className={styles.zhRoleCardCopy}>
            <strong>{interest}</strong>
            <p>{activity}</p>
            {reflection && <p>{reflection}</p>}
            {alternatives && <p><b>{t("换成今天的你　", "換成是你　", "In your life · ")}</b>{alternatives}</p>}
            {prompt && <p><b>{t("问自己　", "問自己　", "Ask yourself · ")}</b>{prompt}</p>}
          </div>
        </Link>
      </li>;
    })}
  </ul>;
}
