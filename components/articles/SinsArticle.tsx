import { Children, isValidElement, type ReactNode } from "react";
import { sins, SinsPortraits, type Trait } from "@/components/questionnaires/SinsPortraits";
import assets from "@/components/questionnaires/sinsPortraits.json";
import styles from "./SinsArticle.module.css";

const single = new Map<string, Trait>([
  ["pride-vs-vanity-hubris-seven-deadly-sins", "pride"],
  ["greed-vs-ambition", "greed"],
  ["envy-vs-jealousy-seven-deadly-sins", "envy"],
  ["is-anger-a-sin-wrath", "wrath"],
  ["lust-vs-attraction-seven-deadly-sins", "lust"],
  ["gluttony-vs-enjoying-food-seven-deadly-sins", "gluttony"],
  ["sloth-vs-burnout-acedia-seven-deadly-sins", "sloth"],
]);

function text(node: ReactNode): string {
  if (Array.isArray(node)) return node.map(text).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return text(node.props.children);
  return typeof node === "string" ? node : "";
}

function linksToPath(node: ReactNode, path: string): boolean {
  if (Array.isArray(node)) return node.some(child => linksToPath(child, path));
  if (!isValidElement<{ href?: string; children?: ReactNode }>(node)) return false;
  return node.props.href === path || node.props.href === "https://fermatmind.com" + path ||
    linksToPath(node.props.children, path);
}

// Only the article renderer adds links. The shared portraits also appear on frozen results.
const readingLabels = {
  en: "How to read your scores", zh: "分数解读", "zh-TW": "分數解讀",
  es: "Cómo interpretar tus puntuaciones", pt: "Como interpretar suas pontuações",
  de: "So liest du deine Ergebnisse", fr: "Comprendre vos scores",
  it: "Come leggere i tuoi punteggi", id: "Cara membaca skor Anda",
  tr: "Puanlarını nasıl yorumlayabilirsin?", pl: "Jak odczytać swoje wyniki",
};

const supportGuides = new Map<string, Trait>([
  ["diligence-vs-sloth", "sloth"],
  ["sloth-vs-burnout-acedia-seven-deadly-sins", "sloth"],
  ["generosity-vs-greed-gifts-with-strings-attached", "greed"],
  ["greed-vs-ambition", "greed"],
  ["pride-vs-vanity-hubris-seven-deadly-sins", "pride"],
]);

function readingLink(body: ReactNode, locale: string, sin: Trait) {
  if (!Object.hasOwn(readingLabels, locale)) return null;
  const lang = locale as keyof typeof readingLabels;
  const asset = assets[sin];
  const path = `/${lang}/tests/explore/seven-sins-virtues-test/results/${asset.profileId}`;
  if (linksToPath(body, path)) return null;
  const virtue = assets[asset.pair as Trait];
  return <p key={asset.profileId} className={styles.reading}>
    <a href={path}>{asset.labels[lang]} / {virtue.labels[lang]} — {readingLabels[lang]} →</a>
  </p>;
}

export function withSinsArt(body: ReactNode, slug: string, locale: string): ReactNode {
  if (!body || !Object.hasOwn(assets.pride.labels, locale)) return body;
  const lang = locale as keyof typeof assets.pride.labels;
  if (slug === "seven-deadly-sins-and-seven-virtues") {
    // Match the numbered scene heading by its translated name, independent of test order.
    const used = new Set<Trait>();
    return Children.toArray(body).flatMap<ReactNode>(node => {
      if (!isValidElement<{ children: ReactNode }>(node) || node.type !== "h3") return [node];
      const title = text(node.props.children).trim().toLowerCase();
      if (!/^[1-7]\./u.test(title)) return [node];
      const subject = title.slice(2).trimStart();
      const sin = sins.find(key => subject.startsWith(assets[key].labels[lang].toLowerCase()));
      if (!sin || used.has(sin)) return [node];
      used.add(sin);
      return [node, <SinsPortraits key={sin} profileId={assets[sin].profileId} locale={locale} lazy />, readingLink(body, locale, sin)];
    });
  }

  const sin = single.get(slug);
  const guide = supportGuides.get(slug);
  if ((!sin && !guide) || !["en", "zh", "zh-TW"].includes(locale)) return body;
  const nodes = Children.toArray(body);
  const path = `/${locale}/tests/explore/seven-sins-virtues-test`;
  const closing = nodes.findLastIndex(node => linksToPath(node, path));
  const reading = guide && readingLink(body, locale, guide);
  if (!sin) {
    if (!reading || closing < 0) return body;
    return [...nodes.slice(0, closing), reading, ...nodes.slice(closing)];
  }
  const sections = nodes.flatMap((node, i) =>
    isValidElement(node) && node.type === "h2" && i < closing ? [i] : []);
  const middle = sections[Math.floor(sections.length / 2)];
  if (middle === undefined) return body;
  const cta = locale === "en" ? "Take the free Seven Deadly Sins and Virtues test" :
    locale === "zh" ? "免费做七宗罪与七美德测试" : "免費做七宗罪與七美德測驗";
  // Keep the existing closing link, copy and attribution intact.
  return nodes.flatMap<ReactNode>((node, i) => {
    if (i === closing) return [reading, <div key="sins-end" data-sins-cta="end" className={styles.end}>{node}</div>];
    if (i !== middle) return [node];
    return [<div key="sins-middle" data-sins-cta="middle" className={styles.middle}>
      <SinsPortraits profileId={assets[sin].profileId} locale={locale} lazy />
      <a href={path}>{cta} →</a>
    </div>, node];
  });
}
