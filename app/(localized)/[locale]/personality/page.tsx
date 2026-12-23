import s from "@/components/personality/MbtiGallery.module.css";
import gallery from "@/lib/personality/mbtiGalleryCopy.json";
import { withTraditionalPersonalityLanguageAlternates } from "@/lib/seo/personalityLanguageAlternates";
import type { Metadata } from "next";
import { cache, cloneElement, isValidElement } from "react";

import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb/Breadcrumb";
import { Container } from "@/components/layout/Container";
import { TraditionalPersonalityCategoryBackLink } from "@/components/personality/TraditionalPersonalityCategoryLinks";
import { PersonalityFaq } from "@/components/personality/PersonalityFaq";
import { MbtiHubTypeGuide } from "@/components/personality/MbtiHubTypeGuide";
import { JsonLd } from "@/components/seo/JsonLd";
import { AnalyticsPageViewTracker } from "@/hooks/useAnalytics";
import {
  listPersonalityComparisons,
  listPersonalityProfiles,
  type PersonalityComparisonListGroupViewModel,
  type GetCmsPersonalityProfilesResult,
} from "@/lib/cms/personality";
import {
  renderPersonalitySections,
  renderTraditionalPersonalityRichSections,
} from "@/lib/cms/personality-sections";
import { resolveLocale } from "@/lib/i18n/getDict";
import {
  localizedPath,
  type DisplayLocale,
  type Locale,
} from "@/lib/i18n/locales";
import { DEFAULT_MBTI_FORM_CODE } from "@/lib/mbti/forms";
import { buildMbtiEntryTrackingPayload } from "@/lib/mbti/entryTracking";
import {
  buildPersonalityHubFamilyGroups,
  buildPersonalityHubPayload,
} from "@/lib/mbti/personalityHub.adapter";
import type { PersonalityHubFamilyGroup } from "@/lib/mbti/personalityHub.types";
import { applyPersonalityMetadataTitleTemplateGuard } from "@/lib/personality/metadataTitleTemplateGuard";
import {
  buildBreadcrumbJsonLd,
  buildItemListJsonLd,
  buildWebPageJsonLd,
} from "@/lib/seo/generateSchema";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { isConfiguredStagingSiteUrl } from "@/lib/site";

export const revalidate = 300;

const getHubContent = cache(
  async (locale: Locale): Promise<GetCmsPersonalityProfilesResult> =>
    listPersonalityProfiles({
      locale,
      includeVariants: true,
      perPage: 100,
    }).catch(() => ({
      items: [],
      sections: [],
      seoMeta: null,
      landingSurface: null,
      pagination: { currentPage: 1, perPage: 100, total: 0, lastPage: 1 },
    })),
);

