import { SinsPortraits } from "@/components/questionnaires/SinsPortraits";
import { DocumentSchema } from "./DocumentSchema";
import type { PageProps } from "@/lib/sevenSinsLocal/content";
import { article, test, guides } from "@/lib/sevenSinsLocal/registry";
import { GuideLayout, GuideLinks } from "@/components/questionnaires/EditorialGuide";
import styles from "./Guide.module.css";

const labels: Record<PageProps["lang"], [string, string, string]> = {
  ar: ["في هذه الصفحة", "الاختبار", "الأقسام"],
  de: ["Auf dieser Seite", "Test", "Abschnitte"],
  es: ["En esta página", "Test", "Secciones"],
  fr: ["Sur cette page", "Test", "Sections"],
  id: ["Di halaman ini", "Tes", "Bagian"],
  it: ["In questa pagina", "Test", "Sezioni"],
  ja: ["目次", "テスト", "項目数"],
  ko: ["목차", "테스트", "항목 수"],
  pl: ["Na tej stronie", "Test", "Sekcje"],
  pt: ["Nesta página", "Teste", "Seções"],
  ru: ["На этой странице", "Тест", "Разделы"],
  th: ["ในหน้านี้", "แบบทดสอบ", "จำนวนหัวข้อ"],
  tr: ["Bu sayfada", "Test", "Bölümler"],
  vi: ["Trên trang này", "Bài kiểm tra", "Số mục"],
};

export function Guide({
  hasArticle,
  copy,
  lang,
  index,
  u,
}: PageProps & { hasArticle: boolean; index: number }) {
  const r = copy.report;
  const p = copy.pairs[index];
  const title =
    p.sin +
    (lang === "ja" ? "と" : " · ") +
    p.virtue +
    (lang === "ja" ? "｜" : " — ") +
    p.title;
  const [toc, testLabel, count] = labels[lang];
  return (
    <GuideLayout locale="en" language={lang} title={title} summary={p.hook}
      quizTitle={copy.h1} entry={"/" + lang + test}
      tocLabel={toc} labels={[copy.h1, testLabel, "", count]}
      headings={p.sections.map((part, i) => ({ id: "part-" + i, level: 2, text: part.title }))}
      schema={<DocumentSchema lang={lang} suffix={guides[index]} name={title} parent={copy.h1} />}
      related={<GuideLinks heading={u[13]} items={copy.pairs.flatMap((pair, i) => i === index ? [] : [{
        href: "/" + lang + guides[i], title: pair.sin + " · " + pair.virtue,
      }])} />}>
      <SinsPortraits locale={lang} profileId={guides[index].split("/").pop()!} />
      <p>{r.public}</p>
      {
        <a className={styles.start} href={"/" + lang + test + "/take"}>
          {u[0]} {lang === "ar" ? "←" : "→"}
        </a>
      }
      <p>{p.scene}</p>
      {p.sections.map((part, i) => (
        <section key={i}>
          <h2 id={"part-" + i}>{part.title}</h2>
          {part.paragraphs.slice(0, i === 4 ? 2 : undefined).map((text, j) => (
            <p key={j}>{text}</p>
          ))}
        </section>
      ))}
      <h2>{u[28]}</h2>
      <p>
        {r.scope} {u[29]}
      </p>
      <h2>{u[27]}</h2>
      {[copy.faq[3], copy.faq[4], { q: r.mid, a: r.middle }].map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
      <p>
        <a className={styles.start} href={"/" + lang + test + "/take"}>
          {u[0]} {lang === "ar" ? "←" : "→"}
        </a>
      </p>
      {hasArticle && <a href={"/" + lang + article}>{u[41]}</a>}
    </GuideLayout>
  );
}
