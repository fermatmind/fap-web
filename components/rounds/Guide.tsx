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
        className="inline-block rounded-full bg-teal-800 px-6 py-3 font-semibold text-white"
        href={root(l, r.product)}
      >
        {t("Play a round", "去玩一局", "玩一回合")} ↗
      </a>
    );
  return (
    <main className="mx-auto max-w-3xl px-5 py-12 text-slate-800">
      <p className="text-sm font-semibold tracking-widest text-teal-800">
        FERMATMIND　/　{t("Field notes", "玩法笔记", "玩法筆記")}
      </p>
      <h1 className="my-6 text-4xl font-bold leading-tight">{c.h1}</h1>
      <p className="mb-6 text-xl leading-relaxed">{c.intro}</p>
      {back}
      {c.sections.map(({ heading, body }, i) => (
        <section key={heading} className="mt-10 border-t border-slate-200 pt-6">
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
        {c.faq.map(({ q, a }) => (
          <section key={q}>
            <h2 className="mb-2 text-xl font-bold">{q}</h2>
            <p className="mb-5 leading-7">{a}</p>
          </section>
        ))}
      </div>
      {back}
      <Reading l={l} product={r.product} current={r.guide} />
    </main>
  );
}
