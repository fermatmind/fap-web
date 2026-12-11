"use client";

import type { ComponentProps } from "react";
import { TrackedEntryCtaLink } from "@/components/analytics/TrackedEntryCtaLink";
import { rememberTraditionalHollandEntry } from "@/lib/riasec/entryAttribution";

export function TraditionalHollandEntryLink({ entryQuery, ...props }: Omit<ComponentProps<typeof TrackedEntryCtaLink>, "onNavigate"> & {
  entryQuery: string;
}) {
  return <TrackedEntryCtaLink {...props} onNavigate={() => rememberTraditionalHollandEntry(entryQuery)} />;
}
