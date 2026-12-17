import { isCookieBannerPath } from "@/lib/consent/bannerPaths";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect, vi } from "vitest";
import { EnneagramFlagshipLanding } from "@/components/tests/flagship/EnneagramFlagshipLanding";
import { EnneagramPublicSample } from "@/components/tests/flagship/EnneagramPublicSample";
import { FlagshipFaqSchema } from "@/components/tests/flagship/FlagshipFaqSection";
import { enneagramZh } from "@/content/tests/flagship/enneagram-personality-test-nine-types/zh";
import {
  consumeFirstAnswer,
  handoffFirstAnswer,
  firstQuestion,
  firstQuestions,
} from "@/lib/enneagram/firstAnswer";
import { DEFAULT_ENNEAGRAM_FORM_CODE as form } from "@/lib/enneagram/forms";
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
const slug = "enneagram-personality-test-nine-types";
const href = "/zh/tests/" + slug + "/take?form=" + form;
const bank = Array.from({ length: 105 }, (_, i) => ({ ...firstQuestion, question_id: String(i + 1) }));
const parse = (html: string) => new DOMParser().parseFromString(html, "text/html");
const landing = (enabled = true) =>
  parse(
    renderToStaticMarkup(
      <>
        <FlagshipFaqSchema id="faq-json" faq={enneagramZh.faq} />
        <EnneagramFlagshipLanding
          primaryCta={{
            label: "免费开始 105 题九型人格测试",
            href: enabled ? href : null,
            unavailableLabel: "暂不可用",
            eventProperties: {},
          }}
        />
      </>,
    ),
  );

