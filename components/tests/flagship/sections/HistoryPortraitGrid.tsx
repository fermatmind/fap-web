import { validatePortraits } from "@/lib/tests/flagshipValidation";
import Image from "next/image";
import Link from "next/link";
import type { FlagshipPortrait } from "@/content/tests/flagship/schema";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { globalHistoryPortraitPath, globalHistoryResultPath } from "@/lib/entertainment/global-history/config";
import { findHistoryPerson } from "@/lib/entertainment/global-history/people";
import styles from "@/components/tests/holland-flagship.module.css";

export function HistoryPortraitGrid({ locale, stories, holland = false }: {
  locale: DisplayLocale;
  stories: readonly FlagshipPortrait[];
  holland?: boolean;
}) {
  validatePortraits(stories);
  return <ul className={styles.zhRoleGrid}>
    {stories.map(({ personId, evidenceId, activity, interest, displayName, reflection }) => {
      const person = findHistoryPerson(personId);
      if (!person) throw new Error(`Unknown history person: ${personId}`);
      return <li key={personId} data-holland-role-person={holland ? personId : undefined} data-flagship-portrait={holland ? undefined : personId}>
        <Link href={`${globalHistoryResultPath(locale, personId)}#${evidenceId}`} prefetch={false}>
          <div className={styles.zhRolePortrait}>
            <Image src={globalHistoryPortraitPath(personId)} alt="" width={108} height={108} />
            <h3>{displayName ?? (locale === "zh-TW" ? person.name["zh-TW"] ?? person.name.zh : person.name[locale])}</h3>
          </div>
          <div className={styles.zhRoleCardCopy}>
            <strong>{interest}</strong>
            <p>{activity}</p>
            {reflection && <p>{reflection}</p>}
          </div>
        </Link>
      </li>;
    })}
  </ul>;
}
