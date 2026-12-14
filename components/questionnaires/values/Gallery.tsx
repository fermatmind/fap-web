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
      <p>
        {t(
          "世界漫游者的四轴距中点分别为全球 27.8、公民自由 19.1、进步 8.4、平等 7.7 个百分点。全球领先，公民自由单独排第二且超过 5 个百分点，因此取这两个方向。",
          "世界漫遊者的四軸距中點依序為全球 27.8、公民自由 19.1、進步 8.4、平等 7.7 個百分點。全球領先，公民自由單獨排第二且超過 5 個百分點，因此取這兩個方向。",
          "World Wanderer is 27.8 points from center on Globe, 19.1 on Liberty, 8.4 on Progress and 7.7 on Equality. Globe leads. Liberty finishes second without a tie and clears the five-point threshold.",
        )}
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
          </div>
          <h3>{t("特殊结果", "特殊結果", "Special cases")}</h3>
          <div className="vSwitch">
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
      <table className="vChart">
        <thead>
          <tr>
            <th>{t("比较", "比較", "Feature")}</th>
            <th>8values · 3971ed8</th>
            <th>FermatMind</th>
          </tr>
        </thead>
        <tbody>
          {[
            [t("输入", "輸入", "Input"), "70", "70"],
            [
              t("计分", "計分", "Scoring"),
              t("四轴加权", "四軸加權", "Four weighted axes"),
              t("沿用同一组权重", "沿用相同權重", "Same weights"),
            ],
            [
              t("匹配方式", "配對方式", "Matching"),
              t("寻找最接近的预设组合", "找出最接近的預設組合", "Closest preset"),
              t("按距中点的差值排序", "依與中點的差距排序", "Rank distances from 50%"),
            ],
            [
              t("输出", "結果", "Output"),
              t("52 个意识形态标签", "52 個意識形態標籤", "52 ideology labels"),
              t("58 种答卷昵称", "58 種作答暱稱", "58 answer profiles"),
            ],
          ].map(([h, a, b]) => (
            <tr key={h}>
              <th scope="row">{h}</th>
              <td>{a}</td>
              <td>{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
