import { usesEditorialGuide } from "@/lib/questionnaires/editorialGuides";
import { ArchiveGuideShare } from "@/components/questionnaires/ArchiveQuestionnaireExperience";
import { resolveLocale } from "@/lib/i18n/getDict";
import { ExploreTestShell } from "@/components/tests/ExploreTestShell";
import { notFound } from "next/navigation";
import Page, {
  generateMetadata as buildMetadata,
} from "@/components/questionnaires/QuestionnaireGuide";
import catalog from "@/lib/questionnaires/catalog.json";

type Props = {
  params: Promise<{ locale: string; slug: string; profile: string }>;
};
const isExplore = (slug: string) =>
  catalog.some((quiz) => quiz.slug === slug && quiz.collection === "explore");
export async function generateMetadata(props: Props) {
  const pc = await props.params;
  if (pc.slug === "political-coordinates" && pc.profile === "take") notFound();
  if (pc.slug === "political-coordinates") return (await import("@/components/questionnaires/coordinates/Page")).coordinateMetadata(pc.locale, pc.profile);
  if (pc.slug === "8-values-political") return (await import("@/components/questionnaires/values/Guides")).guideMeta(pc.locale, pc.profile);
  if (!isExplore((await props.params).slug))
    return { robots: { index: false, follow: false } };
  return buildMetadata(props);
}
export default async function ExplorePage(props: Props) {
  const pc = await props.params;
  if (pc.slug === "political-coordinates" && pc.profile === "take") notFound();
  if (pc.slug === "political-coordinates") return (await import("@/components/questionnaires/coordinates/Page")).coordinatePage(pc.locale, pc.profile);
  if (pc.slug === "8-values-political") return (await import("@/components/questionnaires/values/Guides")).Guide({locale:pc.locale,id:pc.profile});
  if (!isExplore((await props.params).slug)) notFound();
  const { slug, profile, locale } = await props.params;
  const content = <>{await Page(props)}<ArchiveGuideShare slug={slug} id={profile} locale={resolveLocale(locale)} /></>;
  return usesEditorialGuide(locale, slug, profile) ? content : <ExploreTestShell guide>{content}</ExploreTestShell>;
}
