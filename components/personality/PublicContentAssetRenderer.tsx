import {MotivationGallery} from "@/components/topics/reading/MotivationGallery";
import {sanitizeCmsHtml} from "@/lib/cms/sanitizeCmsRichText";
import type { resolveDirectory } from "@/lib/personality/gallery";
import { TraitGallery } from "@/components/topics/reading/TraitGallery";
import reading from "@/components/topics/reading/reading.module.css";
import { Breadcrumb } from "@/components/breadcrumb/Breadcrumb";
import { bigFiveReading, isBigFiveDetail } from "@/lib/personality/bigFiveReading";
import {ReadingHero, Chapters} from "@/components/topics/reading/Reading";
import Link from "next/link";
import { ArrowRight, BookOpen, ShieldCheck } from "lucide-react";
import { SanitizedCmsHtml } from "@/components/content/SanitizedCmsHtml";
import { enneagramTypeLabel } from "@/lib/personality/enneagramPublicRoutes";
import { PublicReviewStatus } from "@/components/public-content/PublicReviewStatus";
import { EnneagramEditorialSupplement } from "@/components/personality/EnneagramEditorialSupplement";
import { buttonVariants } from "@/components/ui/button";
import { renderSimpleMarkdown } from "@/lib/content/renderSimpleMarkdown";
import type { PersonalityPublicContentAsset, PersonalityPublicContentSection } from "@/lib/cms/personality-public-content-assets";
import { localizedPath, type Locale } from "@/lib/i18n/locales";
import { isHumanReviewCompleted } from "@/lib/public-content/publicReview";

type AssetDisplayLocale = Locale | "zh-TW";

function entityLabel(asset: PersonalityPublicContentAsset, locale: AssetDisplayLocale): string {
  if (asset.entityType === "hub") {
    return asset.framework === "enneagram" ? (locale !== "en" ? "九型人格" : "Enneagram") : locale !== "en" ? "大五人格" : "Big Five";
  }

  const labels: Record<PersonalityPublicContentAsset["entityType"], Record<AssetDisplayLocale, string>> = {
    hub: { en: "Big Five", zh: "大五人格", "zh-TW": "大五人格" },
    domain: { en: "Domain", zh: "维度", "zh-TW": "維度" },
    polarity: { en: "Pole", zh: "高低极", "zh-TW": "高低端" },
    facet_hub: { en: "Facets", zh: "细分面", "zh-TW": "面向" },
    facet_detail: { en: "Facet Detail", zh: "细分面向详情", "zh-TW": "面向詳情" },
    center: { en: "Center", zh: "中心", "zh-TW": "中心" },
    core_type: { en: "Core type", zh: "核心型", "zh-TW": "核心型" },
    wing: { en: "Wing", zh: "翼型", "zh-TW": "翼型" },
    instinctual_subtype: { en: "Instinctual subtype", zh: "本能副型", "zh-TW": "本能副型" },
  };

  return labels[asset.entityType][locale];
}

function frameworkCta(asset: PersonalityPublicContentAsset, locale: AssetDisplayLocale): { href: string; label: string } {
  if (asset.framework === "enneagram") {
    return {
      href: locale === "zh-TW" ? "/zh-TW/tests/enneagram-personality-test-nine-types" : localizedPath("/tests/enneagram-personality-test-nine-types", locale),
      label: locale === "zh-TW" ? "開始九型人格免費測驗" : locale === "zh" ? "开始九型人格免费测试" : "Start the free Enneagram test",
    };
  }

  return {
    href: "/"+locale+"/tests/big-five-personality-test-ocean-model",
    label: locale === "zh-TW" ? "開始大五人格免費測驗" : locale === "zh" ? "开始大五人格免费测试" : "Start the free Big Five test",
  };
}

export function SectionBody({ section, locale }: { section: PersonalityPublicContentSection; locale: AssetDisplayLocale }) {
  // Traditional links have already been projected by the content authority.
  const renderLocale = locale === "zh-TW" ? undefined : locale;
  if (section.bodyHtml.trim()) {
    return <SanitizedCmsHtml allowImages={false} className="fm-content-page-prose" html={section.bodyHtml} locale={renderLocale} />;
  }

  if (section.bodyMd.trim()) {
    return <div className="fm-content-page-prose">{renderSimpleMarkdown(section.bodyMd, { allowImages: false, locale: renderLocale, minimumHeadingLevel: 3 })}</div>;
  }

  return null;
}

