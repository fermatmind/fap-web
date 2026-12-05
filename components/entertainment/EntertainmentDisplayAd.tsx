"use client";

import Script from "next/script";
import { useEffect, useRef, useState, type ReactNode } from "react";

const publisher = "ca-pub-4177231401395141";
const scriptSrc = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}`;

export function EntertainmentDisplayAd({ nonce, slot, label }: { nonce: string; slot?: string; label?: string }) {
  const container = useRef<HTMLDivElement>(null);
  const pushed = useRef(false);
  const [requested, setRequested] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!slot || requested) return;
    const node = container.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && node.clientWidth >= 300) setRequested(true);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [slot, requested]);

  useEffect(() => {
    if (!slot || !requested || !ready || pushed.current) return;
    const ads = window as Window & { adsbygoogle?: Record<string, never>[] };
    pushed.current = true;
    try {
      (ads.adsbygoogle ??= []).push({});
    } catch {
      // Retain the reserved dimensions even when the provider rejects a request.
    }
  }, [slot, requested, ready]);

  if (!slot) return <Script src={scriptSrc} strategy="lazyOnload" crossOrigin="anonymous" nonce={nonce} />;

  return (
    <div ref={container} data-entertainment-ad-slot aria-label={label}
      style={{ width: 300, maxWidth: "100%", height: 250, margin: "2rem auto", overflow: "hidden" }}>
      {requested && <>
        <ins className="adsbygoogle" style={{ display: "inline-block", width: 300, height: 250 }}
          data-ad-client={publisher} data-ad-slot={slot} />
        <Script src={scriptSrc} strategy="lazyOnload" crossOrigin="anonymous" nonce={nonce} onReady={() => setReady(true)} />
      </>}
    </div>
  );
}

// Answer and result can share one document. Auto ads must be excluded from
// these URLs in AdSense; only this explicit unit is mounted during the quiz.
export function EntertainmentAnswerAd({ nonce, slot, label, children }: { nonce: string; slot: string; label: string; children: ReactNode }) {
  const content = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<"waiting" | "answer" | "finished">("waiting");

  useEffect(() => {
    const root = content.current;
    if (!root) return;
    const readStage = () => {
      if (root.querySelector('[data-stage="result"]')) {
        setStage("finished");
      } else if (root.querySelector('[data-stage="answer"]')) {
        setStage(current => current === "finished" ? current : "answer");
      }
    };
    const observer = new MutationObserver(readStage);
    observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-stage"] });
    readStage();
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={content} data-entertainment-answer-ad>{children}</div>
      {stage === "answer" && <EntertainmentDisplayAd nonce={nonce} slot={slot} label={label} />}
    </>
  );
}
