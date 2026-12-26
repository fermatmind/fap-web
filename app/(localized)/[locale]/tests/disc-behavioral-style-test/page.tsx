import { assessmentPaths,isAddedLocale } from "@/lib/i18n/assessmentPaths";
import { publishedLanding,landingMetadata } from "@/lib/i18n/editions";
import { EditionLanding } from "@/components/tests/flagship/FlagshipLandingShell";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DiscFlagshipLanding } from "@/components/tests/flagship/DiscFlagshipLanding";
import { discEn } from "@/content/tests/flagship/disc/en";
import { discZh } from "@/content/tests/flagship/disc/zh";
import { discTw } from "@/content/tests/flagship/disc/zh-TW";
import { DISC_LANDING_PATH } from "@/lib/questionnaires/discRoutes";
import { traditionalSearchMetadata } from "@/lib/seo/traditionalSearchMetadata";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { resolveLocale } from "@/lib/i18n/getDict";

type Props = { params: Promise<{ locale: string }> };
const editions = { en: discEn, zh: discZh, "zh-TW": discTw };
async function entry(params: Props["params"]) {
  const { locale } = await params;
  return editions[locale === "zh-TW" ? locale : resolveLocale(locale)];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const language=(await params).locale;
  if(isAddedLocale(language)){
    const edition=publishedLanding("/"+language+assessmentPaths.disc);
    if(!edition)notFound();
    return landingMetadata(edition);
  }
  const { locale, title, description } = await entry(params);
  const path = `/${locale}${DISC_LANDING_PATH}`;
  const metadata = buildPageMetadata({
    locale: locale === "zh-TW" ? "zh" : locale, pathname: path, title, description,
    imagePath: `/images/disc/disc60-${locale}.png`,
    alternatesByLocale: {en: `/en${DISC_LANDING_PATH}`, zh: `/zh${DISC_LANDING_PATH}`, xDefault: `/en${DISC_LANDING_PATH}`},
  });
  return locale === "zh-TW" ? traditionalSearchMetadata(path, {
    ...metadata, alternates: {...metadata.alternates, canonical: path},
    openGraph: {...metadata.openGraph, locale: "zh_TW", url: path},
    robots: {index: false, follow: true},
  }) : metadata;
}

export default async function Page({ params }: Props) {
  const language=(await params).locale;
  if(isAddedLocale(language)){
    const edition=publishedLanding("/"+language+assessmentPaths.disc);
    if(!edition)notFound();
    return <EditionLanding edition={edition}/>;
  }
  return <DiscFlagshipLanding copy={await entry(params)}/>;
}