function hasRenderableSectionBody(section: PersonalityPublicContentSection): boolean {
  return Boolean(section.bodyMd.trim() || section.bodyHtml.trim());
}

function formatAuthorityDate(value: string, locale: AssetDisplayLocale): string {
  return new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : locale, {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(value));
}

function sourceTypeLabel(value: string): string {
  return value.replaceAll("_", " ");
}

function Embedded({children}:{children:React.ReactNode; family?:string; locale?:AssetDisplayLocale}){return <>{children}</>}

export function PublicContentAssetRenderer({
  asset,
  locale,
  directory,
  embedded = false,
  localizeTypeLinks = false,
  sectionSupplement,
}: {
  asset: PersonalityPublicContentAsset;
  locale: AssetDisplayLocale;
  directory?: ReturnType<typeof resolveDirectory>;
  embedded?: boolean;
  localizeTypeLinks?: boolean;
  sectionSupplement?: { sectionId: string; content: React.ReactNode };
}) {
  if(directory && !embedded && asset.framework==="big_five" && asset.entityType==="hub")return <TraitGallery data={directory} />;
  const content=embedded?undefined:asset.reading;
  if(content && "copy" in content)return <MotivationGallery data={content} locale={locale} alternate={asset.traditionalLanguageAlternates?.["zh-TW"]}/>
  const profile=content
  const detail = !embedded && isBigFiveDetail(asset) ? bigFiveReading(asset.code, locale) : null;
  const observation = !detail && asset.framework === "big_five" ? observationFor(asset.code,locale) : null;
  const Body = embedded ? Embedded : Chapters;
  const Hero = ReadingHero;
  const Root = embedded ? "div" : "main";
  const Title = "h1";
  const testCta = frameworkCta(asset, locale);
  const visibleSections = asset.sections.filter(hasRenderableSectionBody).map(section=>{
    if(locale!=="zh-TW" || asset.framework!=="enneagram" || asset.entityType!=="hub") return section;
    const project=(body:string)=>body.replace(/\/zh\/(articles\/enneagram-(?:personality-test-explained|workplace-friction-core-motivations)|tests\/enneagram-personality-test-nine-types\/technical-note)(?=["')#?])/g,"/zh-TW/$1");
    return {...section,bodyMd:project(section.bodyMd),bodyHtml:project(section.bodyHtml)}
  });
  const visibleFaq = asset.faq.filter((item) => item.question && item.answer);
  const visibleLinks = asset.internalLinks.filter((item) => item.label && item.href).map(item => {
    if (asset.framework !== "enneagram" || locale === "en") return item;
    const type = /^Type ([1-9])$/u.exec(item.label.trim())?.[1];
    if (!type || (!localizeTypeLinks && type !== "5")) return item;
    return { ...item, label: enneagramTypeLabel(locale, type) };
  });
  const boundary = asset.methodBoundary;
  const authority = asset.authorityV2;
  const visibleEvidence = authority?.visibleEvidence.eligible ? authority.visibleEvidence : null;
  const authorityLimitations = authority?.visibleEvidence.limitations ?? [];
  const editorial = authority?.editorialAuthority;
  const publicReview = editorial?.publicReview ?? asset.publicReview;
  const sourceTitles = new Map(
    visibleEvidence?.sources.map((source) => [source.id, source.title]) ?? []
  );
  const hasEditorialAuthority = Boolean(
    isHumanReviewCompleted(publicReview) ||
    editorial?.author ||
      editorial?.publishedAt ||
      editorial?.updatedAt
  );

  return (
    <Root data-personality-traditional-href={(profile || asset.framework==="big_five")&&!embedded ? asset.traditionalLanguageAlternates?.["zh-TW"] : undefined} className={`bg-[var(--fm-bg)] text-[var(--fm-text)] ${detail ? reading.detail : profile ? reading.illustrated : ""}`} data-testid={`${asset.framework}-public-content-page`}>
      {!embedded && <section className="border-b border-[var(--fm-border)] bg-[var(--fm-surface)]">
        <div className="mx-auto max-w-[1272px] px-5"><Hero family={asset.framework} subject={asset.code} visual={profile && <svg className={reading.art} aria-hidden="true" viewBox={`0 0 ${418*profile.figures.length} 418`}>{profile.figures.map((value,i)=><svg key={value} x={i*418} width="418" height="418" viewBox={`${(value-1)%3*418} ${Math.floor((value-1)/3)*418} 418 418`} overflow="hidden"><image href="/images/enneagram-portraits.png" width="1254" height="1254"/></svg>)}</svg>}>
          {profile && <Breadcrumb items={profile.trail}/>}
          <div className="space-y-7">
            {profile ? null : detail ? <Breadcrumb items={[
              ...(locale === "zh-TW" ? [] : [{label: locale === "zh" ? "人格" : "Personality", href: "/" + locale + "/personality"}]),
              {label: locale === "en" ? "Big Five" : "大五人格", href: "/" + locale + "/personality/big-five"},
              {label: detail.label || asset.title},
            ]} /> : <div className="inline-flex items-center gap-2 rounded-full border border-[var(--fm-border)] bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--fm-text-muted)]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {entityLabel(asset, locale)}
            </div>}
            <div className="space-y-4">
              <Title className="m-0 max-w-4xl break-words text-4xl font-semibold leading-tight tracking-normal text-[var(--fm-text)] md:text-6xl">
                {detail ? asset.title.split(/(?<=[，、。！？])/u).map((phrase, index) => (
                  <span key={index} data-reading-phrase="">{phrase}</span>
                )) : profile && asset.title.includes("：") ? <>{asset.title.slice(0,asset.title.indexOf("：")+1)}<br/>{asset.title.slice(asset.title.indexOf("：")+1)}</> : asset.title}
              </Title>
              {asset.summary ? (
                <p className="m-0 max-w-3xl text-lg leading-8 text-[var(--fm-text-muted)] md:text-xl">
                  {asset.summary}
                </p>
              ) : null}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={testCta.href} className={buttonVariants({ variant: "default", size: "lg" })}>
                {profile?.cta ?? testCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {!profile && !detail && visibleSections[0] ? (
                <a href={`#${visibleSections[0].key}`} className={buttonVariants({ variant: "outline", size: "lg" })}>
                  {locale === "zh-TW" ? "閱讀全文" : locale === "zh" ? "阅读全文" : "Read the guide"}
                </a>
              ) : null}
            </div>
          </div>

        </Hero></div>
      </section>}

      {!profile && <EnneagramEditorialSupplement asset={asset} locale={locale} />}

      <div className={embedded?"grid min-w-0 gap-6":"mx-auto max-w-[1272px] px-5 pb-12"}>
        <Body locale={locale} relatedLinks={profile?.related.map(link => ({ ...link, sameTab: true })) ?? detail?.relatedLinks}>
        <div className="space-y-8">
          {observation && <details className="my-4 rounded-2xl border bg-white p-5 leading-8">
            <summary className="cursor-pointer font-semibold">{observation.label}</summary>
            <p>{observation.prompt}</p>
            <a className="underline" href={"/"+locale+"/personality/big-five/facets/"+observation.target}>{observation.link}</a>
            {asset.entityType !== "facet_hub" && <a className="ml-3 underline" href={"/"+locale+"/personality/big-five/facets"}>{locale==="en"?"Explore individual facets":locale==="zh"?"查看具体面向":"查看個別面向"}</a>}
          </details>}

          {asset.framework==="enneagram" && asset.entityType==="hub" && <a href={"/"+locale+"/personality/enneagram/compare"}>{locale==="en"?"Compare two possible motivations":locale==="zh"?"对比两种候选动机":"比較兩種候選動機"}</a>}
          {visibleSections.map((section) => (
            <section
              key={section.key}
              id={section.key}
              className="scroll-mt-24 rounded-2xl border border-[var(--fm-border)] bg-white p-6 shadow-[var(--fm-shadow-sm)] md:p-8"
              data-testid="public-content-section"
            >
              {section.title ? (
                <h2 className="m-0 text-2xl font-semibold leading-tight tracking-normal text-[var(--fm-text)] md:text-3xl">
                  {section.title}
                </h2>
              ) : null}
              <div className={section.title ? "mt-5" : undefined}>
                {asset.entityType === "facet_hub" && section === visibleSections[0] &&
                  <h3 id="facet-example">{locale==="en"?"Same mean, different patterns":locale==="zh"?"平均分相同，表现有何不同？":"平均分相同，表現有何不同？"}</h3>}
                <SectionBody section={section} locale={locale} />
                {detail && boundary && section === visibleSections[0] && (
                  <small data-testid="method-boundary">{[boundary.summary, ...boundary.notFor].filter(Boolean).join(" ")}</small>
                )}
                {sectionSupplement?.sectionId === section.key ? sectionSupplement.content : null}
              </div>
            </section>
          ))}

          {!profile && (visibleEvidence || authorityLimitations.length > 0) ? (
            <section
              id="sources"
              className="scroll-mt-24 rounded-2xl border border-[var(--fm-border)] bg-white p-6 shadow-[var(--fm-shadow-sm)] md:p-8"
              data-testid="visible-authority-evidence"
            >
              <h2 className="m-0 text-2xl font-semibold tracking-normal text-[var(--fm-text)]">
                {locale === "zh-TW" ? "來源與引用" : locale === "zh" ? "来源与引用" : "Sources and citations"}
              </h2>
              {visibleEvidence ? (
                <div className="mt-6 grid gap-5">
                  {visibleEvidence.sources.map((source) => (
                    <article key={source.id} className="rounded-xl border border-[var(--fm-border)] p-5">
                      <h3 className="m-0 text-base font-semibold tracking-normal text-[var(--fm-text)]">
                        {source.publicUrl ? (
                          <a
                            href={source.publicUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-[var(--fm-border)] underline-offset-4 hover:text-[var(--fm-trust-blue)]"
                          >
                            {source.title}
                          </a>
                        ) : (
                          source.title
                        )}
                      </h3>
                      <p className="m-0 mt-2 text-sm leading-6 text-[var(--fm-text-muted)]">
                        {source.authorOrOrganization} · {source.year} · {sourceTypeLabel(source.sourceType)}
                      </p>
                      {source.doi ? (
                        <p className="m-0 mt-2 text-sm leading-6 text-[var(--fm-text-muted)]">DOI: {source.doi}</p>
                      ) : null}
                      {source.accessedAt ? (
                        <p className="m-0 mt-2 text-sm leading-6 text-[var(--fm-text-muted)]">
                          {locale === "zh-TW" ? "查閱日期" : locale === "zh" ? "访问日期" : "Accessed"}: {formatAuthorityDate(source.accessedAt, locale)}
                        </p>
                      ) : null}
                      {source.limitation ? (
                        <p className="m-0 mt-3 text-sm leading-6 text-[var(--fm-text-muted)]">{source.limitation}</p>
                      ) : null}
                    </article>
                  ))}
                </div>
              ) : null}

              {visibleEvidence && visibleEvidence.claimMapping.length > 0 ? (
                <div className="mt-7">
                  <h3 className="m-0 text-base font-semibold tracking-normal text-[var(--fm-text)]">
                    {locale === "zh-TW" ? "證據對照" : locale === "zh" ? "证据映射" : "Evidence mapping"}
                  </h3>
                  <ul className="mt-3 space-y-3 pl-5 text-sm leading-6 text-[var(--fm-text-muted)]">
                    {visibleEvidence.claimMapping.map((mapping) => (
                      <li key={mapping.claimId}>
                        <code>{mapping.claimId}</code>: {mapping.sourceIds.map((id) => sourceTitles.get(id) ?? id).join("; ")}
                        {mapping.limitation ? ` — ${mapping.limitation}` : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {authorityLimitations.length > 0 ? (
                <div className="mt-7 rounded-xl bg-[var(--fm-surface-muted)] p-5">
                  <h3 className="m-0 text-base font-semibold tracking-normal text-[var(--fm-text)]">
                    {locale === "zh-TW" ? "證據界線" : locale === "zh" ? "证据边界" : "Evidence limitations"}
                  </h3>
                  <ul className="mt-3 space-y-2 pl-5 text-sm leading-6 text-[var(--fm-text-muted)]">
                    {authorityLimitations.map((limitation) => (
                      <li key={limitation}>{limitation}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </section>
          ) : null}

          {!embedded && visibleFaq.length > 0 ? (
            <section id="faq" className="scroll-mt-24 rounded-2xl border border-[var(--fm-border)] bg-white p-6 shadow-[var(--fm-shadow-sm)] md:p-8">
              <h2 className="m-0 text-2xl font-semibold tracking-normal text-[var(--fm-text)]">
                {profile?.faq ?? (locale === "zh-TW" ? "常見問題" : locale === "zh" ? "常见问题" : "FAQ")}
              </h2>
              <div className="mt-6 divide-y divide-[var(--fm-border)]">
                {visibleFaq.map((item,index) => (
                  <details open={profile ? index<3 : undefined} key={item.question} className="group py-5">
                    <summary className="cursor-pointer list-none text-base font-semibold text-[var(--fm-text)]">
                      {item.question}
                    </summary>
                    {profile ? <p className="mt-3" dangerouslySetInnerHTML={{__html:sanitizeCmsHtml(profile.answers[index]||item.answer)}}/> : <p className="m-0 mt-3 text-sm leading-7 text-[var(--fm-text-muted)]">{item.answer}</p>}
                  </details>
                ))}
              </div>
            </section>
          ) : null}
        </div>

        {!profile && (!detail || hasEditorialAuthority || asset.evidenceNotes.length > 0) && <aside className="mt-6 space-y-6">
          {hasEditorialAuthority ? (
            <section
              className="rounded-2xl border border-[var(--fm-border)] bg-white p-5 shadow-[var(--fm-shadow-sm)]"
              data-testid="editorial-authority"
            >
              <h2 className="m-0 text-base font-semibold tracking-normal text-[var(--fm-text)]">
                {locale === "zh-TW" ? "編輯資訊" : locale === "zh" ? "编辑信息" : "Editorial authority"}
              </h2>
              <dl className="m-0 mt-4 grid gap-4 text-sm leading-6">
                {isHumanReviewCompleted(publicReview) ? (
                  <div className="text-[var(--fm-text-muted)]">
                    <PublicReviewStatus review={publicReview} locale={locale} testId="personality-public-review" />
                  </div>
                ) : null}
                {editorial?.author ? (
                  <div>
                    <dt className="font-semibold text-[var(--fm-text)]">{locale === "zh-TW" ? "作者" : locale === "zh" ? "作者" : "Author"}</dt>
                    <dd className="m-0 text-[var(--fm-text-muted)]">
                      {editorial.author.name}
                      {editorial.author.organization ? ` · ${editorial.author.organization}` : null}
                      {editorial.author.role ? ` · ${editorial.author.role}` : null}
                    </dd>
                  </div>
                ) : null}
                {editorial?.publishedAt ? (
                  <div>
                    <dt className="font-semibold text-[var(--fm-text)]">{locale === "zh-TW" ? "發布於" : locale === "zh" ? "发布于" : "Published"}</dt>
                    <dd className="m-0 text-[var(--fm-text-muted)]">
                      <time dateTime={editorial.publishedAt}>{formatAuthorityDate(editorial.publishedAt, locale)}</time>
                    </dd>
                  </div>
                ) : null}
                {editorial?.updatedAt ? (
                  <div>
                    <dt className="font-semibold text-[var(--fm-text)]">{locale === "zh-TW" ? "更新於" : locale === "zh" ? "更新于" : "Updated"}</dt>
                    <dd className="m-0 text-[var(--fm-text-muted)]">
                      <time dateTime={editorial.updatedAt}>{formatAuthorityDate(editorial.updatedAt, locale)}</time>
                    </dd>
                  </div>
                ) : null}
              </dl>
            </section>
          ) : null}

          {!detail && boundary ? (
            <section className="rounded-2xl border border-[var(--fm-border)] bg-white p-5 shadow-[var(--fm-shadow-sm)]" data-testid="method-boundary">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--fm-text)]">
                <ShieldCheck className="h-4 w-4 text-[var(--fm-trust-blue)]" aria-hidden="true" />
                {locale === "zh-TW" ? "方法界線" : locale === "zh" ? "方法边界" : "Method boundary"}
              </div>
              {boundary.summary ? <p className="m-0 mt-3 text-sm leading-6 text-[var(--fm-text-muted)]">{boundary.summary}</p> : null}
              {boundary.notFor.length > 0 ? (
                <ul className="mt-4 space-y-2 pl-5 text-sm leading-6 text-[var(--fm-text-muted)]">
                  {boundary.notFor.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ) : null}

          {!detail && visibleLinks.length > 0 ? (
            <section className="rounded-2xl border border-[var(--fm-border)] bg-white p-5 shadow-[var(--fm-shadow-sm)]" data-testid="internal-links">
              <h2 className="m-0 text-base font-semibold tracking-normal text-[var(--fm-text)]">
                {locale === "zh-TW" ? "繼續瀏覽" : locale === "zh" ? "继续浏览" : "Explore next"}
              </h2>
              <div className="mt-4 grid gap-3">
                {visibleLinks.map((item) => (
                  <Link
                    key={`${item.href}-${item.label}`}
                    href={item.href}
                    prefetch={false}
                    className="group flex items-center justify-between rounded-xl border border-[var(--fm-border)] px-4 py-3 text-sm font-medium text-[var(--fm-text)] transition hover:border-[var(--fm-trust-blue)] hover:text-[var(--fm-trust-blue)]"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          {asset.evidenceNotes.length > 0 ? (
            <section className="rounded-2xl border border-[var(--fm-border)] bg-white p-5 shadow-[var(--fm-shadow-sm)]">
              <h2 className="m-0 text-base font-semibold tracking-normal text-[var(--fm-text)]">
                {locale === "zh-TW" ? "證據說明" : locale === "zh" ? "证据说明" : "Evidence notes"}
              </h2>
              <ul className="mt-4 space-y-3 pl-5 text-sm leading-6 text-[var(--fm-text-muted)]">
                {asset.evidenceNotes.map((item) => (
                  <li key={`${item.sourceType ?? "note"}-${item.note}`}>{item.note}</li>
                ))}
              </ul>
            </section>
          ) : null}
        </aside>}
        </Body>
      </div>
    </Root>
  );
}

type Observation = {label: string; prompt: string; target: string; link: string};
const groupExample: Record<AssetDisplayLocale,Observation> = {
  en: {label:"Example only · Gregariousness",prompt:"At the same optional lunch, did you want company or time alone? Joining in might spark a conversation or cost you a quiet break. Sitting apart may help you recharge or mean missing a story. If you had to leave, you had no choice to compare. Look for an exception to each pattern.",target:"gregariousness",link:"E2 · Gregariousness"},
  zh: {label:"举例看两端 · 合群性",prompt:"午休可以自由选座，你想跟大家坐还是独自休息？加入可能聊得投机，也可能消耗精力。独处能放松，也可能错过交流。各找一次反例。如果得赶车，这次就没法比较。",target:"gregariousness",link:"E2 · 合群性"},
  "zh-TW": {label:"兩端的例子 · 合群性",prompt:"午休能自由選位時，你想跟大家坐，還是自己休息？一起吃可能聊得很開心，也可能費神。自己吃有空喘口氣，也可能錯過聊天的機會。兩邊各想一個反例。得趕車時就無法比較。",target:"gregariousness",link:"E2 · 合群性"}
};
const domainExamples:Record<string,Partial<Record<AssetDisplayLocale,Observation>>> = {
  agreeableness: {
    zh:{label:"宜人性练习 · 冲突让步",prompt:"同事请你代改表格。两人都有时间，也可以拒绝。意见不同时，你会先让一步还是商量分工？如果主管已经指定你接手，这次就看不出你是否愿意让步。一次代改不能判断高低。",link:"A4 · 冲突让步",target:"compliance"},
    "zh-TW":{label:"宜人性練習 · 衝突讓步",prompt:"同級同事請你代改表格。兩人都有空，也都能婉拒。意見不同時，你會先讓一步，還是先談怎麼分工？如果主管已經指定你接手，這次就看不出你願不願意讓步。單看一次代改無法判斷高低。",link:"A4 · 衝突讓步",target:"compliance"}
  }
};
function observationFor(code:string, locale:AssetDisplayLocale){
  return domainExamples[code]?.[locale] ?? groupExample[locale];
}
