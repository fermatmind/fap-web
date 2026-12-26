import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { Career94Sample } from "@/components/tests/Career94Sample";
import { Career94Blocks } from "@/components/tests/flagship/sections/Career94Blocks";
import { career94EnFlagship as copy } from "@/content/tests/flagship/career94/en";
import opening from "@/content/tests/iq-master/opening.zh.json";

const sample = copy.chapters[0].blocks[0];
if (sample.type !== "sample") throw new Error("Missing sample");

it("renders the free profile and trials without deep fields, including the overview path", () => {
  const data = { ...copy.heroSample, labels: { ...copy.heroSample.labels, deep: undefined } };
  const hero = renderToStaticMarkup(<Career94Sample data={data} />);
  expect(hero).toContain(data.labels.free);
  expect(hero).not.toContain("career94-deep-");
  for (const overview of [undefined, opening.career]) {
    const html = renderToStaticMarkup(
      <Career94Blocks block={{ ...sample, deep: undefined }} copy={copy} overview={overview} />,
    );
    expect(html).toContain(sample.free.title);
    expect(html).toContain("data-career-trials");
    expect(html).not.toContain("data-career-deep-preview");
    expect(html).not.toContain(sample.deep.conditions.constraint);
  }
});

it("does not expose optional modules in an added locale even with surplus fields", () => {
  const hero = renderToStaticMarkup(<Career94Sample data={{ ...copy.heroSample, locale: "es" }} />);
  const html = renderToStaticMarkup(<Career94Blocks block={sample} copy={{ ...copy, locale: "es" }} overview={opening.career} />);
  expect(hero).not.toContain("career94-deep-");
  expect(html).not.toContain("data-career-deep-preview");
  expect(html).toContain("data-career-trials");
});
