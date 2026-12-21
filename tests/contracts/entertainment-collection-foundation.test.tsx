import { expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import collection from "@/components/entertainment/landing/foundation/copy/collection.zh.json";
import catalog from "@/lib/questionnaires/catalog.json";
import { loadQuestionnaire } from "@/lib/questionnaires/loaders";
import { entertainmentActivityDefinitions } from "@/lib/entertainment/activityDefinitions";
import { isEditionTarget, usesCollectionCopy } from "@/components/entertainment/landing/foundation/admission";
import { hasInlineChoice } from "@/components/entertainment/landing/firstChoice";
import Autobattler from "@/app/(localized)/[locale]/tests/play/autobattler-playstyle-quiz/page";
import Explore from "@/app/(localized)/[locale]/tests/explore/[slug]/page";

const active = catalog.filter(({ slug }) => usesCollectionCopy(slug, "zh"));
it("keeps the reviewed collection isolated", () => {
  const archivedCopy = [
    "aura-color",
    "chiikawa",
    "cyberpunk-edgerunners",
    "moral-alignment",
    "spirit-animal",
    "tsundere-dere-type",
  ];
  expect(active).toHaveLength(100);
  expect(Object.keys(collection).sort()).toEqual(
    [...active.map((q) => q.slug), ...archivedCopy].sort(),
  );
  for (const { slug } of active) {
    expect(usesCollectionCopy(slug, "en")).toBe(false);
    expect(usesCollectionCopy(slug, "zh-TW")).toBe(false);
  }
});
it.each(active.map((row) => row.slug))(
  "renders the released entry and guide destinations for %s",
  async (slug) => {
    const q = (await loadQuestionnaire(slug))!;
    const el = document.createElement("div");
    el.innerHTML = renderToStaticMarkup(
      await Explore({ params: Promise.resolve({ slug, locale: "zh" }) }),
    );
    expect(el.querySelectorAll("h1")).toHaveLength(1);
    expect(el.querySelector("[data-ent-foundation] h1")?.textContent).toBe(
      q.title.zh,
    );
    expect(el.querySelectorAll(".deck .switch button")).toHaveLength(4);
    checkTextOnlyFinish(el);
    const copy = collection[slug as keyof typeof collection];
    const balanced = Array.from(
      el.querySelectorAll(".balanced-label"),
      (node) => node.textContent,
    );
    const expected =
      slug === "values"
        ? [q.title.zh]
        : slug === "jujutsu-kaisen-character"
          ? [q.profiles.find((profile) => profile.id === "nobara-kugisaki")!.title.zh]
          : [];
    expect(balanced).toEqual(expected);
    const schema = JSON.parse(
      el.querySelector("#" + slug + "-landing-schema")!.textContent!,
    );
    const faq = schema["@graph"].find(
      (item: { "@type": string }) => item["@type"] === "FAQPage",
    );
    expect(faq.mainEntity).toEqual(
      copy.faq.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    );
    const questions = el.querySelectorAll("[data-ent-faq]");
    expect(questions).toHaveLength(copy.faq.length);
    copy.faq.forEach(([question, answer], index) => {
      expect(questions[index].textContent).toContain(question);
      expect(questions[index].textContent).toContain(answer);
    });
    const landing = el.querySelector("[data-ent-foundation]")!;
    const visibleText = landing.textContent ?? "";
    expect(visibleText).not.toMatch(
      /退出并清除|退出清除|可停止、清除本次进度|自选复制只含角色名与公开说明链接/,
    );
    const comparisons = landing.querySelectorAll(".alternatives tbody tr");
    expect(comparisons).toHaveLength(copy.compare.length);
    copy.compare.forEach(([name, text, note], index) => {
      const row = comparisons[index];
      expect(row.querySelector("th")?.textContent).toBe(name);
      expect(row.querySelector("td")?.textContent).toBe(text + note);
      expect(row.querySelector("small")?.textContent).toBe(note);
    });
    for (const text of Object.values(copy).flat(2))
      expect(visibleText.includes(text), slug + " " + text).toBe(true);
    expect(el.querySelector("[data-ent-start]")?.getAttribute("href")).toBe(
      "#ent-activity",
    );
    expect(el.querySelectorAll("#ent-activity")).toHaveLength(1);
    expect(el.textContent).not.toMatch(
      /保存标签页进度|本标签页保存进度|标签页.{0,10}(?:24|二十四)小时|(?:24|二十四)小时草稿/,
    );
    for (const link of el.querySelectorAll('a[href^="#"]')) {
      const target = link.getAttribute("href")!.slice(1);
      if (target)
        expect(el.querySelector('[id="' + target + '"]'), target).toBeTruthy();
    }
    if (hasInlineChoice(slug)) {
      for (const p of q.profiles)
        expect(
          el.querySelector('[id="result-' + p.id + '"]')?.textContent,
        ).toContain(p.title.zh);
    } else
      for (const p of q.profiles)
        expect(
          el.querySelector(
            'a[href="/zh/tests/explore/' + slug + "/results/" + p.id + '"]',
          ),
          p.id,
        ).toBeTruthy();
  },
);

function checkTextOnlyFinish(el: HTMLElement) {
  const faq = el.querySelector("[data-visual-faq]")!;
  const finish = el.querySelector("[data-visual-finish]")!;
  expect(faq.querySelector("details")).toBeTruthy();
  expect(finish.querySelector(".go")).toBeTruthy();
  const region = document.createRange();
  region.setStartBefore(faq);
  region.setEndAfter(finish);
  expect(region.cloneContents().querySelector("picture, img")).toBeNull();
}

const otherEntries = entertainmentActivityDefinitions
  .map((entry) => entry.slug)
  .filter((slug) => isEditionTarget(slug, "en") && !usesCollectionCopy(slug, "zh"));

it.each(otherEntries)("keeps FAQ and finish text-only on %s", async (slug) => {
  const el = document.createElement("div");
  el.innerHTML = renderToStaticMarkup(
    await Explore({ params: Promise.resolve({ slug, locale: "zh" }) }),
  );
  checkTextOnlyFinish(el);
});

it("keeps the autobattler play route text-only from FAQ to finish", async () => {
  const el = document.createElement("div");
  el.innerHTML = renderToStaticMarkup(
    await Autobattler({ params: Promise.resolve({ locale: "zh" }) }),
  );
  checkTextOnlyFinish(el);
});
