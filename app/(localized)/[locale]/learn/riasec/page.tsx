import { EncyclopediaPage, encyclopediaMetadata } from "@/components/encyclopedia/EncyclopediaPage";

const path = "/learn/riasec";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  return encyclopediaMetadata((await params).locale, path);
}

export default async function Page({ params }: Props) {
  return <EncyclopediaPage locale={(await params).locale} suffix={path} />;
}
