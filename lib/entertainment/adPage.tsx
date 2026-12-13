import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { EntertainmentAnswerAd, EntertainmentAutoAds, EntertainmentDisplayAd } from "@/components/entertainment/EntertainmentDisplayAd";
import { inlineAdTool } from "./quickToolAds";
import { stableTakeSlugs } from "./stableTake";
import { AD_PLACEMENT_HEADER } from "./adPlacement";
import { GLOBAL_HISTORY_SLUG } from "./global-history/config";

const answerDisplaySlot = "6369574909";
const resultDisplaySlot = "9278857003";
const adLabel: Record<string, string> = { en: "Advertisement", zh: "广告", "zh-TW": "廣告" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;
type AdPageProps = {
  params: Promise<{ locale?: string; slug?: string; stage?: string[] }>;
  searchParams: SearchParams;
};
type QuizPageProps = { params: Promise<{ locale: string; slug: string; portrait: string; profile: string; atlas: string }>; searchParams: SearchParams; take: boolean };
type QuizPage = {
  render: (props: QuizPageProps) => ReactNode | Promise<ReactNode>;
  metadata: (props: QuizPageProps) => Metadata | Promise<Metadata>;
};

async function inlinePage(tool: NonNullable<ReturnType<typeof inlineAdTool>>, locale: string, slot?: string): Promise<QuizPage> {
  if (tool === "autobattler") {
    const { ToolPage, toolMetadata } = await import("@/components/autobattler/Page");
    return { render: () => <ToolPage locale={locale} adSlot={slot} />, metadata: () => toolMetadata(locale) };
  }
  const { ToolPage, toolMetadata } = await import("@/components/quickplay/ToolPage");
  return { render: () => <ToolPage locale={locale} tool={tool} adSlot={slot} />, metadata: () => toolMetadata(locale, tool) };
}

// Keep each family in its own route module so the browser downloads only that
// family's quiz code when the shared display ad is enabled.
export function createEntertainmentAdPage(options: {
  intro: QuizPage;
  take?: QuizPage;
  result?: QuizPage;
  resources?: Readonly<Partial<Record<string, QuizPage>>>;
  locale?: string;
  slug?: string;
}) {
  async function select({ params, searchParams }: AdPageProps) {
    const request = await headers();
    const mode = request.get(AD_PLACEMENT_HEADER);
    if (mode !== "enabled" && mode !== "preview") notFound();

    const route = await params;
    const locale = options.locale ?? route.locale;
    const slug = options.slug ?? route.slug;
    const stage = route.stage ?? [];
    if (!locale || !slug) notFound();
    const take = stage.length === 1 && stage[0] === "take";
    const outcome = stage.length === 2 && stage[0] === "results" ? stage[1] : "";
    const tool = inlineAdTool(slug);
    if (tool !== undefined && stage.length) notFound();
    const page = tool !== undefined
      ? await inlinePage(tool, locale, mode === "enabled" && request.get("x-nonce") ? answerDisplaySlot : undefined)
      : take ? options.take : outcome ? options.result : stage.length === 0
      ? options.intro
      : stage.length === 1 ? options.resources?.[stage[0]] : undefined;
    if (!page) notFound();

    return {
      reserveAnswer: stableTakeSlugs.has(slug),
      answerSlot: take && slug !== GLOBAL_HISTORY_SLUG && mode === "enabled" ? answerDisplaySlot : undefined,
      resultSlot: mode === "enabled" && (outcome ? slug === GLOBAL_HISTORY_SLUG : take && slug !== GLOBAL_HISTORY_SLUG) ? resultDisplaySlot : undefined,
      label: adLabel[locale],
      nonce: request.get("x-nonce"),
      page,
      props: { params: Promise.resolve({ locale, slug, portrait: outcome, profile: outcome, atlas: stage[0] ?? "" }), searchParams, take },
    };
  }

  return {
    async generateMetadata(props: AdPageProps) {
      const selected = await select(props);
      return selected.page.metadata(selected.props);
    },
    async Page(props: AdPageProps) {
      const selected = await select(props);
      const content = await selected.page.render(selected.props);
      if (!selected.nonce) return content;
      const { nonce, answerSlot, resultSlot, label } = selected;
      return (
        <>
          <EntertainmentAutoAds nonce={nonce} />
          {answerSlot ? (
            <EntertainmentAnswerAd reserve={selected.reserveAnswer} slot={answerSlot} resultSlot={resultSlot} label={label}>
              {content}
            </EntertainmentAnswerAd>
          ) : (
            <>
              {resultSlot && <EntertainmentDisplayAd slot={resultSlot} label={label} placement="result" />}
              {content}
            </>
          )}
        </>
      );
    },
  };
}
