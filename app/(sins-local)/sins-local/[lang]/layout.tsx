import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { match } from "@/lib/sevenSinsLocal/registry";
import styles from "@/components/sevenSinsLocal/local.module.css";
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (match((await headers()).get("x-sins-local-path") ?? "")?.lang !== lang)
    notFound();
  return (
    <html lang={lang} dir={lang==="ar"?"rtl":"ltr"}>
      <body className={styles.page}>{children}</body>
    </html>
  );
}
