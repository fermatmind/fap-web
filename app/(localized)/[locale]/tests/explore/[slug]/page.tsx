import { foundationEnabled } from "@/components/entertainment/landing/foundation/rollout";
import { pilot } from "@/components/entertainment/landing/foundation/modes";
import { groups } from "@/components/entertainment/landing/collection";
import { hasInlineChoice } from "@/components/entertainment/landing/firstChoice";
import { PortfolioFlagshipLanding, hasPortfolioFlagship } from "@/components/tests/PortfolioFlagshipLanding";
import { loadQuestionnaire } from "@/lib/questionnaires/loaders";
import { isQuestionnaireConfigurationValid } from "@/lib/questionnaires/scoring";
import { resolveLocale } from "@/lib/i18n/getDict";
import { preparePortfolioLanding } from "@/components/tests/PortfolioLandingPreview";
import { ExploreTestShell } from "@/components/tests/ExploreTestShell";
import { notFound } from "next/navigation";
import Page, {
  generateMetadata as buildMetadata,
} from "@/components/questionnaires/QuestionnairePage";
import catalog from "@/lib/questionnaires/catalog.json";

type Props = { params: Promise<{ locale: string; slug: string }> };
const isExplore = (slug: string) =>
  catalog.some((quiz) => quiz.slug === slug && quiz.collection === "explore");
export async function generateMetadata(props: Props) {
  const pc = await props.params;
  if (pc.slug === "political-coordinates") return (await import("@/components/questionnaires/coordinates/Page")).coordinateMetadata(pc.locale, "");
  if (pc.slug === "8-values-political") return (await import("@/components/questionnaires/values/Page")).valuesMetadata(pc.locale, false);
  const { locale, slug } = await props.params;
  if (!isExplore(slug)) return { robots: { index: false, follow: false } };
  const metadata = await buildMetadata(props);
  if (locale !== "en" || slug !== "tsundere-dere-type" || !metadata.alternates?.canonical) return metadata;
  return {
    ...metadata,
    title: { absolute: "Free Dere Type Test: Tsundere, Kuudere, Dandere or Deredere?" },
    description: "Free 16-question Dere Type Quiz: see how tsundere, kuudere, dandere & deredere combine into 27 profiles with a radar chart & 3 PNG share cards. No sign-up.",
  };
}
export default async function ExplorePage(props: Props) {
  const pc = await props.params;
  if(foundationEnabled(pc.slug, pc.locale)){
    const {nativeRoute}=await import("@/components/entertainment/landing/foundation/Native")
    const candidate=await nativeRoute(pc.slug,pc.locale)
    if(candidate)return candidate
  }
  if (pc.slug === "political-coordinates") return (await import("@/components/questionnaires/coordinates/Page")).coordinatePage(pc.locale, "");
  if (pc.slug === "8-values-political") return (await import("@/components/questionnaires/values/Page")).valuesPage(pc.locale, false);
  if (!isExplore((await props.params).slug)) notFound();
  const { slug, locale } = await props.params;
  if (slug === "mental-age") return Page(props);
  if (slug === "seven-sins-virtues-test") return Page(props);
  if (foundationEnabled(slug, locale) && pilot(slug, locale)) {
    const { activity } = await import("@/components/entertainment/landing/foundation/activity");
    return activity(slug);
  }
  if (hasPortfolioFlagship(slug)) {
    const quiz = await loadQuestionnaire(slug);
    if (!quiz || !isQuestionnaireConfigurationValid(quiz)) notFound();
    if (hasInlineChoice(slug)) return (await import("@/components/entertainment/landing/LiveLanding")).liveLanding(quiz, resolveLocale(locale));
    return <PortfolioFlagshipLanding quiz={quiz} locale={resolveLocale(locale)} />;
  }
  const native = [...groups.archetype,...groups.questionnaire].some(s=>s===slug) ? await loadQuestionnaire(slug) : null;
  return (
    <ExploreTestShell native={native?{quiz:native,lang:resolveLocale(locale)}:undefined}
      slug={slug}
      preview={await preparePortfolioLanding(slug, resolveLocale(locale))}
      category={catalog.find((quiz) => quiz.slug === slug)?.category}
    >
      {await Page(props)}
    </ExploreTestShell>
  );
}
