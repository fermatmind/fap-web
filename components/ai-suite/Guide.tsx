import type data from "@/content/ai-suite/editorial/zh.json";
import { TWELVE_SEASON_PALETTES } from "@/lib/ai-suite/algorithms/colorAnalysis";
import {
  buildToolPath,
  getVerifiedExternalSiteLinks,
} from "@/lib/ai-suite/registry/tools";
import type { AiSuiteLocale, AiSuiteSlug } from "@/lib/ai-suite/schemas/types";
export type GuideData = {
  shared: typeof data.shared;
  page: (typeof data.pages)[keyof typeof data.pages];
};
type Props = {
  guide: GuideData;
  slug: AiSuiteSlug;
  locale: AiSuiteLocale;
  names: Record<string, string>;
};
const outlines = [
  "M40 9C10 9 10 46 18 64Q40 103 62 64C70 46 70 9 40 9Z",
  "M40 10C5 4 7 40 17 52L35 81Q40 88 45 81L63 52C73 40 75 4 40 10Z",
  "M40 10Q11 10 11 33L13 65Q14 72 29 78H51Q66 72 67 65L69 33Q69 10 40 10Z",
  "M40 13C-2 13 -2 79 40 79C82 79 82 13 40 13Z",
  "M40 4Q17 4 17 32L18 64Q22 87 40 88Q58 87 62 64L63 32Q63 4 40 4Z",
  "M40 9Q23 9 19 22L9 43Q10 53 32 78Q40 87 48 78Q70 53 71 43L61 22Q57 9 40 9Z",
];
function Outline({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 80 92" aria-hidden="true" width="68" height="78">
      <path d={outlines[i]} fill="#fce2bf" stroke="#273f63" strokeWidth="2" />
      <path
        d="M24 38h7m18 0h7M35 62q5 3 10 0"
        fill="none"
        stroke="#273f63"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M7 46H73M14 25H66M12 67H68M40 3V89"
        stroke="#875120"
        strokeDasharray="3 3"
        opacity=".65"
      />
    </svg>
  );
}
function Chart({
  header,
  rows,
  links,
  current,
}: {
  header: string[];
  rows: string[][];
  links: string[];
  current?: string;
}) {
  return (
    <div className="r5-table">
      <table>
        <thead>
          <tr>
            {header.map((x) => (
              <th scope="col" key={x}>
                {x}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...cells], i) => (
            <tr key={name} className={!links[i] ? "r5-current" : ""}>
              <th scope="row">
                {links[i] ? (
                  <a href={links[i]}>{name} ↗</a>
                ) : (
                  <>
                    {name}
                    <small>{current}</small>
                  </>
                )}
              </th>
              {cells.slice(0, 3).map((t, j) => (
                <td key={j}>
                  <b>{header[j + 1]}</b>
                  {t}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export function Comparison({ guide: { shared: u }, slug, locale, embedded }: Props & {embedded?:boolean}) {
  const links = getVerifiedExternalSiteLinks(locale),
    job = slug === "will-ai-replace-my-job";
  const tests: AiSuiteSlug[] = [
    "ai-attractiveness-test",
    "ai-face-shape-detector",
    "ai-color-analysis",
    "ai-age-guesser",
  ];
  return (
    <section className="fm-section" id={embedded?undefined:"compare"} data-testid="section-related">
      {!embedded&&<h2>{u.compare}</h2>}
      {!job && <p>{u.tableNote}</p>}
      <Chart
        header={u.compareHead}
        rows={job ? u.careerRows : u.compareRows}
        links={
          job
            ? ["", links.holland, links.career94]
            : tests.map((s) => (s === slug ? "" : buildToolPath(locale, s)))
        }
        current={u.current}
      />
    </section>
  );
}
export function Guide({
  guide: { page: g, shared: u },
  locale,
  slug,
  names, part,
}: Props & {part?:"read"|"jobs"|"method"}) {
  const links = getVerifiedExternalSiteLinks(locale),
    shape = slug === "ai-face-shape-detector",
    color = slug === "ai-color-analysis",
    age = slug === "ai-age-guesser",
    balance = slug === "ai-attractiveness-test";
  return (
    <>
      {(!part||part==="read")&&<section className="fm-section" id={part?undefined:"read"}>
        {!part&&<h2>{g.title}</h2>}
        <p>{g.lead}</p>
        <div className={"r5-grid " + (balance || age ? "r5-five" : "")}>
          {g.grid.map(([a, b, c, d], i) => {
            const palette = color
              ? TWELVE_SEASON_PALETTES[a as keyof typeof TWELVE_SEASON_PALETTES]
              : null;
            return (
              <article key={a}>
                {shape ? (
                  <Outline i={i} />
                ) : (
                  !color && (
                    <span className="r5-id">
                      {balance ? b : String(i + 1).padStart(2, "0")}
                    </span>
                  )
                )}
                <h3>{color ? names[a] : a}</h3>
                {!balance && <strong>{b}</strong>}
                {palette && (
                  <div className="r5-palette">
                    {palette.primary.map((hex) => (
                      <div key={hex}>
                        <i style={{ backgroundColor: hex }} />
                        {hex}
                      </div>
                    ))}
                  </div>
                )}
                <p>{c}</p>
                {palette ? (
                  <small className="r5-swatch">
                    <i style={{ background: palette.caution[0] }} />
                    {u.caution}　{palette.caution[0]}
                  </small>
                ) : (
                  <p className="r5-tip">{d}</p>
                )}
              </article>
            );
          })}
        </div>
        <aside className="r5-story">
          <div>
            <span>{u.example}</span>
            <h3>{g.example[0]}</h3>
          </div>
          <div>
            <p>{g.example[1]}</p>
            <p>{g.example[2]}</p>
          </div>
        </aside>
      </section>}
      {(!part||part==="jobs")&&"jobs" in g && (
        <section className="fm-section">
          {!part&&<h2>{u.jobTitle}</h2>}
          <p>{u.jobLead}</p>
          <Chart
            header={u.jobHead}
            rows={g.jobs}
            links={g.jobs.map((x) => links.careerHub + "/jobs/" + x[4])}
          />
        </section>
      )}
      {(!part||part==="method")&&<section
        className="fm-section"
        id={part?undefined:"method"}
        data-testid="section-methodology"
      >
        {!part&&<h2>{u.method}</h2>}
        <div className="r5-steps">
          {g.steps.map(([title, detail], i) => (
            <div key={title}>
              <span>{i + 1}</span>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          ))}
        </div>
        {color && (
          <aside className="r5-next">
            <a href={`/${locale}/tests/explore/color-season`}>
              {u.colorLink} ↗
            </a>
          </aside>
        )}
        {age && (
          <aside className="r5-next">
            <div>
              <h3>{u.ageTitle}</h3>
              <p>{u.ageBody}</p>
            </div>
            <a href={links.mentalAge}>{u.ageLink} ↗</a>
          </aside>
        )}
      </section>}
    </>
  );
}
