"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { requestPaidReportSave } from "@/lib/account/api";
import { isAccountSession } from "@/lib/account/storage";
import type { DisplayLocale } from "@/lib/i18n/locales";

const copy = {
  zh: {
    title: "保存到我的账户",
    description: "验证邮箱后，可以在其他设备的「结果与报告」里找到这份报告。",
    email: "邮箱",
    send: "发送验证链接",
    sending: "发送中…",
    sent: "请打开邮件中的验证链接，确认后即可保存这份报告。",
    captured: "验证请求已记录。此环境未向邮箱投递邮件。",
    error: "暂时无法发送验证邮件。请重试，或在原购买页面打开这份报告后再试。",
  },
  "zh-TW": {
    title: "儲存到我的帳戶",
    description: "驗證電子郵件後，可以在其他裝置的「結果與報告」找到這份報告。",
    email: "電子郵件",
    send: "傳送驗證連結",
    sending: "傳送中…",
    sent: "請開啟信件中的驗證連結，確認後即可儲存這份報告。",
    captured: "驗證請求已記錄。此環境未寄送信件。",
    error: "暫時無法寄送驗證信。請重試，或在原購買頁面開啟報告後再試。",
  },
  en: {
    title: "Save to my account",
    description: "Verify your email to find this report under Results and reports on another device.",
    email: "Email",
    send: "Send verification link",
    sending: "Sending…",
    sent: "Open the verification email and confirm to save this report.",
    captured: "The request was recorded. This environment does not send email.",
    error: "We couldn't send the verification email. Try again, or reopen the report in the browser used to purchase it.",
  },
};

export function SavePaidReport({ attemptId, locale }: { attemptId: string; locale: DisplayLocale }) {
  const fieldId = useId();
  const [guest, setGuest] = useState(false);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "captured" | "error">("idle");
  const text = copy[locale];

  useEffect(() => {
    const readSession = () => setGuest(!isAccountSession());
    readSession();
    window.addEventListener("fm-account-changed", readSession);
    return () => window.removeEventListener("fm-account-changed", readSession);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    setState("sending");
    try {
      const response = await requestPaidReportSave(email.trim(), locale, attemptId);
      setState(response.verification_email_captured ? "captured" : response.verification_email_sent ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  if (!guest) return null;

  return <details className="mx-auto my-4 max-w-2xl rounded-lg border p-4 print:hidden">
    <summary className="cursor-pointer font-semibold">{text.title}</summary>
    <p className="my-2 text-sm">{text.description}</p>
    <form onSubmit={submit}>
      <label className="block text-sm" htmlFor={fieldId}>{text.email}</label>
      <div className="mt-2 flex flex-wrap gap-2">
        <input id={fieldId} type="email" autoComplete="email" required maxLength={254} value={email}
          className="min-w-0 flex-1 rounded-md border px-3 py-2" onChange={event => setEmail(event.target.value)} />
        <button type="submit" disabled={state === "sending"} className="rounded-md bg-slate-900 px-3 py-2 text-white disabled:opacity-60">
          {state === "sending" ? text.sending : text.send}
        </button>
      </div>
    </form>
    {state === "sent" || state === "captured" ? <p role="status" className="mt-2 text-sm">{text[state]}</p> : null}
    {state === "error" ? <p role="alert" className="mt-2 text-sm">{text.error}</p> : null}
  </details>;
}
