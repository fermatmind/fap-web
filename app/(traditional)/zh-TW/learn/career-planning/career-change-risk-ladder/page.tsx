import { EncyclopediaPage, encyclopediaMetadata } from "@/components/encyclopedia/EncyclopediaPage";

export function generateMetadata() {
  return encyclopediaMetadata("zh-TW", "/learn/career-planning/career-change-risk-ladder");
}

export default function Page() {
  return <EncyclopediaPage locale="zh-TW" suffix="/learn/career-planning/career-change-risk-ladder" />;
}
