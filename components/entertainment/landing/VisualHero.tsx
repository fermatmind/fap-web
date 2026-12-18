import type { ReactNode } from "react";
import "./visual.css";

/** One opening grid. Native previews keep their own interaction and scoring. */
export function VisualHero({
  lead,
  deck,
  classic = false,
  moduleName,
  art = false,
}: {
  lead: ReactNode;
  deck: ReactNode;
  classic?: boolean;
  moduleName?: string;
  art?: boolean;
}) {
  return (
    <header
      className={classic ? "sky" : undefined}
      data-visual-hero={classic ? "classic" : "collection"}
      data-ent-module={moduleName}
    >
      <div className={classic ? "width intro" : undefined} data-visual-grid="">
        <div
          className={
            classic ? "lead" : art ? "explore-intro-content" : undefined
          }
          data-visual-lead=""
        >
          {lead}
        </div>
        <div
          className={classic ? "deck" : undefined}
          data-visual-deck={art ? "art" : "sample"}
        >
          {deck}
        </div>
      </div>
    </header>
  );
}
