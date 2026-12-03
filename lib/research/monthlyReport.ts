import type { Metadata } from "next";
import { cache } from "react";
import { LANGUAGE_MENU_LABELS, LANGUAGE_MENU_ORDER, type DisplayLocale } from "@/lib/i18n/locales";
import { buildResearchReportPath, getResearchReport, type ResearchReport } from "@/lib/research/reports";
import { canonicalUrl, isConfiguredStagingSiteUrl } from "@/lib/site";

const novemberSlug = "career-interests-and-depth-november-2026";
export const monthlyResearchAssets = "/research-assets/2026-11";
export const monthlyResearchCsv = `${monthlyResearchAssets}/fermatmind-2026-11-public-data.csv`;

export const monthlyResearchLabels = {
  zh: { title: "月度报告", contents: "目录", data: "开放汇总数据", fields: "数据说明", empty: "暂无已发布的月度报告。" },
  en: { title: "Monthly Reports", contents: "Contents", data: "Download aggregate data", fields: "Data dictionary", empty: "No monthly reports are available yet." },
  "zh-TW": { title: "月度報告", contents: "目錄", data: "下載彙總資料", fields: "資料說明", empty: "目前沒有已發布的月度報告。" },
} as const;

const tags = { zh: "zh-CN", en: "en", "zh-TW": "zh-TW" } as const;
const socialLocales = { zh: "zh_CN", en: "en_US", "zh-TW": "zh_TW" } as const;
const terms = [
  ["Q1512242", "霍兰德职业兴趣分类（RIASEC）", "Holland Codes (RIASEC)", "霍蘭德職業興趣分類（RIASEC）"],
  ["Q378132", "大五人格特质", "Big Five personality traits", "五大人格特質"],
  ["Q273047", "九型人格", "Enneagram of Personality", "九型人格"],
  ["Q191591", "情绪智力", "Emotional intelligence", "情緒智力"],
] as const;
const figures = [
  ["01-assessment-mix", 1432, "六项测评完成记录", "Completions across six assessments", "六項測驗的完成紀錄"],
  ["02-cognitive-time-spectrum", 1564, "测评时长中位数与四分位", "Median completion time and quartiles", "作答時間中位數與四分位數"],
  ["03-holland-profile", 1412, "霍兰德职业兴趣分布", "Holland career interest profiles", "霍蘭德職業興趣分布"],
  ["04-holland-hexagon-tension", 1484, "霍兰德六边形对角兴趣", "Opposing interests on the Holland hexagon", "霍蘭德六邊形對角興趣"],
  ["05-submission-rhythm", 1596, "工作日与周末提交节律", "Weekday and weekend submission patterns", "平日與週末提交時間分布"],
  ["06-enneagram-bigfive-profile", 1620, "九型与大五人格分布", "Enneagram and Big Five profiles", "九型與五大人格分布"],
  ["07-eq-dimensions", 1406, "EQ 60 四维自评均值", "Mean EQ 60 self-ratings", "EQ 60 四個向度的自評平均分數"],
] as const;

export function isMonthlyResearchReport(slug: string): boolean {
  return slug === novemberSlug;
}

export function monthlyResearchArchivePath(locale: DisplayLocale): string {
  return `/${locale}/research`;
}

export const getMonthlyResearchReport = cache((locale: DisplayLocale) => getResearchReport(novemberSlug, locale));

export const getMonthlyResearchLanguages = cache(async (current: ResearchReport) => {
  const options = await Promise.all(LANGUAGE_MENU_ORDER.map(async (locale) => {
    const report = current.locale === locale ? current : await getMonthlyResearchReport(locale);
    return report?.bodyMd ? {
      label: LANGUAGE_MENU_LABELS[locale],
      locale,
      tag: tags[locale],
      href: buildResearchReportPath(report.slug, locale),
    } : null;
  }));
  return options.filter((item) => item !== null);
});

function monthlyFigures(locale: DisplayLocale) {
  return figures.map(([name, height, zh, en, tw]) => ({
    url: canonicalUrl(`${monthlyResearchAssets}/charts/${locale === "en" ? "en" : "zh"}/${name}.png`),
    width: 2400,
    height,
    caption: locale === "en" ? en : locale === "zh" ? zh : tw,
  }));
}

