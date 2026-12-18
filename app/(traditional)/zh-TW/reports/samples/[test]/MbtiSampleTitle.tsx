"use client";

import { useEffect } from "react";

export function MbtiSampleTitle({ title }: { title: string }) {
  useEffect(() => {
    // The shared report sets its own title after the Traditional copy loads.
    // Correct only that write, leaving metadata and subsequent navigation alone.
    const element = document.head.querySelector("title");
    if (!element) return;
    const restoreSampleTitle = () => {
      if (window.location.pathname === "/zh-TW/reports/samples/mbti" &&
          element.textContent === "ISFJ-T MBTI 测评结果 | FermatMind") {
        element.textContent = title;
      }
    };
    const observer = new MutationObserver(restoreSampleTitle);
    observer.observe(element, { childList: true, characterData: true, subtree: true });
    restoreSampleTitle();
    return () => observer.disconnect();
  }, [title]);
  return null;
}
