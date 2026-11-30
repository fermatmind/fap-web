import { EncyclopediaPage, encyclopediaMetadata } from "@/components/encyclopedia/EncyclopediaPage";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  return encyclopediaMetadata((await params).locale, "/personality/enneagram/wings/4w5");
}

export default async function Page({ params }: Props) {
  return <EncyclopediaPage locale={(await params).locale} suffix="/personality/enneagram/wings/4w5" />;
}
