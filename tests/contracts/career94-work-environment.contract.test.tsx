import { renderToStaticMarkup } from "react-dom/server";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { loadArchetypePreview, loadNeutralEnvironmentPreview, loadPreviewPreset } from "@/app/(localized)/[locale]/career/assessment/preview-v2/previewData";
import registry from "@/content/career94/archetypes-registry.json";
import { environmentReadings, getLocalizedEnvironmentProfile, hasEnvironmentProfile } from "@/content/career94/environmentCopy";
import { EnvironmentChapter } from "@/components/career/result-v2/ReadingChapters";
import { CareerResultPreview } from "@/components/career/result-v2/CareerResultPreview";
import { conditions, contextKeys, contextOptions, styles, type Context } from "@/components/career/result-v2/model";
import { conditionBalance, missingWorkCondition, missingWorkStyle, workConditions, workRhythms, workSchedule } from "@/content/career94/work-environment.zh-CN";

const guidanceKeys = ["friction_trigger", "micro_adjustment", "thrive_env"];
const normalize = (text: string) => text.normalize("NFKC").replace(/[^\p{L}\p{N}]/gu, "");

describe("Career94 chapter 04 work environment", () => {
  it("covers five axes, both ends and flexible guidance, plus all six conditions without reusing sentences", () => {
    expect(Object.keys(workRhythms)).toEqual(styles.map(axis => axis.id));
    expect(Object.keys(workConditions).sort()).toEqual(conditions.map(axis => axis.id).sort());
    expect(Object.keys(conditionBalance).sort()).toEqual(["exploratory", "many", "priorities"]);
    const seen = new Set<string>();
    const check = (text: string, maxSentences = 2) => {
      expect(text).not.toMatch(/转行|转型|毕业|在校|应届|初入职|[。！？]{2}|做一件事做好/u);
      const sentences = text.match(/[^。！？]+[。！？]/gu) ?? [];
      expect(sentences).not.toHaveLength(0);
      expect(sentences.length).toBeLessThanOrEqual(maxSentences);
      expect(sentences.join("")).toBe(text);
      for (const sentence of sentences.map(normalize)) {
        expect(seen.has(sentence), text).toBe(false);
        seen.add(sentence);
      }
    };
    for (const { high, low, neutral } of Object.values(workRhythms)) {
      expect(Object.keys(neutral).sort()).toEqual(["flex_guidance", "slider_note"]);
      expect(Object.keys(neutral.flex_guidance).sort()).toEqual(guidanceKeys);
      check(neutral.slider_note, 1);
      check(neutral.flex_guidance.thrive_env);
      check(neutral.flex_guidance.friction_trigger);
      check(neutral.flex_guidance.micro_adjustment, 1);
      for (const [end, other] of [[low, high], [high, low]] as const) {
        expect(Object.keys(end).sort()).toEqual([...guidanceKeys, "slider_note"].sort());
        check(end.slider_note, 1);
        check(end.thrive_env);
        check(end.friction_trigger);
        check(end.micro_adjustment, 1);
        for (const positive of [other.slider_note, other.thrive_env]) {
          const friction = normalize(end.friction_trigger);
          const phrasing = normalize(positive);
          expect(friction).not.toContain(phrasing);
          const shared = [...phrasing].slice(3).filter((_, index) => friction.includes(phrasing.slice(index, index + 4)));
          expect(shared.length / (phrasing.length - 3)).toBeLessThan(0.5);
        }
      }
    }
    for (const reading of Object.values(workConditions)) {
      expect(Object.keys(reading).sort()).toEqual(["high", "tradeoff"]);
      check(reading.high);
      check(reading.tradeoff);
    }
    Object.values(conditionBalance).forEach(text => check(text));
    check(missingWorkCondition.note, 1);
    check(missingWorkStyle.slider_note, 1);
    for (const text of Object.values(missingWorkStyle.guidance)) check(text, 1);
  });

  it("renders all-neutral rhythm and all-high conditions with three grounded recommendations", async () => {
    const report = await loadNeutralEnvironmentPreview();
    if (report.kind !== "deep") throw new Error("Expected a deep environment sample");
    const { container } = render(<EnvironmentChapter report={report} />);
    expect(container.querySelectorAll('[data-reading-band="neutral"]')).toHaveLength(5);
    expect(container.querySelector("[data-reading-axis]")).toHaveTextContent("倾向居中");
    expect(container.querySelector("[data-environment-profile-scene]")).toBeInTheDocument();
    expect(container.querySelector("[data-team-workflow]")).toBeNull();
    expect(container.querySelectorAll('[data-condition-band="high"]')).toHaveLength(6);
    expect(container.querySelector('[data-condition-balance="many"]')).toHaveTextContent(conditionBalance.many);
    for (const [section, text] of Object.entries({
      thrive: workRhythms.task_switching.neutral.flex_guidance.thrive_env,
      friction: workRhythms.task_switching.neutral.flex_guidance.friction_trigger,
      adjust: workRhythms.task_switching.neutral.flex_guidance.micro_adjustment,
    })) {
      expect(container.querySelectorAll(`[data-environment-guidance="${section}"]`)).toHaveLength(3);
      const scene = container.querySelector('[data-work-scenario="task_switching"]');
      expect(scene?.querySelector(`[data-environment-guidance="${section}"]`)).toHaveTextContent(text);
    }
  });

  it("uses exact thresholds and distinguishes real zero scores from incomplete observations", async () => {
    const report = await loadPreviewPreset(0, true);
    if (report.kind !== "deep") throw new Error("Expected a deep report");
    const style = { coordination: 35, method_discretion: 35.01, task_switching: 64.99, external_contact: 65, physical_activity: null };
    const value = { ...report.answers.value, predictable_hours: 75, learning_support: 74.99, flexible_location: null, stable_income: 0 };
    const { container, rerender } = render(<EnvironmentChapter report={{ ...report, answers: { ...report.answers, style, value } }} />);
    expect([...container.querySelectorAll("[data-reading-band]")].map(el => el.getAttribute("data-reading-band")))
      .toEqual(["low", "neutral", "neutral", "high", "missing"]);
    const missing = container.querySelector('[data-reading-axis="physical_activity"]');
    expect(missing).toHaveTextContent(missingWorkStyle.slider_note);
    expect(missing?.querySelector("[style], [data-environment-style-check]")).toBeNull();
    expect(container.querySelector('[data-reading-condition="predictable_hours"]')).toHaveAttribute("data-condition-band", "high");
    expect(container.querySelector('[data-reading-condition="learning_support"]')).toHaveAttribute("data-condition-band", "tradeoff");
    expect(container.querySelector('[data-reading-condition="stable_income"]')).toHaveTextContent("0 · 待比较");
    expect(container.querySelector('[data-reading-condition="flexible_location"] dd')).toHaveTextContent("未计分");
    expect(container.querySelector('[data-environment-condition-check="flexible_location"]')).toBeNull();
    expect(container.querySelector('[data-condition-balance="priorities"]')).toBeInTheDocument();

    rerender(<EnvironmentChapter report={{ ...report, answers: { ...report.answers,
      style: { coordination: null, method_discretion: null, task_switching: null, external_contact: null, physical_activity: null },
      value: { predictable_hours: 70, learning_support: 70, visible_benefit: 70, stable_income: 70, advancement_path: 70, flexible_location: 70 },
    } }} />);
    expect(container.querySelectorAll('[data-reading-band="missing"]')).toHaveLength(5);
    expect(container.querySelectorAll("[data-reading-axis] [style], [data-environment-style-check]")).toHaveLength(0);
    expect(container.querySelector('[data-condition-balance="exploratory"]')).toBeInTheDocument();
    expect(container.querySelectorAll("[data-environment-guidance]")).toHaveLength(3);
  });

  it("renders supported context choices for regular and complete low-score reports", async () => {
    const report = await loadPreviewPreset(1, true);
    if (report.kind !== "deep") throw new Error("Expected a deep report");
    const { container, rerender } = render(<EnvironmentChapter report={report} />);
    for (const key of contextKeys) {
      for (const option of [...Object.keys(contextOptions[key]), null] as Context[typeof key][]) {
        rerender(<EnvironmentChapter report={{ ...report, answers: { ...report.answers,
          context: { ...report.answers.context, [key]: option },
        } }} />);
        if (key === "night_shifts" || key === "travel") {
          const schedule = workSchedule[key];
          expect(container.querySelector(`[data-context-schedule="${key}"]`))
            .toHaveTextContent(schedule[(option ?? "missing") as keyof typeof schedule]);
        } else {
          const label = (contextOptions[key] as Record<string, string>)[option ?? ""] ?? "未作答 · 尚不确定";
          expect(container.querySelector("[data-reading-context]")).toHaveTextContent(label);
        }
      }
    }
    const lowReport = await loadPreviewPreset(5, true);
    if (lowReport.kind !== "deep") throw new Error("Expected a complete low-score report");
    rerender(<CareerResultPreview preset={lowReport} />);
    expect(container.querySelectorAll("#chapter-4 [data-reading-axis]")).toHaveLength(5);
    expect(container.querySelector("#chapter-4 [data-reading-context]")).toBeInTheDocument();
  });
});

