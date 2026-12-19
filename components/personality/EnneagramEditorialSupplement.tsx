import Link from "next/link";
import type { DisplayLocale } from "@/lib/i18n/locales";
import type { PersonalityPublicContentAsset } from "@/lib/cms/personality-public-content-assets";
import {
  ENNEAGRAM_TYPE_EDITORIAL,
  ENNEAGRAM_TYPE_NUMBERS,
  type EnneagramTypeNumber,
} from "@/lib/personality/enneagramEditorial";
import { enneagramTypeLabel } from "@/lib/personality/enneagramPublicRoutes";

type HubNavItem = { href: string; label: string };

type SupplementCopy = {
  hubHeading: string;
  hubIntro: string;
  hubNavLabel: string;
  hubNav: HubNavItem[];
  coreFocus: string;
  wings: string;
  stress: string;
  growth: string;
  contrast: string;
  hubBoundary: string;
  testCta: string;
  hubBack: string;
  typeQuickHeading: (label: string) => string;
  typeWingsLabel: string;
  typeStressLabel: string;
  typeGrowthLabel: string;
  typeContrastLabel: string;
  typeBoundaryLabel: string;
};

const COPY: Record<DisplayLocale, SupplementCopy> = {
  en: {
    hubHeading: "Nine Enneagram types at a glance",
    hubIntro: "Think of the last time you agreed to help. Were you trying to do your part, feel closer to someone or avoid an awkward conversation? Follow the two descriptions that fit best and compare what you hoped would happen.",
    hubNavLabel: "Jump to sections on this page",
    hubNav: [
      { href: "#understanding_motivation", label: "Core motivation" },
      { href: "#centers", label: "Three centers" },
      { href: "#wings", label: "Wings" },
      { href: "#instincts", label: "Three instincts" },
      { href: "#forms", label: "105 vs 144 items" },
      { href: "#evidence", label: "Scientific evidence" },
      { href: "#compare_next", label: "Comparing candidates" },
    ],
    coreFocus: "Core concern",
    wings: "Wings",
    stress: "Under stress (toward)",
    growth: "Growth direction (toward)",
    contrast: "Easy to confuse with",
    hubBoundary: "In traditional Enneagram teaching, wings refer to neighbouring types. The arrows suggest patterns to observe under stress or during growth. They cannot predict how you will respond.",
    testCta: "Take the Enneagram test (105 questions)",
    hubBack: "Back to the Enneagram overview",
    typeQuickHeading: (label) => `${label} quick reference: wings, stress/growth directions, and common mix-ups`,
    typeWingsLabel: "How the two wings may differ",
    typeStressLabel: "Under stress in the traditional model",
    typeGrowthLabel: "Growth in the traditional model",
    typeContrastLabel: "Compare motives in this example with",
    typeBoundaryLabel: "What else could explain this?",
  },
  zh: {
    hubHeading: "九型人格动机速查",
    hubIntro: "回想上一次你答应帮忙。你在意的是尽到责任、拉近关系，还是避免当场争执？选两张最贴近的卡片，比较自己当时真正期待的结果。",
    hubNavLabel: "跳到本页章节",
    hubNav: [
      { href: "#understanding_motivation", label: "核心动机" },
      { href: "#centers", label: "三中心" },
      { href: "#wings", label: "侧翼" },
      { href: "#instincts", label: "三本能" },
      { href: "#forms", label: "105／144 题本" },
      { href: "#evidence", label: "科学证据" },
      { href: "#compare_next", label: "候选比较" },
    ],
    coreFocus: "核心关注",
    wings: "侧翼",
    stress: "压力时倾向",
    growth: "成长方向",
    contrast: "容易混淆",
    hubBoundary: "传统九型理论用相邻类型解释侧翼，用箭头提示压力下或成长中可能出现的变化。可以拿自己的经历核对，实际反应因人和情境而异。",
    testCta: "做九型人格测试（105 题）",
    hubBack: "回到九型人格总览",
    typeQuickHeading: (label) => `${label}速查：侧翼、压力／成长方向与常见混淆`,
    typeWingsLabel: "两种侧翼有什么不同",
    typeStressLabel: "传统理论中的压力方向",
    typeGrowthLabel: "传统理论中的成长方向",
    typeContrastLabel: "同一行为背后的动机，比较",
    typeBoundaryLabel: "还有哪些可能的解释？",
  },
  "zh-TW": {
    hubHeading: "九型人格動機速查",
    hubIntro: "回想上次你答應幫忙的情況。你在意的是盡到責任、拉近彼此的距離，還是避免當場起爭執？挑兩張最貼近的卡片，想想自己當時期待什麼結果。",
    hubNavLabel: "跳到本頁章節",
    hubNav: [
      { href: "#understanding_motivation", label: "核心動機" },
      { href: "#centers", label: "三中心" },
      { href: "#wings", label: "側翼" },
      { href: "#instincts", label: "三本能" },
      { href: "#forms", label: "105／144 題本" },
      { href: "#evidence", label: "科學證據" },
      { href: "#compare_next", label: "候選比較" },
    ],
    coreFocus: "核心關注",
    wings: "側翼",
    stress: "壓力時傾向",
    growth: "成長方向",
    contrast: "容易混淆",
    hubBoundary: "傳統九型理論用相鄰類型說明側翼，用箭頭提示壓力下或成長時可能出現的變化。可以回顧自己的經驗，看看哪些描述符合當時的情況。",
    testCta: "做九型人格測驗（105 題）",
    hubBack: "回到九型人格總覽",
    typeQuickHeading: (label) => `${label}速查：側翼、壓力／成長方向與常見混淆`,
    typeWingsLabel: "兩種側翼有什麼不同",
    typeStressLabel: "傳統理論中的壓力方向",
    typeGrowthLabel: "傳統理論中的成長方向",
    typeContrastLabel: "同一行為背後的動機，比較",
    typeBoundaryLabel: "還有哪些可能的解釋？",
  },
};

