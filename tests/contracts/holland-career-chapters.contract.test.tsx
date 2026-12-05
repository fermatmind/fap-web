import { render, screen } from "@testing-library/react";
import { RiasecReadingReport } from "@/components/result/riasec/RiasecReadingReport";
import { assembleRiasecResultViewModel } from "@/lib/riasec/resultAssembler";
import samples from "@/app/(localized)/[locale]/(app)/dev/riasec-reading/backend-samples.json";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ActionChapter, EnvironmentChapter, HistoryChapter, InsightsChapter, RolesChapter, StrategyChapter } from "@/components/career/result-v2/ReadingChapters";
import { readingRoles, RIASEC_DIMENSIONS } from "@/components/career/result-v2/model";
import { buildInterestOnlyCareerReport } from "@/components/career/result-v2/reportData";
import { getLocalizedInterestReadings } from "@/content/career94/localizedInterestReadings";
import { getLocalizedRoleReadingEvidence } from "@/components/career/result-v2/roleReadingEvidence";
import { getReportRoleTitle } from "@/content/career94/localizedRoleCopy";

const results = RIASEC_DIMENSIONS.flatMap(first => RIASEC_DIMENSIONS.filter(second => second !== first).flatMap(second =>
  RIASEC_DIMENSIONS.filter(third => third !== first && third !== second).map(third => `${first}${second}${third}`)));
const locales = ["zh", "zh-TW", "en"] as const;
const scores = (code: string, ranked: readonly number[]) => Object.fromEntries(
  [...code, ...RIASEC_DIMENSIONS.filter(key => !code.includes(key))].map((key, index) => [key, ranked[index]]),
) as Parameters<typeof buildInterestOnlyCareerReport>[1];

describe("Holland interest-only Career94 chapter reuse", () => {
  it.each(locales)("renders every released code with localized roles, history and three AI rounds in %s", locale => {
    expect(new Set(results).size).toBe(120);
    for (const code of results) {
      const report = buildInterestOnlyCareerReport(code, scores(code, [90, 72.5, 57.5, 45, 30, 15]))!;
      expect(report?.id, code).toBe(code);
      expect(Object.values(report.answers.style), code).toEqual(Array(5).fill(null));
      expect(Object.values(report.answers.value), code).toEqual(Array(6).fill(null));
      expect(Object.values(report.answers.context), code).toEqual(Array(8).fill(null));
      expect(Object.keys(getLocalizedInterestReadings(locale, report.archetype.id).contexts), code).toHaveLength(6);
      const { primary } = readingRoles(report.directions);
      expect(primary.length, code).toBeGreaterThanOrEqual(2);
      for (const role of primary) {
        expect(getReportRoleTitle(locale, role), `${code}/${role.slug}`).toBeTruthy();
        const evidence = getLocalizedRoleReadingEvidence(locale, role);
        expect(evidence?.task, `${code}/${role.slug}`).toBeTruthy();
        expect(evidence?.trial, `${code}/${role.slug}`).toBeTruthy();
        expect(evidence?.check, `${code}/${role.slug}`).toBeTruthy();
      }
      const html = renderToStaticMarkup(<>
        <RolesChapter report={report} locale={locale} interestOnly />
        <EnvironmentChapter report={report} locale={locale} interestOnly />
        <StrategyChapter report={report} locale={locale} interestOnly />
        <HistoryChapter report={report} locale={locale} />
        <InsightsChapter report={report} locale={locale} interestOnly />
        <ActionChapter report={report} locale={locale} interestOnly />
      </>);
      for (let chapter = 3; chapter <= 8; chapter++) expect(html, code).toContain(`id="chapter-${chapter}"`);
      expect(html.match(/data-ai-conversation=/g), code).toHaveLength(3);
      expect(html, code).not.toMatch(/career_v1|career_profile_v1|Career94|data-reading-context|data-insight-group="D"|data-reading-band="(high|low|neutral)"/);
    }
  });

  it("keeps fully localized role evidence when absolute scores or close-score patterns vary", () => {
    const variants = [
      [97.5, 92.5, 90, 85, 65, 25],
      [67.5, 65, 62.5, 25, 20, 5],
      [37.5, 35, 32.5, 27.5, 25, 20],
      [92.5, 60, 57.5, 55, 27.5, 25],
      [100, 100, 100, 100, 100, 100],
    ];
    for (const variant of variants) {
      for (const code of results) {
        const report = buildInterestOnlyCareerReport(code, scores(code, variant))!;
        for (const role of readingRoles(report.directions).primary) {
          for (const locale of locales) {
            const evidence = getLocalizedRoleReadingEvidence(locale, role);
            expect(evidence?.task && evidence.trial && evidence.check, `${code}/${variant.join("-")}/${locale}/${role.slug}`).toBeTruthy();
          }
        }
      }
    }
  });

  it("never gives a primary trial role without same-slug evidence in all three languages", () => {
    let state = 1729;
    const randomScore = () => {
      state = (Math.imul(1664525, state) + 1013904223) >>> 0;
      return (state % 41) * 2.5;
    };
    for (let sample = 0; sample < 1800; sample++) {
      const input = scores("RIA", RIASEC_DIMENSIONS.map(randomScore));
      const report = buildInterestOnlyCareerReport("RIA", input)!;
      for (const role of readingRoles(report.directions).primary) {
        for (const locale of locales) {
          const evidence = getLocalizedRoleReadingEvidence(locale, role);
          expect(evidence?.task && evidence.trial && evidence.check, `${sample}/${JSON.stringify(input)}/${locale}/${role.slug}`).toBeTruthy();
        }
      }
    }
  });

  it("keeps the existing low-quality, missing-score and 140-question branches when new content is available", async () => {
    const vm = assembleRiasecResultViewModel({ riasec_public_projection_v2: samples["zh-CN-60"] }, "zh");
    for (const slot of vm.deepContentSlots!.slots) {
      if (slot.slotKey === "dimension_deep_copy") slot.content.atlas_job_check = "核对实际岗位任务";
    }
    const { rerender, container } = render(<RiasecReadingReport viewModel={vm} locale="zh" actions={null} />);
    await screen.findByRole("heading", { name: "职业兴趣剖面" });
    expect(container.querySelectorAll("[data-ai-conversation]")).toHaveLength(3);
    for (const protectedView of [
      { ...vm, trustedResultCard: { ...vm.trustedResultCard!, qualityState: "low_quality" as const } },
      { ...vm, dimensions: vm.dimensions.map((d, index) => index === 0 ? { ...d, scoreAvailable: false } : d) },
      { ...vm, formCode: "riasec_140" },
    ]) {
      rerender(<RiasecReadingReport viewModel={protectedView} locale="zh" actions={null} />);
      expect(container.querySelector("[data-holland-career-chapters]")).toBeNull();
      expect(container.querySelector("[data-holland-chapters-loading]")).toBeNull();
      expect(screen.getByTestId("riasec-six-dimension-map")).toBeInTheDocument();
    }
  });

  it("preserves the measured exact tie and handles flat and incomplete interests", () => {
    const tie = scores("IAC", [75, 67.5, 67.5, 57.5, 50, 45]);
    const report = buildInterestOnlyCareerReport("IAC", tie)!;
    expect(report.interest).toEqual(tie);
    expect(report.id).toBe("IAC");
    const flat = buildInterestOnlyCareerReport("RIA", scores("RIA", [50, 50, 50, 50, 50, 50]));
    expect(flat?.shape.flat).toBe(true);
    expect(buildInterestOnlyCareerReport("IAC", { ...tie, R: null })).toBeNull();
  });
});
