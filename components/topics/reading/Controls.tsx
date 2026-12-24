"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./reading.module.css";
export function Contents({ label, initialLinks, relatedLinks, resources }: { relatedLinks?: {label:string;href:string;sameTab?:boolean}[]; resources?: React.ReactNode; label: string; initialLinks?: { id: string; title: string }[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const [links, setLinks] = useState<{ id: string; title: string }[]>(initialLinks ?? []);
  const [active, setActive] = useState("");
  useEffect(() => {
    const el = ref.current;
    const body = el?.nextElementSibling;
    if (!el || !body) return;
    const headings = Array.from(body.querySelectorAll("h2"));
    const added: Element[] = [];
    const targets = headings.map((h, i) => {
      const parent = h.closest("[id]");
      if (parent && body.contains(parent) && parent.querySelector("h2") === h)
        return parent;
      if (!h.id) {
        h.id = "reading-section-" + (i + 1);
        added.push(h);
      }
      return h;
    });
    const initialize = window.requestAnimationFrame(()=>setLinks(
      headings.map((h, i) => ({
        id: targets[i].id,
        title: h.textContent?.trim() || String(i + 1),
      })),
    ));
    if (!window.matchMedia) return () => {window.cancelAnimationFrame(initialize);added.forEach(h=>h.removeAttribute("id"))};
    const media = window.matchMedia("(min-width: 960px)");
    const sync = () => {
      el.open = media.matches;
    };
    sync();
    media.addEventListener("change", sync);
    let frame = 0;
    const update = () => {
      frame = 0;
      const current =
        targets.filter((h) => h.getBoundingClientRect().top <= 155).pop() ||
        targets[0];
      setActive(current?.id || "");
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(initialize);
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
      media.removeEventListener("change", sync);
      added.forEach((h) => h.removeAttribute("id"));
    };
  }, []);
  return (
    <details ref={ref} className={styles.toc} hidden={!links.length}>
      <summary>{label}</summary>
      <nav aria-label={label}>
        {links.map(({ id, title }, i) => (
          <a
            key={id}
            href={"#" + id}
            aria-current={active === id ? "location" : undefined}
            title={title}
          >
            <small>{String(i + 1).padStart(2, "0")}</small>
            <span>{title}</span>
          </a>
        ))}
      </nav>
      {relatedLinks?.map(({href,label,sameTab}) => (
        <a key={href} href={href} className={styles.rail} target={sameTab ? undefined : "_blank"} rel="noopener">
          {label}<span aria-hidden="true">↗</span>
        </a>
      ))}
      {resources}
    </details>
  );
}
export function Example({
  choices,
}: {
  choices: { label: string; answer: string }[];
}) {
  const [index, select] = useState(0);
  return (
    <div className={styles.example}>
      {choices.map(({ label }, i) => (
        <button
          type="button"
          key={label}
          aria-pressed={index === i}
          onClick={() => select(i)}
        >
          {label}
        </button>
      ))}
      <p aria-live="polite">{choices[index]?.answer}</p>
    </div>
  );
}
