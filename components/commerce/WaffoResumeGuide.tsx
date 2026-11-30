"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function WaffoResumeGuide({ link, traditional, onRefresh }: {
  link: string | null;
  traditional: boolean;
  onRefresh: () => void;
}) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "manual">("idle");

  async function copy() {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("manual");
    }
  }

  return <section aria-labelledby="waffo-wechat-guide" className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm">
    <h2 id="waffo-wechat-guide" className="m-0 text-lg font-semibold">
      {traditional ? "請在外部瀏覽器繼續付款" : "请在外部浏览器继续付款"}
    </h2>
    <p className="m-0 text-sm">
      {traditional
        ? "微信內無法直接完成外部付款。請點右上角「⋯」，選擇「在預設瀏覽器中開啟」（Safari／系統瀏覽器），即可繼續支付原訂單。"
        : "微信内无法直接完成外部支付。请点击右上角「⋯」，选择「在默认浏览器中打开」（Safari / 系统浏览器），即可继续支付原订单。"}
    </p>
    {link && <>
      <Button type="button" onClick={() => void copy()}>{traditional ? "複製結果／續付連結" : "复制结果/续付链接"}</Button>
      {copyStatus === "copied" && <p role="status" className="m-0 text-sm">{traditional ? "已複製，可在外部瀏覽器貼上。" : "已复制，可在外部浏览器粘贴。"}</p>}
      {copyStatus === "manual" && <label className="block text-sm">
        {traditional ? "請長按選取並複製下方連結" : "请长按选中并复制下方链接"}
        <input readOnly value={link} onFocus={event => event.currentTarget.select()} className="mt-1 w-full rounded border border-slate-300 p-2 text-sm" />
      </label>}
    </>}
    <Button type="button" className="ml-0 min-[430px]:ml-2" variant="outline" onClick={onRefresh}>
      {traditional ? "已在外部瀏覽器開啟，查詢付款狀態" : "已在外部浏览器打开，查询支付状态"}
    </Button>
  </section>;
}
