"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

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
    let visible = false;
    const requestWhenVisible = () => {
      if (visible && window.scrollY >= window.innerHeight && node.clientWidth >= 300) setRequested(true);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      requestWhenVisible();
    });
    observer.observe(node);
    window.addEventListener("scroll", requestWhenVisible, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", requestWhenVisible);
    };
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
