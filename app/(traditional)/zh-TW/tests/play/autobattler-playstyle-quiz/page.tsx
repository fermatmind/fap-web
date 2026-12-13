import { toolMetadata, ToolPage } from "@/components/autobattler/Page";

export async function generateMetadata() {
  return toolMetadata("zh-TW");
}

export default async function Page() {
  return <ToolPage locale={"zh-TW"} />;
}
