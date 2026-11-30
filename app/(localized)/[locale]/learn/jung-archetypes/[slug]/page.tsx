import { EncyclopediaPage, encyclopediaMetadata } from "@/components/encyclopedia/EncyclopediaPage";
import { publishedJungArchetypes } from "@/lib/encyclopedia/registry";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedJungArchetypes().map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  return encyclopediaMetadata(locale, "/learn/jung-archetypes/" + slug);
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  return <EncyclopediaPage locale={locale} suffix={"/learn/jung-archetypes/" + slug} />;
}
