import { ResourceGuide } from "@/components/questionnaires/ResourceGuide";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CANONICAL_SITE_URL as site } from "@/lib/site";
import { language, type L } from "../quickplay/copy";
import guides from "./guides.json";
const root = (l: string, product: string) =>
  "/" + l + "/tests/explore/" + product;
type Route = { locale: string; product: string; guide: string };
function read({ locale: l, product, guide }: Route) {
  const entry = guides.find((x) => x.product === product && x.slug === guide);
  if (!entry || !(l === "zh" || l === "en" || l === "zh-TW")) notFound();
  return entry[l];
}
export function metadataFor(r: Route): Metadata {
  const c = read(r),
    url = (l: string) => site + root(l, r.product) + "/" + r.guide;
  return {
    title: { absolute: c.title + " | FermatMind" },
    description: c.description,
    alternates: {
      canonical: url(r.locale),
      languages: {
        en: url("en"),
        "zh-CN": url("zh"),
        "zh-TW": url("zh-TW"),
        "x-default": url("en"),
      },
    },
  };
}
export function Reading({
  l,
  product,
  current,
}: {
  l: L;
  product: string;
  current?: string;
}) {
  return (
    <nav className="my-8 grid gap-3 text-left">
      {guides
        .filter((x) => x.product === product && x.slug !== current)
        .map((x) => (
          <a
            className="block rounded-2xl border border-teal-600/40 p-5 font-semibold underline underline-offset-4"
            key={x.slug}
            href={root(l, product) + "/" + x.slug}
          >
            {x[l].h1} ↗
          </a>
        ))}
    </nav>
  );
}
export function Guide(r: Route) {
  const c = read(r),
    l = r.locale as L,
    t = language(l),
    back = (
      <a
        className="guide-action"
        href={root(l, r.product)}
      >
        {t("Play a round", "去玩一局", "玩一回合")} ↗
      </a>
    );
  const productNames: Record<string, string> = {
    "reaction-time-test": t("Reaction Time Test", "反应速度测试", "反應速度測驗"),
    "cps-test": t("CPS Test", "CPS 手速测试", "CPS 手速測驗"),
    "would-you-rather": t("Would You Rather", "二选一", "二選一"),
    "autobattler-playstyle-quiz": t("Autobattler Playstyle Quiz", "自走棋打法测试", "自走棋打法測驗"),
  };
  return (
    <ResourceGuide locale={l} title={c.h1} summary={c.intro} entry={root(l, r.product)}
      name={productNames[r.product]} category={`FERMATMIND　/　${t("Field notes", "玩法笔记", "玩法筆記")}`}
      sections={[
        ...c.sections.map(({ heading }, i) => [`guide-${i}`, heading] as const),
        ...c.faq.map(({ q }, i) => [`faq-${i}`, q] as const),
      ]}
      related={guides.filter(x => x.product === r.product && x.slug !== r.guide)
        .map(x => ({ title: x[l].h1, href: root(l, r.product) + "/" + x.slug }))}>
      {back}
      {c.sections.map(({ heading, body }, i) => (
        <section key={heading} id={`guide-${i}`} className="scroll-mt-24">
          <h2 className="mb-3 text-2xl font-bold">
            <span aria-hidden className="mr-3 text-teal-700">
              {String(i + 1).padStart(2, "0")}
            </span>
            {heading}
          </h2>
          <p className="whitespace-pre-line text-lg leading-8">{body}</p>
        </section>
      ))}
      <div className="my-10 rounded-3xl bg-teal-50 p-6">
        {c.faq.map(({ q, a }, i) => (
          <section key={q} className="scroll-mt-24" id={`faq-${i}`}>
            <h2 className="mb-2 text-xl font-bold">{q}</h2>
            <p className="mb-5 leading-7">{a}</p>
          </section>
        ))}
      </div>
      {back}
    </ResourceGuide>
  );
}
