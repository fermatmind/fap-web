import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Gta6Result } from "@/components/questionnaires/Gta6Result";
import { Wave2bHonorCard } from "@/components/questionnaires/Wave2bHonorCard";
import { DISPLAY_LOCALES } from "@/lib/i18n/locales";
import { scoreAlignmentQuestionnaire } from "@/lib/questionnaires/alignment";
import { archetypeResultCopy } from "@/lib/questionnaires/archetypeResultShare";
import bank from "@/lib/questionnaires/data/moral-alignment.json";
import { gta6Profile, gta6TakePath } from "@/lib/questionnaires/gta6CharacterQuiz";
import type { Questionnaire } from "@/lib/questionnaires/types";
import { wave2bCardData } from "@/lib/questionnaires/wave2bResult";

const quiz = bank as Questionnaire;
const poster = vi.hoisted(() => vi.fn<typeof import("@/lib/questionnaires/archetypePoster").renderArchetypePoster>());
vi.mock("@/lib/questionnaires/archetypePoster", () => ({ renderArchetypePoster: poster }));

beforeEach(() => {
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
  poster.mockReset();
  poster.mockResolvedValue(new Blob([], { type: "image/png" }));
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("three-language public poster returns", () => {
  it.each(DISPLAY_LOCALES)("sends a %s GTA 6 scan straight to the public crew take path", async locale => {
    const profile = gta6Profile("lucia-caminos")!;
    render(<Gta6Result locale={locale} profile={profile} onRestart={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: archetypeResultCopy[locale].save }));
    await waitFor(() => expect(poster).toHaveBeenCalledWith(expect.objectContaining({
      locale,
      url: `https://fermatmind.com${gta6TakePath(locale, profile.id)}`,
    })));
  });

  it.each(DISPLAY_LOCALES)("highlights all four boundary profiles on the %s nine-cell card", async locale => {
    const used = { lawful: 0, good: 0 };
    const answers = Object.fromEntries(quiz.questions.map(question => {
      const axis = question.options.some(option => option.directionId === "lawful") ? "lawful" : "good";
      const direction = used[axis]++ < 4 ? axis : axis === "lawful" ? "chaotic" : "evil";
      return [question.id, question.options.find(option => option.directionId === direction)!.id];
    }));
    const result = scoreAlignmentQuestionnaire(quiz, answers);
    if (result.status !== "complete") throw new Error("The full alignment fixture did not score");
    const textLocale = locale === "en" ? "en" : "zh";
    const data = wave2bCardData(quiz, result, locale, text => text[textLocale])!;
    render(<Wave2bHonorCard quiz={quiz} data={data} locale={locale} textLocale={textLocale} translate={text => text} onRetake={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: archetypeResultCopy[locale].save }));
    await waitFor(() => expect(poster).toHaveBeenCalledOnce());
    const input = poster.mock.calls[0][0];
    expect(input.url).toBe(`https://fermatmind.com/${locale}/tests/explore/moral-alignment`);
    expect(input.grid).toHaveLength(9);
    expect(input.grid?.filter(cell => cell.selected).map(cell => cell.label).sort()).toEqual(data.matches.map(match => match.name).sort());
  });
});
