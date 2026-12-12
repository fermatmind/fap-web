import Sample, { generateMetadata as sampleMetadata } from "@/app/(localized)/[locale]/reports/samples/[test]/page";

type Props = {
  params: Promise<{ test: string }>;
  searchParams?: Parameters<typeof Sample>[0]["searchParams"];
};

const withLocale = async (params: Props["params"]) => ({ ...await params, locale: "zh-TW" });
export async function generateMetadata({ params }: Props) {
  return sampleMetadata({ params: withLocale(params) });
}
export default async function TraditionalSample({ params, searchParams }: Props) {
  return Sample({ params: withLocale(params), searchParams });
}
export const dynamic = "force-dynamic";
