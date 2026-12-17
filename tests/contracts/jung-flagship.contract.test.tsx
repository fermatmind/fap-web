import { archetypeContent } from "@/content/tests/flagship/jung-test";
import { firstByLocale } from "@/lib/quiz/jungFirst";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { ArchetypeFlagshipLanding } from "@/components/tests/flagship/ArchetypeFlagshipLanding";
import { families, jung, take, names } from "@/content/tests/flagship/jung-test/zh";
import sample from "@/lib/reports/fixed-samples/zh-jung_archetypes_48.json";
import { first, consumeJungAnswer, stageJungAnswer } from "@/lib/quiz/jungFirst";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
describe("Jung 48 simplified Chinese flagship", () => {
  it("preserves navigation, role pages and formal entry", () => {
    const doc = new DOMParser().parseFromString(
      renderToStaticMarkup(<ArchetypeFlagshipLanding />),
      "text/html",
    );
    for (const id of [
      "what-it-is",
      "scored-report-example",
      "trio-report-view",
      "how-it-works",
      "archetypes",
      "trio-insight-heading",
      "assessment-faq",
      "trio-faq-heading",
    ]) {
      expect(doc.querySelectorAll("#" + id)).toHaveLength(1);
    }
    expect(doc.querySelectorAll("h1")).toHaveLength(1);
    expect(doc.querySelectorAll("h2")).toHaveLength(15);
    const links = Array.from(doc.querySelectorAll("[data-assessment-slot-nav] li a"));
    expect(links).toHaveLength(15);
    expect(doc.querySelectorAll("[data-assessment-slot-nav] > ol > li")).toHaveLength(15);
    expect(doc.querySelector("[data-assessment-slot-nav] > strong")?.textContent).toBe("本页导览 15 个章节");
    expect(links.map(a => a.getAttribute("href"))).toEqual(
      Array.from(doc.querySelectorAll("[data-assessment-slot]"), section => "#" + section.id),
    );
    expect(links.every(a => /^.{1,18}$/u.test(a.textContent ?? ""))).toBe(true);
    const first = doc.querySelector("#trio-results")!;
    expect(first.querySelectorAll("ul li strong")).toHaveLength(4);
    expect(first.querySelectorAll("figure svg circle")).toHaveLength(12);
    expect(first.querySelectorAll("aside,details")).toHaveLength(0);
    expect(Array.from(first.querySelectorAll("a"), a => a.getAttribute("href"))).toEqual([
      "#choose-version", "#trio-exploration", "#trio-method", "/zh/reports/samples/archetypes",
    ]);
    const people = [...doc.querySelectorAll("#history [data-flagship-portrait]")];
    expect(people).toHaveLength(8);
    expect(people.map((card) => card.querySelector("small")?.textContent)).toEqual(
      families.flatMap(([family]) => [family, family]),
    );
    for (const card of people) {
      const person = card.getAttribute("data-flagship-portrait");
      expect(card.querySelector("img")).toBeTruthy();
      expect(card.querySelector("a")?.getAttribute("href")).toBe(
        `/zh/tests/explore/global-history-quiz/results/${person}#${person === "xu-xiake" ? "e2" : "e1"}`,
      );
      const roles = card
        .querySelector("header h3")
        ?.textContent?.replace(/^对照视角\s*/, "")
        .split(" vs ");
      expect(new Set(roles).size).toBe(2);
      for (const role of roles ?? []) expect(names).toContain(role);
      expect(card.querySelector("div > p")?.textContent).toMatch(/。$/);
      expect(card.querySelector("li > p")?.textContent).toMatch(/你.*还是.*？$/);
    }
    expect(doc.querySelector("#history")?.textContent).not.toContain("史料中的行动");
    expect(doc.querySelectorAll("#trio-exploration a[href^='/zh/learn/jung-archetypes/']")).toHaveLength(12);
    expect(doc.body.textContent).not.toContain("查看十二原型完整公开样张");
    const basics = doc.querySelector("#what-is-jung")!;
    expect(basics.querySelectorAll("figure")).toHaveLength(2);
    expect(basics.querySelectorAll("h3")).toHaveLength(3);
    expect(basics.querySelectorAll("aside")).toHaveLength(1);
    expect(basics.querySelectorAll("table")).toHaveLength(0);
    const comparison = basics.querySelector("figure:nth-of-type(2)")!;
    expect(comparison.querySelectorAll("article")).toHaveLength(2);
    expect(comparison.textContent).toContain("荣格八维");
    expect(comparison.textContent).toContain("十二原型");
    expect(comparison.querySelector("figcaption")).toBeTruthy();
    const years = Array.from(doc.querySelectorAll("#what-is-jung figure:first-of-type ol li a b"));
    expect(years.map((year) => year.textContent)).toEqual(["1919", "1936", "1986", "1991", "2001", "今天"]);
    const scenes = doc.querySelectorAll("#trio-insight [data-career-group]");
    expect(scenes).toHaveLength(4);
    scenes.forEach((group, index) => {
      const [family, question, ...roles] = families[index];
      expect(group.querySelector("h3")?.textContent).toContain(family);
      expect(group.querySelector("h3")?.textContent).toContain(question);
      expect(Array.from(group.querySelectorAll("li h3"), (title) => title.textContent)).toEqual(roles);
    });
    const calculations = doc.querySelectorAll("#trio-method [data-variant='scoreReadings'] li");
    expect(calculations).toHaveLength(12);
    expect(doc.querySelectorAll("#trio-method ol > li")).toHaveLength(3);
    expect(doc.querySelectorAll("#trio-method tbody tr")).toHaveLength(5);
    calculations.forEach((card, index) => {
      const values = card
        .querySelector("p")
        ?.textContent?.match(/示例合计 (\d) \+ (\d) \+ (\d) \+ (\d) = (\d+)/);
      expect(values).toBeTruthy();
      const answers = values!.slice(1, 5).map(Number);
      expect(answers.every((n) => n >= 1 && n <= 5)).toBe(true);
      const total = answers.reduce((a, b) => a + b);
      expect(total).toBe(Number(values![5]));
      expect(card.querySelector("h3 b")?.textContent).toBe((total - 4) * 6.25 + " 分");
      expect(card.querySelector("h3")?.textContent).toBe(
        doc.querySelectorAll("#profiles [data-variant] li h3")[index].textContent,
      );
    });
    expect(doc.querySelectorAll("#trio-method figure svg circle")).toHaveLength(17);
    expect(doc.querySelectorAll("#jung-application table")).toHaveLength(4);
    expect(doc.querySelectorAll("#jung-application details[data-scenario-table]")).toHaveLength(3);
    expect(
      Array.from(doc.querySelectorAll("#jung-application [data-application-role]"), (card) =>
        card.getAttribute("data-application-role"),
      ).sort(),
    ).toEqual([...names].sort());
    expect(doc.querySelectorAll("#jung-application table")[3].querySelectorAll("tbody tr")).toHaveLength(7);
    expect(doc.querySelectorAll("#jung-application figure ol li")).toHaveLength(3);
    expect(doc.querySelectorAll("#choose-version ol li")).toHaveLength(3);
    const examples = doc.querySelectorAll("#choose-version details [data-example-role]");
    expect(Array.from(examples, (card) => card.getAttribute("data-example-role"))).toEqual([...names]);
    expect(doc.querySelectorAll("#jung-evidence details li")).toHaveLength(7);
    expect(doc.querySelectorAll("#trio-insight figure article")).toHaveLength(4);
    expect(doc.querySelectorAll("#trio-exploration dl")).toHaveLength(12);
    expect(doc.querySelectorAll("#profiles figure li")).toHaveLength(36);
    const readings = Array.from(doc.querySelectorAll("#profiles [data-variant] li"));
    const scores = Object.values(sample.scores_pct);
    expect(
      readings.map((card) => [
        card.querySelector("h3")?.lastChild?.textContent,
        card.querySelector("h3 > b")?.textContent,
      ]),
    ).toEqual(
      names
        .map((name, index) => ({ name, score: scores[index] }))
        .sort((a, b) => b.score - a.score)
        .map(({ name, score }) => [name, score + " 分"]),
    );
    expect(Array.from(doc.querySelectorAll("#why-choose dl > div > dt"), el=>el.textContent)).toEqual(["内部一致性","重测信度","构念效度"]);
    expect(doc.querySelectorAll("#why-choose figure")).toHaveLength(2);
    expect(doc.querySelectorAll("#why-choose figure button[aria-pressed]")).toHaveLength(3);
    const step = doc.querySelector("#why-choose figure")!;
    expect(step.querySelector('[data-point="from"]')?.textContent).toBe("75");
    expect(step.querySelector('[data-point="to"]')?.textContent).toBe("81.25");
    expect(step.querySelectorAll("i")).toHaveLength(5);
    expect(step.querySelector("figcaption")?.textContent).toContain("测量误差");
    expect(
      doc.querySelector("#jung-evidence article a[href='https://ir.unisa.ac.za/handle/10500/12047']"),
    ).toBeTruthy();
    expect(doc.querySelector("#jung-evidence article a[href*='PMAI_Manual_2021-1.pdf']")).toBeTruthy();
    expect(doc.querySelectorAll("#jung-evidence article > strong")).toHaveLength(2);
    expect(
      Array.from(doc.querySelectorAll("#jung-evidence article ol li > span"), (item) => item.textContent),
    ).toEqual(["4 分钟", "6 分钟", "8 分钟", "2 分钟"]);
    expect(doc.querySelectorAll("#jung-evidence figure, [data-check-role], [data-observation]")).toHaveLength(
      0,
    );
    const retestCards = Array.from(doc.querySelectorAll("#contexts [data-role-readings] button"));
    expect(retestCards.filter(el=>el.getAttribute("aria-pressed")==="true")).toHaveLength(1);
    expect(retestCards.map((card) => card.lastChild?.textContent).sort()).toEqual([...names].sort());
    const pairs = retestCards.map((card) => card.querySelector("b")!.textContent!.split(" → ").map(Number));
    expect(
      pairs.every(
        (pair) => pair.length === 2 && pair.every((n) => n >= 0 && n <= 100 && Number.isInteger(n / 6.25)),
      ),
    ).toBe(true);
    expect(pairs.slice(0, 3)).toEqual([
      [75, 68.75],
      [62.5, 75],
      [68.75, 68.75],
    ]);
    expect(doc.querySelectorAll("#contexts figure svg line")).toHaveLength(3);
    expect(doc.querySelector("#contexts figcaption")?.textContent).toContain("教学示意（非真实复测记录）");
    expect(doc.querySelector("#history")?.innerHTML).not.toMatch(
      /li-shizhen|du-fu|sima-qian|li-bai|charles-darwin|shen-kuo|ban-zhao|benjamin-franklin/,
    );
    expect(doc.querySelectorAll("#faq details[open]")).toHaveLength(2);
    expect(doc.querySelectorAll("#faq details")).toHaveLength(8);
    expect(doc.querySelectorAll('a[href="' + take + '"]').length).toBeGreaterThanOrEqual(3);
  });
  it("binds the public vector and only shows attainable scores", () => {
    expect(names).toHaveLength(12);
    expect(jung.examples[0].scores).toEqual(Object.values(sample.scores_pct));
    for (const item of jung.examples)
      for (const v of item.scores) expect(v >= 0 && v <= 100 && v % 6.25 === 0).toBe(true);
  });
  it("only transfers one fresh matching choice without replacing progress", () => {
    const questions = Array.from({ length: 48 }, () => ({
      id: first.question_id,
      title: first.text,
      options: first.options.map((o) => ({ id: o.code, text: o.text })),
    }));
    stageJungAnswer("anonymous", "3");
    expect(consumeJungAnswer("anonymous", questions, false)).toBe("3");
    expect(consumeJungAnswer("anonymous", questions, false)).toBeUndefined();
    stageJungAnswer("anonymous", "4");
    expect(consumeJungAnswer("anonymous", questions, true)).toBeUndefined();
    stageJungAnswer("anonymous", "1");
    expect(consumeJungAnswer("someone-else", questions, false)).toBeUndefined();
    stageJungAnswer("anonymous", "1");
    expect(consumeJungAnswer("anonymous", questions.slice(1), false)).toBeUndefined();
  });
});

