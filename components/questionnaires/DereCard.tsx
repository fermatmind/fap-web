"use client";

import { useEffect, useRef, useState } from "react";
import type { DereResult } from "@/lib/questionnaires/derePoster";
import { archetypeCardUrl } from "@/lib/questionnaires/archetypeResultCard";

const entry = archetypeCardUrl("en", "tsundere-dere-type");
const button = "min-h-11 rounded-xl border px-3 py-2 font-semibold";
export function DereCard({ result, onRetake }: { result: DereResult; onRetake: () => void }) {
  const [full, setFull] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [image, setImage] = useState("");
  const [failed, setFailed] = useState(false);
  const [status, setStatus] = useState("");
  const [manual, setManual] = useState("");
  const sharing = useRef(false);
  const names = result.profileIds.map((id) => id[0].toUpperCase() + id.slice(1)).join(" + ");
  useEffect(() => {
    let live = true,
      url = "";
    import("@/lib/questionnaires/derePoster")
      .then((m) => m.derePoster(result, full, entry))
      .then((blob) => {
        if (live) {
          url = URL.createObjectURL(blob);
          setImage(url);
        }
      })
      .catch(() => {
        if (live) setFailed(true);
      });
    return () => {
      live = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [result, full, attempt]);

  async function share() {
    if (sharing.current) return;
    sharing.current = true;
    setManual("");
    setStatus("");
    const text = "My dere type " + (result.profileIds.length > 1 ? "(tie) " : "") + "— " + names;
    const message = text + "\n" + entry;
    try {
      if (navigator.share) {
        try {
          await navigator.share({ title: "Dere Type Test", text, url: entry });
          return;
        } catch (e) {
          if (e instanceof Error && e.name === "AbortError") return;
        }
      }
      await navigator.clipboard.writeText(message);
      setStatus("Result and quiz link copied.");
    } catch {
      setManual(message);
    } finally {
      sharing.current = false;
    }
  }

  return (
    <section
      data-archetype-honor-group=""
      aria-label="Your PNG card"
      className="grid scroll-mt-20 items-center gap-4 md:grid-cols-2"
    >
      <div className="mx-auto grid aspect-[3/4] w-full max-w-[315px] place-items-center overflow-hidden rounded-xl bg-slate-100">
        {image /* eslint-disable-next-line @next/next/no-img-element */ ? (
          <img
            src={image}
            width={1080}
            height={1440}
            alt={names + (full ? " with all four counts" : " without counts")}
          />
        ) : failed ? (
          <button
            type="button"
            className={button}
            onClick={() => {
              setFailed(false);
              setAttempt((a) => a + 1);
            }}
          >
            Card unavailable. Try again
          </button>
        ) : (
          <span role="status">Preparing your card…</span>
        )}
      </div>
      <div className="grid min-w-0 gap-3">
        <p className="text-xl font-bold">{names}</p>
        <p className="text-sm">Save before leaving or refreshing. Results aren’t stored.</p>
        <fieldset className="grid min-w-0 grid-cols-2 gap-1">
          <legend className="mb-2 font-semibold">Card style</legend>
          {["Simple Card", "Full Breakdown"].map((name, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={full === Boolean(i)}
              className={button + " px-1 text-sm aria-pressed:bg-slate-900 aria-pressed:text-white"}
              onClick={() => {
                if (full !== Boolean(i)) {
                  setImage("");
                  setFailed(false);
                  setFull(!full);
                }
              }}
            >
              {name}
            </button>
          ))}
        </fieldset>
        <p aria-live="polite" className="text-sm">
          {full
            ? "Anyone who sees this image can read your four counts."
            : "This image leaves out your counts."}{" "}
          Generated on this device.
        </p>
        {image ? (
          <>
            <a
              className={button + " bg-emerald-900 text-center !text-white"}
              href={image}
              download="FermatMind-Dere.png"
            >
              Save PNG Card
            </a>
            <a className="min-h-11 py-2 text-center underline" href={image} target="_blank" rel="noopener">
              Open image to save
            </a>
          </>
        ) : (
          <button className={button} type="button" disabled>
            Save PNG Card
          </button>
        )}
        <div className="flex flex-wrap gap-2">
          <button type="button" className={button} onClick={share}>
            Share Result
          </button>
          <button type="button" className={button} onClick={onRetake}>
            Retake
          </button>
        </div>
        <small>Share Result sends or copies type names and the quiz link only.</small>
        <span role="status">{status}</span>
        {manual && (
          <textarea
            aria-label="Copy result and quiz link"
            readOnly
            value={manual}
            onFocus={(e) => e.target.select()}
          />
        )}
      </div>
    </section>
  );
}
