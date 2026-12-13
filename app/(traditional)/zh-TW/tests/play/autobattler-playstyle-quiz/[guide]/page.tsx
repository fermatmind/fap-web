import { Guide, metadataFor } from "@/components/rounds/Guide";
type Props = { params: Promise<{ guide: string }> };
async function route({ params }: Props) {
  return {
    ...(await params),
    locale: "zh-TW",
    product: "autobattler-playstyle-quiz",
  };
}
export async function generateMetadata(p: Props) {
  return metadataFor(await route(p));
}
export default async function Page(p: Props) {
  return <Guide {...await route(p)} />;
}
