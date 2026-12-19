import { foundationEnabled } from "@/components/entertainment/landing/foundation/rollout";
import { GlobalHistoryLanding } from "@/components/entertainment/GlobalHistoryLanding";
import { globalHistoryEntryDescription, globalHistoryEntryTitle, globalHistoryImagePath, globalHistoryPath } from "@/lib/entertainment/global-history/config";
import { historyPeople } from "@/lib/entertainment/global-history/people";
import { isConfiguredStagingSiteUrl, SITE_URL } from "@/lib/site";
import { resolveLocale } from "@/lib/i18n/getDict";
import { buildPageMetadata } from "@/lib/seo/metadata";

type Props = {
  params: Promise<{ locale: string }>;
};
const coverId = "mansa-musa";

export async function generateMetadata({ params }: Props) {
  const input = (await params).locale;
  if (input === "zh-TW") {
    const pathname = globalHistoryPath("zh-TW");
    const title = globalHistoryEntryTitle["zh-TW"], description = globalHistoryEntryDescription["zh-TW"](historyPeople.length);
    return { title, description, alternates: { canonical: `${SITE_URL}${pathname}`, languages: {
      "zh-CN": SITE_URL + globalHistoryPath("zh"), "zh-TW": SITE_URL + globalHistoryPath("zh-TW"),
      en: SITE_URL + globalHistoryPath("en"), "x-default": SITE_URL + globalHistoryPath("en"),
    } }, robots: { index: !isConfiguredStagingSiteUrl(), follow: true },
      openGraph: { title, description, locale: "zh_TW", url: pathname, images: [globalHistoryImagePath("zh-TW", coverId)] } };
  }
  const locale = resolveLocale(input);
  const metadata = buildPageMetadata({
    locale, pathname: globalHistoryPath(locale), title: globalHistoryEntryTitle[locale], description: globalHistoryEntryDescription[locale](historyPeople.length),
    imagePath: globalHistoryImagePath(locale, coverId),
    alternatesByLocale: { zh: globalHistoryPath("zh"), en: globalHistoryPath("en"), xDefault: globalHistoryPath("en") },
  });
  return {
    ...metadata,
    alternates: { ...metadata.alternates, languages: {
      ...metadata.alternates?.languages, "zh-TW": SITE_URL + globalHistoryPath("zh-TW"),
    } },
  };
}

export default async function Page({ params }: Props) {
  const input = (await params).locale;
  if(foundationEnabled("global-history-quiz", input)){
    const {NativeLanding}=await import("@/components/entertainment/landing/foundation/Native")
    const {GlobalHistoryTake}=await import("@/components/entertainment/GlobalHistoryTake")
    const l=input==="zh-TW"?input:resolveLocale(input)
    return <NativeLanding data={{slug:"global-history-quiz",lang:l,title:globalHistoryEntryTitle[l],intro:globalHistoryEntryDescription[l](historyPeople.length),engine:"history",count:12}}><GlobalHistoryTake locale={resolveLocale(input)}/></NativeLanding>
  }
  return <GlobalHistoryLanding locale={input === "zh-TW" ? input : resolveLocale(input)} />;
}
