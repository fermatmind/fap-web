import { EncyclopediaPage, encyclopediaMetadata } from "@/components/encyclopedia/EncyclopediaPage";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  return encyclopediaMetadata((await params).locale, "/learn/career-planning/career-change-risk-ladder");
}

export default async function Page({ params }: Props) {
  return <EncyclopediaPage locale={(await params).locale} suffix="/learn/career-planning/career-change-risk-ladder" />;
}
