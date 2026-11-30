import { DeferredCookieBanner } from "@/components/legal/DeferredCookieBanner";
import CareerGuidesPage, { generateMetadata as generateCareerGuidesMetadata } from "@/app/(localized)/[locale]/career/guides/page";

export const dynamic = "force-dynamic";

const params = Promise.resolve({ locale: "zh-TW" });

export function generateMetadata() {
  return generateCareerGuidesMetadata({ params });
}

export default async function TraditionalCareerGuidesPage() {
  return <>
    {await CareerGuidesPage({ params })}
    <DeferredCookieBanner locale="zh" traditional />
  </>;
}
