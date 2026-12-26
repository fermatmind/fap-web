import { isAddedLocale } from "@/lib/i18n/assessmentPaths";
import type { ContentLocale } from "@/lib/i18n/locales";
import { discPublicEntry } from "@/lib/questionnaires/discPublicEntry";
import { DISC_LANDING_PATH } from "@/lib/questionnaires/discRoutes";
import { getBig5PublicCardLabels, isBig5Slug } from "@/lib/big5/forms";
import { careerAssessmentEntry } from "@/lib/career/assessmentEntry";
import { brandVisionCopy } from "@/lib/brand/visionCopy";
import { GraduationCap, HeartHandshake, Microscope } from "lucide-react";
import Link from "next/link";
import { ArticleByline } from "@/components/articles/ArticleByline";
import { ArticleResponsiveImage } from "@/components/content/ArticleResponsiveImage";
import { CmsMediaAuthorityShell } from "@/components/marketing/CmsMediaAuthorityShell";
import { HomeHeroAnimation } from "@/components/marketing/home/HomeHeroAnimation";
import { HomePublicLinks } from "@/components/marketing/HomePublicLinks";
import { HomepageFunTests } from "@/components/marketing/HomepageFunTests";
import { Container } from "@/components/layout/Container";
import type { CmsArticle } from "@/lib/cms/articles";
import { localizedPath, stripLocalePrefix, type DisplayLocale } from "@/lib/i18n/locales";
import type { HomePageContent } from "@/lib/marketing/homepageContent";
import type { HubTestCardItem } from "@/lib/marketing/testsHubContent";
import { extractTestSlugFromEntryHref, filterVisiblePublicTestEntries } from "@/lib/tests/publicTestEntryVisibility";
import { IQ_PUBLIC_SLUG } from "@/lib/iq/constants";
import { getPublicIqEntry } from "@/lib/iq/publicEntry";
import { displayNavigationPath } from "@/lib/i18n/traditionalRoutes";
import { cn } from "@/lib/utils";

type HomeLink = HomePageContent["quickStart"]["items"][number];
type HomeCoreTestItem = HomeLink & {
  questionsLabel?: string;
  durationLabel?: string;
  outputLabel?: string;
};
type TrustItem = HomePageContent["trust"]["items"][number] & { sourceNote?: string };
type HomeArticle = CmsArticle;

const PRIORITY_TEST_SLUG_GROUPS = [
  ["mbti-personality-test-16-personality-types"],
  ["big-five-personality-test-ocean-model"],
  ["holland-career-interest-test-riasec", "career-riasec"],
] as const;
const RIASEC_CANONICAL_TEST_PATH = "/tests/holland-career-interest-test-riasec";
const RIASEC_LEGACY_TEST_PATHS = ["/tests/career-riasec", "/zh/tests/career-riasec", "/en/tests/career-riasec"] as const;
const UNVERIFIED_SOCIAL_PROOF_PATTERNS = [
  /\d+\s*(?:万|百万|千万|亿)/i,
  /(?:百万|千万|上万|数万)\s*(?:用户|人|次)/i,
  /(?:用户|人)\s*(?:进行了|完成了|使用了)\s*(?:多次|测试|测评)/i,
  /(?:媒体|专家|博士|权威|评分|review|rating|stars?)/i,
] as const;

const HOMEPAGE_HERO_ASSETS = {
  users: [
    "https://static.lingcecdn.com/www/myfunquizcom/_nuxt/user-group-1.DxbeeUB9.png",
    "https://static.lingcecdn.com/www/myfunquizcom/_nuxt/user-group-2.BTUn3P5c.png",
    "https://static.lingcecdn.com/www/myfunquizcom/_nuxt/user-group-3.B4iLBcTY.png",
  ],
} as const;

const HOMEPAGE_HERO_COPY = {
  zh: {
    title: "看清自己，走好每一步",
    primaryCta: "免费测试",
    socialProofCount: "",
    socialProof: "",
  },
  "zh-TW": {
    title: "看清自己，走好每一步",
    primaryCta: "免費測驗",
    socialProofCount: "",
    socialProof: "",
  },
  en: {
    title: "Know yourself, move with clarity",
    primaryCta: "Take a free test",
    socialProofCount: "",
    socialProof: "",
  },
} as const;

function withLocale(locale: DisplayLocale, path: string): string {
  if (locale !== "zh-TW") return localizedPath(stripLocalePrefix(path), locale);
  return displayNavigationPath(stripLocalePrefix(path), locale);
}

function hasText(value: string | null | undefined): value is string {
  return Boolean(value?.trim());
}

function getPriorityIndex(item: { href?: string | null; key?: string | null }): number {
  const raw = `${item.key ?? ""} ${item.href ?? ""}`.toLowerCase();
  const index = PRIORITY_TEST_SLUG_GROUPS.findIndex((aliases) => aliases.some((slug) => raw.includes(slug)));
  return index === -1 ? Number.POSITIVE_INFINITY : index;
}

function orderPriorityFirst<T extends { href?: string | null; key?: string | null }>(items: T[]): T[] {
  return [...items].sort((a, b) => getPriorityIndex(a) - getPriorityIndex(b));
}

