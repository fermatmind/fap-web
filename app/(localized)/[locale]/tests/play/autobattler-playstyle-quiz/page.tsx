import { toolMetadata, ToolPage } from "@/components/autobattler/Page";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return toolMetadata((await params).locale);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  return <ToolPage locale={(await params).locale} />;
}
