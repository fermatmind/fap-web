import { useEffect, useRef, useState } from "react";
import type { PageProps } from "@/lib/sevenSinsLocal/content";
import type { Scores } from "./Radar";
import s from "./local.module.css";
export function SaveCard(props: PageProps & { rows: Scores }) {
  const {
    u,
    copy: { report: r },
  } = props;
  const [url, set] = useState(""),
    [busy, wait] = useState(false),
    [error, fail] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null),
    opener = useRef<HTMLButtonElement>(null);
  const alive = useRef(false),
    pending = useRef(false),
    blob = useRef("");
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      if (blob.current) URL.revokeObjectURL(blob.current);
    };
  }, []);
  const filename = "fermatmind-seven-sins-result-" + props.lang + ".png";
  async function save(open: boolean) {
    if (pending.current) return;
    pending.current = true;
    wait(true);
    fail(false);
    try {
      if (!blob.current) {
        const { poster } = await import("@/lib/sevenSinsLocal/poster");
        const png = await poster(props);
        if (!alive.current) return;
        blob.current = URL.createObjectURL(png);
        set(blob.current);
      }
      if (open) dialog.current?.showModal();
      else {
        const a = document.createElement("a");
        a.href = blob.current;
        a.download = filename;
        a.click();
      }
    } catch {
      if (alive.current) fail(true);
    } finally {
      pending.current = false;
      if (alive.current) wait(false);
    }
  }
  return (
    <>
      <button className={s.start} disabled={busy} onClick={() => save(false)}>
        {error ? u[36] : u[35]} ↓
      </button>{" "}
      <button ref={opener} disabled={busy} onClick={() => save(true)}>
        {r.preview}
      </button>
      <p role="status">{error ? r.failed : r.saveNote}</p>
      <dialog
        className={s.preview}
        ref={dialog}
        aria-label={u[39]}
        onClose={() => opener.current?.focus()}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <button onClick={() => dialog.current?.close()}>{r.close} ×</button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {url && <img alt={u[39]} width={1080} height={1440} src={url} />}
        <p>{r.hold}</p>
        {url && (
          <a download={filename} href={url}>
            {u[35]} ↓
          </a>
        )}
      </dialog>
    </>
  );
}
