import { EncyclopediaPage, encyclopediaMetadata } from "@/components/encyclopedia/EncyclopediaPage";

const path = "/learn/riasec";

export function generateMetadata() {
  return encyclopediaMetadata("zh-TW", path);
}

export default function Page() {
  return <EncyclopediaPage locale="zh-TW" suffix={path} />;
}
