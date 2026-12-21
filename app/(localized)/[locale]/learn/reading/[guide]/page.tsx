import Link from "next/link";
import { notFound } from "next/navigation";
import { canonicalUrl } from "@/lib/site";
import guides from "@/components/topics/reading/guides.zh.json";
import { ReadingHero, Chapters } from "@/components/topics/reading/Reading";
import { Example } from "@/components/topics/reading/Controls";
import s from "@/components/topics/reading/reading.module.css";
import { getSelfUnderstandingResources } from "@/lib/navigation/selfUnderstandingResources";
type Run = { text: string; href?: string };
type GuideContent = {
  family: string;
  title: string;
  subtitle: string;
  intro: string[];
  premise?: string;
  choices: { label: string; answer: string }[];
  sections: {
    title: string;
    blocks: ({ parts: Run[] } | { rows: Run[][][] })[];
  }[];
};
type Params = { params: Promise<{ locale: string; guide: string }> };
function resolve({ locale, guide }: Awaited<Params["params"]>): GuideContent {
  if (locale !== "zh" || !Object.hasOwn(guides, guide)) notFound();
  return guides[guide as keyof typeof guides];
}
export async function generateMetadata({ params }: Params) {
  const route = await params;
  const data = resolve(route);
  return {
    title: data.title + " · " + data.subtitle,
    description: data.intro.join(""),
    robots: { index: false, follow: true },
    alternates: {
      canonical: canonicalUrl("/zh/learn/reading/" + route.guide),
      languages: {},
    },
  };
}
function Parts({ parts }: { parts: { text: string; href?: string }[] }) {
  return parts.map(({ text, href }, i) =>
    href ? (
      <a key={i} href={href}>
        {text}
      </a>
    ) : (
      text
    ),
  );
}
export default async function Guide({ params }: Params) {
  const route = await params;
  const data = resolve(route);
  const topic = getSelfUnderstandingResources("zh").find(
    (r) => r.id === data.family,
  )!;
  return (
    <main className={s.shell}>
      <nav aria-label="面包屑">
        <Link href="/zh/topics">认识自己</Link>
        <span>/</span>
        <a href={"/zh/topics#" + topic.id}>{topic.title}</a>
      </nav>
      <ReadingHero family={data.family}>
        <h1>
          {data.title}
          <span>{data.subtitle}</span>
        </h1>
        {data.intro.map((t) => (
          <p key={t}>{t}</p>
        ))}
        <a className={s.cta} href="#part-1">
          看示例 ↓
        </a>
        <a href={"/zh" + topic.testHref}>{topic.id === "jung" ? "荣格八维" : topic.title}测试 →</a>
      </ReadingHero>
      <nav aria-label="同主题阅读">
        {Object.entries(guides)
          .filter(([id, g]) => g.family === data.family && id !== route.guide)
          .map(([id, g]) => (
            <a key={id} href={"/zh/learn/reading/" + id}>
              {g.title}
            </a>
          ))}
        {topic.paths
          .filter((x) => !x.href.includes("/learn/reading/"))
          .map((x) => (
            <a key={x.href} href={"/zh" + x.href}>
              {x.label}
            </a>
          ))}
      </nav>
      <Chapters locale="zh">
        {data.sections.map(({ title, blocks }, i) => (
          <section key={title} id={"part-" + (i + 1)}>
            <h2>{title}</h2>
            {i === 0 && <>
              {data.premise && <p>{data.premise}</p>}
              <Example choices={data.choices} />
              <noscript>
                {data.choices.map(({label,answer}) => <details key={label}><summary>{label}</summary><p>{answer}</p></details>)}
              </noscript>
            </>}
            {blocks.map((block, k) =>
              "parts" in block ? (
                <p key={k}>
                  <Parts parts={block.parts} />
                </p>
              ) : (
                <div
                  className={s.table}
                  key={k}
                  tabIndex={0}
                  role="region"
                  aria-label={title}
                >
                  <table>
                    <tbody>
                      {block.rows.map((row, r) => (
                        <tr key={r}>
                          {row.map((cell, c) =>
                            r && c ? (
                              <td key={c}>
                                <Parts parts={cell} />
                              </td>
                            ) : (
                              <th key={c} scope={r ? "row" : "col"}>
                                <Parts parts={cell} />
                              </th>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ),
            )}
          </section>
        ))}
      </Chapters>
    </main>
  );
}
