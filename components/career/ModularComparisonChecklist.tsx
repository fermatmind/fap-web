"use client";

import { useMemo, useState } from "react";
import type { ModularChecklistOption } from "@/lib/career/modularComparison";
import styles from "./ModularCareerComparison.module.css";

type ModularComparisonChecklistProps = {
  skillsHeading: string;
  conditionsHeading: string;
  skillsOptions: readonly ModularChecklistOption[];
  conditionsOptions: readonly ModularChecklistOption[];
  defaultInterviewQuestions: readonly string[];
  crossTrackNote: string;
  offlinePrintHint: string;
  col1Title: string;
  col1Empty: string;
  col2Title: string;
  col2Empty: string;
  col3Title: string;
};

export function ModularComparisonChecklist({
  skillsHeading,
  conditionsHeading,
  skillsOptions,
  conditionsOptions,
  defaultInterviewQuestions,
  crossTrackNote,
  offlinePrintHint,
  col1Title,
  col1Empty,
  col2Title,
  col2Empty,
  col3Title,
}: ModularComparisonChecklistProps) {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);

  const toggleSelection = (id: string, list: string[], setter: (next: string[]) => void) => {
    setter(list.includes(id) ? list.filter((item) => item !== id) : [...list, id]);
  };

  const checklistReadout = useMemo(() => {
    const skillItems = skillsOptions.filter((opt) => selectedSkills.includes(opt.id));
    const conditionItems = conditionsOptions.filter((opt) => selectedConditions.includes(opt.id));

    const interviewQuestions: string[] = [];
    for (const item of [...skillItems, ...conditionItems]) {
      for (const q of item.interviewQuestions) {
        if (!interviewQuestions.includes(q)) interviewQuestions.push(q);
      }
    }
    if (interviewQuestions.length === 0) {
      interviewQuestions.push(...defaultInterviewQuestions);
    }

    const hasCrossTrack = skillItems.some(
      ({ track }) =>
        track !== undefined &&
        conditionItems.some((option) => option.track !== undefined && option.track !== track),
    );

    return {
      skillItems,
      conditionItems,
      interviewQuestions,
      hasCrossTrack,
    };
  }, [selectedSkills, selectedConditions, skillsOptions, conditionsOptions, defaultInterviewQuestions]);

  return (
    <div className="space-y-4 rounded-2xl border border-[var(--mc-border)] bg-[var(--mc-card)] p-4 sm:p-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <fieldset className={`${styles.printKeep} space-y-3 rounded-xl border border-[var(--mc-border)] bg-[var(--mc-surface)] p-4`}>
          <legend className="px-1 text-xs font-bold text-[var(--mc-text)]">{skillsHeading}</legend>
          {skillsOptions.map((opt) => (
            <label key={opt.id} className="flex cursor-pointer items-start gap-3 text-xs leading-5 sm:text-sm">
              <input
                type="checkbox"
                checked={selectedSkills.includes(opt.id)}
                onChange={() => toggleSelection(opt.id, selectedSkills, setSelectedSkills)}
                data-checklist-skill={opt.id}
                className="mt-1 h-4 w-4 shrink-0 accent-[var(--mc-role-a)]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </fieldset>

        <fieldset className={`${styles.printKeep} space-y-3 rounded-xl border border-[var(--mc-border)] bg-[var(--mc-surface)] p-4`}>
          <legend className="px-1 text-xs font-bold text-[var(--mc-text)]">{conditionsHeading}</legend>
          {conditionsOptions.map((opt) => (
            <label key={opt.id} className="flex cursor-pointer items-start gap-3 text-xs leading-5 sm:text-sm">
              <input
                type="checkbox"
                checked={selectedConditions.includes(opt.id)}
                onChange={() => toggleSelection(opt.id, selectedConditions, setSelectedConditions)}
                data-checklist-condition={opt.id}
                className="mt-1 h-4 w-4 shrink-0 accent-[var(--mc-role-b)]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </fieldset>
      </div>

      {/* 3 Independent Non-Mixed Output Panels */}
      <div
        aria-live="polite"
        data-checklist-output="three-column"
        className={`${styles.printKeep} grid grid-cols-1 gap-3 md:grid-cols-3`}
      >
        <div className="space-y-2 rounded-xl border border-[var(--mc-border)] bg-[var(--mc-surface)] p-4 text-xs">
          <div className="font-bold text-[var(--mc-role-a)]">{col1Title}</div>
          {checklistReadout.skillItems.length === 0 ? (
            <p className="text-[var(--mc-muted)]">{col1Empty}</p>
          ) : (
            <ul className="list-disc space-y-1 pl-4 text-[var(--mc-text)]">
              {checklistReadout.skillItems.map((item) => (
                <li key={item.id}>{item.summary}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-2 rounded-xl border border-[var(--mc-border)] bg-[var(--mc-surface)] p-4 text-xs">
          <div className="font-bold text-[var(--mc-role-b)]">{col2Title}</div>
          {checklistReadout.conditionItems.length === 0 ? (
            <p className="text-[var(--mc-muted)]">{col2Empty}</p>
          ) : (
            <ul className="list-disc space-y-1 pl-4 text-[var(--mc-text)]">
              {checklistReadout.conditionItems.map((item) => (
                <li key={item.id}>{item.summary}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-2 rounded-xl border border-[var(--mc-border)] bg-[var(--mc-surface)] p-4 text-xs">
          <div className="font-bold text-[var(--mc-bridge)]">{col3Title}</div>
          <ul className="list-disc space-y-1 pl-4 text-[var(--mc-muted)]">
            {checklistReadout.interviewQuestions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </div>
      </div>

      {checklistReadout.hasCrossTrack && (
        <div
          data-checklist-cross-track="true"
          className={`${styles.tintWarn} rounded-xl px-4 py-3 text-xs leading-6 text-[var(--mc-text)] sm:text-sm`}
        >
          {crossTrackNote}
        </div>
      )}

      <p className="text-xs text-[var(--mc-muted)]">{offlinePrintHint}</p>
    </div>
  );
}