export async function monthlyResearchArchiveMetadata(locale: DisplayLocale): Promise<Metadata> {
  const report = await getMonthlyResearchReport(locale);
  const staging = isConfiguredStagingSiteUrl();
  const available = report?.bodyMd ? await getMonthlyResearchLanguages(report) : [];
  return {
    title: monthlyResearchLabels[locale].title,
    alternates: {
      canonical: canonicalUrl(monthlyResearchArchivePath(locale)),
      ...(available.length > 1 ? { languages: Object.fromEntries(
        available.map(({ locale, tag }) => [tag, canonicalUrl(monthlyResearchArchivePath(locale))])
      ) } : {}),
    },
    robots: { index: Boolean(report?.bodyMd) && !staging, follow: !staging },
  };
}

export async function monthlyResearchMetadata(report: ResearchReport): Promise<Metadata> {
  const locale = report.locale;
  const canonical = canonicalUrl(buildResearchReportPath(report.slug, locale));
  const title = report.seoTitle || report.title;
  const description = report.seoDescription || report.executiveSummary;
  const available = await getMonthlyResearchLanguages(report);
  const cover = monthlyFigures(locale)[0];
  const image = { ...cover, alt: cover.caption };
  const staging = isConfiguredStagingSiteUrl();
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical,
      ...(available.length > 1 ? { languages: Object.fromEntries([
        ...available.map(({ tag, href }) => [tag, canonicalUrl(href)]),
        ...(available.some(({ locale }) => locale === "en") ? [["x-default", canonicalUrl(buildResearchReportPath(report.slug, "en"))]] : []),
      ]) } : {}),
    },
    robots: { index: !staging, follow: !staging },
    openGraph: {
      type: "article",
      url: canonical,
      title,
      description,
      locale: socialLocales[locale],
      alternateLocale: available.filter((item) => item.locale !== locale).map((item) => socialLocales[item.locale]),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export function monthlyResearchJsonLd(report: ResearchReport) {
  const locale = report.locale;
  const url = canonicalUrl(buildResearchReportPath(report.slug, locale));
  const datasetId = "https://fermatmind.com/datasets/fermatmind-nov-2026-v1#dataset";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline: report.title,
        description: report.seoDescription || report.executiveSummary,
        datePublished: report.publishedAt || undefined,
        inLanguage: tags[locale],
        image: monthlyFigures(locale).map((image) => ({ "@type": "ImageObject", ...image })),
        author: { "@type": "Organization", name: report.authorName || "FermatMind", url: canonicalUrl("/") },
        publisher: {
          "@type": "Organization",
          name: "FermatMind",
          url: canonicalUrl("/"),
          logo: { "@type": "ImageObject", url: canonicalUrl("/brand/mark-20261013.png") },
        },
        mentions: terms.map(([qid, zh, en, tw]) => ({
          "@type": "DefinedTerm",
          name: locale === "en" ? en : locale === "zh" ? zh : tw,
          sameAs: `https://www.wikidata.org/wiki/${qid}`,
        })),
        citation: { "@type": "CreativeWork", name: "O*NET Interest Profiler Manual", url: "https://www.onetcenter.org/reports/IP_Manual.html" },
        about: { "@id": datasetId },
      },
      {
        "@type": "Dataset",
        "@id": datasetId,
        name: locale === "en" ? "FermatMind November 2026 aggregate assessment records" : locale === "zh" ? "费马测试 2026 年 11 月测评汇总数据" : "費馬測試 2026 年 11 月測驗彙總資料",
        description: locale === "en" ? "Monthly counts, timing quantiles, submission patterns, and descriptive scale summaries." : locale === "zh" ? "包含月度记录数、耗时分位数、提交节律及各量表的描述性统计。" : "包含每月紀錄數、作答時間分位數、提交時間分布及量表的描述統計。",
        temporalCoverage: "2026-10-01/2026-11-30",
        keywords: ["RIASEC", "MBTI-style", "Big Five", "Enneagram", "EQ 60"],
        measurementTechnique: locale === "en"
          ? "Aggregated successful attempt-day records, nearest-rank duration quartiles, and form-specific descriptive statistics."
          : locale === "zh" ? "成功作答日记录汇总、最近秩耗时四分位数及各题本的描述性统计。"
            : "成功作答日紀錄彙總、最近秩作答時間四分位數及各題本的描述統計。",
        variableMeasured: ["Monthly records", "Records per calendar day", "Duration quartiles", "Interest-code shares", "Submission timing", "Form-specific scale means"],
        inLanguage: ["zh-CN", "en"],
        license: "https://creativecommons.org/licenses/by/4.0/",
        distribution: {
          "@type": "DataDownload",
          contentUrl: canonicalUrl(monthlyResearchCsv),
          encodingFormat: "text/csv",
        },
      },
    ],
  };
}
