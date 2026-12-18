"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import type { AtlasRow } from "./product";

type Preview = {
  examples: readonly AtlasRow[];
  label: string;
  question?: ReactNode;
};
const Context = createContext<Preview | null>(null);

// The server passes only authored preview text and the already rendered first question.
export function NativePreview({
  children,
  ...preview
}: Preview & { children: ReactNode }) {
  return <Context.Provider value={preview}>{children}</Context.Provider>;
}
export function NativeQuestion() {
  return useContext(Context)?.question ?? null;
}
export function NativeDeck({ children }: { children: ReactNode }) {
  const preview = useContext(Context);
  const [index, set] = useState(0);
  const row = preview?.examples[index];
  if (!preview || !row) return children;
  return (
    <div data-native-card="">
      <div data-card-art="" aria-hidden="true">
        {children}
      </div>
      <div aria-live="polite">
        <strong>{row.name}</strong>
        <p>{row.detail}</p>
      </div>
      <div role="group" aria-label={preview.label}>
        <span>{preview.label}</span>
        {preview.examples.map((example, i) => (
          <button
            key={example.id}
            type="button"
            aria-label={example.name}
            aria-pressed={index === i}
            onClick={() => set(i)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
