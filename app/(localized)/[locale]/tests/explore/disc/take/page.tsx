import { DiscTake } from "@/components/disc60/DiscTake";
import { questionnaireTakeMetadata } from "@/components/questionnaires/QuestionnaireTakeDocument";
import { resolveLocale } from "@/lib/i18n/getDict";
import { DISC_LANDING_PATH } from "@/lib/questionnaires/discRoutes";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = resolveLocale((await params).locale);
  return questionnaireTakeMetadata(locale === "zh" ? "DISC 行为风格测试" : "DISC Behavioral Style Assessment", `/${locale}${DISC_LANDING_PATH}`);
}
export default async function Page({ params }: Props) {
  return <DiscTake locale={resolveLocale((await params).locale)} />;
}
