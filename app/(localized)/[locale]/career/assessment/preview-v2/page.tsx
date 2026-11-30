import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasEnglishRoleChapter } from "@/content/career94/englishRoleEvidence";
import { canRenderCareerConversation } from "@/components/career/result-v2/ReadingActions";
import { hasLocalizedInsightProfile } from "@/content/career94/insightCopy";
import { hasChoiceProfile } from "@/content/career94/choiceCopy";
import { hasEnvironmentProfile } from "@/content/career94/environmentCopy";
import { hasLocalizedInterestReadings } from "@/content/career94/localizedInterestReadings";
import { ProtectedPreview } from "@/components/career/result-v2/ProtectedPreview";
import { CareerChapterPreview, CareerResultPreview } from "@/components/career/result-v2/CareerResultPreview";
import { previewReportPdfHref } from "./previewReportPdfHref";
import { loadArchetypePreview, loadNeutralEnvironmentPreview, loadPreviewPreset, previewFixtures } from "./previewData";

const previewTitles = {
  zh: "职业测试 94 题结果 · 本地设计预览",
  en: "94-Question Career Assessment Results · Local Preview",
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const title = Object.hasOwn(previewTitles, locale) ? previewTitles[locale as keyof typeof previewTitles] : previewTitles.zh;
  return { title, robots: { index: false, follow: false } };
}

export default async function Page({ params, searchParams }: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ preset?: string; archetype?: string; chapter?: string }>;
}) {
  const { locale } = await params;
  if (process.env.NODE_ENV !== "development" || (locale !== "zh" && locale !== "en")) notFound();
  const { preset: requested, archetype, chapter } = await searchParams;
  const isChapterPreview = chapter === "portrait" || chapter === "interests" || chapter === "roles" || chapter === "environment" || chapter === "choice" || chapter === "history" || chapter === "insights" || chapter === "action" || chapter === "ai";
  if (locale !== "zh" && !archetype) notFound();
  const index = previewFixtures.findIndex(fixture => fixture.id === requested);
  const preset = await (archetype ? loadArchetypePreview(archetype)
    : requested === "environment-neutral" ? loadNeutralEnvironmentPreview()
    : loadPreviewPreset(index, true));
  if (!preset) notFound();
  if (archetype === "protected" && preset.kind === "protected") return <ProtectedPreview report={preset} locale={locale} />;
  if (preset.kind !== "deep") notFound();
  if (isChapterPreview) {
    if (chapter === "interests" && !hasLocalizedInterestReadings(locale, preset.archetype.id)) notFound();
    if (chapter === "roles" && locale === "en" && !hasEnglishRoleChapter(preset)) notFound();
    if ((chapter === "ai" || chapter === "action") && !canRenderCareerConversation(preset, locale)) notFound();
    if (chapter === "environment" && !hasEnvironmentProfile(locale, preset.archetype.id)) notFound();
    if (chapter === "choice" && !hasChoiceProfile(locale, preset.archetype.id)) notFound();
    if (chapter === "insights" && !hasLocalizedInsightProfile(locale, preset.archetype.id)) notFound();
    return <CareerChapterPreview preset={preset} locale={locale} chapter={chapter} />;
  }
  if (locale === "en" && (!hasEnglishRoleChapter(preset) || !canRenderCareerConversation(preset, locale))) notFound();
  const pdfHref = previewReportPdfHref(locale, requested, archetype);
  return <CareerResultPreview key={preset.id} preset={preset} pdfHref={pdfHref} locale={locale} />;
}
