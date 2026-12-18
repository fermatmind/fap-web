import { historyTypes as types, getRows } from "@/lib/mbti/history";
import Link from "next/link";
import { globalHistoryAtlasPath } from "@/lib/entertainment/global-history/config";
import { HistoryBrowser } from "./HistoryBrowser";
import type { Copy, Language } from "./copy";

export async function People({
  lang,
  t,
  labels,
  comparison,
  prompt,
  picks,
}: {
  lang: Language;
  t: Copy["people"];
  comparison?: React.ReactNode;
  prompt?: string;
  labels: Copy["browser"];
  picks: string[];
}) {
  const rows = await getRows(lang);
  const featured = picks.flatMap((id) => rows.filter((x) => x.id === id));
  return (
    <div className="fm-mbti-main-browser">
      <HistoryBrowser
        lang={lang}
        t={labels}
        comparison={comparison}
        prompt={prompt}
        featured={featured}
        types={types}
      />
      <Link
        prefetch={false}
        href={globalHistoryAtlasPath(lang, "personality-atlas")}
      >
        {t.prefix} {rows.length} {t.suffix}{" "}
      </Link>
    </div>
  );
}
