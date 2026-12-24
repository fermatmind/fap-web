import { editionRoute } from "@/components/encyclopedia/atlas/Edition";
import { cognitiveDetail } from "@/lib/tests/cognitiveRoutes";
import { notFound } from "next/navigation";
type Props = {
  params: Promise<{ slug: string; profile: string; locale?: string }>;
};
async function route({ params }: Props) {
  const { slug, profile } = await params;
  const path = "/tests/" + slug + "/results/" + profile;
  if (!cognitiveDetail(path)) notFound();
  return editionRoute(path, "zh-TW");
}
export async function generateMetadata(props: Props) {
  return (await route(props)).metadata(props);
}
export default async function Page(props: Props) {
  return (await route(props)).page(props);
}