describe("Jung flagship locale parity", () => {
  const render = (locale: keyof typeof archetypeContent) =>
    new DOMParser().parseFromString(
      renderToStaticMarkup(<ArchetypeFlagshipLanding locale={locale} />),
      "text/html",
    );
  const reference = render("zh-TW");
  const structure = (d: Document) =>
    Array.from(d.body.querySelectorAll("*"), (e) => [e.tagName, e.id, e.hasAttribute("open")]);
  const links = (d: Document) =>
    Array.from(d.querySelectorAll("a"), (e) =>
      e.getAttribute("href")?.replace(/^\/(zh-TW|zh|en)(?=\/|$)/, "/locale"),
    );
  function shape(value: unknown): unknown {
    if (Array.isArray(value)) return value.map(shape);
    if (value && typeof value === "object")
      return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]));
    return typeof value === "string" ? "string" : value;
  }
  it.each(["zh", "zh-TW", "en"] as const)("keeps all fields, links, scores and controls in %s", (locale) => {
    const asset = archetypeContent[locale],
      doc = render(locale);
    const retest = Object.fromEntries(Object.entries(asset.retest).map(([role, row]) => {
      const index = (asset.names as readonly string[]).indexOf(role);
      expect(index).toBeGreaterThanOrEqual(0);
      return [names[index], row];
    }));
    expect(shape({ ...asset, retest })).toEqual(shape(archetypeContent.zh));
    if (locale !== "zh") {
      const nav = Array.from(doc.querySelectorAll("[data-assessment-slot-nav] a"),a=>a.getAttribute("href"));
      expect(new Set(nav).size).toBe(15);
      expect(nav).toEqual(Array.from(doc.querySelectorAll("[data-assessment-slot]"),s=>"#"+s.id));
      expect(doc.querySelector("header:has(h1) a[href$='/jung-cognitive-functions-test']")).toBeNull();
      expect(doc.querySelector("#reading-choice a[href$='/jung-cognitive-functions-test']")).not.toBeNull();
      expect(doc.querySelectorAll("#what-is-jung figure article dl dd")).toHaveLength(4);
      expect(doc.querySelector("#what-is-jung a[href='#profiles']")?.parentElement?.textContent).toContain("87.5");
      const groups = doc.querySelector("#trio-insight")!;
      expect(groups.querySelectorAll("table tbody tr")).toHaveLength(8);
      expect(groups.querySelectorAll("[data-career-group] li h3")).toHaveLength(12);
      expect(groups.querySelectorAll("#trio-explorer-panel")).toHaveLength(1);
      for (const score of ["87.5", "75", "18.75"]) expect(groups.textContent).toContain(score);
      expect(structure(doc)).toEqual(structure(reference));
      expect(links(doc)).toEqual(links(reference));
    } else {
      for (const {id} of jung.chapters) {
        expect(doc.querySelectorAll("#" + id)).toHaveLength(1);
        if (["trio-results", "faq"].includes(id)) continue;
        const section = doc.getElementById(id)!;
        const original = reference.getElementById(id)!;
        const expectedLinks = Array.from(original.querySelectorAll("a"), a => a.getAttribute("href")?.replace(/^\/zh-TW\//, "/"));
        if(id==="profiles"){expect(expectedLinks).toEqual(["#trio-method","/reports/samples/archetypes"]);expect(section.querySelectorAll("figure ol li")).toHaveLength(36);expect(section.querySelectorAll("button[aria-pressed]")).toHaveLength(3);}
        if (id === "why-choose") {
          expect(expectedLinks).toEqual([
            "/reports/samples/archetypes", "#trio-method", "#profiles",
            "https://assets.website-files.com/5fc7fbb375805cc285353295/65d8ffa286160b97014347f7_PMAI_Manual_2021-1.pdf#page=22",
            "https://www.testingstandards.net/open-access-files.html", "#contexts", "/tests/jung-archetypes/take",
          ]);
          expect(original.querySelectorAll("figure")).toHaveLength(2);
          expect(original.querySelectorAll("figure button[aria-pressed]")).toHaveLength(3);
          expect(original.querySelectorAll("dl dt")).toHaveLength(3);
        }
        if (id === "trio-insight") {
          expect(expectedLinks).toEqual([archetypeContent.zh.sources[2].href, "#jung-evidence", "#trio-exploration", "/reports/samples/archetypes", "#profiles", "#trio-method"]);
          expect(section.querySelectorAll("table tbody tr")).toHaveLength(8);
          expect(section.textContent).toContain("18.75 分");
        }
        if (id === "jung-application") {
          expect(expectedLinks).toEqual([
            "#profiles", "#trio-method", "/tests/enneagram-personality-test-nine-types",
            "/tests/big-five-personality-test-ocean-model", "/tests/mbti-personality-test-16-personality-types",
            "/tests/holland-career-interest-test-riasec", "/tests/career-planning-and-work-style-test",
            "/reports/samples/archetypes", "/tests/holland-career-interest-test-riasec", "/tests/career-planning-and-work-style-test",
          ]);
          expect(original.querySelectorAll("figure button[aria-pressed]")).toHaveLength(6);
          expect(section.querySelectorAll("figure button[aria-pressed]")).toHaveLength(6);
        }
        if (id === "history") {
          expect(expectedLinks).toEqual([
            ...["zhuge-liang", "florence-nightingale", "xu-xiake", "marie-curie", "galileo-galilei", "rosa-parks", "li-qingzhao", "nelson-mandela"]
              .map(person => `/tests/explore/global-history-quiz/results/${person}#${person === "xu-xiake" ? "e2" : "e1"}`),
            "#trio-insight", "#trio-exploration", "#jung-application", "#profiles", "#trio-method", "#contexts",
          ]);
          expect(section.querySelectorAll("nav h4")).toHaveLength(6);
          expect(section.querySelectorAll("[data-flagship-portrait] header h3")).toHaveLength(8);
        }
        if (id === "what-is-jung") {
          expect(expectedLinks.at(-1)).toBe("#profiles");
          expect(section.querySelectorAll("figure article dl dd")).toHaveLength(4);
          expect(section.querySelector('a[href="#profiles"]')?.parentElement?.textContent).toContain("87.5");
        }
        expect(Array.from(section.querySelectorAll("a"), a => a.getAttribute("href")?.replace(/^\/zh\//, "/")))
          .toEqual(expectedLinks);
      }
    }
    expect(doc.querySelectorAll("#faq details")).toHaveLength(8);
    expect(doc.querySelectorAll("#faq details a")).toHaveLength(8);
    expect([...doc.querySelectorAll("#faq details")].map((e) => e.hasAttribute("open"))).toEqual([
      true,
      true,
      false,
      false,
      false,
      false,
      false,
      false,
    ]);
    expect(doc.querySelectorAll("#history a[href$='#e1']")).toHaveLength(7);
    expect(doc.querySelectorAll("#history a[href$='xu-xiake#e2']")).toHaveLength(1);
    expect(doc.querySelectorAll('a[href="' + asset.take + '"]').length).toBeGreaterThanOrEqual(3);
    if (locale === "en") expect(doc.body.textContent).not.toMatch(/\p{Script=Han}/u);
    const q = firstByLocale[locale];
    const items = Array.from({ length: 48 }, () => ({
      id: q.question_id,
      title: q.text,
      options: q.options.map((o) => ({ id: o.code, text: o.text })),
    }));
    stageJungAnswer("user", "2", locale);
    expect(consumeJungAnswer("user", items, false, locale === "en" ? "zh" : "en")).toBeUndefined();
    expect(consumeJungAnswer("user", items, false, locale)).toBe("2");
  });
});
