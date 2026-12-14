"use client";

import { historyDisplayHref } from "@/lib/i18n/historyDisplayRoutes";
import type { Big5ReadingCopy } from "@/lib/big5/readingCopyProjection";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { projectBig5ReportSection } from "@/lib/big5/reportDisplayCopy";
import { useResultCopyLoader } from "@/components/result/TaiwanResultMessages";
import type { Big5AssembledSection } from "@/lib/big5/resultAssembler";
import { buildBig5LiveReport } from "@/lib/big5/liveReportLayout";
import { BigFiveReportPreview } from "./BigFiveReportPreview";
import { Big5ReadingGuide } from "./Big5ReadingGuide";
import { buildBig5ReadingContext, type Big5ReadingContext } from "@/lib/big5/reportReading";
import { OfferCard } from "@/components/big5/paywall/OfferCard";
import { PdfDownloadButton } from "@/components/big5/pdf/PdfDownloadButton";
import { BlockRenderer } from "@/components/big5/report/BlockRenderer";
import { SectionRenderer } from "@/components/big5/report/SectionRenderer";
import { SelfUnderstandingDomainBadge } from "@/components/domains/SelfUnderstandingDomainBadge";
import { DimensionBars } from "@/components/result/DimensionBars";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { AttemptReportAccessView } from "@/lib/access/unifiedAccess";
import type { Big5PublicProjection, OfferPayload } from "@/lib/api/v0_3";
import type { Big5PrivateResultAuthority } from "@/lib/big5/privateResultAuthority";
import { SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";
import { localizedPath, type DisplayLocale, type Locale } from "@/lib/i18n/locales";

type Headline = {
  badge: string;
  typeCode: string;
  displayName: string;
  supportingLine: string;
  summary: string;
  rarity: string;
};

type ReportSection = {
  key?: string;
  title?: string;
  access_level?: string;
  module_code?: string;
  blocks?: Array<Record<string, unknown>>;
  [key: string]: unknown;
};

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function sectionAnchor(sectionKey: unknown): string {
  const normalized = text(sectionKey).replace(/[^a-z0-9_-]+/gi, "-").toLowerCase();
  return `big5-section-${normalized || "section"}`;
}

export function Big5ResultShell({
  locale,
  displayLocale = locale,
  attemptId,
  reportLocked,
  accessProjection,
  taiwanPdf,
  headline,
  formSummaryLabel,
  dimensions,
  projection,
  authority,
  displayCopy,
  normsStatus,
  qualityLevel,
  readingContext,
  onDownloadPdf,
  live90 = false,
  showPrecisePercentiles = true,
  visibleSections,
  lockedSections,
  recommendedOffers,
}: {
  locale: Locale;
  displayLocale?: DisplayLocale;
  attemptId: string;
  reportLocked: boolean;
  accessProjection?: AttemptReportAccessView | null;
  taiwanPdf?: { accessToken: string | null };
  headline: Headline;
  formSummaryLabel?: string | null;
  tags: string[];
  dimensions: Array<Record<string, unknown>>;
  projection: Big5PublicProjection | null;
  authority?: Big5PrivateResultAuthority | null;
  displayCopy?: Big5ReadingCopy;
  readingContext?: Big5ReadingContext;
  live90?: boolean;
  onDownloadPdf?: () => Promise<void>;
  normsStatus: string;
  qualityLevel: string;
  showPrecisePercentiles?: boolean;
  visibleSections: Big5AssembledSection[];
  lockedSections: ReportSection[];
  recommendedOffers: OfferPayload[];
}) {
  const [traditionalText, setTraditionalText] = useState<((source: string) => string) | null>(null);
  const [traditionalUnavailable, setTraditionalUnavailable] = useState(false);
  const loadCopy = useResultCopyLoader();
  useEffect(() => {
    if (displayLocale !== "zh-TW") return;
    let active = true;
    void loadCopy().then(
      translate => { if (active) setTraditionalText(() => translate); },
      () => { if (active) setTraditionalUnavailable(true); },
    );
    return () => { active = false; };
  }, [loadCopy, displayLocale]);
  const translate = displayLocale === "zh-TW" ? traditionalText : null;
  const shownSections = useMemo(() => translate
    ? visibleSections.map(section => projectBig5ReportSection(section, translate))
    : visibleSections, [visibleSections, translate]);
  const shownLockedSections = useMemo(() => translate
    ? lockedSections.map(section => projectBig5ReportSection(section, translate))
    : lockedSections, [lockedSections, translate]);

  const isZh = locale === "zh";
  const taiwan = displayLocale === "zh-TW";
  const displayedFormLabel = taiwan ? formSummaryLabel
    ?.replace("90题标准版", "90題標準版")
    .replace("120题完整版", "120題完整版") : formSummaryLabel;
  const pdfAttemptId = accessProjection?.attemptId ?? attemptId;
  const historyHref = accessProjection?.actions.historyHref ?? localizedPath("/history/big5", locale);
  const compareHref = localizedPath("/history/big5/compare", locale);
  const retakeHref = historyDisplayHref(
    localizedPath(`/tests/${SCALE_CANONICAL_SLUG_MAP.BIG5_OCEAN}/take`, locale),
    displayLocale,
  );

  const liveReport = live90 && displayLocale === "zh" && readingContext && !reportLocked && authority?.mode === "canonical"
    ? buildBig5LiveReport(readingContext, visibleSections)
    : null;
  const qualityNotice = liveReport
    ? visibleSections.find((section) => section.key === "hero_summary")?.blocks.find((block) => block.component === "BigFiveQualityNotice")
    : undefined;
  const supplement = (...keys: string[]) => visibleSections.filter((section) => keys.includes(section.key) && section.blocks.length).map((section) => (
    <SectionRenderer key={section.key} section={section} locked={false} locale={locale} scaleCode="BIG5_OCEAN"
      normsStatus={normsStatus} retakeHref={retakeHref} showPrecisePercentiles={readingContext?.norm.precise === true} />
  ));

  if (displayLocale === "zh-TW" && traditionalUnavailable) return <p role="status">繁體報告暫時無法載入，請稍後再試。</p>;
  if (displayLocale === "zh-TW" && !translate) return <p role="status">正在載入繁體報告…</p>;
  return (
    <div
      data-testid="big5-result-shell"
      data-reading-copy-revision={displayCopy?.revision}
      data-reading-copy-source={displayCopy?.sourceHash}
      data-reading-copy-compiled={displayCopy?.compiledHash}
      data-authority-mode={authority?.mode}
      data-source-hash={authority?.source_hash || undefined}
      data-compiled-hash={authority?.compiled_hash || undefined}
      data-public-projection={projection ? "present" : undefined}
      className="space-y-8"
    >
      <SelfUnderstandingDomainBadge locale={locale} displayLocale={displayLocale} />
      {liveReport ? (
        <BigFiveReportPreview {...liveReport} focus="overview" questionCount={90} live={{
          notice: !liveReport.showPercentiles ? readingContext?.norm.explanation : "",
          allowExercises: ["A", "B"].includes((readingContext?.quality.level ?? "").toUpperCase()),
          qualityNotice: qualityNotice ? <BlockRenderer block={qualityNotice} sectionKey="hero_summary" locale={locale} retakeHref={retakeHref} showPrecisePercentiles={false} /> : null,
          facetDetails: visibleSections.some((section) => section.key === "facet_details" && section.blocks.length)
            ? supplement("facet_details") : null,
          plan: supplement("action_plan"),
          insights: supplement("core_portrait"),
          method: supplement("norms_comparison", "methodology_and_access"),
        }} />
      ) : (<>
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardContent className="space-y-5 p-6 md:p-8">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700">
              {headline.typeCode || "BIG5"}
            </span>
            {displayedFormLabel ? <span data-testid="big5-form-summary" className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600">{displayedFormLabel}</span> : null}
            {qualityLevel ? <span className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600">{taiwan ? "品質" : isZh ? "质量" : "Quality"} · {qualityLevel.toUpperCase()}</span> : null}
            {normsStatus ? <span className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600">{isZh ? "常模" : "Norms"} · {translate?.(normsStatus) ?? normsStatus}</span> : null}
          </div>
          {dimensions.length > 0 && showPrecisePercentiles ? <div data-testid="big5-dimensions"><DimensionBars dimensions={dimensions} /></div> : null}
        </CardContent>
      </Card>

      <Big5ReadingGuide locale={locale} displayLocale={displayLocale} context={readingContext ?? buildBig5ReadingContext({ projection, normEvidence: { status_label: normsStatus, show_precise_percentiles: false }, quality: { level: qualityLevel }, includeDomains: visibleSections.some((section) => section.key === "domains_overview" && Boolean(section.blocks?.length)), includeFacets: visibleSections.some((section) => section.key === "facet_details" && Boolean(section.blocks?.length)) })} />

      {visibleSections.length > 0 ? (
        <nav aria-label={taiwan ? "報告章節" : isZh ? "报告章节" : "Report sections"} className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-4">
          {shownSections.map((section) => (
            <Link key={`${section.key}-nav`} href={`#${sectionAnchor(section.key)}`} className="rounded-full border border-slate-200 px-3 py-1.5 text-sm text-slate-700">
              {text(section.title) || text(section.key)}
            </Link>
          ))}
        </nav>
      ) : null}

      <div data-testid="big5-sections" className="space-y-4">
        {shownSections.map((section) => (
          <SectionRenderer
            key={section.key ?? section.title ?? "section"}
            section={section}
            locked={false}
            locale={locale}
            displayLocale={displayLocale}
            scaleCode="BIG5_OCEAN"
            normsStatus={normsStatus}
            retakeHref={retakeHref}
            showPrecisePercentiles={showPrecisePercentiles}
          />
        ))}
      </div>

      </>)}

      {lockedSections.length > 0 ? (
        <div data-testid="big5-locked-sections" className="space-y-4">
          {shownLockedSections.map((section) => (
            <SectionRenderer
              key={section.key ?? section.title ?? "locked-section"}
              section={section}
              locked
              locale={locale}
              scaleCode="BIG5_OCEAN"
              ctaLabel={taiwan ? "解鎖報告" : isZh ? "解锁报告" : "Unlock report"}
              normsStatus={normsStatus}
              retakeHref={retakeHref}
              showPrecisePercentiles={showPrecisePercentiles}
            />
          ))}
        </div>
      ) : null}

      <section data-testid="big5-actions-card" className="flex flex-wrap gap-3 rounded-2xl border border-slate-200 bg-white p-5">
        {pdfAttemptId ? <PdfDownloadButton attemptId={pdfAttemptId} locked={reportLocked} accessProjection={accessProjection} locale={locale} taiwanPdf={taiwanPdf} onDownloadPdf={onDownloadPdf} /> : null}
        <Link href={historyDisplayHref(historyHref, displayLocale)} className={buttonVariants({ variant: "outline" })}>{displayLocale === "zh-TW" ? "歷史紀錄" : isZh ? "历史" : "History"}</Link>
        <Link href={historyDisplayHref(compareHref, displayLocale)} className={buttonVariants({ variant: "outline" })}>{displayLocale === "zh-TW" ? "比較" : isZh ? "对比" : "Compare"}</Link>
        <Link href={retakeHref} className={buttonVariants({ variant: "outline" })}>{taiwan ? "重新測驗" : isZh ? "复测" : "Retake"}</Link>
      </section>

      {recommendedOffers.length > 0 ? (
        <section data-testid="big5-offer-surface" className="grid gap-4 md:grid-cols-2">
          {recommendedOffers.map((offer, index) => (
            <OfferCard key={`${offer.sku ?? offer.title ?? "offer"}-${index}`} offer={offer} locale={locale} />
          ))}
        </section>
      ) : null}
    </div>
  );
}
