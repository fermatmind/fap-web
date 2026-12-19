import { foundationEnabled } from "@/components/entertainment/landing/foundation/rollout";
import { liveArticles } from "@/lib/sevenSinsLocal/article";
import { LanguageButton } from "./Languages";
import { test, guides, type Lang } from "@/lib/sevenSinsLocal/registry";
import Link from "next/link";
import { languageLinks } from "@/lib/sevenSinsLocal/alternates";
import s from "./local.module.css";
export async function Shell({
  lang,
  suffix,
  children,
}: {
  lang: Lang;
  suffix: string;
  children: React.ReactNode;
}) {
  const header = (
    <header>
      <Link prefetch={false} href="/en" lang="en">
        FermatMind
      </Link>
      {suffix ? <LanguageButton lang={lang} /> : <span>VII / VII</span>}
    </header>
  );
  const footer = (
    <>
      {languageLinks(lang, suffix, suffix ? await liveArticles() : [])}
      <footer data-site-footer>© FermatMind</footer>
    </>
  );
  if (
    guides.includes(suffix) ||
    (suffix === test && foundationEnabled("seven-sins-virtues-test", lang))
  )
    return (
      <>
        <div className={s.shell}>{header}</div>
        {children}
        <div className={s.shell}>{footer}</div>
      </>
    );
  return (
    <div className={s.shell}>
      {header}
      {children}
      {footer}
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
