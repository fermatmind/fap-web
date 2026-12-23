"use client";
import Image from "next/image";
import { useState } from "react";
import {
  MBTI_GUIDE_TYPES as types,
  MBTI_GUIDE_GROUPS as groups,
} from "@/lib/personality/mbtiTypeGuide";
import { getMbtiResultPortrait } from "@/lib/mbti/resultPortrait";
import type { DisplayLocale } from "@/lib/i18n/locales";
import gallery from "@/lib/personality/mbtiGalleryCopy.json";
import s from "./MbtiGallery.module.css";
import { TypePairPicker } from "./TypePairPicker";

export function MbtiHubTypeGuide({
  locale,
  mbtiTestHref,
  pairs = [],
  variants = {},
}: {
  locale: DisplayLocale;
  mbtiTestHref: string;
  pairs?: string[][];
  variants?: Record<string, string>;
}) {
  const [query, setQuery] = useState("");
  const text = (zh: string, tw: string, en: string) =>
    locale === "en" ? en : locale === "zh-TW" ? tw : zh;
  const copy = gallery[locale],
    summaries: Record<string, string> = copy.summaries;
  const matches = types.filter((x) =>
    (x.code + " " + x.nickname[locale])
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  const profile = (code: string) =>
    "/" + locale + "/personality/" + code.toLowerCase();
  return (
    <div className={s.gallery}>
      <div id="type-directory" data-testid="personality-type-directory">
        <div className={s.hero}>
          <div>
            <h1>
              <span>MBTI</span>{" "}
              {text("16 型人格图鉴", "16 型人格圖鑑", "16 personality types")}
            </h1>
            <p>{copy.intro}</p>
            <input
              aria-label={text("搜索人格", "搜尋人格", "Search types")}
              type="search"
              placeholder={text(
                "搜 INTJ 或建筑师",
                "搜尋 INTJ 或架構師",
                "Search INTJ or Architect",
              )}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {!matches.length && (
              <p role="status">
                {text("没有匹配的类型", "沒有符合的類型", "No matches")}
              </p>
            )}
            <a href={mbtiTestHref} lang={locale}>
              {text(
                "还不知道自己的类型？免费测一下",
                "還不確定自己的類型？免費做 MBTI 人格測驗",
                "Take the free 16 personality types test",
              )}{" "}
              →
            </a>
          </div>
          <div className={s.duo}>
            {["ENTJ", "INFP", "ESTJ", "ESFP"].map((code, i) => (
              <a
                key={code}
                href={"#" + groups[i].toLowerCase()}
                data-group={groups[i]}
                onClick={() => setQuery("")}
              >
                <b>{code}</b>
                <Image
                  unoptimized
                  priority
                  src={getMbtiResultPortrait(code)!}
                  width={156}
                  height={200}
                  alt=""
                />
              </a>
            ))}
          </div>
        </div>
        <nav className={s.nav}>
          {groups.map((g) => (
            <a
              href={"#" + g.toLowerCase()}
              key={g}
              onClick={() => setQuery("")}
            >
              {g}
            </a>
          ))}
          <a href="#meaning">{text("读法", "讀法", "Letters")}</a>
          <a href="#growth_edges">{text("对比", "對比", "Compare")}</a>
          <a href="#sources_and_method">{text("来源", "來源", "Sources")}</a>
        </nav>
      </div>
      <section
        id="type-quick-guide"
        data-testid="personality-hub-type-quick-guide"
      >
        {groups.map((group, i) => (
          <section
            key={group}
            id={group.toLowerCase()}
            className={s.group}
            data-group={group}
            hidden={!matches.some((x) => x.group === group)}
          >
            <h2>
              <b>{group}</b>
              {copy.groups[i][0]}
            </h2>
            <p>{copy.groups[i][1]}</p>
            <div className={s.rail}>
              {types
                .filter((x) => x.group === group)
                .map((x) => (
                  <article
                    data-testid={"personality-quick-type-" + x.code}
                    key={x.code}
                    hidden={!matches.includes(x)}
                  >
                    <a href={profile(x.code)}>
                      <strong>{x.code}</strong>
                      <span>{x.nickname[locale]}</span>
                      <Image
                        unoptimized
                        src={getMbtiResultPortrait(x.code)!}
                        alt=""
                        width={200}
                        height={230}
                        data-testid="personality-type-image"
                      />
                      <p>{summaries[x.code]}</p>
                    </a>
                    <details>
                      <summary>{copy.more} →</summary>
                      <p>{x.pairNote[locale]}</p>
                      {[
                        x.code + "-A",
                        x.code + "-T",
                        x.code + "-A-VS-" + x.code + "-T",
                      ].map(
                        (k) =>
                          variants[k] && (
                            <a key={k} href={variants[k]}>
                              {k.includes("-VS-")
                                ? k.replace("-VS-", " vs ") +
                                  text(" 的区别", " 的差別", "")
                                : k +
                                  text(
                                    " 是什么意思？",
                                    " 是什麼意思？",
                                    " meaning",
                                  )}
                            </a>
                          ),
                      )}
                      {pairs
                        .filter(([a, b]) => x.code === a || x.code === b)
                        .map(([a, b, href]) => (
                          <a href={href} key={href}>
                            {text(
                              a + " 和 " + b + " 的区别",
                              a + " 與 " + b + " 的差別",
                              a + " vs " + b,
                            )}
                          </a>
                        ))}
                    </details>
                  </article>
                ))}
            </div>
          </section>
        ))}
      </section>
      {pairs.length > 0 && (
        <section id="growth_edges">
          <TypePairPicker pairs={pairs} locale={locale} withIndex />
        </section>
      )}
    </div>
  );
}
