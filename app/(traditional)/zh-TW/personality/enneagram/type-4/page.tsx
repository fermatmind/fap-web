import { EncyclopediaPage, encyclopediaMetadata } from "@/components/encyclopedia/EncyclopediaPage";

export function generateMetadata() {
  return encyclopediaMetadata("zh-TW", "/personality/enneagram/type-4");
}

export default function Page() {
  return <EncyclopediaPage locale="zh-TW" suffix="/personality/enneagram/type-4" />;
}
