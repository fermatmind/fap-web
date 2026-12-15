import type { CognitiveGuide } from "@/content/tests/flagship/schema";
import { validatePortraits } from "@/lib/tests/flagshipValidation";
import { processCopy } from "./process";

export function validateGuide(guide: CognitiveGuide) {
  const { chapters, portraits, examples, faq } = guide;
  validatePortraits(portraits);
  const fields = [
    guide.intro,
    guide.subtitle,
    guide.end,
    guide.endnote,
    ...portraits.map((p) => p.prompt),
    ...Object.keys(processCopy).map(
      (k) => examples[k as keyof typeof processCopy],
    ),
    ...faq.flatMap((q) => [q.question, q.answer]),
    ...chapters.flatMap((c) => [
      c.title,
      c.lead,
      ...c.cards.flatMap((card) => [card.title, card.text]),
    ]),
  ];
  if (fields.some((value) => !value?.trim()))
    throw new Error("Empty cognitive guide field");
  if (
    new Set(Object.values(examples)).size !== 8 ||
    new Set(faq.map((q) => q.question)).size !== 8
  )
    throw new Error("Duplicate cognitive example or FAQ");
  const sizes = [2, 4, 0, 3, 3, 0, 3, 3, 3, 3, 2, 2, 0];
  if (
    chapters.length !== sizes.length ||
    chapters.some(
      (c, i) =>
        c.cards.length !== sizes[i] ||
        c.number !== String(i + 1).padStart(2, "0"),
    )
  )
    throw new Error("Incomplete cognitive chapter");
}
