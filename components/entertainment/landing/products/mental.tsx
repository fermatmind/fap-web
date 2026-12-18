"use client";
import { useRouter } from "next/navigation";
import {
  continueInline,
  rememberInline,
} from "@/components/questionnaires/mental122/InlineStart";
import { JsonLd } from "@/components/seo/JsonLd";
import { privateSeo, itemList, type AtlasRow } from "../product";
import { useState, useMemo, useEffect } from "react";
import { Master } from "@/components/entertainment/landing/Master";
import { pilots } from "@/components/entertainment/landing/registry";
import { handoff } from "@/components/entertainment/landing/handoff";
import { Mental122 } from "@/components/questionnaires/mental122/Mental122";
import type { PageData } from "./model";
type MentalProps = Pick<
  PageData,
  "lang" | "take" | "version" | "canonical" | "guide"
> & {
  slug: string;
  live?: boolean;
  code?: string;
  kind?: string;
  source?: { formCode: string };
};
// Mount only after a denied storage write. The private route consumes the draft once.
function MemoryResume({ path }: { path: string }) {
  const router = useRouter();
  useEffect(() => {
    router.replace(path + "#continue");
  }, [router, path]);
  return null;
}

export function Page({ data: d }: { data: MentalProps }) {
  const [pendingPath, setPendingPath] = useState("");
  const tracking = useMemo(() => ({ ...d, guide: d.guide ?? null }), [d]);
  const bridge = useMemo(
    () =>
      handoff(
        "quiz",
        d.canonical + d.version,
        (a) =>
          a.length > 0 && a.length <= 3 && a.every((x) => /^[0-4]$/.test(x)),
        60000,
      ),
    [d],
  );
  const [answers, set] = useState<string[] | null>(null);
  const [take, enter] = useState(d.take);
  useEffect(() => {
    const back = () => {
      enter(location.pathname.endsWith("/take"));
      set(null);
    };
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);
  useEffect(() => {
    if (!take || d.take) return;
    const links = Array.from(
      document.head.querySelectorAll('link[rel="canonical"],link[hreflang]'),
    );
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = privateSeo.robots;
    document.head.append(robots);
    links.forEach((l) => l.remove());
    return () => {
      robots.remove();
      document.head.append(...links);
    };
  }, [take, d.take]);
  function resume(path: string, a: string[]) {
    if (d.live) {
      if (!continueInline(path, a)) {
        rememberInline(path, a);
        setPendingPath(path);
      }
      return true;
    }
    bridge.save(a);
    const copy = bridge.consume();
    history.pushState(null, "", path);
    set(copy);
    enter(true);
    return true;
  }
  return (
    <>
      {pendingPath && <MemoryResume path={pendingPath} />}
      <Mental122
        locale={d.lang}
        take={take}
        tracking={tracking}
        renderBands={(rows: AtlasRow[]) => (
          <JsonLd id="ent-result-list" data={itemList(rows)} />
        )}
        initialAnswers={answers}
        resume={resume}
        renderMaster={(
          props: Pick<Parameters<typeof Master>[0], "attributes" | "slots">,
        ) => (
          <Master
            {...props}
            definition={pilots["mental-age"]}
            slug={d.slug}
            lang={d.lang}
          />
        )}
      />
    </>
  );
}
