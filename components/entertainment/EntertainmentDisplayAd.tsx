"use client";

import Script from "next/script";
import { useEffect, useRef, useState, type ReactNode } from "react";

const publisher = "ca-pub-4177231401395141";
const scriptSrc = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}`;

export function EntertainmentDisplayAd({ nonce, slot, label, placement = "answer" }: {
  nonce: string;
  slot?: string;
  label?: string;
  placement?: "answer" | "result";
}) {
  const responsive = placement === "result";
  const container = useRef<HTMLElement>(null);
  const pushed = useRef(false);
  const [requested, setRequested] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!slot || requested) return;
    const node = container.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && node.clientWidth >= (responsive ? 250 : 300)) setRequested(true);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [slot, requested, responsive]);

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
    <aside ref={container} data-entertainment-ad-slot={placement} aria-label={label}
      className="mx-auto mt-12 mb-8 max-w-full"
      style={responsive ? { width: "min(92%, 720px)", minHeight: 160 } : { width: 300, height: 250 }}>
      {requested && <>
        <ins className="adsbygoogle"
          style={responsive ? { display: "block" } : { display: "inline-block", width: 300, height: 250 }}
          data-ad-client={publisher} data-ad-slot={slot}
          data-ad-format={responsive ? "auto" : undefined}
          data-full-width-responsive={responsive ? "true" : undefined} />
        <Script src={scriptSrc} strategy="lazyOnload" crossOrigin="anonymous" nonce={nonce} onReady={() => setReady(true)} />
      </>}
    </aside>
  );
}

export function EntertainmentIntroAds({ nonce, label, children }: { nonce: string; label: string; children: ReactNode }) {
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = content.current;
    if (!root) return;
    const markStartLinks = () => {
      for (const link of root.querySelectorAll<HTMLAnchorElement>("a[href]")) {
        if (link.origin === window.location.origin && /^\/(?:en|zh|zh-TW)\/tests\/(?:play|explore)\/[^/]+\/take\/?$/.test(link.pathname)) {
          link.setAttribute("data-google-vignette", "false");
          link.classList.add("google-anno-skip");
        }
      }
    };
    markStartLinks();
    const observer = new MutationObserver(markStartLinks);
    observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ["href"] });
    return () => observer.disconnect();
  }, []);

  return <>
    <div ref={content} data-entertainment-ad-intro>{children}</div>
    <EntertainmentDisplayAd nonce={nonce} label={label} />
  </>;
}

// Answer and result can share one document. Auto ads must be excluded from
// these URLs in AdSense so the explicit units can follow the quiz stage.
export function EntertainmentAnswerAd({ nonce, slot, resultSlot, label, children }: {
  nonce: string;
  slot: string;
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
      <div ref={content} data-entertainment-answer-ad>{children}</div>
      {stage === "answer" && <EntertainmentDisplayAd nonce={nonce} slot={slot} label={label} />}
      {stage === "result" && resultSlot &&
        <EntertainmentDisplayAd key={resultSlot} nonce={nonce} slot={resultSlot} label={label} placement="result" />}
    </>
  );
}
