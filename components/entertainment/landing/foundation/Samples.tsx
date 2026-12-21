"use client";
import { useState } from "react";
import type { Artwork, ContentPack } from "./assetModel";
import { Media } from "./Artwork";
import { SampleDeck } from "./SampleDeck";
export function ExampleCard({
  illustrated,
  cover,
  sample,
  art,
  lang,
}: {
  illustrated?: boolean;
  cover?: string;
  art?: Artwork;
  lang?: string;
  sample: string[];
}) {
  const [, title, text] = sample;
  return (
    <div
      className="example-art"
      aria-live="polite"
      data-ent-illustrated={illustrated || undefined}
    >
      {art ? (
        <Media art={art} eager={illustrated} />
      ) : cover ? (
        <Media art={{ type: "image", src: cover, alt: title }} />
      ) : null}
      <strong>{title}</strong>
      <p>{text}</p>
      <div>
        <span>
          {lang === "zh"
            ? "费马测试"
            : lang === "zh-TW"
              ? "費馬測試"
              : "FermatMind"}
        </span>
        fermatmind.com
      </div>
    </div>
  );
}
export function Samples({
  samples,
  illustrated,
  cover,
  items,
  caption = "示例",
  method = "了解操作步骤",
  lang = "zh",
}: {
  samples?: string[][];
  illustrated?: boolean;
  cover?: string;
  items?: ContentPack["samples"];
  caption?: string;
  method?: string;
  lang?: string;
}) {
  const [index, select] = useState(0);
  const choices = items?.map((v) => [v.label, v.title, v.text]) ?? samples;
  if (!choices?.length) throw Error("missing samples");
  return (
    <>
      <SampleDeck
        index={index}
        select={select}
        caption={caption}
        labels={choices.map((s) => s[0])}
      >
        <ExampleCard
          illustrated={illustrated}
          lang={lang}
          cover={cover}
          art={items?.[index].art}
          sample={choices[index]}
        />
      </SampleDeck>
      <a className="try" href="#scoring">
        {method} →
      </a>
    </>
  );
}
