import Image from "next/image";
import tools from "@/lib/entertainment/quickTools.json";
import { copy, type L } from "./copy";
export function ToolLinks({ locale }: { locale: L }) {
  const c = copy(locale);
  return (
    <section className="mx-auto max-w-5xl p-6">
      <h2 className="mb-4 text-2xl font-bold">{c.home}</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {tools.map((slug, i) => (
          <a
            key={slug}
            className="overflow-hidden rounded-2xl border bg-white text-emerald-950 hover:underline"
            href={`/${locale}/tests/explore/${slug}`}
          >
            <Image
              src={`/images/test-covers/${slug}.webp`}
              width={1200}
              height={630}
              alt=""
            />
            <strong className="block p-4">{c.title[i]}</strong>
          </a>
        ))}
      </div>
    </section>
  );
}
