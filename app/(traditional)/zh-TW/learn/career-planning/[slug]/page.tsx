import { careerGuideLayout } from "@/components/encyclopedia/CareerGuideLayout";
import { EncyclopediaPage, encyclopediaMetadata } from "@/components/encyclopedia/EncyclopediaPage";
import { publishedCareerPlanningGuides } from "@/lib/encyclopedia/registry";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedCareerPlanningGuides().map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return encyclopediaMetadata("zh-TW", "/learn/career-planning/" + slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <EncyclopediaPage careerLayout={careerGuideLayout} locale="zh-TW" suffix={"/learn/career-planning/" + slug} />;
}
