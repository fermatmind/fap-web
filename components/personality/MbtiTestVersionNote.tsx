import Link from "next/link";
import { localizedPath, type Locale } from "@/lib/i18n/locales";
import { MBTI_ENTRY_TEST_SLUG } from "@/lib/mbti/entryTracking";
export function MbtiTestVersionNote({ locale }: { locale: Locale }) {
  return (
    <p className="mt-3 text-sm leading-6 text-white/90" data-testid="mbti-personality-version-note">
      <Link
        href={localizedPath(`/tests/${MBTI_ENTRY_TEST_SLUG}#choose-version`, locale)}
        className="underline underline-offset-4 hover:text-white"
      >
        {locale === "zh" ? "比较 36 题与 144 题版本" : "Compare 36- and 144-question versions"}
      </Link>
    </p>
  );
}
