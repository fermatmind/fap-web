"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import s from "./gallery.module.css";
type Group = { id: string; name: string; keys: string[] };
export function GallerySelection({
  label,
  groups,
  children,
}: {
  label: string;
  groups: Group[];
  children: ReactNode;
}) {
  const [active, setActive] = useState(groups[0].id);
  const group = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const main = group.current?.closest("main");
    if (!main) return;
    const sync = () => {
      const key = location.hash.slice(1);
      const item = groups.find((x) => x.id === key || x.keys.includes(key));
      if (!item) return;
      setActive(item.id);
      requestAnimationFrame(() => {
        const summary = key === item.id;
        main
          .querySelector(summary ? "#parts" : "#" + CSS.escape(key))
          ?.scrollIntoView({ block: summary ? "start" : "center" });
      });
    };
    function repeat(e: MouseEvent) {
      const a =
        e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (a && a.getAttribute("href") === location.hash) sync();
    }
    sync();
    window.addEventListener("hashchange", sync);
    main.addEventListener("click", repeat);
    return () => {
      window.removeEventListener("hashchange", sync);
      main.removeEventListener("click", repeat);
    };
  }, [groups]);
  useEffect(() => {
    const container = group.current?.parentElement;
    for (const g of groups) {
      const panel = container?.querySelector<HTMLElement>("#view" + g.id);
      if (panel) panel.hidden = g.id !== active;
    }
    group.current?.setAttribute("data-ready", "");
  }, [active, groups]);
  return (
    <>
      <div ref={group} className={s.choose} role="group" aria-label={label}>
        {groups.map(({ id, name }, i) => (
          <button
            key={id}
            id={id}
            type="button"
            data-tone={i}
            aria-pressed={active === id}
            aria-controls={"view" + id}
            onClick={() => {
              setActive(id);
              history.replaceState(history.state, "", "#" + id);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      {children}
    </>
  );
}
