import { article } from "@/lib/sevenSinsLocal/registry";
import { liveArticles } from "@/lib/sevenSinsLocal/article";
import Link from "next/link";
import { languageLinks } from "@/lib/sevenSinsLocal/alternates";
import s from "./local.module.css";
export async function Shell({
  lang,
  suffix,
  children,
}: {
  lang: string;
  suffix: string;
  children: React.ReactNode;
}) {
  return (
    <div className={s.shell}>
      <header>
        <Link prefetch={false} href="/en" lang="en">
          FermatMind
        </Link>
        <span>VII / VII</span>
      </header>
      {children}
      {languageLinks(
        lang,
        suffix,
        suffix === article ? await liveArticles() : undefined,
      )}
      <footer data-site-footer>© FermatMind</footer>
    </div>
  );
}
export function Schema({ value }: { value: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(value).replaceAll("<", "\\u003c"),
      }}
    />
  );
}
