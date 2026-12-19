"use client";
import { createContext, useContext, type ReactNode } from "react";
import { createPortal } from "react-dom";
export const CompanionTarget = createContext<HTMLDivElement | null>(null);
export function Companion({
  children,
  embedded,
  className,
}: {
  children: ReactNode;
  embedded: boolean;
  className: string;
}) {
  const host = useContext(CompanionTarget);
  if (!embedded) return children;
  return host
    ? createPortal(<div className={className}>{children}</div>, host)
    : null;
}
