"use client";
import { useState, useEffect } from "react";
import { axes, compute, copy, nicknameRule, type FormText } from "./model";
import roles from "./roles.json";
import examples from "./examples.json";
import { Poster } from "./Poster";

export function Gallery({ text }: { text: FormText }) {
  const t = copy(text.lang),
    [code, select] = useState("8V-15");
  useEffect(() => {
    const sync = () => {
      const item = roles.find((r) => "#" + r.code === location.hash);
      if (item) {
        select(item.code);
        document.getElementById("roles")?.scrollIntoView();
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const role = roles.find((r) => r.code === code)!,
    first = role.key.split("-")[0];
  const poles = axes.flatMap((a, i) => [a.positive, a.negative].map((id, j) => ({ id, title: text.poles[i][j] })));
  const title = (id: string) => poles.find((p) => p.id === id)?.title;
  const choices = roles.filter((r) => r.key.split("-")[0] === first);
  return (
    <>
      <p>
        {t(
          "费马用 48 种有先后顺序的双方向组合、8 种单方向和 2 种并列情况，给这次作答起一个昵称。",
          "費馬將這次作答分成 48 種有先後順序的雙向組合、8 種單一方向及 2 種並列情形，各配一個暱稱。",
          "Our 58 profiles cover 48 ordered pairs, eight single directions and two kinds of ties.",
        )}{" "}
        {nicknameRule(text.lang)}
      </p>
      <div className="vGallery">
        <div>
          <h3>{t("主方向", "主要方向", "Leading side")}</h3>
          <div className="vSwitch">
            {poles.map((p) => (
              <button
                key={p.id}
                aria-pressed={first === p.id}
                onClick={() => select(roles.find((r) => r.key === p.id)!.code)}
              >
                {p.title}
              </button>
            ))}
          </div>
          <h3>{t("次方向", "次要方向", "Second side")}</h3>
          <div className="vSwitch">
            {choices.length > 1 &&
              choices.map((r) => (
                <button key={r.code} aria-pressed={code === r.code} onClick={() => select(r.code)}>
                  {title(r.key.split("-")[1]) ?? t("仅主方向", "僅主要方向", "Single")}
                </button>
              ))}
            {roles.slice(-2).map((r) => (
              <button key={r.code} aria-pressed={code === r.code} onClick={() => select(r.code)}>
                {r.key === "tie" ? t("并列", "並列", "Tie") : t("全持平", "全部持平", "All even")}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <small>
              {t("示例", "範例", "Example")} · {code}
            </small>
            <h3>{role[text.lang][0]}</h3>
            <p>{role[text.lang][2]}</p>
          </div>
          <p>
            <a href="https://github.com/8values/8values.github.io/blob/3971ed8bc0c3dda18f9b001013327f382343b74f/ideologies.js">
              {t("原版的 52 个意识形态标签", "原版的 52 個意識形態標籤", "The original 52 ideology labels")} ↗
            </a>{" "}
            {t(
              "与这 58 个昵称没有一一对应关系。昵称不代表政治身份。",
              "與這 58 個暱稱無法一一對應。暱稱不代表政治身分。",
              "have no one-to-one mapping to these nicknames. A nickname describes this set of answers only.",
            )}
          </p>
        </div>
        <div className="vPoster">
          <Poster demo text={text} scores={compute(examples[code as keyof typeof examples].split(""))!} />
        </div>
      </div>
    </>
  );
}
