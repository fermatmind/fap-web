"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore, type ReactNode, type SetStateAction } from "react";
import ui from "./result.module.css";

const PresetContext = createContext("");
const eventName = "career94-preview-record-changed";
const fallback = new Map<string, string>();
const empty = "";

function subscribe(notify: () => void) {
  window.addEventListener(eventName, notify);
  return () => window.removeEventListener(eventName, notify);
}

function read(key: string) {
  try { return sessionStorage.getItem(key) ?? empty; }
  catch { return fallback.get(key) ?? empty; }
}

function write(key: string, value: string) {
  try {
    if (value) sessionStorage.setItem(key, value);
    else sessionStorage.removeItem(key);
  } catch {
    if (value) fallback.set(key, value);
    else fallback.delete(key);
  }
  window.dispatchEvent(new Event(eventName));
}

function parse(raw: string): Record<string, unknown> {
  try {
    const value: unknown = JSON.parse(raw);
    if (value && typeof value === "object" && !Array.isArray(value)) return value as Record<string, unknown>;
  } catch { /* A fresh or unavailable session has no prior record. */ }
  return {};
}

export function PreviewSession({ preset, children }: { preset: string; children: ReactNode }) {
  return <PresetContext.Provider value={`career94-preview-final:${preset}`}>{children}</PresetContext.Provider>;
}

export function useSessionField<T>(field: string, initial: T) {
  const key = useContext(PresetContext);
  const snapshot = useCallback(() => read(key), [key]);
  const raw = useSyncExternalStore(subscribe, snapshot, () => empty);
  const record = useMemo(() => parse(raw), [raw]);
  const value = (record[field] ?? initial) as T;
  const set = (action: SetStateAction<T>) => {
    const current = parse(read(key));
    const next = typeof action === "function" ? (action as (prior: T) => T)((current[field] ?? initial) as T) : action;
    write(key, JSON.stringify({ ...current, [field]: next }));
  };
  return [value, set] as const;
}

export function ClearPreviewSession() {
  const key = useContext(PresetContext);
  const snapshot = useCallback(() => read(key), [key]);
  const raw = useSyncExternalStore(subscribe, snapshot, () => empty);
  return <button type="button" className={ui.secondary} disabled={!raw} onClick={() => write(key, empty)}>清空本页本地记录</button>;
}
