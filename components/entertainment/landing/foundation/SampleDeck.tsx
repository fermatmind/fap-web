"use client";
import type { ReactNode } from "react";

// Each adapter supplies the drawing. The frame and controls have one owner.
export function SampleDeck({
  labels,
  index,
  select,
  caption,
  masked = false,
  id,
  children,
}: {
  labels: string[];
  index: number;
  select: (i: number) => void;
  caption?: string;
  masked?: boolean;
  id?: string;
  children: ReactNode;
}) {
  if (!children || !labels[index] || labels.some((x) => !x.trim()))
    throw Error("Invalid public samples");
  return (
    <>
      <div className="paper" data-ent-sample-id={id}>
        <span className="glint" aria-hidden="true">
          ✦
        </span>
        <div className="face" key={index + "-" + masked}>
          {children}
        </div>
      </div>
      <div className="switch">
        {caption && <span>{caption}</span>}
        {labels.map((label, i) => (
          <button
            type="button"
            data-ent-sample-choice=""
            key={i}
            disabled={masked}
            aria-pressed={!masked && index === i}
            onClick={() => select(i)}
          >
            {label}
          </button>
        ))}
      </div>
    </>
  );
}
