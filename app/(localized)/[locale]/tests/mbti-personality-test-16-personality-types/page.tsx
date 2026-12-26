import { isAddedLocale } from "@/lib/i18n/assessmentPaths";
import { resolveLocale } from "@/lib/i18n/getDict";
import { mbtiMetadata } from "@/components/tests/mbti/copy";
import TestLandingPage, { generateMetadata as landingMetadata } from "../[slug]/page";
import { MbtiLanding } from "@/components/tests/mbti/Landing";
import { mbtiSlug } from "@/lib/quiz/mbtiFirst";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params, searchParams }: Props) {
  const metadata = await landingMetadata({
    params: Promise.resolve({ locale: (await params).locale, slug: mbtiSlug }),
    searchParams,
  });
  if(isAddedLocale((await params).locale))return metadata;
  return mbtiMetadata(metadata, resolveLocale((await params).locale));
}

export default async function Page({ params, searchParams }: Props) {
  return TestLandingPage({
    params: Promise.resolve({
      locale: (await params).locale,
      slug: mbtiSlug,
      mbtiRenderer: MbtiLanding,
    }),
    searchParams,
  });
}