function getPersonalityPageSeoCopy(
  locale: DisplayLocale,
  content: GetCmsPersonalityProfilesResult,
) {
  const answer = content.sections?.find(
    (section) => section.sectionKey === "quick_answer",
  );
  const hero = content.landingSurface?.summaryBlocks.find(
    (block) => block.key === "hero",
  );
  return {
    title:
      content.seoMeta?.seoTitle ??
      (locale === "zh-TW"
        ? "人格目錄暫時無法使用"
        : locale === "zh"
          ? "人格目录暂不可用"
          : "Personality directory unavailable"),
    description: content.seoMeta?.seoDescription ?? "",
    h1:
      hero?.title ??
      (locale === "zh-TW"
        ? "人格目錄"
        : locale === "zh"
          ? "人格目录"
          : "Personality directory"),
    summary: answer?.bodyMd ?? hero?.body ?? "",
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (localeParam === "zh-TW") {
    const { content } = await loadTraditionalDirectory();
    const { title, description } = getPersonalityPageSeoCopy("zh-TW", content);
    return withTraditionalPersonalityLanguageAlternates(
      {
        title,
        description,
        alternates: { canonical: "/zh-TW/personality" },
        robots: {
          index:
            !isConfiguredStagingSiteUrl() &&
            content.seoMeta?.robots === "index,follow",
          follow:
            !isConfiguredStagingSiteUrl() &&
            content.seoMeta?.robots !== "noindex,nofollow",
        },
      },
      content.traditionalLanguageAlternates,
      { defaultToEnglish: true },
    );
  }
  const locale = resolveLocale(localeParam);
  const content = await getHubContent(locale);
  const seoCopy = getPersonalityPageSeoCopy(locale, content);

  return applyPersonalityMetadataTitleTemplateGuard(
    withTraditionalPersonalityLanguageAlternates(
      buildPageMetadata({
        locale,
        pathname: locale === "zh" ? "/zh/personality" : "/en/personality",
        noindex: !content.seoMeta || content.items.length === 0,
        title: seoCopy.title,
        description: seoCopy.description,
        alternatesByLocale: {
          en: "/en/personality",
          zh: "/zh/personality",
          xDefault: "/",
        },
      }),
      content.traditionalLanguageAlternates,
      { defaultToEnglish: true },
    ),
    seoCopy.title,
  );
}

function TypeGroupBrowse({
  groups,
  comparisonGroups,
  locale,
  mbtiTestHref,
  content,
}: {
  groups: PersonalityHubFamilyGroup[];
  comparisonGroups: PersonalityComparisonListGroupViewModel[];
  locale: DisplayLocale;
  mbtiTestHref: string;
  content: GetCmsPersonalityProfilesResult;
}) {
  const allComparisonItems = comparisonGroups.flatMap((group) => group.items);
  const pairs = allComparisonItems
    .filter((item) => item.comparisonType === "mbti_cross_type" && item.href)
    .map((item) => [
      (item.leftType || item.baseTypeCodes[0] || "").toUpperCase(),
      (item.rightType || item.baseTypeCodes[1] || "").toUpperCase(),
      item.href,
    ]);
  const variants: Record<string, string> = {};
  for (const card of groups.flatMap((group) => group.cards))
    variants[card.typeCode.toUpperCase()] = card.href;
  for (const item of allComparisonItems) {
    if (item.comparisonType === "mbti_at_comparison" && item.baseTypeCode) {
      const code = item.baseTypeCode.toUpperCase();
      variants[code + "-A-VS-" + code + "-T"] = item.href;
    }
  }
  const sections =
    content.sections?.filter((section) =>
      ["meaning", "growth_edges"].includes(section.sectionKey),
    ) ?? [];
  const copy = gallery[locale];
  const readings =
    locale === "zh-TW"
      ? renderTraditionalPersonalityRichSections(sections)
      : renderPersonalitySections(sections, locale, true);
  const seoCopy = getPersonalityPageSeoCopy(locale, content);
  return (
    <section id="type-groups" data-testid="personality-type-group-browse">
      <MbtiHubTypeGuide
        locale={locale}
        mbtiTestHref={mbtiTestHref}
        variants={variants}
        pairs={pairs}
      />
      <div className="space-y-6 mt-8">
        {seoCopy.summary && <p className="leading-8">{seoCopy.summary}</p>}
        {readings.map((node) =>
          isValidElement<{ id?: string }>(node) &&
          node.props.id === "growth_edges" &&
          pairs.length
            ? cloneElement(node, { id: "growth_edges-reading" })
            : node,
        )}
      </div>
      <section className={s.evidence}>
        <h2>{copy.research}</h2>
        <div className={s.studies}>
          {copy.studies.map((study) => (
            <article key={study.href}>
              <small>{study.author}</small>
              <h3>{study.title}</h3>
              <p>{study.text}</p>
              <details>
                <summary>{study.summary}</summary>
                <p>{study.detail}</p>
              </details>
              <a href={study.href}>{study.link}</a>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}

function Finish({ locale }: { locale: DisplayLocale }) {
  const t = (zh: string, tw: string, en: string) =>
    locale === "zh" ? zh : locale === "zh-TW" ? tw : en;
  const take =
    "/" +
    locale +
    "/tests/mbti-personality-test-16-personality-types/take?form=";
  return (
    <section className={s.finish}>
      <h2>
        {t("你是哪一种人格？", "你是哪一種人格？", "Which type are you?")}
      </h2>
      {locale === "en" && (
        <p>
          Both versions explore the four Myers-Briggs preference pairs.
          FermatMind offers an independent self-assessment, separate from the
          official MBTI® instrument.
        </p>
      )}
      <a href={take + "mbti_144"}>
        {t("144 题完整版", "144 題完整版", "Full test · 144 questions")} →
      </a>
      <a href={take + "mbti_93"}>
        {t("93 题快速版", "93 題快速版", "Quick test · 93 questions")} →
      </a>
      <p>
        {locale === "zh-TW" && (
          <Link
            href="/zh-TW/tests/explore/introvert-extrovert"
            prefetch={false}
          >
            只想了解自己偏內向還是外向？做 10 題 I 人 E 人測驗 →
          </Link>
        )}
        <a href={"/" + locale + "/tests/jung-cognitive-functions-test"}>
          {t(
            "探索荣格认知功能",
            "探索榮格認知功能",
            "Explore Jungian cognitive functions",
          )}{" "}
          →
        </a>
      </p>
    </section>
  );
}

const loadTraditionalDirectory = cache(async () => {
  const [content, comparisons] = await Promise.all([
    listPersonalityProfiles({
      locale: "zh-TW",
      includeVariants: true,
      perPage: 100,
    }),
    listPersonalityComparisons("zh-TW"),
  ]);
  if (
    !content.seoMeta ||
    !content.landingSurface ||
    !content.items.length ||
    !comparisons.groups.length
  )
    notFound();
  return { content, comparisons };
});

async function TraditionalPersonalityDirectory() {
  const { content, comparisons } = await loadTraditionalDirectory();
  const { title, description } = getPersonalityPageSeoCopy("zh-TW", content);
  const path = "/zh-TW/personality";
  const groups = buildPersonalityHubFamilyGroups({
    locale: "zh-TW",
    personalities: content.items,
  });
  const faq = content.sections?.find((section) => section.sectionKey === "faq");
  const faqPayload = faq?.payloadJson as {
    items?: { question: string; answer: string }[];
  } | null;
  return (
    <Container
      as="main"
      className="max-w-[1320px] px-6 md:px-10 xl:px-12 space-y-10 pb-16 [&_[id]]:scroll-mt-24"
    >
      {content.seoMeta?.robots === "index,follow" && (
        <>
          <JsonLd
            id="personality-webpage"
            data={buildWebPageJsonLd({
              path,
              title,
              description,
              locale: "zh-TW",
            })}
          />
          <JsonLd
            id="personality-breadcrumb"
            data={buildBreadcrumbJsonLd([
              { name: "首頁", path: "/zh-TW" },
              { name: "人格", path },
            ])}
          />
        </>
      )}
      <Breadcrumb
        items={[{ label: "首頁", href: "/zh-TW" }, { label: "人格" }]}
      />
      <nav aria-label="頁面語言" className="flex flex-wrap gap-5 text-sm">
        <Link
          href="/zh/personality"
          lang="zh-CN"
          className="min-h-11 py-2 underline"
        >
          简体中文
        </Link>
        <Link
          href="/en/personality"
          lang="en"
          className="min-h-11 py-2 underline"
        >
          English
        </Link>
      </nav>
      <TraditionalPersonalityCategoryBackLink />
      <TypeGroupBrowse
        groups={groups}
        comparisonGroups={comparisons.groups}
        locale="zh-TW"
        mbtiTestHref="/zh-TW/tests/mbti-personality-test-16-personality-types"
        content={content}
      />
      {renderTraditionalPersonalityRichSections(
        content.sections?.filter(
          (section) => section.sectionKey === "sources_and_method",
        ) ?? [],
      )}
      <PersonalityFaq locale="zh-TW" items={faqPayload?.items ?? []} />
      <Finish locale="zh-TW" />
    </Container>
  );
}

export default async function PersonalityPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (localeParam === "zh-TW") return TraditionalPersonalityDirectory();
  const locale = resolveLocale(localeParam);
  const withLocale = (path: string) => localizedPath(path, locale);
  const [content, comparisonList] = await Promise.all([
    getHubContent(locale),
    listPersonalityComparisons(locale).catch(() => ({
      comparisonListContractVersion: "mbti.comparison_list.v1",
      locale,
      scaleCode: "MBTI",
      groups: [],
      atComparisons: [],
      crossTypeComparisons: [],
    })),
  ]);
  const canonicalPath = locale === "zh" ? "/zh/personality" : "/en/personality";
  const { items: personalities, landingSurface } = content;
  const seoCopy = getPersonalityPageSeoCopy(locale, content);
  const hubPayload = buildPersonalityHubPayload({
    locale,
    canonicalPath,
    personalities,
    landingSurface,
  });
  const mbtiEntryViewTrackingProps = buildMbtiEntryTrackingPayload({
    locale,
    formCode: DEFAULT_MBTI_FORM_CODE,
    entrySurface: "mbti_personality_index",
    sourcePageType: "personality_index",
    targetAction: "entry_view",
    sourcePath: canonicalPath,
  });
  const typeItemList = hubPayload.jsonLdInputs?.typeItemList ?? [];
  const faqSection = content.sections?.find(
    (section) => section.sectionKey === "faq",
  );
  const faqPayload = faqSection?.payloadJson as {
    items?: { question: string; answer: string }[];
  } | null;
  const faqItems = faqPayload?.items ?? [];
  const webPageJsonLd = buildWebPageJsonLd({
    path: canonicalPath,
    title: seoCopy.title,
    description: seoCopy.description,
    locale,
  });
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    {
      name: locale === "zh" ? "首页" : "Home",
      path: locale === "zh" ? "/zh" : "/en",
    },
    { name: locale === "zh" ? "人格" : "Personality", path: canonicalPath },
  ]);
  const itemListJsonLd = typeItemList.length
    ? buildItemListJsonLd({
        path: canonicalPath,
        title:
          locale === "zh"
            ? "32 个 A/T 人格入口目录"
            : "32 A/T personality variant inventory",
        description:
          locale === "zh"
            ? "32 个 A/T 人格变体内容页目录。"
            : "Published 32 A/T personality variant profile directory.",
        locale,
        idSuffix: "personality-inventory",
        items: typeItemList.map((item) => ({
          name: item.name,
          path: item.url,
          description: item.description,
        })),
      })
    : null;
  return (
    <Container
      as="main"
      className="max-w-[1320px] px-6 md:px-10 xl:px-12 space-y-10 py-10 pb-24 [&_[id]]:scroll-mt-24"
    >
      <AnalyticsPageViewTracker
        eventName="landing_view"
        properties={mbtiEntryViewTrackingProps}
      />
      <JsonLd id="personality-webpage" data={webPageJsonLd} />
      <JsonLd id="personality-breadcrumb" data={breadcrumbJsonLd} />
      {itemListJsonLd ? (
        <JsonLd id="personality-itemlist-jsonld" data={itemListJsonLd} />
      ) : null}
      <Breadcrumb
        items={[
          { label: locale === "zh" ? "首页" : "Home", href: withLocale("/") },
          { label: locale === "zh" ? "人格" : "Personality" },
        ]}
      />

      <TypeGroupBrowse
        groups={hubPayload.familyGroups}
        comparisonGroups={comparisonList.groups}
        locale={locale}
        mbtiTestHref={withLocale(
          "/tests/mbti-personality-test-16-personality-types",
        )}
        content={content}
      />
      {renderPersonalitySections(
        content.sections?.filter(
          (section) => section.sectionKey === "sources_and_method",
        ) ?? [],
        locale,
        true,
      )}
      <PersonalityFaq locale={locale} items={faqItems} />
      <Finish locale={locale} />
    </Container>
  );
}
