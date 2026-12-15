import {
  Reading,
  readingMeta,
  type Route,
} from "@/components/cognitive/Reading";
type Props = { params: Promise<Route> };
export async function generateMetadata({ params }: Props) {
  return readingMeta(await params);
}
export default async function Page({ params }: Props) {
  return <Reading route={await params} />;
}
