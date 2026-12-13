import { toolMetadata, ToolPage } from "@/components/quickplay/ToolPage";

export async function generateMetadata() {
  return toolMetadata("zh-TW", 1);
}

export default async function Page() {
  return <ToolPage locale={"zh-TW"} tool={1} />;
}
