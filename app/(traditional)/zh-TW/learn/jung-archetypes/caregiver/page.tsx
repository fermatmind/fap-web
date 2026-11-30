import { EncyclopediaPage, encyclopediaMetadata } from "@/components/encyclopedia/EncyclopediaPage";

export function generateMetadata() {
  return encyclopediaMetadata("zh-TW", "/learn/jung-archetypes/caregiver");
}

export default function Page() {
  return <EncyclopediaPage locale="zh-TW" suffix="/learn/jung-archetypes/caregiver" />;
}
