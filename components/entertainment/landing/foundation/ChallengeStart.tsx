"use client";
import { useState } from "react";
// Only verified public profile ids and product-owned URLs enter the invitation.
export function ChallengeStart({
  roles,
  lang = "zh",
  selected,
  solo,
}: {
  lang?: string;
  roles: { id: string; label: string; href: string }[];
  selected?: string;
  solo: string;
}) {
  const tr = (cn: string, tw: string, en: string) =>
    lang === "en" ? en : lang === "zh-TW" ? tw : cn;
  const [id, set] = useState(selected ?? "");
  const role = roles.find((x) => x.id === id);
  return (
    <div className="challenge-start">
      <h2>
        {tr(
          "自己玩，还是和朋友组队？",
          "自己玩，還是和朋友組隊？",
          "Solo or with a friend?",
        )}
      </h2>
      <label htmlFor="ent-partner">
        {tr(
          "已知道好友的结果时，可以选择对方的公开角色。",
          "已知道好友的結果時，可以選擇對方的公開角色。",
          "Choose a friend’s public character if you know their result.",
        )}
      </label>
      <select id="ent-partner" value={id} onChange={(e) => set(e.target.value)}>
        <option value="">{tr("单人作答", "單人作答", "Solo")}</option>
        {roles.map((x) => (
          <option key={x.id} value={x.id}>
            {x.label}
          </option>
        ))}
      </select>
      <a className="go" href={role?.href ?? solo}>
        {role
          ? tr(
              "和 " + role.label + " 组队",
              "和 " + role.label + " 組隊",
              "Team up with " + role.label,
            )
          : tr("开始单人测试", "開始單人測試", "Start solo")}{" "}
        →
      </a>
    </div>
  );
}
