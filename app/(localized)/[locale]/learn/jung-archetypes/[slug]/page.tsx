import { editionRoute } from "@/components/encyclopedia/atlas/Edition";
import { publishedJungArchetypes } from "@/lib/encyclopedia/registry";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedJungArchetypes().map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ locale: string; slug: string }> };

async function route({ params }: Props) {
  return editionRoute("/learn/jung-archetypes/" + (await params).slug);
}
export async function generateMetadata(props: Props) {
  return (await route(props)).metadata(props);
}
export default async function Page(props: Props) {
  return (await route(props)).page(props);
}
