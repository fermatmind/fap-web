import { fireEvent, render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ModularCareerComparison } from "@/components/career/ModularCareerComparison";
import { resolveFixedComparisonPair } from "@/lib/career/fixedComparisonPreview";
import {
  buildModularComparisonView,
  pruneModularComparisonSpec,
  resolveModularPluginFlags,
  type ModularComparisonSpec,
} from "@/lib/career/modularComparison";

export function describeRegisteredComparisons(
  specs: readonly ModularComparisonSpec[],
  hasAllModularLocales: boolean,
) {
  describe.each(specs)("registered comparison $locale/$pairId", (spec) => {
    const presets = ["none", "ai", "30day", "all"] as const;

    it.each(presets)("renders the core and available plugins for %s", (preset) => {
      const pair = resolveFixedComparisonPair(spec.pairId);
      expect(pair).toBeDefined();
      const requested = resolveModularPluginFlags(spec.defaultPlugins, preset);
      const expected = {
        ai: (preset === "ai" || preset === "all") && Boolean(spec.aiPlugin),
        thirtyDay: (preset === "30day" || preset === "all") && Boolean(spec.thirtyDayPlugin),
      };
      const pruned = pruneModularComparisonSpec(spec, requested);
      const view = buildModularComparisonView(pruned, requested);
      expect(view.flags).toEqual(expected);
      expect(Object.hasOwn(pruned, "aiPlugin")).toBe(expected.ai);
      expect(Object.hasOwn(pruned, "thirtyDayPlugin")).toBe(expected.thirtyDay);
      const included = (item: { requiresPlugin?: "ai" | "thirtyDay" }) =>
        item.requiresPlugin === undefined || expected[item.requiresPlugin];
      expect(view.faqs).toEqual(spec.faqs.filter(included));
      expect(view.sourceGroups).toEqual(spec.sourceGroups.filter(included));

      const markup = renderToStaticMarkup(
        <ModularCareerComparison spec={pruned} locale={spec.locale} pair={pair!}
          alternateLocales={hasAllModularLocales ? ["zh", "en", "zh-TW"] : []} pluginFlags={requested} />
      );
      const container = document.createElement("template");
      container.innerHTML = markup;
      const main = container.content.querySelector("main")!;
      expect(main.getAttribute("data-fixed-comparison")).toBe(spec.pairId);
      expect(main.querySelector("h1")?.textContent).toBe(spec.title);
      expect(main.querySelectorAll("[data-comparison-languages] a[hreflang]"))
        .toHaveLength(hasAllModularLocales ? 3 : 0);
      expect(main.getAttribute("data-modular-plugins")).toBe(
        `${expected.ai ? "ai" : "no-ai"}_${expected.thirtyDay ? "30day" : "no-30day"}`
      );
      expect(main.querySelector("[data-active-module-summary]")?.textContent).toBe(view.activeModuleSummary);
      if (!expected.ai && !expected.thirtyDay) {
        const expectedCoreSummary =
          spec.locale === "en" ? "5 Core Modules" : spec.locale === "zh-TW" ? "5 核心模組" : "5 核心模块";
        expect(view.activeModuleSummary).toBe(expectedCoreSummary);
      }
      const renderedPlugins = Array.from(main.querySelectorAll("[data-optional-plugin]"))
        .map((element) => element.getAttribute("data-optional-plugin"));
      expect(renderedPlugins).toEqual((["ai", "thirtyDay"] as const).filter((key) => expected[key]));
      expect(Array.from(main.querySelectorAll("[data-source-group]"), (element) =>
        element.getAttribute("data-source-group"))).toEqual(view.sourceGroups.map(({ id }) => id));
      expect(main.querySelectorAll("#sec-faq details")).toHaveLength(view.faqs.length);
      expect(main.querySelector("#sec-trial")?.textContent).toContain(spec.desktopExercise.sampleAnswerA);
      expect(main.querySelector("#sec-trial")?.textContent).toContain(spec.desktopExercise.sampleAnswerB);

      const ids = Array.from(main.querySelectorAll("[id]"), (element) => element.id);
      expect(new Set(ids).size).toBe(ids.length);
      const anchors = Array.from(main.querySelectorAll('nav[data-toc-nav="true"] a'), (element) =>
        element.getAttribute("href"));
      expect(anchors).toEqual(view.sections.map(({ id }) => `#${id}`));
      expect(anchors).toHaveLength(8 + Number(expected.ai) + Number(expected.thirtyDay));
      for (const anchor of anchors) {
        expect(ids).toContain(anchor?.slice(1));
      }

      const toolLinks = Array.from(main.querySelectorAll("#sec-tools a"), (link) =>
        link.getAttribute("href"));
      expect(toolLinks).toContain(`/${spec.locale}/career/compare`);
      expect(toolLinks).toContain(`/${spec.locale}/tests/holland-career-interest-test-riasec`);
      expect(spec.tools.cards.map((card) => card.href)).toContain(
        `/${spec.locale}/tests/holland-career-interest-test-riasec`
      );
      expect(toolLinks).toContain(`/${spec.locale}/tests/career-planning-and-work-style-test`);
      expect(toolLinks.some((href) =>
        href === `/${spec.locale}/career/interest-worksheet` ||
        href === `/${spec.locale}/career/interest-worksheet#my-worksheet`
      )).toBe(true);

      const externalLinks = Array.from(main.querySelectorAll('a[href^="https://"]'));
      expect(externalLinks.length).toBeGreaterThan(0);
      for (const link of externalLinks) {
        const rel = (link.getAttribute("rel") ?? "").split(/\s+/);
        expect(rel).toEqual(expect.arrayContaining(["noopener", "noreferrer"]));
      }
    });

    it("detects a cross-track selection without mixing skills and conditions", () => {
      const pair = resolveFixedComparisonPair(spec.pairId)!;
      const { skillsOptions, conditionsOptions } = spec.checklist;
      const pairedSkill = skillsOptions.find((skill) => skill.track &&
        conditionsOptions.some((condition) => condition.track && condition.track !== skill.track));
      const skill = pairedSkill ?? skillsOptions[0];
      const condition = (pairedSkill && conditionsOptions.find((option) =>
        option.track && option.track !== skill.track)) || conditionsOptions[0];
      const { container } = render(
        <ModularCareerComparison spec={spec} locale={spec.locale} pair={pair} pluginFlags={{ ai: false, thirtyDay: false }} />
      );
      const findInput = (attribute: string, id: string) =>
        Array.from(container.querySelectorAll(`input[${attribute}]`))
          .find((element) => element.getAttribute(attribute) === id)!;
      const crossTrack = '[data-checklist-cross-track="true"]';
      fireEvent.click(findInput("data-checklist-skill", skill.id));
      expect(container.querySelector(crossTrack)).toBeNull();
      const conditionInput = findInput("data-checklist-condition", condition.id);
      fireEvent.click(conditionInput);
      if (pairedSkill) {
        expect(container.querySelector(crossTrack)?.textContent).toBe(spec.checklist.crossTrackNote);
      } else {
        expect(container.querySelector(crossTrack)).toBeNull();
      }
      const output = container.querySelector('[data-checklist-output="three-column"]')!;
      expect(output.children[0].textContent).toContain(skill.summary);
      expect(output.children[1].textContent).toContain(condition.summary);
      fireEvent.click(conditionInput);
      expect(container.querySelector(crossTrack)).toBeNull();
    });

    it("matches topology vertical arrows to step count, wraps long details, and sizes the tools grid cleanly", () => {
      const pair = resolveFixedComparisonPair(spec.pairId)!;
      const { container } = render(
        <ModularCareerComparison spec={spec} locale={spec.locale} pair={pair} pluginFlags={spec.defaultPlugins} />
      );

      expect(container.querySelectorAll('[data-topology-vertical-arrow="left"]')).toHaveLength(
        Math.max(0, spec.topology.leftSteps.length - 1)
      );
      expect(container.querySelectorAll('[data-topology-vertical-arrow="right"]')).toHaveLength(
        Math.max(0, spec.topology.rightSteps.length - 1)
      );

      const hasLongDetail = [...spec.topology.leftSteps, ...spec.topology.rightSteps].some((s) => s.detail.length > 20);
      const tspans = container.querySelectorAll('#sec-topology svg[role="img"] tspan');
      expect(tspans.length).toBeGreaterThanOrEqual(spec.topology.leftSteps.length + spec.topology.rightSteps.length);
      if (hasLongDetail) {
        expect(tspans.length).toBeGreaterThan(
          spec.topology.leftSteps.length + spec.topology.rightSteps.length + 4
        );
      }

      const toolsGrid = container.querySelector("[data-tools-grid]")!;
      if (spec.tools.cards.length === 3) {
        expect(toolsGrid.className).toContain("sm:grid-cols-3");
      } else {
        expect(toolsGrid.className).toContain("sm:grid-cols-2");
      }
    });
  });
}
