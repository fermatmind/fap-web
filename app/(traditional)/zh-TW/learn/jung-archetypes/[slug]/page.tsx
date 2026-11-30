import { EncyclopediaPage, encyclopediaMetadata } from "@/components/encyclopedia/EncyclopediaPage";
import { publishedJungArchetypes } from "@/lib/encyclopedia/registry";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedJungArchetypes().map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return encyclopediaMetadata("zh-TW", "/learn/jung-archetypes/" + slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <EncyclopediaPage locale="zh-TW" suffix={"/learn/jung-archetypes/" + slug} />;
}
