"use client";
import { createContext, useContext, useRef, type ReactNode } from "react";
import { QuestionnaireTakeContext } from "@/components/questionnaires/QuestionnaireTakeContext";
import { useQuestionnaireAutoAdvance } from "@/components/questionnaires/useQuestionnaireAutoAdvance";
// Keep one mounted engine throughout the session, including back, draft and results.
export function NativeSession({ children }: { children: ReactNode }) {
  const region = useRef<HTMLDivElement>(null);
  useQuestionnaireAutoAdvance(region);
  return (
    <QuestionnaireTakeContext.Provider value>
      <Embedded.Provider value>
        <div ref={region} className="native-session">
          {children}
        </div>
      </Embedded.Provider>
    </QuestionnaireTakeContext.Provider>
  );
}

const Embedded = createContext(false);
export function SessionBoundary({
  children,
  full,
}: {
  children: ReactNode;
  full: ReactNode;
}) {
  return useContext(Embedded) ? children : full;
}
