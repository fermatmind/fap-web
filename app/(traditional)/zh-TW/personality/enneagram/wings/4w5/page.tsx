import { EncyclopediaPage, encyclopediaMetadata } from "@/components/encyclopedia/EncyclopediaPage";

export function generateMetadata() {
  return encyclopediaMetadata("zh-TW", "/personality/enneagram/wings/4w5");
}

export default function Page() {
  return <EncyclopediaPage locale="zh-TW" suffix="/personality/enneagram/wings/4w5" />;
}