function normalizeCoreTestHref(href: string): string {
  if (RIASEC_LEGACY_TEST_PATHS.includes(href as (typeof RIASEC_LEGACY_TEST_PATHS)[number])) {
    return RIASEC_CANONICAL_TEST_PATH;
  }

  const stripped = stripLocalePrefix(href);
  const takePathMatch = stripped.match(/^\/tests\/([^/?#]+)\/take(?:[/?#].*)?$/);

  if (takePathMatch?.[1]) {
    return `/tests/${takePathMatch[1]}`;
  }

  return stripped;
}

function getCoreTestKey(item: { href?: string | null; key?: string | null; title?: string | null }): string {
  const href = normalizeCoreTestHref(item.href ?? "");
  const slug = extractTestSlugFromEntryHref(href);

  if (slug === "career-riasec") return "holland-career-interest-test-riasec";
  return slug ?? item.key ?? item.title ?? href;
}

function getHubCardAction(item: HubTestCardItem): { href: string; label: string } | null {
  const href = item.detailsHref ?? item.href;
  const label = item.primaryLabel || item.primaryActions?.[0]?.label;

  if (!hasText(href) || !hasText(label)) return null;
  return { href: normalizeCoreTestHref(href), label };
}

function homeLinkFromHubCard(item: HubTestCardItem): HomeCoreTestItem | null {
  const action = getHubCardAction(item);

  if (!action) return null;

  return {
    key: item.key,
    title: item.title,
    description: item.description,
    href: action.href,
    label: action.label,
    meta: item.outputLabel || item.durationLabel || item.questionsLabel,
    questionsLabel: item.questionsLabel,
    durationLabel: item.durationLabel,
    outputLabel: item.outputLabel,
    media: item.media,
  };
}

function listCoreHomepageTests(copy: HomePageContent, supplementalTests: HubTestCardItem[]): HomeCoreTestItem[] {
  const seen = new Set<string>();
  const items: HomeCoreTestItem[] = [];
  const supplementalByKey = new Map<string, HomeCoreTestItem>();
  const supplementalLinks = supplementalTests.map(homeLinkFromHubCard).filter((item): item is HomeCoreTestItem => Boolean(item));

  for (const item of supplementalLinks) {
    supplementalByKey.set(getCoreTestKey(item), item);
  }

  const candidates: HomeCoreTestItem[] = [
    ...(copy.quickStart.items ?? []).map((item) => {
      const normalized = { ...item, href: normalizeCoreTestHref(item.href) };
      const supplemental = supplementalByKey.get(getCoreTestKey(normalized));

      return {
        ...normalized,
        questionsLabel: supplemental?.questionsLabel,
        durationLabel: supplemental?.durationLabel,
        outputLabel: supplemental?.outputLabel ?? item.meta,
        media: item.media ?? supplemental?.media,
      };
    }),
    ...supplementalLinks,
  ];

  for (const item of orderPriorityFirst(filterVisiblePublicTestEntries(candidates))) {
    const key = getCoreTestKey(item);
    if (seen.has(key)) continue;
    seen.add(key);
    items.push(item);
    if (items.length >= 6) break;
  }

  return items;
}

function containsUnverifiedSocialProofText(...values: Array<string | null | undefined>): boolean {
  const text = values.filter(hasText).join(" ");
  return UNVERIFIED_SOCIAL_PROOF_PATTERNS.some((pattern) => pattern.test(text));
}

function uniqueHomeLinks<T extends { href: string; title: string }>(links: T[]): T[] {
  const seen = new Set<string>();
  const items: T[] = [];

  for (const link of links) {
    const key = `${stripLocalePrefix(link.href)}:${link.title}`.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    items.push(link);
  }

  return items;
}

function getCoreMetaItems(item: HomeCoreTestItem): string[] {
  const values = [item.questionsLabel, item.durationLabel, item.outputLabel, item.meta].filter(hasText);
  const seen = new Set<string>();
  const result: string[] = [];

  for (const value of values) {
    if (seen.has(value)) continue;
    seen.add(value);
    result.push(value);
    if (result.length >= 3) break;
  }

  return result;
}

function HomepageHeroV1({ locale, copy }: { locale: ContentLocale; copy: HomePageContent }) {
  const added = isAddedLocale(locale);
  const heroCopy = added ? {title:copy.hero.title,primaryCta:copy.hero.primaryCta,socialProof:"",socialProofCount:""} : HOMEPAGE_HERO_COPY[locale];
  const ctas = [
    { label: heroCopy.primaryCta || copy.hero.primaryCta, href: copy.hero.primaryHref, variant: "primary" },
    ...(added ? [] : [{ label: brandVisionCopy[locale].careerLabel, href: "/career", variant: "secondary" }]),
  ].filter((item) => hasText(item.label) && hasText(item.href));

  return (
    <section
      className="relative overflow-hidden border-b border-[var(--fm-border-soft)] text-[#333]"
      style={{
        background:
          "radial-gradient(circle at 76% 34%, rgba(180,151,255,0.16) 0%, rgba(180,151,255,0.08) 30%, rgba(247,248,245,0) 56%), linear-gradient(112deg, #f7f8f5 0%, #faf8f1 54%, #f7f3fb 100%)",
      }}
    >
      <Container className="relative z-10 grid min-h-[41rem] w-full max-w-[85rem] items-center gap-6 px-6 py-14 md:px-8 lg:grid-cols-[minmax(0,526fr)_minmax(0,746fr)]">
        <div className="mx-auto w-full max-w-[43rem] text-center lg:mx-0 lg:text-left">
          <h1
            aria-label={heroCopy.title}
            className={cn("m-0 font-black leading-tight tracking-normal text-[#333]", added || locale === "en" ? "text-balance break-words text-[2.55rem] sm:text-[2.8rem] lg:text-[2.5rem]" : "whitespace-nowrap text-[clamp(1.45rem,4vw,2.5rem)]")}
          >
            {heroCopy.title}
          </h1>
          <p className="m-0 mt-6 max-w-2xl text-[1.1rem] font-medium leading-9 text-[#5f6066] lg:text-base lg:leading-[1.6]">
            {added ? copy.hero.subhead : brandVisionCopy[locale].homeSubtitle}
          </p>

          {heroCopy.socialProofCount && heroCopy.socialProof && (
            <div className="mt-9 flex items-center justify-center gap-3 lg:justify-start">
              <div className="flex -space-x-3">
                {HOMEPAGE_HERO_ASSETS.users.map((src, index) => (
                  // eslint-disable-next-line @next/next/no-img-element -- Legacy external hero media is outside the product-owned Next image allowlist.
                  <img
                    key={src}
                    src={src}
                    alt=""
                    aria-hidden="true"
                    className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm"
                    style={{ zIndex: HOMEPAGE_HERO_ASSETS.users.length - index }}
                    loading="eager"
                  />
                ))}
              </div>
              <div className="text-left">
                <p className="m-0 text-base font-bold leading-none text-[#5b5c62]">
                  {heroCopy.socialProofCount} <span className="text-[#ff9c2f]">★</span>
                </p>
                <p className="m-0 mt-1 text-xs text-[#9a9aa3]">{heroCopy.socialProof}</p>
              </div>
            </div>
          )}

          {ctas.length > 0 ? (
            <div className="mt-6 flex flex-wrap justify-center gap-4 lg:justify-start">
              {ctas.map((item) => (
                <Link
                  key={`${item.variant}-${item.href}`}
                  href={added ? item.href : withLocale(locale, item.href)}
                  prefetch={false}
                  className={cn(
                    "inline-flex min-h-[3.125rem] min-w-[12.125rem] items-center justify-center whitespace-nowrap rounded-full px-6 text-base font-bold tracking-normal transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8c77e4]",
                    item.variant === "primary" && "bg-[#8c77e4] text-white shadow-[0_14px_26px_rgba(140,119,228,0.35)] hover:bg-[#7a63df]",
                    item.variant === "secondary" && "bg-white text-[#333] shadow-[0_10px_22px_rgba(59,45,105,0.14)] hover:text-[#8c77e4]"
                  )}
                >
                  {item.label}{locale === "zh-TW" && withLocale(locale, item.href).startsWith("/zh/") ? "（簡體中文）" : ""}
                  <span aria-hidden className="ml-4 text-[1.35rem] leading-none">→</span>
                </Link>
              ))}
            </div>
          ) : null}
        </div>

        <div className="relative mx-auto hidden w-full max-w-[46.625rem] lg:block">
          {!added && <HomeHeroAnimation locale={locale} />}
        </div>
      </Container>
    </section>
  );
}

function TrustIcon({ index }: { index: number }) {
  const iconClassName = "h-12 w-12";
  const commonProps = {
    viewBox: "0 0 80 80",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 4.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: iconClassName,
    "aria-hidden": true,
  };

  if (index === 1) {
    return (
      <span className="grid h-[4.5rem] w-[4.5rem] shrink-0 place-items-center rounded-full border-2 border-[#008aa3] bg-white text-[#008aa3]" aria-hidden>
        <svg {...commonProps}>
          <path d="M40 8 64 17v18c0 17.5-10.5 29.5-24 36-13.5-6.5-24-18.5-24-36V17l24-9Z" />
          <path d="M30 37v-6c0-6 4-10 10-10s10 4 10 10v6" />
          <rect x="28" y="36" width="24" height="20" rx="3" />
          <path d="M40 44v6" />
        </svg>
      </span>
    );
  }

  if (index === 2) {
    return (
      <span className="grid h-[4.5rem] w-[4.5rem] shrink-0 place-items-center rounded-full border-2 border-[#008aa3] bg-white text-[#008aa3]" aria-hidden>
        <svg {...commonProps}>
          <circle cx="40" cy="25" r="9" />
          <path d="M25 64v-8c0-9 6-16 15-16s15 7 15 16v8" />
          <circle cx="20" cy="32" r="7" />
          <path d="M8 63v-6c0-7 5-12 12-12 4 0 7 1.5 9 4" />
          <circle cx="60" cy="32" r="7" />
          <path d="M72 63v-6c0-7-5-12-12-12-4 0-7 1.5-9 4" />
        </svg>
      </span>
    );
  }

  return (
    <span className="grid h-[4.5rem] w-[4.5rem] shrink-0 place-items-center rounded-full border-2 border-[#008aa3] bg-white text-[#008aa3]" aria-hidden>
      <svg {...commonProps}>
        <rect x="15" y="24" width="50" height="36" rx="2.5" />
        <path d="M30 24v-7h20v7" />
        <path d="M15 37h18" />
        <path d="M47 37h18" />
        <path d="M37 37h6" />
        <path d="M40 34c-3 0-5 2.4-5 5.2 0 2.2 1.3 4 3.1 4.8v8h3.8v-8c1.8-.8 3.1-2.6 3.1-4.8 0-2.8-2-5.2-5-5.2Z" />
        <path d="M20 60h40" />
      </svg>
    </span>
  );
}

function TrustCard({ item, index }: { item: TrustItem; index: number }) {
  return (
    <article className="flex min-h-[18rem] flex-col items-center justify-start rounded-md bg-white px-8 py-10 text-center shadow-[0_18px_45px_rgba(15,23,42,0.10)]">
      <TrustIcon index={index} />
      <h3 className="m-0 mt-8 text-xl font-semibold leading-7 tracking-normal text-slate-950">{item.title}</h3>
      <p className="m-0 mt-4 max-w-[22rem] text-base font-normal leading-7 tracking-normal text-slate-600">
        {item.summary}
        {item.sourceNote && <span className="text-sm">{item.sourceNote}</span>}
      </p>
    </article>
  );
}

function AboutIcon({ index }: { index: number }) {
  const icons = [HeartHandshake, GraduationCap, Microscope] as const;
  const Icon = icons[index] ?? HeartHandshake;

  return (
    <span className="grid h-[4.5rem] w-[4.5rem] shrink-0 place-items-center rounded-full border-2 border-[#008aa3] bg-white text-[#008aa3]" aria-hidden>
      <Icon className="h-12 w-12" strokeWidth={1.35} />
    </span>
  );
}

const removedHomepageTrustTitles = new Set([
  "结果结构清晰",
  "方法边界透明",
  "可匿名开始",
  "Clear result structure",
  "Transparent method boundaries",
  "Start anonymously",
]);

function isRemovedHomepageTrustItem(item: TrustItem) {
  return removedHomepageTrustTitles.has(item.title);
}

const HOMEPAGE_FREE_TRUST_TITLE = {
  zh: "免费且值得信赖",
  "zh-TW": "免費且值得信賴",
  en: "Free and trustworthy",
} as const;

const HOMEPAGE_FREE_TRUST_SUMMARY = {
  zh: "我们的测评结合科学理论与测评方法，注重科学完整、逻辑清晰和多维度分析。免费测试，获得免费的全面、易懂的结果解读。",
  "zh-TW": "我們的測評結合科學理論與測評方法，注重科學完整、邏輯清晰和多維度分析。免費測驗，獲得免費的全面、易懂的結果解讀。",
  en: "Our assessments combine scientific theory and assessment methods, emphasizing scientific rigor and completeness, clear logic, and multidimensional analysis. Take tests for free and get free, comprehensive, easy-to-understand interpretations of your results.",
} as const;

const HOMEPAGE_PRIVACY_TRUST_COPY = {
  zh: {
    title: "高度重视你的隐私",
    summary: "费马测试重视你的隐私。无需注册账号，你可以匿名完成测试，再自行决定是否保存结果。",
  },
  "zh-TW": {
    title: "重視你的隱私",
    summary: "費馬測試重視你的隱私。無須註冊帳號，你可以匿名完成測驗，再自行決定是否儲存結果。",
  },
  en: {
    title: "Your privacy is our priority",
    summary: "FermatMind respects your privacy. No registration is required: take tests anonymously and choose whether to save your results.",
  },
} as const;

function getDefaultHomepageTrustItems(locale: DisplayLocale, copy: HomePageContent): TrustItem[] {
  if (locale !== "en") {
    return [
      {
        title: HOMEPAGE_FREE_TRUST_TITLE[locale],
        summary: HOMEPAGE_FREE_TRUST_SUMMARY[locale],
        paragraphs: [],
        href: copy.trust.methodHref,
        hrefLabel: copy.trust.methodLabel,
      },
      {
        ...HOMEPAGE_PRIVACY_TRUST_COPY[locale],
        paragraphs: [],
        href: copy.trust.methodHref,
        hrefLabel: copy.trust.methodLabel,
      },
    ];
  }

  return [
    {
      title: HOMEPAGE_FREE_TRUST_TITLE.en,
      summary: HOMEPAGE_FREE_TRUST_SUMMARY.en,
      paragraphs: [],
      href: copy.trust.methodHref,
      hrefLabel: copy.trust.methodLabel,
    },
    {
      ...HOMEPAGE_PRIVACY_TRUST_COPY.en,
      paragraphs: [],
      href: copy.trust.methodHref,
      hrefLabel: copy.trust.methodLabel,
    },
  ];
}

function HomepageTrustStripV1({ locale, copy }: { locale: ContentLocale; copy: HomePageContent }) {
  const trustItems = (copy.trust.items ?? []).filter(
    (item) => !containsUnverifiedSocialProofText(item.title, item.summary) && !isRemovedHomepageTrustItem(item)
  );
  const baseTrustItems = isAddedLocale(locale) ? trustItems : (trustItems.length >= 2 ? trustItems.slice(0, 2) : getDefaultHomepageTrustItems(locale, copy))
    .map((item, index) => index === 0 ? {
      ...item,
      title: HOMEPAGE_FREE_TRUST_TITLE[locale],
      summary: HOMEPAGE_FREE_TRUST_SUMMARY[locale],
    } : { ...item, ...HOMEPAGE_PRIVACY_TRUST_COPY[locale] });
  // The product owner confirmed these figures as real Tencent Cloud server and
  // database statistics on 2026-10-11; no repeat verification is required.
  // Keep this card outside the generic CMS social-proof filter. Current-system
  // successful attempts are a different metric, not evidence against these figures.
  const displayTrustItems: TrustItem[] = isAddedLocale(locale) ? baseTrustItems : [
    ...baseTrustItems,
    {
      title: locale === "zh-TW" ? "百萬人測驗" : locale === "zh" ? "百万人测试" : "Million-plus testers",
      summary: locale === "zh-TW" ? "2026年4月真人測驗人數達 120 萬，累計測驗互動超過 5000 萬次。" : locale === "zh"
        ? "2026年4月真人测试人数达 120 万，累计测试交互超过 5000 万次。"
        : "In April 2026, 1.2 million people took tests. Cumulative test interactions exceeded 50 million.",
      sourceNote: locale === "zh-TW" ? "（真實伺服器資料統計）" : locale === "zh" ? "（真实服务器数据统计）" : " (Actual server statistics)",
      paragraphs: [],
      href: copy.trust.methodHref,
      hrefLabel: copy.trust.methodLabel,
    },
  ];

  if (displayTrustItems.length === 0) return null;

  return (
    <section className="fm-section-clean relative z-20 border-b border-[var(--fm-border-soft)] py-20 md:py-24" aria-label={copy.trust.title}>
      <Container className="max-w-[82rem] px-6 md:px-8">
        <div className="grid gap-7 md:grid-cols-3">
          {displayTrustItems.map((item, index) => (
            <TrustCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function getCoreTestDisplayTitle(locale: DisplayLocale, item: HomeCoreTestItem): string {
  const key = getCoreTestKey(item);
  if (key === IQ_PUBLIC_SLUG) return getPublicIqEntry(locale).title;
  if (locale === "zh" && key === "big-five-personality-test-ocean-model") return "大五人格测试";

  return item.title;
}

function getCoreTestAccessibleTitle(locale: DisplayLocale, item: HomeCoreTestItem): string | undefined {
  if (locale !== "zh") return undefined;
  return getCoreTestKey(item) === IQ_PUBLIC_SLUG ? "IQ 智商测试" : undefined;
}

function RecommendationStars({ locale, count = 5 }: { locale: DisplayLocale; count?: 3 | 4 | 5 }) {
  return (
    <span className="flex shrink-0 items-center gap-0.5 text-sm text-[#f2a03a]" aria-label={locale === "zh-TW" ? `推薦指數 ${count} 星` : locale === "en" ? `Recommended: ${count} out of 5 stars` : `推荐指数 ${count} 星`}>
      {Array.from({ length: count }).map((_, index) => (
        <span key={index} aria-hidden>
          ★
        </span>
      ))}
    </span>
  );
}

function getCoreTestsSectionTitle(locale: DisplayLocale): string {
  return locale === "zh-TW" ? "熱門測評" : locale === "zh" ? "热门测评" : "Popular assessments";
}

function getCoreTestIntroCopy(locale: DisplayLocale, item: HomeCoreTestItem, title: string): { card: string; action: string } {
  const key = getCoreTestKey(item);
  if (key === IQ_PUBLIC_SLUG) {
    const { description, action } = getPublicIqEntry(locale);
    return { card: description, action };
  }

  if (locale === "zh-TW") {
    if (key.includes("mbti")) {
      return {
        card: "想了解自己的性格嗎？看看你的偏好、溝通方式和決策風格。",
        action: "開始 MBTI 免費測驗。",
      };
    }

    if (key.includes("big-five")) {
      return {
        card: "想知道你的穩定特質嗎？從五個維度了解你平時如何行動和反應。",
        action: "開始大五人格免費測驗。",
      };
    }

    if (key.includes("holland") || key.includes("riasec")) {
      return {
        card: "想知道什麼工作更吸引你嗎？看看你的興趣類型和偏好的工作環境。",
        action: "開始霍蘭德職業興趣免費測驗。",
      };
    }

    if (key.includes("enneagram")) {
      return {
        card: "你的核心動機是什麼？看看壓力、關係和成長中的常見反應模式。",
        action: "開始九型人格免費測驗。",
      };
    }


    if (key.includes("eq")) {
      return {
        card: "想了解情緒和關係能力嗎？看看你在理解、表達和協作中的常見模式。",
        action: "開始情緒智力免費測驗。",
      };
    }

    return {
      card: item.description || `了解 ${title} 如何幫助你認識自己。`,
      action: "開始測驗。",
    };
  }
  if (locale === "zh") {
    if (key.includes("mbti")) {
      return {
        card: "想了解自己的性格吗？看看你的偏好、沟通方式和决策风格。",
        action: "开始 MBTI 免费测试。",
      };
    }

    if (key.includes("big-five")) {
      return {
        card: "想知道你的稳定特质吗？从五个维度了解你平时如何行动和反应。",
        action: "开始大五人格免费测试。",
      };
    }

    if (key.includes("holland") || key.includes("riasec")) {
      return {
        card: "想知道什么工作更吸引你吗？看看你的兴趣类型和偏好的工作环境。",
        action: "开始霍兰德职业兴趣免费测试。",
      };
    }

    if (key.includes("enneagram")) {
      return {
        card: "你的核心动机是什么？看看压力、关系和成长中的常见反应模式。",
        action: "开始九型人格免费测试。",
      };
    }


    if (key.includes("eq")) {
      return {
        card: "想了解情绪和关系能力吗？看看你在理解、表达和协作中的常见模式。",
        action: "开始情商免费测试。",
      };
    }

    return {
      card: item.description || `了解 ${title} 如何帮助你认识自己。`,
      action: "开始测试。",
    };
  }

  if (key.includes("mbti")) {
    return {
      card: "Want to understand your personality? See your preferences, communication style, and decision-making patterns.",
      action: "Start the free MBTI test.",
    };
  }

  if (key.includes("big-five")) {
    return {
      card: "Want to understand your more stable traits? See how you tend to act and respond across five dimensions.",
      action: "Start the free Big Five test.",
    };
  }

  if (key.includes("holland") || key.includes("riasec")) {
    return {
      card: "Wonder what kind of work draws you in? Explore your interest type and preferred work environments.",
      action: "Start the free Holland career interest test.",
    };
  }

  if (key.includes("enneagram")) {
    return {
      card: "What is your core motivation? See common response patterns in stress, relationships, and growth.",
      action: "Start the free Enneagram test.",
    };
  }


  if (key.includes("eq")) {
    return {
      card: "Want to understand emotional and relationship skills? See your patterns in understanding, expression, and collaboration.",
      action: "Start the free EQ test.",
    };
  }

  return {
    card: item.description || `Explore how ${title} can help you understand yourself.`,
    action: "Start the free test.",
  };
}

const assessmentCardClass = "group block rounded-md bg-white px-5 py-5 text-slate-950 shadow-[0_6px_22px_rgba(15,23,42,0.09)] transition motion-safe:hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(15,23,42,0.13)] motion-reduce:transition-none";
const assessmentTitleClass = "m-0 text-lg font-semibold leading-6 tracking-normal text-[#007c9b] underline underline-offset-4 transition group-hover:text-slate-950";

function TestFeatureCard({ locale, item, priority, index }: { locale: ContentLocale; item: HomeCoreTestItem; priority: boolean; index: number }) {
  const added = isAddedLocale(locale);
  const href = added ? item.href : withLocale(locale, item.href);
  const title = added ? item.title : getCoreTestDisplayTitle(locale, item);
  const accessibleTitle = added ? item.title : getCoreTestAccessibleTitle(locale, item);
  const intro = added ? {card:item.description,action:item.label} : getCoreTestIntroCopy(locale, item, title);
  const key = getCoreTestKey(item);
  const entry = added ? null : isBig5Slug(key) ? getBig5PublicCardLabels(locale)
    : key === IQ_PUBLIC_SLUG ? getPublicIqEntry(locale) : null;
  const metaItems = locale === "en" && key === "mbti-personality-test-16-personality-types"
    ? ["36 or 144 questions", "Choose a version"]
    : entry ? [entry.questionsLabel, entry.durationLabel] : getCoreMetaItems(item);
  const stars = key === "eq-test-emotional-intelligence-assessment" ? 3
    : key === "big-five-personality-test-ocean-model" || key === "enneagram-personality-test-nine-types" ? 4 : 5;
  void priority;
  void index;

  return (
    <article className="grid">
      <Link href={href} prefetch={false} className={assessmentCardClass}>
        <div className="flex items-start justify-between gap-4">
          <h3 aria-label={accessibleTitle} className={assessmentTitleClass}>
            {title}
          </h3>
          {!added && <RecommendationStars locale={locale} count={stars} />}
        </div>
        <p className="m-0 mt-5 text-base font-normal leading-7 tracking-normal text-slate-700">
          {intro.card}{" "}
          <span className="text-[#007c9b] underline underline-offset-4">{intro.action}{locale === "zh-TW" && href.startsWith("/zh/") ? "（簡體中文）" : ""}</span>
        </p>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-slate-500">
          {metaItems.slice(0, 2).map((meta) => (
            <span key={meta}>{meta}</span>
          ))}
        </div>
      </Link>
      {!added && <div className="sr-only">
        <CmsMediaAuthorityShell
          media={item.media ?? null}
          locale={locale === "zh-TW" ? "zh" : locale}
          surface="home_quick_start"
          visible={item.href.includes(IQ_PUBLIC_SLUG) || item.key === IQ_PUBLIC_SLUG}
        />
      </div>}
    </article>
  );
}

function getAdditionalAssessmentCards(locale: DisplayLocale) {
  const english = locale === "en";
  const traditional = locale === "zh-TW";
  const career = careerAssessmentEntry(locale);
  const disc = discPublicEntry[locale];
  const cards = [
    {
      key: "career",
      title: english ? "Career Assessment" : traditional ? "職業測驗" : "职业测试",
      duration: english ? "About 12–15 min" : traditional ? "約 12–15 分鐘" : "约 12–15 分钟",
      description: career.summary,
      meta: english ? "94 questions" : traditional ? "94 題" : "94 题",
      links: [{ href: career.href, label: english ? "Start the free career assessment" : traditional ? "開始免費職業測驗" : "开始免费职业测试" }],
    },
    {
      key: "jung",
      duration: english ? "About 13 min" : traditional ? "約 13 分鐘" : "约 13 分钟",
      title: english ? "Jungian Cognitive Functions Test" : traditional ? "榮格八維測驗" : "荣格八维测试",
      description: english ? "See which of eight processes you use to notice patterns and make decisions." : traditional ? "從八種認知歷程，看看你怎麼觀察和做決定。" : "从八项认知功能，看你如何获取信息和做决定。",
      meta: english ? "64 questions" : traditional ? "64 題" : "64 题",
      links: [{ href: withLocale(locale, "/tests/jung-cognitive-functions-test"), label: english ? "View the free test" : traditional ? "查看免費測驗" : "查看免费测试" }],
    },
    {
      key: "disc",
      duration: disc.durationLabel,
      title: disc.title,
      description: disc.description,
      meta: disc.questionsLabel,
      links: [{ href: withLocale(locale, DISC_LANDING_PATH), label: english ? "View DISC" : "查看 DISC" }],
    },
  ];

  return cards.map(({ key, title, description, links, meta, duration }) => {
    const primary = links[0];
    const single = links.length === 1;
    const fallback = traditional && primary.href.startsWith("/zh/");
    const actionClass = "text-[#007c9b] underline underline-offset-4";
    const content = (
      <>
        <div className="flex items-start justify-between gap-4">
          <h3 className={assessmentTitleClass}>{title}</h3>
          <RecommendationStars locale={locale} count={key === "career" ? 5 : 4} />
        </div>
        <p className="m-0 mt-5 text-base font-normal leading-7 tracking-normal text-slate-700">
          {description}{" "}
          {single ? (
            <span className={actionClass}>{primary.label}{fallback ? "（簡體中文）" : ""}</span>
          ) : links.map(({ href, label }) => (
            <Link key={href} href={href} hrefLang={fallback ? "zh-CN" : undefined} prefetch={false} className={`${actionClass} me-3 inline-block`}>
              {label}{fallback ? "（簡體中文）" : ""}
            </Link>
          ))}
        </p>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-slate-500">
          <span>{meta}</span>
          <span>{duration}</span>
        </div>
      </>
    );

    const element = single ? (
      <article key={key} data-home-assessment={key} className="grid">
        <Link href={primary.href} hrefLang={fallback ? "zh-CN" : undefined} prefetch={false} className={assessmentCardClass}>
          {content}
        </Link>
      </article>
    ) : (
      <article key={key} data-home-assessment={key} className={assessmentCardClass}>{content}</article>
    );
    return { key, element };
  });
}

function HomepageHighlightedTestsBanner({
  locale,
  copy,
  supplementalTests,
}: {
  locale: ContentLocale;
  copy: HomePageContent;
  supplementalTests: HubTestCardItem[];
}) {
  const added = isAddedLocale(locale);
  const items = added ? copy.quickStart.items : listCoreHomepageTests(copy, supplementalTests);

  if (items.length === 0) return null;

  const cardOrder = [
    "mbti-personality-test-16-personality-types",
    "holland-career-interest-test-riasec",
    "career",
    IQ_PUBLIC_SLUG,
    "big-five-personality-test-ocean-model",
    "enneagram-personality-test-nine-types",
    "disc",
    "eq-test-emotional-intelligence-assessment",
    "jung",
  ];
  const cards = [
    ...(added ? items : items.slice(0, 6)).map((item, index) => ({
      key: getCoreTestKey(item),
      element: <TestFeatureCard key={getCoreTestKey(item)} locale={locale} item={item} index={index} priority={getPriorityIndex(item) !== Number.POSITIVE_INFINITY} />,
    })),
    ...(added ? [] : getAdditionalAssessmentCards(locale)),
  ];
  const orderedCards = added ? cards : [
    ...cardOrder.flatMap(key => cards.filter(card => card.key === key)),
    ...cards.filter(card => !cardOrder.includes(card.key)),
  ];

  return (
    <section className="fm-page-background pt-12 pb-10 md:pt-16 md:pb-12" aria-labelledby="homepage-core-tests-title">
      <Container className="max-w-[82rem] px-6 md:px-8">
        <div className="relative bg-[var(--fm-bg-page)] text-slate-950">
          <div className="relative mx-auto max-w-3xl text-center">
            <h2
              id="homepage-core-tests-title"
              className="m-0 text-3xl font-semibold tracking-normal text-slate-950 md:text-4xl"
            >
              {added ? copy.quickStart.title : getCoreTestsSectionTitle(locale)}
            </h2>
          </div>
          <div className="relative mt-8 grid gap-x-8 gap-y-7 md:grid-cols-2 xl:grid-cols-3">
            {orderedCards.map(card => card.element)}
          </div>
        </div>
      </Container>
    </section>
  );
}

function HomepageFamilyMatrix({ locale, copy }: { locale: DisplayLocale; copy: HomePageContent }) {
  const families = (copy.families.items ?? [])
    .map((family) => ({
      ...family,
      links: uniqueHomeLinks(filterVisiblePublicTestEntries(family.links ?? [])),
    }))
    .filter((family) => hasText(family.title));

  if (families.length === 0) return null;

  return (
    <section className="fm-section-soft py-12 md:py-14" aria-labelledby="homepage-family-title">
      <Container className="max-w-[82rem] px-6 md:px-8">
        <div className="relative mb-7 text-slate-950">
          <div className="relative mx-auto max-w-3xl text-center">
            <h2 id="homepage-family-title" className="m-0 text-3xl font-semibold tracking-normal text-slate-950 md:text-4xl">
              {locale === "zh-TW" ? "關於費馬測試" : locale === "zh" ? "关于费马测试" : "About FermatMind"}
            </h2>
          </div>
        </div>
        <div className="relative grid gap-5 md:grid-cols-3">
          {families.slice(0, 3).map((family, index) => {
            const display =
              index === 0
                ? {
                    title: locale === "zh-TW" ? "公益計畫" : locale === "zh" ? "公益计划" : "Public benefit",
                    description:
                      locale === "zh-TW" ? "了解費馬測試的公共利益頁面與公益記錄邊界。" : locale === "zh"
                        ? "了解费马测试的公共利益页面与公益记录边界。"
                        : "Learn about FermatMind's public-interest page and the boundaries for giving records.",
                    links: [{ href: "/foundation", title: locale === "zh-TW" ? "查看公共利益" : locale === "zh" ? "查看公共利益" : "View public benefit" }],
                  }
                : index === 2
                  ? {
                      title: locale === "zh-TW" ? "研究與方法" : locale === "zh" ? "研究与方法" : "Research & Methods",
                      description:
                        locale === "zh-TW" ? "查看測評方法、題目設計、資料說明與邊界。" : locale === "zh"
                          ? "查看测评方法、题目设计、数据说明与边界。"
                          : "Review assessment methods, item design, data notes, and boundaries.",
                      links: [{ href: "/method-boundaries", title: locale === "zh-TW" ? "查看方法邊界" : locale === "zh" ? "查看方法边界" : "View method boundaries" }],
                    }
                  : {
                      title: locale === "zh-TW" ? "博士團隊" : locale === "zh" ? "博士团队" : "Doctoral team",
                      description:
                        locale === "zh-TW" ? "專業團隊參與測評方法、題目設計與適用範圍審查。" : locale === "zh"
                          ? "专业团队参与测评方法、题目设计与边界复核。"
                          : "A specialist team takes part in assessment methods, item design, and boundary review.",
                      links: [{ href: "/about", title: locale === "zh-TW" ? "了解團隊" : locale === "zh" ? "了解团队" : "Meet the team" }],
                    };

            return (
              <article key={`${family.title}-${index}`} className="flex min-h-[14rem] flex-col items-center rounded-md bg-white px-7 py-6 text-center shadow-[0_18px_45px_rgba(15,23,42,0.12)]">
                <AboutIcon index={index} />
                <h3 className="m-0 mt-5 text-lg font-semibold text-slate-950">{display.title}</h3>
                <p className="m-0 mt-4 text-base leading-7 text-slate-600">{display.description}</p>
                {display.links.length > 0 ? (
                  <div className="mt-auto flex flex-wrap justify-center gap-2 pt-5">
                    {display.links.slice(0, 1).map((item) => (
                      <Link key={`${display.title}-${item.title}`} href={withLocale(locale, item.href)} prefetch={false} className="text-sm font-medium text-[#0087a5] underline underline-offset-4 hover:text-slate-950">
                        {item.title}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function ArticleCoverVisual({ article }: { article: HomeArticle }) {
  return (
    <ArticleResponsiveImage
      src={article.coverImageUrl ?? null}
      alt={article.coverImageAlt ?? article.title}
      width={article.coverImageWidth}
      height={article.coverImageHeight}
      variants={article.coverImageVariants}
      mode="card"
      className="aspect-[16/9]"
    />
  );
}

function getArticleDisplayDate(article: HomeArticle, locale: DisplayLocale): string {
  const value = article.publishedAt;
  if (!value) return "";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  if (locale === "zh-TW") {
    return `發布於 ${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
  }
  if (locale === "zh") {
    return `发布于 ${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
  }

  return "Published " + new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

function HomepageArticlesBanner({ locale, articles, archiveTitle }: { locale: DisplayLocale; articles: HomeArticle[]; archiveTitle?: string | null }) {
  const visibleArticles = articles.slice(0, 6);

  if (visibleArticles.length === 0 && !archiveTitle) {
    return null;
  }

  const labels =
    locale === "zh-TW" ? { title: "推薦閱讀", all: "查看全部文章", author: "作者：" }
      : locale === "zh"
      ? { title: "推荐阅读", all: "查看全部文章", author: "作者：" }
      : { title: "Recommended reading", all: "View all articles", author: "By " };

  return (
    <section className="fm-section-clean pt-20 pb-8 md:pt-24 md:pb-10" aria-labelledby="homepage-articles-title">
      <Container className="max-w-[82rem] px-6 md:px-8">
        <div className="text-center">
          <h2
            id="homepage-articles-title"
            className="m-0 text-4xl font-semibold tracking-[-0.055em] text-slate-950 md:text-5xl"
          >
            {labels.title}
          </h2>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {visibleArticles.map((article) => (
            <article key={`${article.slug}-${article.locale}`} className="group">
              <Link href={withLocale(locale, `/articles/${article.slug}`)} prefetch={false} className="block">
                <ArticleCoverVisual article={article} />
                <h3 className="m-0 mt-5 text-3xl font-normal leading-tight tracking-[-0.055em] text-slate-900 transition group-hover:text-teal-800">
                  {article.title}
                </h3>
              </Link>
              <p className="m-0 mt-5 text-sm leading-6 text-slate-500">
                {labels.author}
                <span className="text-slate-700"><ArticleByline authorName={article.authorName} locale={locale} /></span>
              </p>
              <p className="m-0 mt-1 text-sm text-slate-400">{getArticleDisplayDate(article, locale)}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href={withLocale(locale, "/articles")}
            prefetch={false}
            className="inline-flex rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-teal-700 hover:text-teal-800"
          >
            {archiveTitle || labels.all}
          </Link>
        </div>
      </Container>
    </section>
  );
}

function HomepageResponsiveGridStyles() {
  return (
    <style>{`
      .homepage-core-grid {
        grid-template-columns: 1fr;
      }

      @media (min-width: 768px) {
        .homepage-core-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        }
      }

      @media (min-width: 1024px) {
        .homepage-core-grid {
          grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
        }
      }
    `}</style>
  );
}

export function HomePageExperience({
  locale,
  copy,
  articles = [],
  archiveTitle,
  supplementalTests = [],
}: {
  locale: ContentLocale;
  copy: HomePageContent;
  articles?: HomeArticle[];
  archiveTitle?: string | null;
  supplementalTests?: HubTestCardItem[];
}) {
  return (
    <div className="fm-page-background text-[var(--fm-text-main)]">
      <HomepageResponsiveGridStyles />
      <HomepageHeroV1 locale={locale} copy={copy} />
      <HomepageHighlightedTestsBanner locale={locale} copy={copy} supplementalTests={supplementalTests} />
      {!isAddedLocale(locale) && <HomepageFunTests locale={locale} />}
      <HomepageTrustStripV1 locale={locale} copy={copy} />
      {!isAddedLocale(locale) && <HomepageFamilyMatrix locale={locale} copy={copy} />}
      {!isAddedLocale(locale) && <HomepageArticlesBanner locale={locale} articles={articles} archiveTitle={archiveTitle} />}
      {!isAddedLocale(locale) && <HomePublicLinks locale={locale} />}
    </div>
  );
}
