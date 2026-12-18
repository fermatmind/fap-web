"use client";
import { useState } from "react";
import { shareUrl } from "./product";
import type { PageData } from "./products/model";
export function ShareTest({ data }: { data: PageData }) {
  const [message, set] = useState("");
  const url = shareUrl(data.lang, data.slug);
  return (
    <div>
      <button
        type="button"
        data-share-test={url}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            set(data.ui.copied);
          } catch {
            set(url);
          }
        }}
      >
        {data.ui.shareTest}
      </button>
      <span role="status">{message}</span>
    </div>
  );
}
