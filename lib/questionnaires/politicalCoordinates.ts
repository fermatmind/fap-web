import type { Questionnaire } from "./types";

export type PoliticalCoordinateAxis = "economic" | "social";
export type PoliticalCoordinateScore = {
  rated: number;
  total: 18;
  negativeCount: number;
  positiveCount: number;
  difference: number;
};
export type PoliticalCoordinatesResult =
  | {
      status: "unavailable" | "invalid" | "incomplete";
      answered: number;
    }
  | {
      status: "complete";
      answered: 36;
      politicalCoordinates: Record<PoliticalCoordinateAxis, PoliticalCoordinateScore>;
      politicalCoordinateProfileIds: string[];
      nicknameIndex: number;
      scores: number[];
    };

const ends = { economic: ["left", "right"], social: ["communitarian", "liberal"] } as const;
const directionIds = ["left", "right", "communitarian", "liberal"];
const profiles = [
  { id: "left-communitarian", ends: ["left", "communitarian"] },
  { id: "left-liberal", ends: ["left", "liberal"] },
  { id: "right-communitarian", ends: ["right", "communitarian"] },
  { id: "right-liberal", ends: ["right", "liberal"] },
];

// Sign of option A in form order. A content edit must not silently reverse a scale.
const polarity = "+--+++---++--++-++---++--++--+++--+-";
const codes = ["a2", "a1", "neutral", "b1", "b2"];
export function nicknameIndex(x: number, y: number) {
  const a = Math.abs(x),
    b = Math.abs(y),
    m = Math.max(a, b);
  if (!m) return -1;
  const direction =
    b >= 2 * a ? (y > 0 ? 0 : 4) : a >= 2 * b ? (x > 0 ? 2 : 6) : x > 0 ? (y > 0 ? 1 : 3) : y > 0 ? 7 : 5;
  return direction * 4 + (m <= 3 ? 0 : m <= 8 ? 1 : m <= 16 ? 2 : 3);
}
export function isPoliticalCoordinatesConfigurationValid(quiz: Questionnaire): boolean {
  if (
    quiz.kind !== "political-coordinates" ||
    quiz.slug !== "political-coordinates" ||
    quiz.code !== "FM_ORIGINAL_POLICY_COORDINATES" ||
    quiz.version !== "2.0.0" ||
    quiz.source?.formCode !== "fm_original_policy_coordinates_36_v2" ||
    quiz.source?.scoringVersion !== "2.0.0" ||
    quiz.source?.psychometricValidationCompleted !== false ||
    !quiz.instructions ||
    !Array.isArray(quiz.questions) ||
    quiz.questions.length !== 36 ||
    !Array.isArray(quiz.directions) ||
    quiz.directions.length !== 4 ||
    !Array.isArray(quiz.profiles) ||
    quiz.profiles.length !== 4
  )
    return false;
  if (
    !quiz.directions.every(
      (direction, index) => direction?.id === directionIds[index] && direction.itemCount === 18,
    ) ||
    !quiz.profiles.every(
      (profile, index) =>
        profile?.id === profiles[index].id &&
        Array.isArray(profile.directionIds) &&
        profile.directionIds.length === 2 &&
        profile.directionIds.every((id, position) => id === profiles[index].ends[position]),
    )
  )
    return false;
  return quiz.questions.every((question, index) => {
    const axis: PoliticalCoordinateAxis = index % 2 === 0 ? "economic" : "social";
    return (
      question?.id === `POL_${String(index + 1).padStart(3, "0")}` &&
      !question.reverse &&
      Array.isArray(question.options) &&
      question.options.length === 5 &&
      codes.every((code, k) => {
        const option = question.options[k],
          value = (2 - k) * (polarity[index] === "+" ? 1 : -1);
        return (
          option?.id === code &&
          option.score === value &&
          option.directionId === (value === 0 ? "neutral" : ends[axis][value > 0 ? 1 : 0])
        );
      })
    );
  });
}

export function scorePoliticalCoordinatesQuestionnaire(
  quiz: Questionnaire,
  answers: unknown,
): PoliticalCoordinatesResult {
  if (!isPoliticalCoordinatesConfigurationValid(quiz)) return { status: "unavailable", answered: 0 };
  if (
    !answers ||
    typeof answers !== "object" ||
    Array.isArray(answers) ||
    (Object.getPrototypeOf(answers) !== Object.prototype && Object.getPrototypeOf(answers) !== null)
  ) {
    return { status: "invalid", answered: 0 };
  }
  const scores: number[] = [];
  let answered = 0;
  for (const [id, value] of Object.entries(answers)) {
    const index = quiz.questions.findIndex((q) => q.id === id);
    if (index < 0 || typeof value !== "string") return { status: "invalid", answered };
    const option = quiz.questions[index].options.find((o) => o.id === value);
    if (typeof option?.score !== "number") return { status: "invalid", answered };
    scores[index] = option.score;
    answered++;
  }
  if (answered !== 36) return { status: "incomplete", answered };
  function axis(parity: number): PoliticalCoordinateScore {
    const values = scores.filter((_, i) => i % 2 === parity);
    return {
      rated: 18,
      total: 18,
      negativeCount: values.filter((v) => v < 0).length,
      positiveCount: values.filter((v) => v > 0).length,
      difference: values.reduce((a, b) => a + b, 0),
    };
  }
  const economic = axis(0),
    social = axis(1),
    x = economic.difference,
    y = social.difference;
  const politicalCoordinateProfileIds =
    x && y ? [(x > 0 ? "right" : "left") + "-" + (y > 0 ? "liberal" : "communitarian")] : [];
  return {
    status: "complete",
    answered: 36,
    politicalCoordinates: { economic, social },
    politicalCoordinateProfileIds,
    nicknameIndex: nicknameIndex(x, y),
    scores,
  };
}
