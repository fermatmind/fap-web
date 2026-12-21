import Image from "next/image";
import type { Artwork } from "./assetModel";
export function Media({
  art,
  eager = false,
  square = false,
}: {
  art: Artwork;
  eager?: boolean;
  square?: boolean;
}) {
  if (art.type === "image")
    return (
      <>
        <picture className="ent-media">
          {art.mobile && (
            <source media="(max-width:760px)" srcSet={art.mobile} />
          )}
          <Image
            unoptimized
            width={640}
            height={square ? 640 : 360}
            loading={eager ? "eager" : "lazy"}
            src={art.src}
            alt={art.alt}
          />
        </picture>
        {art.caption && <span>{art.caption}</span>}
      </>
    );
  return (
    <div className="ent-bars" role="group" aria-label={art.alt}>
      {art.rows.map(([name, n], i) => (
        <div key={i}>
          <span>{name}</span>
          <b dir="ltr">
            {n}
            {art.unit}
          </b>
          <div aria-hidden="true">
            <i style={{ width: (100 * n) / art.max + "%" }} />
          </div>
        </div>
      ))}
    </div>
  );
}
