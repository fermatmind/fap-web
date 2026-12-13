import { toolMetadata, ToolPage } from "@/components/quickplay/ToolPage";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return toolMetadata((await params).locale, 1);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  return <ToolPage locale={(await params).locale} tool={1} />;
}
