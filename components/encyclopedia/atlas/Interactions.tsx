"use client";
import { useEffect } from "react";
import type { EditionData } from "./Edition";
import { activateScenarios } from "./scenarios";
import { activateFieldbook } from "./fieldbook";
import { activateFunctions } from "./functions";
import { activateInterests } from "./interests";
import { activate } from "./interactive";
export function Interactions({
  locale,
  format,
  stats,
  activity,
  psyche,
  interest,
  quiz,
}: {
  locale: string;
  format: string;
  activity?: EditionData["activity"];
  psyche?: EditionData["psyche"];
  interest?: EditionData["interest"];
  quiz?: EditionData["quiz"];
  stats: EditionData["stats"];
}) {
  useEffect(
    () =>
      psyche
        ? activateFunctions(psyche, locale)
        : interest
          ? activateInterests(interest, locale)
          : activity
            ? activateFieldbook(activity)
            : quiz
              ? activateScenarios(quiz)
              : activate(locale, format, stats),
    [locale, format, stats, quiz, activity, psyche, interest],
  );
  return null;
}