function typeHref(locale: DisplayLocale, typeNumber: number): string {
  return `/${locale}/personality/enneagram/type-${typeNumber}`;
}

function wingHref(locale: DisplayLocale, wingCode: string): string {
  return `/${locale}/personality/enneagram/wings/${wingCode}`;
}

function hubHref(locale: DisplayLocale): string {
  return `/${locale}/personality/enneagram`;
}

function testHref(locale: DisplayLocale): string {
  return `/${locale}/tests/enneagram-personality-test-nine-types`;
}

function TypeLink({
  locale,
  typeNumber,
  className,
}: {
  locale: DisplayLocale;
  typeNumber: number;
  className?: string;
}) {
  return (
    <Link href={typeHref(locale, typeNumber)} prefetch={false} className={className}>
      {enneagramTypeLabel(locale, String(typeNumber))}
    </Link>
  );
}

const inlineLink = "font-semibold text-[var(--fm-accent)] underline underline-offset-4 hover:text-[var(--fm-accent-strong)]";

export function EnneagramHubQuickReference({ locale }: { locale: DisplayLocale }) {
  const copy = COPY[locale];

  return (
    <section
      id="enneagram-quick-reference"
      data-testid="enneagram-hub-quick-reference"
      className="mx-auto max-w-6xl px-5 pt-10 md:px-8"
    >
      <div className="rounded-2xl border border-[var(--fm-border)] bg-[var(--fm-surface)] p-6 shadow-[var(--fm-shadow-sm)] md:p-8">
        <h2 className="m-0 text-2xl font-semibold leading-tight text-[var(--fm-text)] md:text-3xl">{copy.hubHeading}</h2>
        <p className="mb-0 mt-3 max-w-4xl text-sm leading-7 text-[var(--fm-text-muted)]">{copy.hubIntro}</p>
        <nav aria-label={copy.hubNavLabel} className="mt-4 flex flex-wrap gap-2">
          {copy.hubNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center rounded-full border border-[var(--fm-border)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--fm-accent)] underline-offset-4 hover:underline"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <ul className="mt-6 grid list-none gap-4 p-0 md:grid-cols-3">
          {ENNEAGRAM_TYPE_NUMBERS.map((n) => {
            const item = ENNEAGRAM_TYPE_EDITORIAL[n];
            return (
              <li
                key={n}
                className="flex h-full flex-col rounded-xl border border-[var(--fm-border)] bg-white p-5"
                data-testid={`enneagram-hub-type-${n}`}
              >
                <h3 className="m-0 text-lg font-semibold text-[var(--fm-text)]">
                  <TypeLink locale={locale} typeNumber={n} className={`${inlineLink} inline-flex min-h-11 items-center`} />
                </h3>
                <dl className="mb-0 mt-2 space-y-2 text-sm leading-6 text-[var(--fm-text-muted)]">
                  <div>
                    <dt className="font-semibold text-[var(--fm-text)]">{copy.coreFocus}</dt>
                    <dd className="m-0">{item.coreFocus[locale]}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[var(--fm-text)]">{copy.wings}</dt>
                    <dd className="m-0 flex flex-wrap gap-x-4">
                      {item.wings.map((wing) => (
                        <Link
                          key={wing.code}
                          href={wingHref(locale, wing.code)}
                          prefetch={false}
                          className={`${inlineLink} inline-flex min-h-11 items-center`}
                        >
                          {wing.code}
                        </Link>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[var(--fm-text)]">{copy.stress}</dt>
                    <dd className="m-0 flex flex-wrap items-center gap-x-2">
                      <TypeLink locale={locale} typeNumber={item.stress.type} className={`${inlineLink} inline-flex min-h-11 items-center`} />
                      <span>{item.stress.note[locale]}</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[var(--fm-text)]">{copy.growth}</dt>
                    <dd className="m-0 flex flex-wrap items-center gap-x-2">
                      <TypeLink locale={locale} typeNumber={item.growth.type} className={`${inlineLink} inline-flex min-h-11 items-center`} />
                      <span>{item.growth.note[locale]}</span>
                    </dd>
                  </div>
                </dl>
                <p className="mb-0 mt-auto pt-3 text-xs leading-6 text-[var(--fm-text-muted)]">
                  <span className="font-semibold text-[var(--fm-text)]">{copy.contrast}: </span>
                  <TypeLink locale={locale} typeNumber={item.contrast.type} className={`${inlineLink} inline-flex min-h-11 items-center`} />
                </p>
              </li>
            );
          })}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link href={testHref(locale)} className="inline-flex min-h-11 items-center rounded-full bg-[var(--fm-accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--fm-accent-strong)]">
            {copy.testCta}
          </Link>
        </div>
        <p className="mb-0 mt-4 text-xs leading-6 text-[var(--fm-text-muted)]">{copy.hubBoundary}</p>
      </div>
    </section>
  );
}

export function EnneagramTypeQuickReference({
  locale,
  typeNumber,
}: {
  locale: DisplayLocale;
  typeNumber: EnneagramTypeNumber;
}) {
  const copy = COPY[locale];
  const item = ENNEAGRAM_TYPE_EDITORIAL[typeNumber];
  const label = enneagramTypeLabel(locale, String(typeNumber));

  return (
    <section
      id="enneagram-type-quick-reference"
      data-testid="enneagram-type-quick-reference"
      className="mx-auto max-w-6xl px-5 pt-10 md:px-8"
    >
      <div className="rounded-2xl border border-[var(--fm-border)] bg-[var(--fm-surface)] p-6 shadow-[var(--fm-shadow-sm)] md:p-8">
        <h2 className="m-0 text-2xl font-semibold leading-tight text-[var(--fm-text)] md:text-3xl">
          {copy.typeQuickHeading(label)}
        </h2>
        <dl className="mb-0 mt-5 grid gap-4 text-sm leading-7 text-[var(--fm-text-muted)] md:grid-cols-2">
          <div className="rounded-xl border border-[var(--fm-border)] bg-white p-4">
            <dt className="font-semibold text-[var(--fm-text)]">{copy.typeWingsLabel}</dt>
            <dd className="m-0 mt-1 space-y-2">
              {item.wings.map((wing) => (
                <span key={wing.code} className="block">
                  <Link
                    href={wingHref(locale, wing.code)}
                    prefetch={false}
                    className={`${inlineLink} inline-flex min-h-11 items-center`}
                  >
                    {wing.code}
                  </Link>
                  <span> — {wing.note[locale]}</span>
                </span>
              ))}
            </dd>
          </div>
          <div className="rounded-xl border border-[var(--fm-border)] bg-white p-4">
            <dt className="font-semibold text-[var(--fm-text)]">{copy.typeStressLabel}</dt>
            <dd className="m-0 mt-1">
              <TypeLink locale={locale} typeNumber={item.stress.type} className={`${inlineLink} inline-flex min-h-11 items-center`} />
              <span> — {item.stress.note[locale]}</span>
            </dd>
            <dt className="mt-3 font-semibold text-[var(--fm-text)]">{copy.typeGrowthLabel}</dt>
            <dd className="m-0 mt-1">
              <TypeLink locale={locale} typeNumber={item.growth.type} className={`${inlineLink} inline-flex min-h-11 items-center`} />
              <span> — {item.growth.note[locale]}</span>
            </dd>
          </div>
          <div className="rounded-xl border border-[var(--fm-border)] bg-white p-4">
            <dt className="font-semibold text-[var(--fm-text)]">{copy.typeContrastLabel}</dt>
            <dd className="m-0 mt-1">
              <TypeLink locale={locale} typeNumber={item.contrast.type} className={`${inlineLink} inline-flex min-h-11 items-center`} />
              <span> — {item.contrast.note[locale]}</span>
            </dd>
          </div>
          <div className="rounded-xl border border-[var(--fm-border)] bg-white p-4">
            <dt className="font-semibold text-[var(--fm-text)]">{copy.typeBoundaryLabel}</dt>
            <dd className="m-0 mt-1">{item.boundary[locale]}</dd>
          </div>
        </dl>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <Link href={testHref(locale)} className="inline-flex min-h-11 items-center rounded-full bg-[var(--fm-accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--fm-accent-strong)]">
            {copy.testCta}
          </Link>
          <Link href={hubHref(locale)} prefetch={false} className={`${inlineLink} inline-flex min-h-11 items-center`}>
            {copy.hubBack}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function EnneagramEditorialSupplement({
  asset,
  locale,
}: {
  asset: PersonalityPublicContentAsset;
  locale: DisplayLocale;
}) {
  if (asset.framework !== "enneagram") return null;

  if (asset.entityType === "hub") {
    return <EnneagramHubQuickReference locale={locale} />;
  }

  if (asset.entityType === "core_type") {
    const match = /^type-([1-9])$/u.exec(asset.code.trim().toLowerCase());
    const typeNumber = match ? (Number(match[1]) as EnneagramTypeNumber) : null;
    if (typeNumber) {
      return <EnneagramTypeQuickReference locale={locale} typeNumber={typeNumber} />;
    }
  }

  return null;
}
