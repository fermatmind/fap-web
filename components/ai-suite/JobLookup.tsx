import { useEffect, useState } from "react";
import type { SharedContentPack } from "./types";
import type { AiSuiteLocale } from "@/lib/ai-suite/schemas/types";
import {
  getVerifiedExternalSiteLinks,
  isProductionLocale,
} from "@/lib/ai-suite/registry/tools";
export type DirectoryRow = {
  slug: string;
  en: string;
  zh: string;
  "zh-TW": string;
};
export function JobLookup({
  rows,
  locale,
  copy: v,
  picks,
  setPicks,
  readonly = false,
}: {
  rows: DirectoryRow[];
  locale: AiSuiteLocale;
  copy: SharedContentPack;
  picks: string[];
  setPicks: (v: string[]) => void;
  readonly?: boolean;
}) {
  const [query, update] = useState("");
  const lang = isProductionLocale(locale) ? locale : "en";
  const hub = getVerifiedExternalSiteLinks(locale).careerHub;
  const [briefs, setBriefs] = useState<Record<string, string>>({});
  const needsBrief = picks.length > 0;
  useEffect(() => {
    if (!needsBrief) return;
    const controller = new AbortController();
    // One local dictionary per language. Never transmit the search text or selected slug.
    fetch("/ai-suite/job-briefs/" + lang + ".json", { signal: controller.signal })
      .then((response) => response.json())
      .then((data) => {
        if (!controller.signal.aborted) setBriefs(data);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [needsBrief, lang]);
  useEffect(() => {
    const clear = () => update("");
    window.addEventListener("pagehide", clear);
    return () => window.removeEventListener("pagehide", clear);
  }, []);
  const q = query.trim().toLowerCase();
  const matches = rows
    .filter((r) =>
      [
        r.en,
        r.zh,
        r["zh-TW"],
        r.slug,
        v.aliases[v.jobs.findIndex((a: string[]) => a[4] === r.slug)] || "",
        v.jobs.find((a: string[]) => a[4] === r.slug)?.[0] || "",
      ].some((x) => x.toLowerCase().includes(q)),
    )
    .slice(0, 8);
  function choose(slug: string) {
    if (!picks.includes(slug)) setPicks([...picks.slice(0, 1), slug]);
    update("");
  }
  return (
    <section className="j7-find" id="job-find">
      {!readonly && (
        <>
          <h2>{v.lookup}</h2>
          <p>{v.hint}</p>
          <input
            type="search"
            data-testid="job-search"
            aria-label={v.lookup}
            placeholder={v.placeholder}
            autoComplete="off"
            maxLength={80}
            value={query}
            onChange={(e) => update(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") update("");
              if (e.key === "Enter" && matches.length === 1)
                choose(matches[0].slug);
            }}
          />
          <div className="j7-choices" aria-live="polite">
            {q
              ? matches.length
                ? matches.map((r) => (
                    <button
                      type="button"
                      key={r.slug}
                      onClick={() => choose(r.slug)}
                    >
                      {r[lang]}
                      {r[lang] !== r.en ? " · " + r.en : ""}
                    </button>
                  ))
                : v.none
              : v.jobs.map(([title, , , , key]: string[]) => (
                  <button
                    type="button"
                    key={key}
                    aria-pressed={picks.includes(key)}
                    onClick={() => choose(key)}
                  >
                    {title}
                  </button>
                ))}
          </div>
        </>
      )}
      {picks.length > 0 && (
        <>
          <div className="j7-pair">
            {picks.map((key) => {
              const r = rows.find((x) => x.slug === key),
                sample = v.jobs.find((a: string[]) => a[4] === key);
              return (
                <article key={key}>
                  <h3>{r?.[lang]}</h3>
                  {!sample && <p>{briefs[key] || v.detailHint}</p>}
                  {sample && (
                    <dl>
                      {v.steps.map((l: string, i: number) => (
                        <div key={l}>
                          <dt>{l}</dt>
                          <dd>{sample[i + 1]}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <a href={hub + "/jobs/" + key}>{v.detail} ↗</a>
                </article>
              );
            })}
          </div>
          <p>{v.example}</p>
          {!readonly && (
            <>
              <span>{v.compare}　</span>
              <button
                className="j7-clear"
                type="button"
                onClick={() => {
                  setPicks([]);
                  update("");
                }}
              >
                {v.clear}
              </button>
            </>
          )}
        </>
      )}
    </section>
  );
}
