import { canonicalUrl } from "@/lib/site";
import { buildBreadcrumbJsonLd } from "@/lib/seo/generateSchema";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { DatasetDownloadInfo } from "@/components/datasets/DatasetDownloadInfo";
import { DatasetFilterHub } from "@/components/datasets/DatasetFilterHub";
import { DatasetHubShell } from "@/components/datasets/DatasetHubShell";
import { adaptCareerDatasetHub } from "@/lib/career/adapters/adaptCareerDatasetHub";
import { fetchCareerDatasetHub } from "@/lib/career/api/fetchCareerDatasetHub";
import { resolveLocale } from "@/lib/i18n/getDict";
import { localizedPath } from "@/lib/i18n/locales";
import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = resolveLocale(localeParam);

  return buildPageMetadata({
    locale,
    pathname: locale === "zh" ? "/zh/datasets/occupations" : "/en/datasets/occupations",
    title: locale === "zh" ? "职业数据库（公开）" : "Occupations Dataset Hub",
    description:
      locale === "zh"
        ? "职业公开数据库入口：查看职业覆盖范围、使用许可和研究方法。"
        : "Public occupations database hub: coverage, terms of use, and methodology.",
    alternatesByLocale: {
      en: "/en/datasets/occupations",
      zh: "/zh/datasets/occupations",
      xDefault: "/en/datasets/occupations",
    },
  });
}

export default async function DatasetOccupationsHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = resolveLocale(localeParam);
  const payload = await fetchCareerDatasetHub({ locale });
  const dataset = adaptCareerDatasetHub({ payload });

  if (!dataset) {
    notFound();
  }

  const methodPath = localizedPath("/datasets/occupations/method", locale);
  const includedExcluded = `${dataset.collectionSummary.includedCount} / ${dataset.collectionSummary.excludedCount}`;
  const publicDetailIndexableCount = dataset.collectionSummary.publicDetailIndexableCount;
  const publicDetailConservativeCount = dataset.collectionSummary.publicDetailConservativeCount;
  const facetDistributions = dataset.facetDistributions;

  const hubPath = localizedPath("/datasets/occupations", locale);
  const hubUrl = canonicalUrl(hubPath);
  const title = locale === "zh" ? dataset.datasetNameZh : dataset.datasetName;
  const summary = locale === "zh"
    ? `覆盖 ${dataset.collectionSummary.memberCount} 个职业，可在线查阅职业资料、使用许可和研究方法。`
    : `Covers ${dataset.collectionSummary.memberCount} tracked occupations. Browse the profiles online and review the terms of use and methodology.`;
  // Older cached API responses advertise files that have never been published.
  const schema = { ...dataset.structuredData.dataset };
  delete schema.distribution;

  return (
    <main className="min-h-screen bg-slate-50">
      <Container as="div" className="space-y-8 py-12 md:py-20" data-testid="dataset-hub-page">
        {schema["@type"] === "Dataset" ? <JsonLd id="dataset-hub-jsonld" data={{
          ...schema, "@id": hubUrl + "#dataset", url: hubUrl, name: title, description: summary,
          license: hubUrl + "#license",
          publisher: { "@type": "Organization", name: dataset.publication.publisherName, url: canonicalUrl("/") },
        }} /> : null}
        <JsonLd id="dataset-hub-breadcrumb-jsonld" data={buildBreadcrumbJsonLd([
          { path: localizedPath("/datasets", locale), name: locale === "zh" ? "数据集" : "Datasets" },
          { path: hubPath, name: title },
        ])} />

        <DatasetHubShell
          eyebrow={locale === "zh" ? "职业数据库" : "Career Dataset"}
          title={title}
          summary={summary}
        >
          <section className="grid gap-4 md:grid-cols-4" data-testid="dataset-collection-summary">
            <Metric label="Tracked occupations" value={String(dataset.collectionSummary.memberCount)} />
            <Metric label="Included / Excluded" value={includedExcluded} />
            <Metric label="Public details" value={`${publicDetailIndexableCount + publicDetailConservativeCount}`} />
            <Metric label="Discoverable" value={String(dataset.collectionSummary.discoverableCount)} />
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <h2 className="m-0 text-2xl font-semibold tracking-tight text-slate-950">{locale === "zh" ? "如何使用" : "How to use it"}</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <CopyBlock title={locale === "zh" ? "看覆盖" : "Check coverage"} body={locale === "zh" ? "先确认数据库覆盖的职业范围和可公开展示边界。" : "Start with scope and public display boundaries."} />
              <CopyBlock title={locale === "zh" ? "查职业" : "Browse occupations"} body={locale === "zh" ? "在职业目录中按行业查找职业，了解日常任务和工作条件。" : "Browse by industry to explore daily tasks and working conditions."} />
              <CopyBlock title={locale === "zh" ? "读方法" : "Read method"} body={locale === "zh" ? "查看为什么有些职业只适合保守展示或暂不展示。" : "See why some roles are conservative or not public-detail ready."} />
            </div>
          </section>

          <DatasetFilterHub
            familyEnabled={dataset.filters.family}
            publishTrackEnabled={dataset.filters.publishTrack}
            indexPostureEnabled={dataset.filters.indexPosture}
            includedCount={dataset.scopeSummary.includedCount}
            excludedCount={dataset.scopeSummary.excludedCount}
            familyFacet={facetDistributions.family ?? {}}
            publishTrackFacet={facetDistributions.publish_track ?? {}}
            releaseCohortFacet={facetDistributions.release_cohort ?? {}}
            publicIndexStateFacet={facetDistributions.public_index_state ?? {}}
          />

          <DatasetDownloadInfo
            publisherName={dataset.publication.publisherName}
            locale={locale}
            licenseName={dataset.publication.licenseName}
            usageSummary={dataset.publication.usageSummary}
          />

          <Link href={methodPath} className="inline-flex font-semibold text-orange-600 underline-offset-2 hover:underline" data-testid="dataset-method-entry">
            {locale === "zh" ? "查看方法页" : "Read method page"}
          </Link>
        </DatasetHubShell>
      </Container>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 text-center shadow-sm">
      <p className="m-0 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">{label}</p>
      <p className="m-0 mt-3 text-3xl font-semibold tracking-tight text-slate-950">{value}</p>
    </div>
  );
}

function CopyBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="m-0 text-base font-semibold text-slate-950">{title}</h3>
      <p className="m-0 mt-2 text-sm leading-6 text-slate-500">{body}</p>
    </div>
  );
}
