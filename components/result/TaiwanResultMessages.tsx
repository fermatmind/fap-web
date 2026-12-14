"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { loadTraditionalAssessmentText } from "@/lib/tests/traditionalAssessmentDisplay";
import { loadResultMessages, resultMessages } from "@/lib/tests/taiwanResultMessages";

const CopyLoader = createContext(loadTraditionalAssessmentText);

export function useResultCopyLoader() {
  return useContext(CopyLoader);
}

export function TaiwanResultMessages({ data, children }: { data: unknown; children: ReactNode }) {
  const messages = resultMessages(data);
  const load = useMemo(() => messages ? () => loadResultMessages(messages) : loadTraditionalAssessmentText, [messages]);
  return <CopyLoader.Provider value={load}>{children}</CopyLoader.Provider>;
}
