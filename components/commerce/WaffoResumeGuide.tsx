"use client";

import { useEffect, useRef, useState } from "react";
import { Compass, Ellipsis, X } from "lucide-react";

export function WaffoResumeGuide({ link, traditional, onRefresh, onClose }: {
  link: string;
  traditional: boolean;
  onRefresh: () => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "manual">("idle");
  const t = (simplified: string, translated: string) => traditional ? translated : simplified;

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("manual");
    }
  }

  const closeLabel = t("返回结果页", "返回結果頁");
  return <dialog ref={dialog} aria-labelledby="checkout-resume-guide"
    className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-y-auto border-0 bg-slate-950/85 p-0 text-white backdrop-blur-sm backdrop:bg-transparent"
    onCancel={event => { event.preventDefault(); onClose(); }}>
    <div className="relative mx-auto flex min-h-full max-w-md flex-col justify-center px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(6.5rem,calc(env(safe-area-inset-top)+5rem))] sm:px-10">
      <button type="button" onClick={onClose} aria-label={closeLabel}
        className="absolute left-5 top-[max(1rem,env(safe-area-inset-top))] inline-flex min-h-11 items-center gap-2 rounded-full px-2 text-sm text-slate-200 hover:text-white">
        <X size={18} aria-hidden="true" />{closeLabel}
      </button>
      <svg aria-hidden="true" data-testid="checkout-guide-arrow" viewBox="0 0 120 104"
        className="pointer-events-none fixed right-[max(.5rem,env(safe-area-inset-right))] top-[max(.25rem,env(safe-area-inset-top))] h-24 w-28 text-orange-300"
        fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 93C59 90 94 62 105 14M79 27l28-19 8 31" />
      </svg>
      <h2 id="checkout-resume-guide" aria-label={t("去浏览器完成支付，自动解锁报告", "去瀏覽器完成付款，自動解鎖報告")}
        className="m-0 text-center text-[1.8rem] font-bold leading-tight text-white">
        <span className="block">{t("去浏览器完成支付，", "去瀏覽器完成付款，")}</span>
        <span className="block">{t("自动解锁报告", "自動解鎖報告")}</span>
      </h2>
      <p className="mt-3 text-center text-sm leading-relaxed text-slate-200">
        {t("无需重做测试，外部浏览器打开即自动续付原订单", "無需重做測驗，外部瀏覽器開啟即自動續付原訂單")}
      </p>
      <ol className="my-6 space-y-3 p-0">
        <li className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-3">
          <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-white/15">
            <Ellipsis className="size-6" />
          </span>
          <span className="font-semibold">{t("点击右上角「⋯」", "點擊右上角「⋯」")}</span>
        </li>
        <li className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-3">
          <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-blue-500/20 text-blue-300">
            <Compass className="size-6" />
          </span>
          <span><strong>{t("选择「在默认浏览器中打开」", "選擇「在預設瀏覽器中開啟」")}</strong>
            <small className="block text-slate-300">Safari / {traditional ? "瀏覽器" : "浏览器"} · Open in Default Browser</small>
          </span>
        </li>
      </ol>
      <div className="flex flex-col items-center gap-2 text-center">
        <button type="button" onClick={() => void copy()} className="min-h-11 rounded-full bg-white px-5 text-sm font-semibold text-slate-950">
          {t("复制续付链接", "複製續付連結")}
        </button>
        {copyStatus === "copied" && <p role="status" className="m-0 text-sm text-slate-200">{t("已复制续付链接", "已複製續付連結")}</p>}
        {copyStatus === "manual" && <label className="block w-full text-left text-sm">
          {t("请长按选中并复制下方链接", "請長按選取並複製下方連結")}
          <input readOnly value={link} onFocus={event => event.currentTarget.select()}
            className="mt-1 w-full rounded-md border border-white/30 bg-slate-900 p-2 text-white" />
        </label>}
        <button type="button" onClick={onRefresh} className="min-h-10 text-sm text-slate-200 underline underline-offset-4">
          {t("我已在浏览器付款，刷新查看报告", "我已在瀏覽器付款，重新整理查看報告")}
        </button>
      </div>
    </div>
  </dialog>;
}
