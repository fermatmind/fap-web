"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { TrackedEntryCtaLink } from "@/components/analytics/TrackedEntryCtaLink";
import styles from "../holland-flagship.module.css";

export function FlagshipStickyBar({ href, label, name, eventProperties }: {
  href: string; label: string; name: string; eventProperties: Record<string, string>
}) {
  const [top, setTop] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setTop(window.scrollY < 650 ? null : Math.max(0,
      Math.round(document.querySelector("[data-site-header]")?.getBoundingClientRect().bottom ?? 0)));
    const header = document.querySelector("[data-site-header]");
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    if (header) observer?.observe(header);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  if (top === null) return null;
  return <div className={styles.sticky} data-holland-sticky style={{ top }}>
    <div><strong>{name}</strong><TrackedEntryCtaLink className={styles.primary} href={href} prefetch={false}
      eventProperties={eventProperties}>{label}<ArrowRight size={15} aria-hidden /></TrackedEntryCtaLink></div>
  </div>;
}
