import { useEffect, useState } from "react";
import type { PageProps } from "@/lib/sevenSinsLocal/content";
import type { Scores } from "./Radar";
import s from "./local.module.css";
export function SaveCard(props: PageProps & { rows: Scores }) {
  const [url, set] = useState(""),
    [busy, wait] = useState(false),
    [error, fail] = useState(false);
  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url);
    },
    [url],
  );
  const filename = "fermatmind-seven-sins-" + props.lang + ".png";
  async function save() {
    wait(true);
    fail(false);
    try {
      const { poster } = await import("@/lib/sevenSinsLocal/poster");
      const href = URL.createObjectURL(await poster(props));
      set(href);
      const link = document.createElement("a");
      link.href = href;
      link.download = filename;
      link.click();
    } catch {
      fail(true);
    } finally {
      wait(false);
    }
  }
  return url ? (
    <div>
      <a className={s.start} href={url} download={filename}>
        {props.u[35]} ↓
      </a>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt={props.u[39]} width={1080} height={1440} src={url} />
    </div>
  ) : (
    <button className={s.start} disabled={busy} onClick={save}>
      {error ? props.u[36] : props.u[35]} ↓
    </button>
  );
}
