import { mbtiMetadata } from "@/components/tests/mbti/copy";
import TestLandingPage from "@/app/(localized)/[locale]/tests/[slug]/page";
import { generateMetadata as landingMetadata } from "../[slug]/page";
import { MbtiLanding } from "@/components/tests/mbti/Landing";
import { mbtiSlug } from "@/lib/quiz/mbtiFirst";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ searchParams }: Props) {
  const metadata = await landingMetadata({
    params: Promise.resolve({ slug: mbtiSlug }),
    searchParams,
  });
  return mbtiMetadata(metadata, "zh-TW");
}

export default async function Page({ searchParams }: Props) {
  return TestLandingPage({
    params: Promise.resolve({
      locale: "zh-TW",
      slug: mbtiSlug,
      mbtiRenderer: MbtiLanding,
    }),
    searchParams,
  });
}
