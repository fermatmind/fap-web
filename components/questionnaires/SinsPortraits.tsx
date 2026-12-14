import assets from "./sinsPortraits.json";
import styles from "./SinsPortraits.module.css";

export type Trait = keyof typeof assets;
export const sins = (Object.keys(assets) as Trait[]).filter(key => assets[key].track === "sin");

export function SinsPortraits({ locale, profileId, lazy = false }: {
  locale: string;
  profileId: string;
  lazy?: boolean;
}) {
  const sin = sins.find(key => assets[key].profileId === profileId);
  if (!sin || !Object.hasOwn(assets[sin].labels, locale)) return null;
  const virtue = assets[sin].pair as Trait;
  return (
    <div className={styles.pair} dir={locale === "ar" ? "rtl" : "ltr"} data-pair={profileId}>
      {[sin, virtue].map(key => {
        const label = assets[key].labels[locale as keyof typeof assets.pride.labels];
        return (
          <figure key={key}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assets[key].src} width={800} height={800} alt={label}
              loading={lazy ? "lazy" : "eager"} decoding="async" />
            <figcaption>{label}</figcaption>
          </figure>
        );
      })}
      <span aria-hidden="true">×</span>
    </div>
  );
}
