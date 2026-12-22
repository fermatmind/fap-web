"use client";
import { landingPortraits } from "@/content/tests/iq-master/entries/media";
import { useState, useEffect } from "react";

import Image from "next/image";
import Link from "next/link";
import {
  globalHistoryResultPath,
} from "@/lib/entertainment/global-history/config";

export type HistoryRow = {
  id: string;
  name: string;
  type: string;
  bio: string;
  field: string;
};

export function HistoryBrowser({
  lang,
  t,
  featured,
  comparison,
  prompt,
  types,
}: {
  lang: import("./copy").Language;
  t: import("./copy").Copy["browser"];
  featured: HistoryRow[];
  comparison?: React.ReactNode;
  prompt?: string;
  types: string[];
}) {
  const [type, choose] = useState("");
  const [page, show] = useState(0);
  const [cache, setCache] = useState<Record<string, HistoryRow[]>>({
    "": featured,
  });
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useState(0);
  const result = cache[type];
  const matches = result ?? [];
  useEffect(() => {
    if (result) return;
    const abort = new AbortController();
    fetch("/api/mbti-people?type=" + type + "&lang=" + lang, {
      signal: abort.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw Error();
        const data: HistoryRow[] = await response.json();
        if (!abort.signal.aborted) setCache((c) => ({ ...c, [type]: data }));
      })
      .catch(() => {
        if (!abort.signal.aborted) setFailed(true);
      });
    return () => abort.abort();
  }, [type, result, attempt, lang]);
  return (
    <>
      <div role="group" aria-label={t.filter} className="fm-mbti-main-filters">
        {["", ...types].map((code) => (
          <button
            type="button"
            key={code}
            aria-pressed={type === code}
            onClick={() => {
              setFailed(false);
              choose(code);
              show(0);
            }}
          >
            {code || t.featured}
          </button>
        ))}
      </div>
      <div aria-live="polite" hidden={!type}>
        {failed ? (
          <button
            onClick={() => {
              setFailed(false);
              retry(attempt + 1);
            }}
          >
            {t.retry}{" "}
          </button>
        ) : !result ? (
          t.loading
        ) : (
          <>
            {type} · {matches.length} {t.count}
          </>
        )}
      </div>
      <div className="fm-mbti-main-profiles">
        {matches.slice(page * 4, page * 4 + 4).map((x) => (
          <Link
            prefetch={false}
            href={globalHistoryResultPath(lang, x.id)}
            key={x.id}
          >
            <Image
              src={landingPortraits.history.src(x.id)} alt={landingPortraits.history.alt}
              width={300}
              height={300}
            />
            <strong>{x.name}</strong>
            <b>
              {x.type} · {x.field}
            </b>
            <p>{x.bio}</p>
            <span>
              {x.name}
              {t.profile}
            </span>
          </Link>
        ))}
      </div>
      {matches.length > 4 && (
        <div className="fm-mbti-main-switches">
          <button type="button" disabled={!page} onClick={() => show(page - 1)}>
            {t.previous}{" "}
          </button>
          <span>
            {page + 1} / {Math.ceil(matches.length / 4)}
          </span>
          <button
            type="button"
            disabled={(page + 1) * 4 >= matches.length}
            onClick={() => show(page + 1)}
          >
            {t.next}{" "}
          </button>
        </div>
      )}
      {comparison &&
        (!type || (type === "INTJ" && page === 0)
          ? comparison
          : matches.length > 1 && (
              <p>
                <strong>
                  {matches[page * 4]?.name} ·{" "}
                  {matches[page * 4 + 1]?.name ?? matches[0].name}
                </strong>{" "}
                {prompt}
              </p>
            ))}
    </>
  );
}
