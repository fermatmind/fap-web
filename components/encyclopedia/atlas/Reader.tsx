import { notFound } from "next/navigation";
import { Chapters, ReadingHero } from "@/components/topics/reading/Reading";
import s from "@/components/topics/reading/reading.module.css";
import { JsonLd } from "@/components/seo/JsonLd";
import { CANONICAL_SITE_URL as host } from "@/lib/site";
import { getSelfUnderstandingResources } from "@/lib/navigation/selfUnderstandingResources";
import { atlas, addresses } from "@/lib/encyclopedia/atlas";
import { editionRoute } from "./Edition";
import { loaders } from "./load";
import { Example } from "./Example";
import { Practice } from "./Practice";
type Params = { params: Promise<{ locale?: string }> };
export function atlasRoute(path: string, fixed?: "zh-TW") {
  if (atlas[path]?.format) return editionRoute(path, fixed);
  async function read({ params }: Params) {
    const lang = fixed || (await params).locale;
    if (lang !== "en" && lang !== "zh" && lang !== "zh-TW") notFound();
    const l: "zh" | "zh-TW" | "en" = lang;
    const d = await loaders[l + path]();
    return { l, d, url: host + "/" + l + path };
  }
  async function metadata(props: Params) {
    const { d, url } = await read(props);
    return {
      title: d.title,
      description: d.lead,
      robots: { index: true, follow: true },
      alternates: { canonical: url, languages: addresses(path) },
    };
  }
  async function page(props: Params) {
    const { d, l, url } = await read(props);
    const i = l === "zh" ? 0 : l === "zh-TW" ? 1 : 2;
    const t = (...v: string[]) => v[i];
    const { group } = atlas[path];
    const source = getSelfUnderstandingResources(l).find(
      (x) => x.id === group,
    )!;
    const names: Record<string, string> = {
      riasec: "職業興趣",
      jung: "榮格八維與十二原型",
      iq: "IQ 與認知",
      eq: "情緒與人際能力",
      enneagram: "九型人格與成長",
      disc: "DISC 行為風格",
    };
    const topic = {
      ...source,
      title: l === "zh-TW" ? names[group] : source.title,
    };
    const prefix = "/" + l;
    const root = t("认识自己", "認識自己", "Understand yourself");
    const links = Object.entries(atlas)
      .filter(([p, x]) => p !== path && group === x.group)
      .map(([p, x]) => [prefix + p, x.titles[i]]);
    if (group === "jung") {
      for (const key of "Ni Ne Si Se Ti Te Fi Fe INTJ INTP ENTJ ENTP INFJ INFP ENFJ ENFP ISTJ ISFJ ESTJ ESFJ ISTP ISFP ESTP ESFP".split(
        " ",
      ))
        if (
          atlas[path].entry ||
          path.split("/").pop()?.split("-vs-").includes(key.toLowerCase())
        )
          links.push([
            prefix +
              "/tests/jung-cognitive-functions-test/results/" +
              key.toLowerCase(),
            key,
          ]);
      links.push([
        prefix + "/learn/jung-archetypes",
        t("十二原型", "十二原型", "Twelve archetypes"),
      ]);
    }
    if (group === "riasec")
      links.unshift([
        prefix + "/learn/riasec",
        t("六型总览", "六型總覽", "All six interests"),
      ]);
    if (group === "enneagram")
      links.push([prefix + "/personality/enneagram", topic.title]);
    const samples: Record<string, string> = {
      jung: "cognitive",
      disc: "disc?version=2",
      eq: "eq",
      riasec: "holland",
      iq: "iq52",
      enneagram: "enneagram",
    };
    const crumbs = [
      [root, host + prefix + "/topics"],
      [topic.title, host + prefix + "/topics#" + group],
      [d.title, url],
    ];
    return (
      <main className={s.shell} data-atlas={group}>
        <JsonLd
          id="atlas-breadcrumbs"
          data={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: crumbs.map(([name, item], j) => ({
              "@type": "ListItem",
              position: j + 1,
              name,
              item,
            })),
          }}
        />
        <nav aria-label={t("面包屑", "麵包屑", "Breadcrumb")}>
          <a href={prefix + "/topics"}>{root}</a> /{" "}
          <a href={prefix + "/topics#" + group}>{topic.title}</a>
        </nav>
        <ReadingHero family={group} subject={path.split("/").at(-1)}>
          <h1>{d.title}</h1>
          <p>{d.lead}</p>
          <a className={s.cta} href="#try">
            {t("试一试", "試試看", "Try an example")} ↓
          </a>
        </ReadingHero>
        <Chapters locale={l}>
          <section id="try">
            <h2>{d.scene}</h2>
            {d.intro && <p>{d.intro}</p>}
            {d.figure && d.mode !== "reveal" && (
              <Example
                title={d.rows[0][0]}
                steps={d.rows[0].slice(1)}
                figure={d.figure}
              />
            )}
            <Practice
              key={l + path}
              {...{
                mode: d.mode,
                rows: d.rows,
                labels: d.labels,
                figure: d.figure,
                destinations:
                  group === "enneagram"
                    ? d.rows.map(
                        (_, index) =>
                          prefix + "/personality/enneagram/type-" + (index + 1),
                      )
                    : undefined,
              }}
            />
            <p>{d.end}</p>
          </section>
          <section id="compare">
            <h2>{t("逐项对照", "逐項對照", "Compare the examples")}</h2>
            <div className={s.table}>
              <table>
                <thead>
                  <tr>
                    {(
                      d.columns ??
                      (d.mode === "scale"
                        ? [
                            t("量尺", "量尺", "Scale"),
                            t("计算", "計算", "Calculation"),
                            t("推导", "推導", "Result"),
                          ]
                        : [
                            t("线索", "線索", "Clue"),
                            t("怎么做", "怎麼做", "Try this"),
                            t("再核对", "再確認", "Check again"),
                          ])
                    ).map((h) => (
                      <th scope="col" key={h}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {d.rows.map(([k, x, y]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td>{x}</td>
                      <td>
                        {d.mode === "reveal" ? (
                          <details>
                            <summary>
                              {d.labels[0]} · {k}
                            </summary>
                            {y}
                          </details>
                        ) : (
                          y
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section id="next">
            <h2>{t("继续探索", "繼續探索", "Explore further")}</h2>
            <div className="flex flex-wrap gap-3">
              {links.map(([href, title]) => (
                <a
                  className="rounded-xl border px-4 py-3"
                  href={href}
                  key={href}
                >
                  {title}
                </a>
              ))}
            </div>
            <details className="my-6">
              <summary className="cursor-pointer font-semibold">
                {t(
                  "这个示例能回答什么？",
                  "這個範例可以回答什麼？",
                  "What can I learn from this example?",
                )}
              </summary>
              <p>{d.note}</p>
            </details>
            <h3>
              {t("依据与下一步", "依據與下一步", "Sources and next steps")}
            </h3>
            <p>
              <a
                className="underline"
                href={prefix + "/reports/samples/" + samples[group]}
              >
                {t(
                  "核对公开报告样张",
                  "對照公開報告範例",
                  "Check the public sample report",
                )}
              </a>
            </p>
            {d.ref.map((h) => (
              <p key={h}>
                <a href={h}>{new URL(h).hostname}</a>
              </p>
            ))}
            <a className={s.cta} href={prefix + topic.testHref}>
              {t("查看测评说明", "查看測驗說明", "View assessment details")} ·{" "}
              {topic.title} →
            </a>
          </section>
        </Chapters>
      </main>
    );
  }
  return { metadata, page };
}
