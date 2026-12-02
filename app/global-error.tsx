"use client";

import { ErrorRecovery, recoveryCopy, useBoundaryReport, useErrorLocale, type BoundaryError } from "@/components/states/ErrorRecovery";

function reload() {
  window.location.reload();
}

export default function GlobalError({ error }: { error: BoundaryError }) {
  const locale = useErrorLocale();
  const copy = recoveryCopy[locale];
  useBoundaryReport(error, "global");

  return (
    <html lang={locale}>
      <body className="fm-page-background text-slate-900">
        <main className="mx-auto flex min-h-screen w-full max-w-2xl items-center px-4 py-10">
          <div role="alert" className="w-full rounded-2xl border border-rose-200 bg-white p-6 shadow-sm">
            <h1 className="m-0 text-2xl font-bold">{copy.title}</h1>
            <p className="mb-4 mt-2 text-sm">{copy.body}</p>
            <ErrorRecovery error={error} locale={locale} retry={reload} />
          </div>
        </main>
      </body>
    </html>
  );
}
