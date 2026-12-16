"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { bindSeoLanding } from "@/lib/tracking/seoEntry";

export function SeoLandingEntry() {
  const path = usePathname();
  const search = useSearchParams();
  useEffect(bindSeoLanding, [path, search]);
  return null;
}
