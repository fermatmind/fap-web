import { foundationEnabled } from "@/components/entertainment/landing/foundation/rollout";
import { Master } from "@/components/entertainment/landing/Master";
import { pilots } from "@/components/entertainment/landing/registry";
import { itemList, anchor } from "@/components/entertainment/landing/product";
import { JsonLd } from "@/components/seo/JsonLd";
import theme from "@/components/entertainment/landing/landing.module.css";
import Link from "next/link";
import { ExploreLandingSchema } from "@/components/tests/ExploreLandingSchema";
import { FriendshipEvidenceReading } from "@/components/friendship/FriendshipEvidenceReading";
import { FriendshipLandingSamples } from "@/components/friendship/FriendshipLandingSamples";
import {
  FriendshipNav,
  resourceMetadata,
} from "@/components/friendship/PublicContent";
import RikaidoComparison from "@/components/friendship/RikaidoComparison";
import { resolveLocale } from "@/lib/i18n/getDict";
import { PUBLIC_PATH, title } from "@/lib/friendship/core";
import { friendshipLandingCopy } from "@/lib/friendship/landingCopy";
import {
  friendshipCopy,
  friendshipSourceLocale,
} from "@/lib/friendship/traditional";
import styles from "@/components/tests/test-explore-template.module.css";
import friendshipStyles from "@/components/friendship/friendship-landing.module.css";
import "@/components/friendship/friendship.css";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  return resourceMetadata(
    locale === "zh-TW" ? locale : resolveLocale(locale),
    "home",
  );
}

const scoreBands = [90, 73, 50, 27, 0];
const resourcePaths = ["/how-to-play", "/questions", "/scores"] as const;

