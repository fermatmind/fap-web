"use client";

import { personalShareCopy } from "@/lib/questionnaires/personalShareCopy";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cardArtworkPath, cardEntryUrl, cardSceneHtml, isCardSummary, type CardSummary } from "@/lib/questionnaires/unifiedCard/scene.mjs";
import type { ShareMethod } from "@/lib/entertainment/activity";

import { cardDeliveryUrl } from "@/lib/questionnaires/unifiedCard/delivery";
export { unifiedResultEnabled } from "@/lib/questionnaires/unifiedCard/delivery";

const labels = {
  zh: {
    preview: "预览图卡", save: "保存图卡", share: "复制结果与链接", retake: "重新测试", close: "关闭预览",
    busy: "正在生成图卡", slow: "正在准备高清图卡，请稍等。", error: "图卡暂时无法生成，请重试。",
    hold: "微信和豆包可长按图卡保存。", copied: "已复制结果与链接。", section: "你的结果图卡",
  },
  "zh-TW": {
    preview: "預覽圖卡", save: "儲存圖卡", share: "複製結果與連結", retake: "重新測驗", close: "關閉預覽",
    busy: "正在產生圖卡", slow: "正在準備高畫質圖卡，請稍候。", error: "暫時無法產生圖卡，請重試。",
    hold: "可以長按圖卡儲存。", copied: "已複製結果與連結。", section: "你的結果圖卡",
  },
  en: {
    preview: "Preview card", save: "Save card", share: "Copy result and link", retake: "Retake quiz", close: "Close preview",
    busy: "Creating your card", slow: "Your high-resolution card is taking a little longer.", error: "The card could not be created. Try again.",
    hold: "On mobile, touch and hold the image to save it.", copied: "Result and link copied.", section: "Your result card",
  },
};

type CardFile = { url: string; extension: "png" | "jpg" };
type Cache = { controller: AbortController; pending?: Promise<CardFile>; file?: CardFile };

