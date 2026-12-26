import { addedAlternates } from "@/lib/i18n/editions";
import { JsonLd } from "@/components/seo/JsonLd";
import { withOpenDatasetSameAs } from "@/lib/site/openDatasetArchives";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { cache } from "react";
import { TraditionalPilotTests } from "@/components/i18n/zh-TW/TraditionalPilotTests";
import { HomePageExperience } from "@/components/marketing/HomePageExperience";
import { ApiError } from "@/lib/api-client";
import { loadBlogArchive } from "@/lib/content/blogArchive";
import { traditionalUi } from "@/lib/i18n/zh-TW/chiikawa";
import { getHomePageContent } from "@/lib/marketing/homepageContent";
import { getHomepageRecommendedArticles } from "@/lib/marketing/homepageRecommendedArticles";
import { listVisibleTestsHubCards } from "@/lib/marketing/testsHubContent";
import { CANONICAL_SITE_URL, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

const loadHome = cache(async () => {
  try {
    return await getHomePageContent("zh-TW");
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
});

export async function generateMetadata(): Promise<Metadata> {
  const copy = await loadHome();
  return {
    title: copy?.seo.title ?? traditionalUi.hub["zh-TW"],
    description: copy?.seo.description ?? traditionalUi.available["zh-TW"],
    alternates: {
      canonical: `${SITE_URL}/zh-TW`,
      languages: copy ? {
        ...addedAlternates(`${CANONICAL_SITE_URL}/zh-TW`),
        en: `${SITE_URL}/en`,
        "zh-CN": `${SITE_URL}/`,
        "zh-TW": `${SITE_URL}/zh-TW`,
        "x-default": `${SITE_URL}/`,
      } : undefined,
    },
  };
}

export default async function TraditionalHome() {
  const copy = await loadHome();
  if (!copy) return <Container as="main" className="py-10"><TraditionalPilotTests /></Container>;

  const blogArchive = loadBlogArchive("zh-TW", 1).then(({ data, failed, stale }) => {
    const blog = data?.blog;
    return !failed && !stale && data && blog?.configurationState === "published"
      ? { title: blog.title, articles: data.items }
      : null;
  });
  const [supplementalTests, articles, archive] = await Promise.all([
    listVisibleTestsHubCards("zh-TW").catch((error: unknown) => {
      if (error instanceof ApiError && error.status === 404) return [];
      throw error;
    }),
    getHomepageRecommendedArticles("zh-TW", async () => (await blogArchive)?.articles ?? []).catch(() => []),
    blogArchive,
  ]);

  return (
    <main className="fm-homepage">
      <JsonLd id="home-organization-zh-TW" data={withOpenDatasetSameAs({
        "@context": "https://schema.org", "@type": "Organization",
        "@id": `${SITE_URL}/zh-TW#organization`, url: `${SITE_URL}/zh-TW`,
        name: "FermatMind / 費馬測試", description: copy.seo.organizationDescription,
        inLanguage: "zh-TW", logo: `${SITE_URL}/brand/mark-20261013.png`,
      })} />
      <HomePageExperience locale="zh-TW" copy={copy} articles={articles}
        archiveTitle={archive?.title ?? null} supplementalTests={supplementalTests} />
    </main>
  );
}