it.each(["zh-TW", "en"] as const)("preserves work-style scores, condition order and schedule gates in %s", async locale => {
  const ids = registry.entries.map(entry => entry.id).filter(id => id !== "protected");
  expect(ids).toHaveLength(74);
  expect(ids.filter(id => hasEnvironmentProfile(locale, id))).toEqual(ids);
  expect(hasEnvironmentProfile(locale, "protected")).toBe(false);
  const scenarios = new Set<string>();
  for (const id of ids) {
    const report = await loadArchetypePreview(id);
    if (report?.kind !== "deep") throw new Error(`Missing deep report ${id}`);
    const chapter = (locale: "zh" | "zh-TW" | "en") =>
      new DOMParser().parseFromString(renderToStaticMarkup(<EnvironmentChapter report={report} locale={locale} />), "text/html");
    const original = chapter("zh");
    const translated = chapter(locale);
    const values = (doc: Document) => [...doc.querySelectorAll("[data-reading-axis], [data-reading-condition], [data-context-schedule]")]
      .map(node => [node.getAttribute("data-reading-axis"), node.getAttribute("data-reading-condition"),
        node.getAttribute("data-reading-band"), node.getAttribute("data-condition-band"),
        node.getAttribute("data-context-schedule"), node.getAttribute("data-unavailable"),
        node.querySelector("small, dd")?.textContent?.trim().match(/^[0-9]+/)?.[0]]);
    expect(values(translated), id).toEqual(values(original));
    const profile = getLocalizedEnvironmentProfile(locale, id);
    expect(translated.querySelector("[data-environment-profile-scene] h4")?.textContent, id).toBe(profile.title);
    expect(translated.querySelector("[data-environment-profile-scene] p")?.textContent, id).toBe(profile.scene);
    for (const [key, value] of Object.entries(profile.styles)) {
      if (translated.querySelector(`[data-reading-axis="${key}"][data-reading-band="missing"]`)) continue;
      expect(translated.querySelector(`[data-environment-style-check="${key}"]`)?.textContent, id).toBe(value);
    }
    for (const [key, value] of Object.entries(profile.conditions)) {
      if (translated.querySelector(`[data-reading-condition="${key}"][data-condition-band="missing"]`)) continue;
      expect(translated.querySelector(`[data-environment-condition-check="${key}"]`)?.textContent, id).toBe(value);
    }
    for (const key of ["night_shifts", "travel"] as const) {
      expect(translated.querySelector(`[data-context-schedule="${key}"]`)?.textContent)
        .toBe(environmentReadings[locale].workSchedule[key][report.answers.context[key] ?? "missing"]);
    }
    if (locale === "en") expect(translated.body.textContent, id).not.toMatch(/\p{Script=Han}/u);
    scenarios.add(profile.scene);
  }
  expect(scenarios.size).toBe(ids.length);
});
