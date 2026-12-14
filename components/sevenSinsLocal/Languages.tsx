import { labels, objects } from "@/lib/sevenSinsLocal/registry";
import styles from "./languages.module.css";

type Language = keyof typeof labels;
const names: Record<Language, string> = {
  en: "Languages",
  zh: "语言选择",
  "zh-TW": "選擇語言",
  es: "Idiomas",
  pt: "Idiomas",
  de: "Sprachen",
  fr: "Langues",
  it: "Lingue",
  id: "Bahasa",
  tr: "Diller",
  pl: "Języki",
  ja: "言語",
  ko: "언어",
  th: "ภาษา",
  vi: "Ngôn ngữ",
  ru: "Языки",
  ar: "اللغات",
};
export const languageTag = (l: string) =>
  l === "zh" ? "zh-Hans" : l === "zh-TW" ? "zh-Hant" : l;
export function publicSinsPage(path: string) {
  const route = /^\/(?:zh-TW|zh|en)(\/.*)$/.exec(path);
  return !!route && objects.includes(route[1]);
}
function Globe() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <ellipse cx="12" cy="12" rx="4.2" ry="9.5" />
      <path d="M2.5 12h19" />
    </svg>
  );
}
export function LanguageButton({ lang }: { lang: Language }) {
  return (
    <button
      type="button"
      popoverTarget="sins-language-menu"
      className={styles.trigger}
      aria-label={names[lang] + " · " + labels[lang]}
      data-sins-trigger=""
    >
      <Globe />
      <bdi>{labels[lang]}</bdi>
      <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="m4 6 4 4 4-4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
export function Languages({
  lang,
  suffix,
  enabled,
}: {
  lang: Language;
  suffix: string;
  enabled: readonly Language[];
}) {
  const list: Language[] = ["en", "zh", "zh-TW", ...enabled];
  const links = list.map((l) => (
    <a
      key={l}
      href={"/" + l + suffix}
      lang={languageTag(l)}
      hrefLang={languageTag(l)}
      aria-current={lang === l ? "page" : undefined}
    >
      <bdi dir={l === "ar" ? "rtl" : "ltr"}>{labels[l]}</bdi>
      {lang === l && (
        <svg
          width="15"
          height="15"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="m3 8 3 3 7-7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </a>
  ));
  const title = (
    <div className={styles.caption}>
      <Globe />
      {names[lang]}
      <small>{list.length}</small>
    </div>
  );
  // The three original headers are streamed behind a lazy boundary. Without
  // scripts its placeholder can remain visible even though the menu is SSR.
  const deferred = lang === "en" || lang === "zh" || lang === "zh-TW";
  return (
    <>
      {deferred && (
        <noscript>
          <div className={styles.noScript}>
            <LanguageButton lang={lang} />
          </div>
        </noscript>
      )}
      <nav
        popover="auto"
        id="sins-language-menu"
        className={styles.panel}
        aria-label={names[lang]}
      >
        {title}
        <div className={styles.list}>{links}</div>
      </nav>
    </>
  );
}
