import {
  Reading,
  readingMeta,
  type Route,
} from "@/components/cognitive/Reading";
type Props = { params: Promise<Omit<Route, "locale">> };
export async function generateMetadata({ params }: Props) {
  return readingMeta({ ...(await params), locale: "zh-TW" });
}
export default async function Page({ params }: Props) {
  return <Reading route={{ ...(await params), locale: "zh-TW" }} />;
}
