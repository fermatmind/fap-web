"use client";

import { useState, type ReactNode } from "react";
import type { ModularMatrixRow } from "@/lib/career/modularComparison";
import styles from "./ModularCareerComparison.module.css";

type ModularComparisonMatrixProps = {
  heading: string;
  oneLineConclusion: string;
  matrixSummary: string;
  dimensionHeader: string;
  roleAColumn: string;
  roleBColumn: string;
  rows: readonly ModularMatrixRow[];
  regionAriaLabel: string;
  expandLabel: string;
  collapseLabel: string;
  footerSlot?: ReactNode;
};

export function ModularComparisonMatrix({
  heading,
  oneLineConclusion,
  matrixSummary,
  dimensionHeader,
  roleAColumn,
  roleBColumn,
  rows,
  regionAriaLabel,
  expandLabel,
  collapseLabel,
  footerSlot,
}: ModularComparisonMatrixProps) {
  const [matrixExpanded, setMatrixExpanded] = useState(false);
  const hasExtraMatrixRows = rows.some((row) => !row.defaultVisible);

  return (
    <>
      <div className={`${styles.sectionHead} flex flex-col justify-between gap-3 sm:flex-row sm:items-end`}>
        <div className="space-y-1">
          <h2 className="text-xl font-bold sm:text-2xl">{heading}</h2>
          <p className="text-sm text-[var(--mc-muted)]">
            <strong className="text-[var(--mc-text)]">{oneLineConclusion}</strong>
            {matrixSummary}
          </p>
        </div>
        {hasExtraMatrixRows && (
          <button
            type="button"
            id="toggle-matrix-rows"
            aria-expanded={matrixExpanded}
            aria-controls="core-comparison-matrix-table"
            onClick={() => setMatrixExpanded((prev) => !prev)}
            className={`${styles.noPrint} shrink-0 cursor-pointer rounded-full border border-[var(--mc-border)] bg-[var(--mc-card)] px-4 py-2 text-xs font-semibold text-[var(--mc-role-a)] transition hover:border-[var(--mc-role-a)]`}
          >
            {matrixExpanded ? `${collapseLabel} ▴` : `${expandLabel} ▾`}
          </button>
        )}
      </div>
      <div className="overflow-hidden rounded-2xl border border-[var(--mc-border)] bg-[var(--mc-card)]">
        <div role="region" aria-label={regionAriaLabel} tabIndex={0} className={styles.tableWrap}>
          <table id="core-comparison-matrix-table" className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[var(--mc-border)] bg-[var(--mc-surface)]">
                <th scope="col" className="w-[18%] px-4 py-3 font-semibold">
                  {dimensionHeader}
                </th>
                <th scope="col" className="w-[41%] px-4 py-3 font-semibold text-[var(--mc-role-a)]">
                  {roleAColumn}
                </th>
                <th scope="col" className="w-[41%] px-4 py-3 font-semibold text-[var(--mc-role-b)]">
                  {roleBColumn}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--mc-border)]">
              {rows.map((row) => {
                const isHidden = !row.defaultVisible && !matrixExpanded;
                return (
                  <tr
                    key={row.id}
                    data-matrix-row={row.id}
                    className={isHidden ? styles.extraRowHidden : undefined}
                  >
                    <th scope="row" className="px-4 py-3 align-top font-semibold">
                      {row.dimension}
                    </th>
                    <td className="px-4 py-3 align-top text-[var(--mc-text)]">{row.roleA}</td>
                    <td className="px-4 py-3 align-top text-[var(--mc-text)]">{row.roleB}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {footerSlot}
      </div>
    </>
  );
}
