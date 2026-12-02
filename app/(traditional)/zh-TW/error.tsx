"use client";

import { PublicContentError, type PublicContentErrorProps } from "@/components/states/PublicContentError";

export default function TraditionalError(props: Pick<PublicContentErrorProps, "error" | "reset">) {
  return <PublicContentError {...props} surface="traditional" fallbackLocale="zh-TW" backToTests />;
}
