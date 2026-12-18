import Link from "next/link";
import Sample, { generateMetadata as sampleMetadata } from "@/app/(localized)/[locale]/reports/samples/[test]/page";
import { MbtiSampleTitle } from "./MbtiSampleTitle";

const sampleTitle = "MBTI 測驗報告範例（ISFJ-T）｜費馬測試";

type Props = {
  params: Promise<{ test: string }>;
  searchParams?: Parameters<typeof Sample>[0]["searchParams"];
};

const withLocale = async (params: Props["params"]) => ({ ...await params, locale: "zh-TW" });
export async function generateMetadata({ params }: Props) {
  const metadata = await sampleMetadata({ params: withLocale(params) });
  if ((await params).test !== "mbti") return metadata;
  return {
    ...metadata,
    title: { absolute: sampleTitle },
    description: "閱讀 ISFJ-T 的四章範例報告，了解人格特徵、職涯、個人成長與人際關係。",
  };
}
export default async function TraditionalSample({ params, searchParams }: Props) {
  const report = await Sample({ params: withLocale(params), searchParams });
  if ((await params).test !== "mbti") return report;
  return (
    <>
      <MbtiSampleTitle title={sampleTitle} />
      {report}
      <div className="mx-auto max-w-6xl px-4 pb-10 text-center print:hidden">
        <Link prefetch={false} className="inline-flex rounded-full bg-blue-600 px-6 py-3 font-semibold text-white"
          href="/zh-TW/tests/mbti-personality-test-16-personality-types#take-the-test">
          開始免費 MBTI 測驗
        </Link>
      </div>
    </>
  );
}
export const dynamic = "force-dynamic";