function CardView({ card, onRetake, onShare, caption }: {
  card: CardSummary;
  onRetake?: () => void;
  onShare?: (method: ShareMethod) => void;
  caption?: string;
}) {
  const copy = labels[card.locale];
  const [qr, setQr] = useState<string>();
  const [preview, setPreview] = useState<CardFile>();
  const [notification, setNotification] = useState("");
  const [manual, setManual] = useState("");
  const [busy, setBusy] = useState(false);
  const ref = useRef<Cache>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const lastSave = useRef(0);
  const url = cardEntryUrl(card);

  useEffect(() => {
    const cache = { controller: new AbortController() };
    ref.current = cache;
    void import("qrcode").then(({ default: QR }) => QR.toDataURL(url, { margin: 4, errorCorrectionLevel: "M", width: 220 }))
      .then(data => { if (!cache.controller.signal.aborted) setQr(data); }).catch(() => undefined);
    return () => {
      cache.controller.abort();
      const current = ref.current;
      if (current?.file) URL.revokeObjectURL(current.file.url);
      ref.current = null;
    };
  }, [url]);

  useEffect(() => {
    if (preview && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [preview]);

  function createFile(cache: Cache) {
    if (cache.file) return Promise.resolve(cache.file);
    if (cache.pending) return cache.pending;
    const slow = window.setTimeout(() => setNotification(copy.slow), 5000);
    const cutoff = window.setTimeout(() => cache.controller.abort(), 15000);
    setBusy(true);
    setNotification("");
    cache.pending = fetch(cardDeliveryUrl(window.location.origin), {
      method: "POST",
      credentials: "omit",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(card),
      signal: cache.controller.signal,
    }).then(async response => {
      const type = response.headers.get("Content-Type");
      if (!response.ok || (type !== "image/png" && type !== "image/jpeg")) throw new Error("card unavailable");
      const blob = await response.blob();
      if (ref.current !== cache || cache.controller.signal.aborted) throw new Error("stale card");
      return cache.file = { url: URL.createObjectURL(blob), extension: type === "image/png" ? "png" : "jpg" };
    }).finally(() => {
      window.clearTimeout(slow);
      window.clearTimeout(cutoff);
      cache.pending = undefined;
      if (ref.current === cache) {
        if (cache.controller.signal.aborted) cache.controller = new AbortController();
        setBusy(false);
        setNotification("");
      }
    });
    return cache.pending;
  }

  function recordSave() {
    const now = performance.now();
    if (lastSave.current && now - lastSave.current < 750) return false;
    lastSave.current = now;
    onShare?.("image");
    return true;
  }

  const filename = (file: CardFile) => `fermatmind-${card.quiz}-${card.locale}.${file.extension}`;
  async function open(save: boolean) {
    const cache = ref.current;
    if (!cache) return;
    try {
      const file = await createFile(cache);
      if (ref.current !== cache) return;
      if (!save) return setPreview(file);
      if (!recordSave()) return;
      const anchor = document.createElement("a");
      anchor.href = file.url;
      anchor.download = filename(file);
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
    } catch {
      if (ref.current === cache) setNotification(copy.error);
    }
  }

  async function share() {
    const personal = personalShareCopy(card.quiz, card.locale, card.names, card.body.kind === "spectrum" ? card.body.value : undefined);
    const text = caption ?? (personal ? `${personal.text}\n${personal.url}` : `${card.names.join(" · ")}\n${url}`);
    if (card.quiz === "seven-sins-virtues-test" && typeof navigator.share === "function") {
      try {
        await navigator.share({ text });
        onShare?.("system");
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      onShare?.("copy");
      setNotification(copy.copied);
      setManual("");
    } catch {
      setManual(text);
    }
  }

  return <div className="mx-auto grid max-w-[34rem] gap-4" aria-label={copy.section}>
    <div dangerouslySetInnerHTML={{ __html: cardSceneHtml(card, { artwork: cardArtworkPath(card), qr }) }} />
    <div className="flex flex-wrap gap-2" data-unified-card-actions data-mini-virtues-actions={card.quiz === "seven-sins-virtues-test" || undefined}>
      <button className="min-h-11 rounded-lg bg-violet-800 px-4 text-white" type="button" ref={opener} disabled={busy} onClick={() => void open(false)}>{copy.preview}</button>
      <button className="min-h-11 rounded-lg border px-4" type="button" disabled={busy} onClick={() => void open(true)}>{copy.save}</button>
      <button className="min-h-11 rounded-lg border px-4" type="button" onClick={() => void share()}>{copy.share}</button>
      {onRetake && <button className="min-h-11 rounded-lg border px-4" type="button" onClick={onRetake}>{copy.retake}</button>}
    </div>
    <p role="status">{notification || (busy ? copy.busy : "")}</p>
    {manual && <textarea readOnly value={manual} aria-label={copy.share} onFocus={event => event.currentTarget.select()} />}
    <dialog ref={dialog} className="fixed inset-0 m-auto max-h-[94dvh] w-[min(94vw,34rem)] overflow-auto rounded-xl p-4 backdrop:bg-black/70" onClose={() => { setPreview(undefined); opener.current?.focus(); }}>
      {preview && <div className="grid gap-3">
        <button className="min-h-11 justify-self-end px-3" type="button" onClick={() => dialog.current?.close()}>{copy.close}</button>
        {/* The blob must remain a native image for long-press save in in-app browsers. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={preview.url} alt={copy.section} width={1080} height={1440} />
        <p>{copy.hold}</p>
        <a className="min-h-11 justify-self-start underline" href={preview.url} download={filename(preview)} onClick={event => { if (!recordSave()) event.preventDefault(); }}>{copy.save}</a>
      </div>}
    </dialog>
  </div>;
}

export function UnifiedQuizResult({ card, onRetake, onShare, caption, children }: {
  card: CardSummary;
  onRetake?: () => void;
  onShare?: (method: ShareMethod) => void;
  caption?: string;
  children?: ReactNode;
}) {
  const quiz = card.quiz;
  if (!isCardSummary(card)) throw new Error(`Invalid unified result summary for ${quiz}`);
  return <section data-unified-quiz-result={card.quiz} lang={card.locale} className="grid gap-6">
    <CardView key={JSON.stringify(card)} card={card} onRetake={onRetake} onShare={onShare} caption={caption} />
    {children}
  </section>;
}