export default async function Page({ params }: PageProps) {
  const { locale: raw } = await params;
  const locale = raw === "zh-TW" ? raw : resolveLocale(raw);
  const base = `/${locale}${PUBLIC_PATH}`;
  const copy = friendshipLandingCopy[locale];
  const localized = friendshipCopy(locale);
  const [eyebrow, heading, lead, trust, start] = copy.hero;
  if(foundationEnabled("friendship-quiz", locale)){
    const {NativeLanding}=await import("@/components/entertainment/landing/foundation/Native")
    const {default:Friendship}=await import("@/components/friendship/FriendshipClient")
    return <NativeLanding schema={items => (
      <ExploreLandingSchema id={`friendship-game-${locale}`} title={heading}
        description={lead} path={base} locale={locale} faq={items} />
    )} data={{slug:"friendship-quiz",lang:locale,title:heading,intro:lead,engine:"friendship"}}><Friendship locale={resolveLocale(raw)}/></NativeLanding>
  }
  const [joinLink, offlineLink, sampleLink, compareLink] = copy.heroLinks;
  const [summaryTitle, facts] = copy.summary;
  const [methodTitle, formula, exampleTitle, example] = copy.method;
  const [profilesTitle, profilesIntro, scoreGuide] = copy.profiles;
  const [interpretationTitle, interpretations] = copy.interpretation;
  const [relatedTitle, related] = copy.related;
  const [referenceTitle, boundaryTitle, boundary] = copy.reference;

  const rows = scoreBands.map((min, i) => ({
    id: "score-" + min,
    name: min + "–" + (i === 0 ? 100 : scoreBands[i - 1] - 1) + "%",
    detail: copy.bandNotes[i],
  }));
  return (
    <>
      <Master
        slug="friendship-quiz"
        definition={pilots["friendship-quiz"]}
        lang={locale}
        attributes={{
          className: styles.page + " " + theme.page,
          ...{
            "data-test-explore-template": true,
            "data-ent-landing": true,
            "data-ent-slot": "B",
          },
        }}
        slots={{
          schema: null,
          start: null,
          contents: null,
          questions: null,
          closing: null,
          hero: (
            <section className={theme.sky} data-ent-module="hero">
              <div className={theme.hero}>
                <div>
                  <p style={{ color: "var(--sun)" }}>{eyebrow}</p>
                  <h1>{heading}</h1>
                  <p>{lead}</p>
                  <div id="create" className={`${styles.actions} scroll-mt-24`}>
                    <a
                      className={theme.start}
                      href={`${base}/take`}
                      data-ent-start
                    >
                      {start}
                      <span aria-hidden> →</span>
                    </a>
                    <a href="#friendship-bands">
                      {profilesTitle}
                      <span aria-hidden> ↓</span>
                    </a>
                  </div>
                  <p>{trust}</p>
                  <div className={theme.actions}>
                    <Link href={`${base}/how-to-play#received-invite`}>
                      {joinLink}
                    </Link>
                    <Link href={`${base}/questions#quick-round`}>
                      {offlineLink}
                    </Link>
                    <Link href={`${base}/scores#sample-score`}>
                      {sampleLink}
                    </Link>
                    <a href="#rikaido-alternative">{compareLink}</a>
                  </div>
                </div>
                <div style={{ color: "var(--ink)" }}>
                  <FriendshipLandingSamples
                    locale={locale}
                    copy={copy.sample}
                  />
                </div>
              </div>
            </section>
          ),
          sections: (
            <>
              <section className={styles.section} data-ent-module="summary">
                <h2>{summaryTitle}</h2>
                <p className={styles.facts} data-ent-summary>
                  {facts}
                </p>
                <div className={styles.threeColumns}>
                  {copy.deliverables.map(([name, description]) => (
                    <article key={name} data-ent-deliverable>
                      <h3>{name}</h3>
                      <p>{description}</p>
                    </article>
                  ))}
                </div>
              </section>

              <section className={styles.insightBand} data-ent-module="method">
                <div className={styles.insightInner}>
                  <div>
                    <h2>{methodTitle}</h2>
                    <p className={styles.formula} data-ent-formula>
                      {formula}
                    </p>
                    <h3>{exampleTitle}</h3>
                    <p>{example}</p>
                  </div>
                  <ol className={friendshipStyles.methodSteps}>
                    {copy.steps.map(([name, description]) => (
                      <li key={name}>
                        <h3>{name}</h3>
                        <p>{description}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>

              <section
                id="friendship-bands"
                className={styles.section}
                data-ent-module="profiles"
              >
                <h2>{profilesTitle}</h2>
                <p>{profilesIntro}</p>
                <div className={styles.styleGrid}>
                  {scoreBands.map((min, index) => (
                    <article
                      key={min}
                      id={anchor(rows[index].id)}
                      className={styles.styleCard}
                      data-friendship-band={min}
                    >
                      <p className={styles.range}>
                        {min}–{index === 0 ? 100 : scoreBands[index - 1] - 1}%
                      </p>
                      <h3>
                        {localized(title(min, friendshipSourceLocale(locale)))}
                      </h3>
                      <p>{copy.bandNotes[index]}</p>
                    </article>
                  ))}
                </div>
                <p className={friendshipStyles.guide}>
                  <Link href={`${base}/scores`}>
                    {scoreGuide}
                    <span aria-hidden> →</span>
                  </Link>
                </p>
              </section>

              <section
                className={styles.section}
                data-ent-module="interpretation"
              >
                <h2>{interpretationTitle}</h2>
                <div className={styles.threeColumns}>
                  {interpretations.map(([name, description]) => (
                    <article key={name} data-ent-interpretation>
                      <h3>{name}</h3>
                      <p>{description}</p>
                    </article>
                  ))}
                </div>
              </section>

              <section className={styles.section} data-ent-module="related">
                <h2>{relatedTitle}</h2>
                <div className={styles.threeColumns}>
                  {related.map(([name, description, link], index) => (
                    <article key={name}>
                      <h3>{name}</h3>
                      <p>{description}</p>
                      <Link href={`${base}${resourcePaths[index]}`}>
                        {link}
                        <span aria-hidden> →</span>
                      </Link>
                    </article>
                  ))}
                </div>
                <FriendshipNav locale={locale} />
              </section>

              <div
                className={`${styles.section} ${friendshipStyles.comparison}`}
                data-ent-module="comparison"
              >
                <RikaidoComparison locale={locale} />
              </div>

              <section className={styles.section} data-ent-module="reference">
                <h2>{referenceTitle}</h2>
                <div className={styles.faq}>
                  {copy.faq.map(([question, answer], index) => (
                    <details key={question} open={index < 3} data-ent-faq>
                      <summary>{question}</summary>
                      <p data-ent-faq-answer>{answer}</p>
                    </details>
                  ))}
                  <details data-ent-boundary>
                    <summary>{boundaryTitle}</summary>
                    <p>{boundary}</p>
                    <FriendshipEvidenceReading locale={locale} />
                  </details>
                </div>
                <div className={styles.actions}>
                  <a className={styles.primary} href={`${base}/take`}>
                    {start}
                    <span aria-hidden> →</span>
                  </a>
                </div>
              </section>
            </>
          ),
        }}
      />
      <ExploreLandingSchema
        id={`friendship-game-${locale}`}
        title={heading}
        description={facts}
        path={base}
        locale={locale}
        faq={copy.faq}
      />
      <JsonLd id="ent-result-list" data={itemList(rows)} />
    </>
  );
}