describe("Enneagram 105 flagship", () => {
  it("shows the nine-score preview on the Chinese landing with the public consent prompt", () => {
    const doc = landing();
    const hero = doc.querySelector("h1")!.closest("header")!;
    expect(hero.textContent).not.toContain("ENNEAGRAM");
    expect(hero.querySelector(`a[href="${href}"]`)?.textContent).toContain("免费开始 105 题测试");
    const card = hero.querySelector('aside[aria-label="九型动机剖面样张"]')!;
    expect(card.querySelector("button[aria-pressed=true]")?.textContent).toBe("两项咬紧");
    expect(card.querySelector("a")?.getAttribute("href")).toBe("#profiles");
    const bars = card.querySelectorAll("svg g[opacity] path");
    expect(bars).toHaveLength(9);
    const scores = [56.85, 39.93, 39.57, 45.71, 58.30, 39.71, 52.15, 48.15, 54.17];
    bars.forEach((bar, i) => {
      expect(bar.getAttribute("style")).toContain(`scaleX(${(scores[i] - 50) / 50})`);
      expect(bar.nextElementSibling?.getAttribute("style")).toContain(`translateX(${130 * ((scores[i] - 50) / 50)}px)`);
    });
    expect(card.querySelector("header")?.textContent).toContain("1.45 分");
    expect(card.querySelector("svg")?.textContent).toContain("50 中立线");
    expect(isCookieBannerPath("/zh/tests/" + slug)).toBe(true);
    expect(isCookieBannerPath("/zh")).toBe(true);
  });
  it("preserves headings, anchors, FAQ and exactly 28 editorial destinations", () => {
    const doc = landing();
    const heading = doc.querySelector("h1")!;
    expect(heading.textContent).toBe("九型人格免费测试 —测出你的完整九型动机剖面。");
    expect(heading.lastElementChild?.textContent).toBe("九型动机剖面。");
    expect(heading.nextElementSibling?.textContent).toMatch(/50 为中立基线.*0–100.*105 道五点自评.*近分提示/);
    expect(doc.querySelectorAll("h2")).toHaveLength(15);
    const toc = doc.querySelectorAll("[data-assessment-slot-nav] a");
    expect(toc).toHaveLength(15);
    expect([...toc].map(a => a.getAttribute("href"))).toEqual(
      [...doc.querySelectorAll("[data-assessment-slot]")].map(section => "#" + section.id),
    );
    expect([...toc].every(a => /^.{1,18}$/u.test(a.textContent ?? ""))).toBe(true);
    for (const id of "what-it-is choose-version scored-report-example trio-report-view how-it-works trio-results trio-insight trio-insight-heading trio-explorer-panel trio-exploration trio-matrix-heading trio-scenario-heading trio-choice-heading faq trio-faq-heading trio-method trio-method-heading why-choose why-choose-title enneagram-model enneagram-likert-scoring enneagram-science enneagram-application".split(
      " ",
    ))
      expect(doc.querySelectorAll("#" + id), id).toHaveLength(1);
    const faq = [...doc.querySelectorAll("#faq details")];
    expect(faq).toHaveLength(8);
    expect(faq.map((d) => d.hasAttribute("open"))).toEqual([true, true, false, false, false, false, false, false]);
    const json = JSON.parse(doc.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(
      json.mainEntity.map((q: { name: string; acceptedAnswer: { text: string } }) => [
        q.name,
        q.acceptedAnswer.text,
      ]),
    ).toEqual(faq.map((d) => [d.querySelector("summary")?.textContent, d.querySelector("p")?.textContent]));
    const links = [...doc.querySelectorAll("[data-assessment-slot] a")]
      .map((a) => a.getAttribute("href")!)
      .filter((s) => s.startsWith("/") && s !== href);
    expect(new Set(links).size).toBe(28);
    expect(links.every((s) => s.startsWith("/zh/") && !s.includes("?"))).toBe(true);
    expect(links.filter((s) => /#e[12]$/.test(s))).toHaveLength(8);
  });
  it("pairs the six sourced history milestones with scope and a working scoring anchor", () => {
    const doc = landing();
    const chapter = doc.querySelector("#what-it-is")!;
    const timeline = chapter.querySelector("#enneagram-timeline")!;
    const viewport = timeline.querySelector('[role="region"]')!;
    expect(viewport.getAttribute("aria-labelledby")).toBe(timeline.querySelector("figcaption")?.id);
    expect(viewport.querySelector("figcaption")).toBeNull();
    expect([...viewport.querySelectorAll("li strong")].map(el => el.textContent))
      .toEqual(["1970", "1987", "1997", "2004", "2021", "本页"]);
    expect(viewport.querySelectorAll("li a[href]")).toHaveLength(6);
    expect(chapter.querySelectorAll("[data-flagship-scope] article")).toHaveLength(2);
    expect(chapter.querySelector("[data-flagship-history] > p a[href='#trio-method']")?.getAttribute("href")).toBe("#trio-method");
    expect(doc.querySelector("#trio-method h2")).toBeTruthy();
  });
  it("guides readers from scale midpoint through alternative explanations without changing the sample", () => {
    const doc = landing();
    const sample = parse(renderToStaticMarkup(<EnneagramPublicSample />));
    expect(doc.querySelectorAll("[data-assessment-slot-nav] ol > li")).toHaveLength(15);
    expect(doc.querySelector("[data-holland-inline-instruction]")?.textContent).toContain("平时的反应");
    const value = doc.querySelector("#trio-results")!;
    expect(doc.querySelector("[data-assessment-slot-nav] strong")?.textContent).toContain("本页导览");
    expect(value.querySelector("h2")?.textContent).toBe("九型人格测试能告诉你什么？");
    expect(value.querySelectorAll("figure svg")).toHaveLength(1);
    expect(value.querySelectorAll("svg circle")).toHaveLength(9);
    expect(value.querySelector("[data-report-access]")).toBeNull();
    expect(value.querySelectorAll("ul > li > span > strong")).toHaveLength(4);
    expect(value.querySelectorAll("aside,details")).toHaveLength(0);
    expect(value.querySelectorAll("figure circle[data-ink=amber]")).toHaveLength(2);
    expect(value.querySelector("figure strong")?.textContent).toBe("1.45 分");
    expect([...value.querySelectorAll("a")].map(a => a.getAttribute("href"))).toEqual([
      "#choose-version", "#trio-method", "#trio-exploration", "/zh/reports/samples/enneagram",
    ]);
    for (const score of ["39.93", "39.57", "39.71"]) {
      expect(value.querySelector("figure")?.previousElementSibling?.textContent).not.toContain(score);
      expect(doc.querySelector("#profiles aside")?.textContent).toContain(score);
    }
    expect(doc.querySelectorAll('#profiles [data-midpoint="50"]')).toHaveLength(27);
    expect(sample.querySelector("[data-midpoint]")).toBeNull();
    expect([...doc.querySelector("[data-flagship-history]")!.children].map(el => el.tagName))
      .toEqual(["P", "H3", "P", "P", "FIGURE", "H3", "P", "DIV", "H3", "P", "P", "FIGURE", "H3", "FIGURE", "ASIDE", "H3", "P", "P"]);
    const allocation = doc.querySelector("[data-primary-counts]")!;
    expect(allocation.querySelectorAll("div > span")).toHaveLength(9);
    expect(allocation.querySelector("div")?.textContent).toBe("");
    expect([...allocation.querySelectorAll("li strong")].map(el => parseInt(el.textContent!, 10))).toEqual([15,9,10,13,8,17,15,8,10]);
    expect([...doc.querySelectorAll("[data-flagship-history] > div > article strong")].map(el => el.textContent)).toEqual(["8 · 9 · 1","2 · 3 · 4","5 · 6 · 7"]);
    const motives = doc.querySelectorAll("#trio-exploration article");
    expect(motives).toHaveLength(9);
    motives.forEach((card, index) => {
      expect(card.querySelector("a")?.getAttribute("href")).toBe("/zh/personality/enneagram/type-" + (index + 1));
      expect(card.querySelector("a")?.textContent).toBe(enneagramZh.chapters[2].blocks[0].items[index].link.label);
      expect(card.querySelectorAll("p")).toHaveLength(4);
      expect(card.querySelector("p:last-of-type")?.textContent).toMatch(/？$/);
      expect(card.querySelector("small")?.textContent).toContain(enneagramZh.chapters[2].blocks[0].counts[index] + " 题");
    });
    const stories = doc.querySelector("#history ul")!.parentElement!;
    expect([...stories.children].map(el => el.tagName)).toEqual(["P", "P", "UL", "H3", "OL", "P"]);
    expect(stories.querySelectorAll("[data-flagship-portrait]")).toHaveLength(8);
    expect(stories.querySelectorAll("ol li")).toHaveLength(3);
    expect(stories.querySelector('a[href="#trio-method"]')).toBeTruthy();
    expect(doc.querySelectorAll("#history [data-flagship-portrait] p")).toHaveLength(24);
    const model = doc.querySelector("#enneagram-model")!;
    expect(model.textContent).toContain("3–6–9");
    expect(model.querySelectorAll("figure button")).toHaveLength(9);
    expect(model.querySelector("button[aria-pressed=true]")?.textContent).toBe("5");
    expect([...model.querySelectorAll("button[data-wing=true]")].map(node => node.textContent)).toEqual(["4", "6"]);
    expect(model.querySelectorAll("tbody tr")).toHaveLength(3);
    expect(model.querySelector('a[href*="doi.org"]')).toBeNull();
    expect(model.querySelector('a[href="#enneagram-science"]')).toBeTruthy();
    expect(doc.querySelector("#contexts figure")?.textContent).toContain("教学示意（非真实复测记录）");
  });
  it("keeps the displayed arithmetic separate from ranking and documents evidence limits", () => {
    const doc = landing();
    const method = doc.querySelector("#trio-method")!;
    const plot = method.querySelector('[data-flagship-chart="signedWeights"] svg')!;
    expect(plot.textContent).toContain("0.332 → 58.30");
    expect(method.querySelectorAll("ol li a")).toHaveLength(3);
    expect(method.querySelectorAll("tbody tr")).toHaveLength(5);
    expect(method.textContent).toContain("+2 × (−0.35) = −0.70");
    expect(method.textContent).not.toMatch(/0\.401|0\.069|R = 0\.8/);
    for (const [sum, weight] of [[3.65, 11], [4.30, 15.70]]) {
      const r = Number((sum / weight).toFixed(6));
      const row = [...method.querySelectorAll("tbody tr")].find(tr => tr.textContent?.includes(sum.toFixed(2) + " ÷ " + weight.toFixed(2)))!;
      expect(row.textContent).toContain(r.toFixed(6));
      expect(row.querySelector("td")?.textContent).toBe((25 * (r + 2)).toFixed(2));
    }
    for (const delta of [0.15, 0.30])
      expect(doc.querySelector("#why-choose")?.textContent).toContain((25 * delta).toFixed(2));
    const flow = doc.querySelector("#choose-version")!;
    expect(flow.getAttribute("data-tone")).toBe("dark");
    expect(flow.querySelectorAll("ol > li")).toHaveLength(3);
    expect(flow.querySelector("li:first-child")?.textContent).toContain("模拟作答");
    expect(flow.querySelector('li:nth-child(2) a')?.getAttribute("href")).toBe("#trio-method");
    expect(flow.querySelector('li:last-child a')?.getAttribute("href")).toBe("/zh/reports/samples/enneagram");
    expect(doc.querySelector("#choose-version [data-start-note]")?.textContent).toContain("免注册");
    expect(doc.querySelectorAll("#enneagram-science [data-observation]")).toHaveLength(7);
    const citations = [...doc.querySelectorAll<HTMLAnchorElement>("#enneagram-science a")].filter(a => a.textContent?.startsWith("DOI: "));
    expect(citations).toHaveLength(2);
    for (const a of citations) expect(a.href).toBe("https://doi.org/" + a.textContent?.slice(5));
    expect(doc.querySelector("#faq details:nth-of-type(6)")?.textContent).toContain("不能叫 5w1？");
  });
  it("keeps the simplified Chinese examples, evidence and interpretation boundaries visible", () => {
    const doc = landing();
    const sample = parse(renderToStaticMarkup(<EnneagramPublicSample />));
    for (const page of [doc, sample]) {
      // Only the explicit FAQ correction and measurement exclusions may name these concepts.
      const publicText = page.body.textContent ?? "";
      const claims = publicText.replaceAll("不能叫 5w1？", "")
        .replaceAll("本题本不测量本能亚型或健康层级", "")
        .replaceAll("不能用作统计显著性检验", "");
      expect(claims).not.toMatch(
        /raw_margin|flatness|close_call|score_margin|low_quality|diffuse|图中断面|5w1|超过 58|全国常模|概率抽样|显著性|本能亚型|健康层级/i,
      );
    }
    const profiles = doc.querySelectorAll('#profiles [data-flagship-chart="profile"]');
    expect(profiles).toHaveLength(3);
    profiles.forEach((profile, index) => {
      const example = enneagramZh.chapters[4].blocks[0].cases[index];
      expect(profile.querySelector("header span")?.textContent).toBe(example.source);
      const rows = profile.querySelectorAll("dl[aria-label] > div");
      expect(rows).toHaveLength(9);
      rows.forEach((row, i) => {
        expect(row.querySelector("dt")?.textContent).toBe(String(i + 1) + enneagramZh.chapters[0].blocks[0].names[i]);
        expect(Number(row.querySelector("dd strong")?.textContent)).toBe(example.scores[i]);
        expect(Number(row.querySelector("rect[data-ink]")?.getAttribute("width"))).toBeCloseTo(112 * example.scores[i] / 100);
      });
      expect([...profile.querySelectorAll("dl:not([aria-label]) dt")].map(x => x.textContent)).toEqual(["怎么读", "下一步"]);
      expect(profile.querySelector("a")?.getAttribute("href")).toBe(example.link.href);
    });
    const application = doc.querySelector("#enneagram-application")!;
    expect(application.querySelectorAll("figure ul li")).toHaveLength(3);
    const tables = [...application.querySelectorAll("table")];
    expect(tables.map(table => table.querySelectorAll("thead th").length)).toEqual([3, 3, 4]);
    expect(tables.map(table => table.querySelectorAll("tbody tr").length)).toEqual([4, 4, 7]);
    for (const table of tables.slice(0, 2))
      expect(table.querySelectorAll("tbody td")).toHaveLength(8);
    expect(doc.querySelector("#why-choose figcaption")?.textContent).toContain("0.057933");
    expect(doc.querySelectorAll("#enneagram-science [data-career-group=workshop] dt")).toHaveLength(7);
    expect(sample.querySelectorAll("#chapter-1 tbody tr")).toHaveLength(3);
    for (const n of [4, 5, 6]) {
      expect(sample.querySelector("#chapter-" + n + " > article")?.textContent).toMatch(/五号.*一号.*九号.*反例/);
    }
  });
  it("has exactly one shared radar per page, three sets of nine bars and the evidence boundaries", () => {
    const doc = landing(),
      sample = parse(renderToStaticMarkup(<EnneagramPublicSample />));
    expect(doc.querySelector('[data-flagship-chart="profile"] dl')?.textContent).toContain("58.30");
    const chart = '[data-flagship-chart="multi-axis"]';
    for (const page of [doc, sample]) {
      expect(page.querySelectorAll(chart)).toHaveLength(1);
      expect([...page.querySelectorAll(chart + " ol li b")].map((b) => b.textContent)).toEqual(
        "56.85 39.93 39.57 45.71 58.30 39.71 52.15 48.15 54.17".split(" "),
      );
    }
    expect(doc.querySelector("#trio-results " + chart)).toBeTruthy();
    expect(sample.querySelectorAll("h2")).toHaveLength(7);
    expect(sample.querySelectorAll("details")).toHaveLength(18);
    expect(doc.querySelectorAll("#profiles polygon")).toHaveLength(0);
    expect(doc.querySelectorAll("#profiles rect[data-ink]")).toHaveLength(27);
    expect(enneagramZh.chapters[1].blocks[0].counts.reduce((s, n) => s + n, 0)).toBe(105);
    expect(doc.querySelectorAll("#why-choose ul li")).toHaveLength(3);
    expect(doc.querySelectorAll("#enneagram-science [data-flagship-chart=evidenceScope] article")).toHaveLength(2);
    expect(doc.querySelectorAll("#enneagram-science ol li")).toHaveLength(4);
    for (const key of ["relationshipMap", "signedWeights", "rawGapBands"])
      expect(doc.querySelectorAll('[data-flagship-chart="' + key + '"] svg')).toHaveLength(
        1,
      );
    const contexts = doc.querySelector("#contexts")!;
    const [situations] = enneagramZh.chapters[7].blocks;
    expect(contexts.querySelectorAll("article")).toHaveLength(2);
    contexts.querySelectorAll("article").forEach((example,index)=>{
      expect(example.querySelector(":scope > h3")?.textContent).toBe(situations.states[index]);
      expect(example.querySelector(":scope > p")?.textContent).toBe(situations.rows.map(row=>row[index+1]).join(""));
    });
    expect(contexts.querySelectorAll("figure")).toHaveLength(2);
    expect(contexts.querySelectorAll('figure[data-flagship-chart="contextComparison"] dl')).toHaveLength(2);
    expect(contexts.querySelectorAll("figure:last-child dl dt")).toHaveLength(4);
    expect(contexts.querySelector("figure:last-child")?.textContent).toMatch(/58.30.*56.85.*1.45/);
    expect(contexts.querySelector("figcaption")?.textContent).toContain("教学示意");
    expect([...contexts.querySelectorAll("figure dd i")].map(el => el.getAttribute("style")))
      .toEqual([58, 57, 54, 58, 59, 54].map(score => "width:" + score + "%"));
    expect(contexts.querySelectorAll("h3 + p + p + ul li")).toHaveLength(3);
    expect(contexts.querySelector("[data-ink=alert]")).toBeNull();
    expect(landing(false).querySelector('a[href*="/take"],[role=radiogroup]')).toBeNull();
  });
  it.each(["-2", "-1", "0", "1", "2"])("transfers %s once and respects existing progress", (code) => {
    const consume = (draft = false) => consumeFirstAnswer(bank, slug, form, "guest", draft);
    handoffFirstAnswer(code, "guest");
    expect(consume()).toBe(code);
    expect(consume()).toBeUndefined();
    handoffFirstAnswer(code, "guest");
    expect(consume(true)).toBeUndefined();
    expect(consume()).toBeUndefined();
  });
  it("rejects wrong identity, scale, bank and tampered first option", () => {
    for (const read of [
      () => consumeFirstAnswer(bank, slug, form, "other", false),
      () => consumeFirstAnswer(bank, slug, "enneagram_forced_choice_144", "guest", false),
      () => consumeFirstAnswer(bank.slice(1), slug, form, "guest", false),
      () =>
        consumeFirstAnswer(
          [{ ...bank[0], options: [...bank[0].options].reverse() }, ...bank.slice(1)],
          slug,
          form,
          "guest",
          false,
        ),
    ]) {
      handoffFirstAnswer("0", "guest");
      expect(read()).toBeUndefined();
    }
  });
});

describe.each(["en", "zh-TW"] as const)("Enneagram localization %s", (locale) => {
  const target = href.replace("/zh/", "/" + locale + "/");
  it("keeps localized chapters, question, destinations and sample CTA", () => {
    const doc = parse(
      renderToStaticMarkup(
        <EnneagramFlagshipLanding
          locale={locale}
          primaryCta={{
            label: "Start",
            href: target,
            unavailableLabel: "Unavailable",
            eventProperties: {},
          }}
        />,
      ),
    );
    expect(doc.querySelector("h1")?.textContent).toBe(
      locale === "en" ? "Free Enneagram Test —Discover Your Complete 9-Type Motivation Profile." : "免費九型人格測驗 —看見你的完整九型動機輪廓。",
    );
    expect(isCookieBannerPath("/" + locale + "/tests/" + slug)).toBe(true);
    expect(isCookieBannerPath("/" + locale)).toBe(true);
    expect(doc.querySelectorAll("#trio-exploration article a")).toHaveLength(9);
    expect(doc.querySelectorAll("#enneagram-timeline li")).toHaveLength(6);
    {
      expect(Array.from(doc.querySelectorAll("#enneagram-timeline li strong"), node => node.textContent))
        .toEqual(["1970", "1987", "1997", "2004", "2021", locale === "en" ? "Today" : "本頁"]);
      expect(doc.querySelector("#enneagram-timeline li:last-child a")?.getAttribute("href")).toBe("#trio-method");
    }
    expect(doc.querySelectorAll("#history [data-flagship-portrait]")).toHaveLength(8);
    expect(doc.querySelectorAll("#faq details[open]")).toHaveLength(2);
    expect(doc.querySelectorAll("#faq details a")).toHaveLength(8);
    expect(doc.querySelector("#enneagram-faq-4 p")?.textContent).toContain("58.30");
    expect(doc.querySelector("#enneagram-faq-6 p")?.textContent).toContain("5w6");
    expect(doc.querySelector("#enneagram-first")?.textContent).toBe(firstQuestions[locale].text);
    const count = 15;
    expect(doc.querySelectorAll("h2")).toHaveLength(count);
    const ids = [...doc.querySelectorAll<HTMLAnchorElement>("[data-assessment-slot-nav] a")].map(a=>a.hash.slice(1));
    expect(new Set(ids).size).toBe(count);
    expect(ids).toEqual([...doc.querySelectorAll("h2")].map(h=>h.closest("section[id]")?.id));
    expect(doc.querySelectorAll("#faq details")).toHaveLength(8);
    const links = [...doc.querySelectorAll("[data-assessment-slot] a")]
      .map((a) => a.getAttribute("href")!)
      .filter((url) => url.startsWith("/") && !url.includes("/take?"));
    const internal = new Set(links);
    {
      const comparison = doc.querySelector("#reading-choice")!;
      const five = "/" + locale + "/tests/big-five-personality-test-ocean-model";
      expect(comparison.querySelectorAll("article > svg")).toHaveLength(4);
      expect(comparison.querySelectorAll("h3")).toHaveLength(6);
      expect([...comparison.querySelectorAll("a")].map(a => a.getAttribute("href"))).toEqual([
        "#trio-exploration", five,
        "/" + locale + "/articles/enneagram-workplace-friction-core-motivations",
        "/" + locale + "/articles/mbti-vs-enneagram-reading-results",
        "/" + locale + "/articles/how-to-choose-an-enneagram-test", "#choose-version",
      ]);
      expect(internal.delete(five)).toBe(true);
    }
    expect(internal.size).toBe(27);
    expect(links.every((url) => url.startsWith("/" + locale + "/") && !url.includes("?"))).toBe(true);
    const sample = parse(renderToStaticMarkup(<EnneagramPublicSample locale={locale} />));
    expect(sample.querySelectorAll("h2")).toHaveLength(7);
    expect(sample.querySelector("header a")?.getAttribute("href")).toBe(target);
  });
  it("isolates the zero handoff by display language", () => {
    const items = bank.map((item, i) => (i ? item : firstQuestions[locale]));
    handoffFirstAnswer("0", "person", locale);
    expect(consumeFirstAnswer(bank, slug, form, "person", false, "zh")).toBeUndefined();
    expect(consumeFirstAnswer(items, slug, form, "person", false, locale)).toBe("0");
    expect(consumeFirstAnswer(items, slug, form, "person", false, locale)).toBeUndefined();
  });
});
