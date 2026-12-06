"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { DisplayLocale } from "@/lib/i18n/locales";
import type { IqProfile } from "@/lib/iq/profile";

const fields = [
  {
    id: "age_band", label: ["年龄段", "年齡層", "Age group"],
    options: [
      ["under_18", "17 岁及以下", "17 歲及以下", "17 or younger"],
      ["18_24", "18–24", "18–24", "18–24"], ["25_34", "25–34", "25–34", "25–34"],
      ["35_44", "35–44", "35–44", "35–44"], ["45_54", "45–54", "45–54", "45–54"],
      ["55_64", "55–64", "55–64", "55–64"], ["65_plus", "65 岁及以上", "65 歲及以上", "65 or older"],
    ],
  },
  {
    id: "primary_status", label: ["目前的主要状态", "目前的主要狀態", "Current main activity"],
    options: [
      ["student", "在读", "就學中", "Studying"],
      ["full_time", "全职工作", "全職工作", "Working full-time"],
      ["part_time", "兼职或灵活就业", "兼職或彈性工作", "Working part-time or flexibly"],
      ["seeking", "求职或职业过渡", "求職或轉職中", "Looking for work or changing careers"],
      ["not_working", "暂未工作", "目前未工作", "Not currently working"],
      ["retired", "已退休", "已退休", "Retired"], ["other", "其他", "其他", "Other"],
    ],
  },
  {
    id: "gender", label: ["性别", "性別", "Gender"],
    options: [["woman", "女", "女", "Woman"], ["man", "男", "男", "Man"],
      ["nonbinary_or_other", "非二元或其他", "非二元或其他", "Non-binary or another gender"]],
  },
] as const;

export function IqProfileDialog({ locale, onSubmit, onBack, initial }: {
  locale: DisplayLocale;
  onSubmit: (profile: IqProfile) => void;
  onBack: () => void;
  initial: IqProfile;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [profile, setProfile] = useState(initial);
  const index = locale === "en" ? 2 : locale === "zh-TW" ? 1 : 0;
  const t = (zh: string, tw: string, en: string) => [zh, tw, en][index];
  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    node.showModal();
    return () => node.close();
  }, []);

  return <dialog ref={dialog} onCancel={onBack}
    className="fixed inset-0 m-auto max-h-[90dvh] w-[min(94vw,32rem)] overflow-auto rounded-2xl border bg-white p-6 shadow-xl backdrop:bg-black/55"
    aria-labelledby="iq-profile-title">
    <form className="space-y-4" onSubmit={(event) => {
      event.preventDefault();
      onSubmit(Object.fromEntries(Object.entries(profile).filter(([, value]) => Boolean(value))));
    }}>
      <h2 id="iq-profile-title" className="text-xl font-semibold">{t("选填信息", "選填資料", "Optional information")}</h2>
      <p className="text-sm text-slate-600">{t("这些信息用于汇总了解参与者。填写与否均不影响得分或报告。",
        "這些資料用於彙整了解參與者。填寫與否皆不影響分數或報告。",
        "We use these answers for aggregate research. Your choices do not affect your score or report.")}</p>
      {fields.map(({ id, label, options }) => <label key={id} className="block space-y-1 text-sm font-medium">
        <span>{label[index]}</span>
        <select value={profile[id] ?? ""} className="block min-h-11 w-full rounded-md border bg-white px-3"
          onChange={(event) => setProfile({ ...profile, [id]: event.target.value })}>
          <option value="">{t("不愿透露", "不願透露", "Prefer not to say")}</option>
          {options.map(([value, ...labels]) => <option key={value} value={value}>{labels[index]}</option>)}
        </select>
      </label>)}
      <div className="flex flex-wrap justify-end gap-2">
        <Button type="button" variant="outline" onClick={() => onSubmit({})}>{t("跳过，查看结果", "略過，查看結果", "Skip and see results")}</Button>
        <Button type="submit">{t("保存并查看结果", "儲存並查看結果", "Save and see results")}</Button>
      </div>
    </form>
  </dialog>;
}
