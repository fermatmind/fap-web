"use client";

import Script from "next/script";
import { useEffect, useRef, useState, type ReactNode } from "react";

const publisher = "ca-pub-4177231401395141";
const scriptSrc = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}`;

export function EntertainmentAutoAds({ nonce }: { nonce: string }) {
  return <Script src={scriptSrc} strategy="afterInteractive" crossOrigin="anonymous" nonce={nonce} />;
}

export function EntertainmentDisplayAd({ slot, label, placement = "answer", pending = false }: {
  slot: string;
  label?: string;
  pending?: boolean;
  placement?: "answer" | "result";
}) {
  const responsive = placement === "result";
  const container = useRef<HTMLElement>(null);
  const pushed = useRef(false);
  const [requested, setRequested] = useState(false);

  useEffect(() => {
    if (pending || requested) return;
    const node = container.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && node.clientWidth >= (responsive ? 250 : 300)) setRequested(true);
    }, { rootMargin: "240px 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, [pending, requested, responsive]);

  useEffect(() => {
    if (!requested || pushed.current) return;
    const ads = window as Window & { adsbygoogle?: Record<string, never>[] };
    pushed.current = true;
    try {
      (ads.adsbygoogle ??= []).push({});
    } catch {
      // Retain the reserved dimensions even when the provider rejects a request.
    }
  }, [requested]);

  return (
    <aside ref={container} data-entertainment-ad-slot={pending ? undefined : placement}
      aria-hidden={pending || undefined} aria-label={pending ? undefined : label}
      className="mx-auto mt-4 mb-8 max-w-full"
      style={responsive ? { width: "min(92%, 720px)", minHeight: 100 } : { width: 300, height: 250 }}>
      {requested && <>
        <ins className="adsbygoogle"
          style={responsive ? { display: "block" } : { display: "inline-block", width: 300, height: 250 }}
          data-ad-client={publisher} data-ad-slot={slot}
          data-ad-format={responsive ? "horizontal" : undefined}
          data-full-width-responsive={responsive ? "true" : undefined} />
      </>}
    </aside>
  );
}

// The result can replace the quiz in the same document. Switch manual units
// once, while leaving Google's Auto ads loader active for both stages.
export function EntertainmentAnswerAd({ slot, resultSlot, label, reserve = false, children }: {
  slot: string;
  reserve?: boolean;
  resultSlot?: string;
  label: string;
  children: ReactNode;
}) {
  const content = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<"waiting" | "answer" | "result" | "finished">("waiting");

  useEffect(() => {
    const root = content.current;
    if (!root) return;
    const readStage = () => {
      const resultVisible = !!root.querySelector('[data-stage="result"]');
      const answerVisible = !!root.querySelector('[data-stage="answer"]');
      setStage(current => {
        if (current === "finished") return current;
        if (resultVisible) return "result";
        if (current === "result") return "finished";
        return answerVisible ? "answer" : current;
      });
    };
    const observer = new MutationObserver(readStage);
    observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-stage"] });
    readStage();
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {(stage === "answer" || (reserve && stage === "waiting")) && (
        <EntertainmentDisplayAd pending={stage === "waiting"} slot={slot} label={label} />
      )}
      {stage === "result" && resultSlot &&
        <EntertainmentDisplayAd key={resultSlot} slot={resultSlot} label={label} placement="result" />}
      <div ref={content} data-entertainment-answer-ad>{children}</div>
    </>
  );
}
