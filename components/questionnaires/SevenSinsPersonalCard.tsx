"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { DisplayLocale as Locale } from "@/lib/i18n/locales";
import type { MiniVirtuesDualResult } from "@/lib/questionnaires/miniVirtues";
import { sevenSinsCardRows, sevenSinsPosterSize } from "@/lib/questionnaires/sevenSinsCard";
import { sevenSinsShareCopy } from "@/lib/questionnaires/sevenSinsShareCopy";
import { recordEntertainmentActivity } from "@/lib/entertainment/activity";
import styles from "./SevenSinsOverview.module.css";

export type SevenSinsPersonalCardProps = { result: MiniVirtuesDualResult; locale: Locale; formCode: string };

/** Generating a card and composing a caption use the completed result locally. */
export function SevenSinsPersonalCard({ result, locale, formCode }: SevenSinsPersonalCardProps) {
  const rows = sevenSinsCardRows(result);
  const copy = sevenSinsShareCopy[locale];
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const objectUrl = useRef("");
  const alive = useRef(false);
  const preparing = useRef(false);
  const nextDownload = useRef(0);
  useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; if (objectUrl.current) URL.revokeObjectURL(objectUrl.current); };
  }, []);
  useEffect(() => {
    if (preview && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [preview]);

  const publicUrl = `https://fermatmind.com/${locale}/tests/explore/seven-sins-virtues-test`;
  const filename = `fermatmind-seven-sins-result-${locale}.png`;
  if (!rows) return null;

  function recordDownload() {
    recordEntertainmentActivity("seven-sins-virtues-test", formCode, locale, "share", "single", "image");
  }

  function allowDownload() {
    const now = performance.now();
    if (now < nextDownload.current) return false;
    nextDownload.current = now + 750;
    return true;
  }

  async function prepareImage(open: boolean) {
    if (preparing.current || !rows || (!open && performance.now() < nextDownload.current)) return;
    preparing.current = true;
    setBusy(true);
    setMessage("");
    try {
      if (!objectUrl.current) {
        const { renderSevenSinsPoster } = await import("@/lib/questionnaires/sevenSinsPoster");
        const blob = await renderSevenSinsPoster(rows, locale, publicUrl);
        if (!alive.current) return;
        objectUrl.current = URL.createObjectURL(blob);
      }
      if (open) setPreview(objectUrl.current);
      else if (allowDownload()) {
        const anchor = document.createElement("a");
        anchor.href = objectUrl.current;
        anchor.download = filename;
        anchor.click();
        recordDownload();
      }
    } catch {
      setMessage(copy.error);
    } finally {
      preparing.current = false;
      if (alive.current) setBusy(false);
    }
  }

  return <section className={styles.shareTools} lang={locale} aria-label={copy.imageAlt}>
    <div className={styles.shareGrid} data-mini-virtues-actions data-seven-sins-download-actions>
      <button type="button" disabled={busy} onClick={() => void prepareImage(false)}>{copy.buttons[0]}</button>
      <button type="button" ref={opener} disabled={busy} onClick={() => void prepareImage(true)}>{copy.buttons[1]}</button>
    </div>
    {message && <p role="status">{message}</p>}
    <dialog ref={dialog} className={styles.cardLightbox} aria-label={copy.imageAlt}
      onClose={() => { setPreview(""); opener.current?.focus(); }}
      onClick={event => { if (event.currentTarget === event.target) dialog.current?.close(); }}>
      {preview && <div className={styles.cardLightboxBody}>
        <button type="button" aria-label={copy.close} onClick={() => dialog.current?.close()}>×</button>
        <Image unoptimized src={preview} width={sevenSinsPosterSize.width} height={sevenSinsPosterSize.height} alt={copy.imageAlt} />
        <p>{copy.hold}</p>
        <small>{copy.fallback}</small>
        <a href={preview} download={filename} onClick={event => {
          if (preparing.current || !allowDownload()) { event.preventDefault(); return; }
          recordDownload();
        }}>{copy.download}</a>
      </div>}
    </dialog>
  </section>;
}
