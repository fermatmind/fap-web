import { isValidElement, type ReactNode } from "react";
import { normalizeCmsPublicAnchor, sanitizeCmsUrl, stripInternalCmsSlotMarkers } from "@/lib/cms/sanitizeCmsRichText";
import { labelInternalHref, splitInternalLinkText, type InternalLinkLabelMap } from "@/lib/content/internalLinkText";
import { renderCjkPunctuationText } from "@/lib/content/textPunctuation";
import { ArticleReadingBlock } from "@/components/articles/blocks/ArticleReadingBlocks";
import { articleEditorialCopy } from "@/components/articles/articleEditorialCopy";
import { YEAR_END_BONUS_ARTICLE_SLUG } from "@/lib/content/articleEditorial";
import { parseArticleDirective, type ArticleDirective } from "@/lib/content/articleDirectives";
import type { DisplayLocale, Locale } from "@/lib/i18n/locales";

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
type MarkdownRenderOptions = {
  allowImages?: boolean;
  editorial?: { locale: DisplayLocale; slug?: string; part?: "body" | "academic" };
  externalReferences?: boolean;
  highlightEditorialConclusions?: boolean;
  articleTableLocale?: DisplayLocale;
  scrollableTables?: boolean;
  scrollableTableLabel?: string;
  wrapPlainTextFences?: boolean;
  compactMatrixHeaders?: readonly [string, string, string, string];
  minimumHeadingLevel?: HeadingLevel;
  headingIdPrefix?: string;
  eagerImageSrc?: string;
  internalLinkLabels?: InternalLinkLabelMap;
  locale?: Locale;
  linkDestination?: (href: string) => string;
};

function markdownLinkDestination(href: string, options: MarkdownRenderOptions): string {
  const normalized = options.locale ? normalizeCmsPublicAnchor(href, options.locale) : href;
  return options.linkDestination?.(normalized) ?? normalized;
}

type MarkdownBlock =
  | { type: "directive"; value: ArticleDirective }
  | { type: "heading"; level: HeadingLevel; text: string }
  | { type: "image"; alt: string; src: string; title?: string }
  | { type: "paragraph"; text: string }
  | { type: "footnotes"; items: FootnoteItem[] }
  | { type: "unordered-list"; items: string[] }
  | { type: "ordered-list"; items: string[] }
  | { type: "blockquote"; text: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "code"; code: string; language: string }
  | { type: "hr" };

type FootnoteItem = {
  label: string;
  text: string;
};

function normalizeLineBreaks(value: string): string {
  return value.replace(/\r\n?/g, "\n");
}

function normalizeText(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function splitBlockquoteLines(value: string): string[] {
  return normalizeLineBreaks(value)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function isBlankLine(line: string | undefined): boolean {
  return !line || !line.trim();
}

function isHeading(line: string): boolean {
  return /^(#{1,6})\s+/.test(line);
}

function isUnorderedListItem(line: string): boolean {
  return /^\s*[-*+]\s+/.test(line);
}

function isOrderedListItem(line: string): boolean {
  return /^\s*\d+\.\s+/.test(line);
}

function isBlockquote(line: string): boolean {
  return /^\s*>\s?/.test(line);
}

function isHr(line: string): boolean {
  return /^\s*([-*_])(?:\s*\1){2,}\s*$/.test(line);
}

function parseFootnoteDefinition(line: string): FootnoteItem | null {
  const footnote = line.match(/^\s*\[\^([0-9A-Za-z-]+)\]:\s*(.*?)\s*$/);
  if (!footnote) {
    return null;
  }

  return {
    label: footnote[1] ?? "",
    text: normalizeText(footnote[2] ?? ""),
  };
}

function parseBracketReferenceItems(text: string): FootnoteItem[] {
  const normalized = normalizeText(text);
  if (!/^\[[0-9A-Za-z-]+\]\s+/.test(normalized)) {
    return [];
  }

  const parts = normalized
    .split(/\s+(?=\[[0-9A-Za-z-]+\]\s+)/g)
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length === 0) {
    return [];
  }

  const items = parts.map((part) => {
    const match = part.match(/^\[([0-9A-Za-z-]+)\]\s+(.+?)\s*$/);
    if (!match) {
      return null;
    }

    return {
      label: match[1] ?? "",
      text: normalizeText(match[2] ?? ""),
    };
  });

  return items.every(Boolean) ? (items as FootnoteItem[]) : [];
}

function isFootnoteDefinition(line: string): boolean {
  return parseFootnoteDefinition(line) !== null;
}

function parseImage(line: string): { alt: string; src: string; title?: string } | null {
  const image = line.trim().match(/^!\[([^\]]*)\]\((\S+?)(?:\s+"([^"]+)")?\)$/);
  if (!image) {
    return null;
  }

  return {
    alt: normalizeText(image[1] ?? ""),
    src: image[2] ?? "",
    title: image[3] ? normalizeText(image[3]) : undefined,
  };
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  const cells = splitTableRow(line);
  return cells.length > 1 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function isTableStart(line: string, nextLine: string | undefined): boolean {
  return line.includes("|") && Boolean(nextLine) && isTableSeparator(nextLine ?? "");
}

function tokenizeMarkdown(markdown: string, editorial = false): MarkdownBlock[] {
  const lines = normalizeLineBreaks(stripInternalCmsSlotMarkers(markdown)).split("\n");
  const blocks: MarkdownBlock[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index] ?? "";

    if (isBlankLine(line)) {
      index += 1;
      continue;
    }

    const directive = editorial && line.startsWith(":::") ? parseArticleDirective(lines, index) : null;
    if (directive) {
      blocks.push({ type: "directive", value: directive.value });
      index = directive.next;
      continue;
    }

    const codeFence = line.match(/^\s*```([\w-]*)\s*$/);
    if (codeFence) {
      const language = codeFence[1]?.trim() ?? "";
      const codeLines: string[] = [];
      index += 1;

      while (index < lines.length && !/^\s*```\s*$/.test(lines[index] ?? "")) {
        codeLines.push(lines[index] ?? "");
        index += 1;
      }

      if (index < lines.length) {
        index += 1;
      }

      blocks.push({
        type: "code",
        code: codeLines.join("\n").trimEnd(),
        language,
      });
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      blocks.push({
        type: "heading",
        level: Math.min(heading[1].length, 6) as HeadingLevel,
        text: normalizeText(heading[2] ?? ""),
      });
      index += 1;
      continue;
    }

    if (isHr(line)) {
      blocks.push({ type: "hr" });
      index += 1;
      continue;
    }

    const footnote = parseFootnoteDefinition(line);
    if (footnote) {
      const items: FootnoteItem[] = [];

      while (index < lines.length) {
        const item = parseFootnoteDefinition(lines[index] ?? "");
        if (!item) {
          break;
        }

        items.push(item);
        index += 1;
      }

      blocks.push({ type: "footnotes", items });
      continue;
    }

    const image = parseImage(line);
    if (image) {
      blocks.push({ type: "image", ...image });
      index += 1;
      continue;
    }

    if (isTableStart(line, lines[index + 1])) {
      const headers = splitTableRow(line);
      const rows: string[][] = [];
      index += 2;

      while (index < lines.length && (lines[index] ?? "").includes("|") && !isBlankLine(lines[index])) {
        const row = splitTableRow(lines[index] ?? "");
        if (row.length > 1) {
          rows.push(row);
        }
        index += 1;
      }

      blocks.push({ type: "table", headers, rows });
      continue;
    }

    if (isUnorderedListItem(line)) {
      const items: string[] = [];

      while (index < lines.length && isUnorderedListItem(lines[index] ?? "")) {
        items.push((lines[index] ?? "").replace(/^\s*[-*+]\s+/, "").trim());
        index += 1;
      }

      const bracketReferences = items.map((item) => parseBracketReferenceItems(item));
      const isBracketReferenceList = bracketReferences.length > 0
        && bracketReferences.every((references) => references.length === 1);

      blocks.push(
        isBracketReferenceList
          ? { type: "footnotes", items: bracketReferences.flat() }
          : { type: "unordered-list", items }
      );
      continue;
    }

    if (isOrderedListItem(line)) {
      const items: string[] = [];

      while (index < lines.length && isOrderedListItem(lines[index] ?? "")) {
        items.push((lines[index] ?? "").replace(/^\s*\d+\.\s+/, "").trim());
        index += 1;
      }

      blocks.push({ type: "ordered-list", items });
      continue;
    }

    if (isBlockquote(line)) {
      const quoteLines: string[] = [];

      while (index < lines.length && isBlockquote(lines[index] ?? "")) {
        quoteLines.push((lines[index] ?? "").replace(/^\s*>\s?/, ""));
        index += 1;
      }

      blocks.push({
        type: "blockquote",
        text: quoteLines.join("\n").trim(),
      });
      continue;
    }

    const paragraphLines: string[] = [];

    while (index < lines.length) {
      const current = lines[index] ?? "";
      if (
        isBlankLine(current) ||
        (editorial && current.startsWith(":::") && paragraphLines.length > 0 && parseArticleDirective(lines, index) !== null) ||
        isHeading(current) ||
        isUnorderedListItem(current) ||
        isOrderedListItem(current) ||
        isBlockquote(current) ||
        parseImage(current) ||
        isHr(current) ||
        isFootnoteDefinition(current) ||
        isTableStart(current, lines[index + 1]) ||
        /^\s*```[\w-]*\s*$/.test(current)
      ) {
        break;
      }

      paragraphLines.push(current.trim());
      index += 1;
    }

    const text = paragraphLines.join(" ").trim();
    if (text) {
      const bracketReferenceItems = parseBracketReferenceItems(text);
      if (bracketReferenceItems.length > 0) {
        blocks.push({ type: "footnotes", items: bracketReferenceItems });
      } else {
        blocks.push({ type: "paragraph", text });
      }
    }
  }

  return blocks;
}

function renderPlainTextWithInternalLinks(text: string, keyPrefix: string, options: MarkdownRenderOptions): ReactNode[] {
  return splitInternalLinkText(text, options.internalLinkLabels, options.locale ?? "zh").map((part, index) => {
    const key = `${keyPrefix}-plain-${index}`;
    if (part.type === "link") {
      return (
        <a key={key} href={markdownLinkDestination(part.href, options)} className="text-[var(--fm-accent)] underline-offset-2 hover:underline">
          {renderCjkPunctuationText(part.label, `${key}-text`)}
        </a>
      );
    }

    return <span key={key}>{renderCjkPunctuationText(part.text, `${key}-text`)}</span>;
  });
}

function renderInlineMarkdown(text: string, keyPrefix: string, options: MarkdownRenderOptions = {}): ReactNode[] {
  const normalized = text.replace(/\n/g, "  ");
  const pattern = /(\[[^\]]+\]\([^)]+\)|\[\^[0-9A-Za-z-]+\]|`[^`]+`|\*\*[^*]+\*\*|(?<!_)__[^_]+__(?!_)|(?<!\w)\*[^*\n]+\*(?!\w)|(?<!\w)_[^_\n]+_(?!\w))/g;
  const parts = normalized.split(pattern).filter((part) => part.length > 0);

  return parts.flatMap((part, index) => {
    const key = `${keyPrefix}-${index}`;
    const footnote = part.match(/^\[\^([0-9A-Za-z-]+)\]$/);
    if (footnote) {
      return (
        <sup key={key} className="font-sans text-[0.78em] font-semibold text-[var(--fm-accent)]">
          【{footnote[1]}】
        </sup>
      );
    }

    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const href = sanitizeCmsUrl(link[2] ?? "");
      if (!href) {
        return <span key={key}>{renderCjkPunctuationText(link[1] ?? "", `${key}-text`)}</span>;
      }
      const rawLabel = link[1] ?? "";
      const destination = markdownLinkDestination(href, options);
      const external = options.externalReferences && /^https?:\/\//iu.test(destination)
        && !/^https?:\/\/(?:www\.)?fermatmind\.com(?:[/?#]|$)/iu.test(destination);
      const label = rawLabel.trim() === href.trim()
        ? labelInternalHref(href, options.internalLinkLabels, options.locale ?? "zh") ?? rawLabel
        : rawLabel;

      return (
        <a key={key} href={destination} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className="text-[var(--fm-accent)] underline-offset-2 hover:underline">
          {options.editorial ? renderInlineMarkdown(label, `${key}-text`, { ...options, editorial: undefined }) : renderCjkPunctuationText(label, `${key}-text`)}
        </a>
      );
    }

    const code = part.match(/^`([^`]+)`$/);
    if (code) {
      return (
        <code key={key} className="rounded bg-[var(--fm-surface-muted)] px-1 py-0.5 text-[0.9em]">
          {code[1]}
        </code>
      );
    }

    const strong = part.match(/^(?:\*\*([^*]+)\*\*|__([^_]+)__)$/);
    if (strong) {
      const value = strong[1] ?? strong[2] ?? "";
      return <strong key={key}>{options.editorial ? renderInlineMarkdown(value, `${key}-text`, options) : renderCjkPunctuationText(value, `${key}-text`)}</strong>;
    }

    const emphasis = part.match(/^(?:\*([^*\n]+)\*|_([^_\n]+)_)$/);
    if (emphasis) {
      return <em key={key}>{renderCjkPunctuationText(emphasis[1] ?? emphasis[2] ?? "", `${key}-text`)}</em>;
    }

    return renderPlainTextWithInternalLinks(part, key, options);
  });
}

function renderHeading(level: HeadingLevel, text: string, key: string, options: MarkdownRenderOptions = {}) {
  level = Math.max(level, options.minimumHeadingLevel ?? 1) as HeadingLevel;
  const id = options.headingIdPrefix ? `${options.headingIdPrefix}-${key}` : undefined;
  const content = renderInlineMarkdown(text, `${key}-inline`, options);
  const classNameByLevel: Record<HeadingLevel, string> = {
    1: "mt-0 font-serif text-3xl font-semibold text-[var(--fm-text)]",
    2: "mt-8 font-serif text-2xl font-semibold text-[var(--fm-text)]",
    3: "mt-6 text-xl font-semibold text-[var(--fm-text)]",
    4: "mt-5 text-lg font-semibold text-[var(--fm-text)]",
    5: "mt-4 text-base font-semibold text-[var(--fm-text)]",
    6: "mt-4 text-sm font-semibold uppercase tracking-[0.08em] text-[var(--fm-text)]",
  };

  switch (level) {
    case 1:
      return <h1 key={key} id={id} className={classNameByLevel[level]}>{content}</h1>;
    case 2:
      return <h2 key={key} id={id} className={classNameByLevel[level]}>{content}</h2>;
    case 3:
      return <h3 key={key} id={id} className={classNameByLevel[level]}>{content}</h3>;
    case 4:
      return <h4 key={key} id={id} className={classNameByLevel[level]}>{content}</h4>;
    case 5:
      return <h5 key={key} id={id} className={classNameByLevel[level]}>{content}</h5>;
    default:
      return <h6 key={key} id={id} className={classNameByLevel[level]}>{content}</h6>;
  }
}

export function getArticleEditorialFeatures(markdown: string) {
  if (!markdown.includes(":::")) return { enabled: false, sources: false };
  const blocks = tokenizeMarkdown(markdown, true);
  const directives = blocks.flatMap((block) => block.type === "directive" ? [block.value.name] : []);
  return { enabled: directives.length > 0, sources: directives.includes("references") };
}

export function getSimpleMarkdownHeadings(markdown: string, options: MarkdownRenderOptions = {}) {
  return tokenizeMarkdown(normalizeLineBreaks(markdown).trim(), Boolean(options.editorial)).flatMap((block, index) => {
    if (block.type !== "heading" || !options.headingIdPrefix) return [];
    // Read the same React text children as the body; this is not an HTML sanitizer.
    const text = renderedText(renderInlineMarkdown(block.text, `toc-${index}`, options)).trim();
    return text ? [{ id: `${options.headingIdPrefix}-markdown-block-${index}`, text, level: Math.max(block.level, options.minimumHeadingLevel ?? 1) }] : [];
  });
}

export function getSimpleMarkdownIntroJumps(
  markdown: string,
  headings: ReadonlyArray<{ id: string; level: number; text: string }>,
  expectedTargets: Readonly<Record<string, { heading: string; label: string }>>,
) {
  const intro = tokenizeMarkdown(markdown.trim()).find((block) => block.type === "paragraph");
  if (!intro) return [];

  const sectionHrefs = new Set(
    headings
      .filter(({ id, level, text }) => level === 2 && expectedTargets[id]?.heading === text)
      .map(({ id }) => `#${id}`),
  );
  const jumps = new Map<string, string>();
  for (const part of renderInlineMarkdown(intro.text, "intro-jump")) {
    if (!isValidElement<{ href?: string }>(part) || part.type !== "a") continue;
    const { href } = part.props;
    const label = renderedText(part).trim();
    if (href && sectionHrefs.has(href) && expectedTargets[href.slice(1)]?.label === label) {
      jumps.set(href, label);
    }
  }
  return Array.from(jumps, ([href, label]) => ({ href, label }));
}

export function renderSimpleMarkdown(markdown: string, options: MarkdownRenderOptions = {}): ReactNode {
  const normalized = normalizeLineBreaks(markdown).trim();
  if (!normalized) {
    return null;
  }

  const blocks = tokenizeMarkdown(normalized, Boolean(options.editorial));
  if (blocks.length === 0) {
    return null;
  }

  return blocks.map((block, index) => {
    const key = `markdown-block-${index}`;

    const academic = block.type === "directive" && (block.value.name === "references" || block.value.name === "methodology");
    if (options.editorial?.part === "academic" ? !academic : options.editorial?.part === "body" && academic) return null;

    switch (block.type) {
      case "directive": {
        const locale = options.editorial?.locale ?? options.locale ?? "zh";
        const inline = (value: string, child: string) => renderInlineMarkdown(value, `${key}-${child}`, {
          ...options,
          externalReferences: block.value.name === "references",
        });
        return <ArticleReadingBlock key={key} block={block.value} index={index} locale={locale} slug={options.editorial?.slug}
          inline={inline} text={(value) => renderedText(inline(value, "plain"))} />;
      }
      case "heading":
        return renderHeading(block.level, block.text, key, options);
      case "paragraph": {
        const previous = blocks[index - 1];
        const strong = (options.editorial || options.highlightEditorialConclusions) && previous?.type === "heading" && previous.level === 2
          ? /^\*\*([^*]+)\*\*$/u.exec(block.text) : null;
        const length = strong ? Array.from(renderedText(renderInlineMarkdown(strong[1], key, options)).replace(/\s/gu, "")).length : 0;
        const highlight = length >= 35 && length <= 80;
        const repeatedScope = options.editorial?.slug === YEAR_END_BONUS_ARTICLE_SLUG
          && options.editorial.locale === "zh" && block.text === "以下适用中国大陆劳动和税务规则。";
        return (
          <p key={key} data-article-scope-copy={repeatedScope || undefined} className={highlight ? "fm-h2-takeaway" : "m-0 leading-7 text-[var(--fm-text-muted)]"}>
            {renderInlineMarkdown(block.text, `${key}-inline`, options)}
          </p>
        );
      }
      case "image": {
        if (options.allowImages === false) {
          return null;
        }

        const src = sanitizeCmsUrl(block.src);
        if (!src) {
          return null;
        }

        return (
          <figure key={key} className="m-0 overflow-hidden rounded-lg border border-[var(--fm-border)] bg-[var(--fm-surface-muted)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={block.alt} title={block.title}
              loading={src === options.eagerImageSrc ? "eager" : "lazy"}
              fetchPriority={src === options.eagerImageSrc ? "high" : undefined}
              decoding={options.eagerImageSrc && src !== options.eagerImageSrc ? "async" : undefined}
              className="block aspect-[16/9] w-full object-cover" />
            {block.title ? (
              <figcaption className="border-t border-[var(--fm-border)] px-4 py-2 text-sm text-[var(--fm-text-muted)]">
                {block.title}
              </figcaption>
            ) : null}
          </figure>
        );
      }
      case "unordered-list":
        return (
          <ul key={key} className="m-0 list-disc space-y-2 pl-5 text-[var(--fm-text-muted)]">
            {block.items.map((item, itemIndex) => (
              <li key={`${key}-item-${itemIndex}`}>{renderInlineMarkdown(item, `${key}-item-${itemIndex}`, options)}</li>
            ))}
          </ul>
        );
      case "ordered-list":
        return (
          <ol key={key} className="m-0 list-decimal space-y-2 pl-5 text-[var(--fm-text-muted)]">
            {block.items.map((item, itemIndex) => (
              <li key={`${key}-item-${itemIndex}`}>{renderInlineMarkdown(item, `${key}-item-${itemIndex}`, options)}</li>
            ))}
          </ol>
        );
      case "footnotes":
        return (
          <ol key={key} className="m-0 list-none space-y-3 pl-0 text-sm leading-7 text-[var(--fm-text-muted)]">
            {block.items.map((item, itemIndex) => {
              const numericLabel = Number.parseInt(item.label, 10);
              const value = String(numericLabel) === item.label ? numericLabel : undefined;

              return (
                <li
                  key={`${key}-footnote-${item.label || itemIndex}`}
                  value={value}
                  className="grid grid-cols-[auto,minmax(0,1fr)] gap-2"
                >
                  <span className="font-semibold text-[var(--fm-text)]">【{item.label}】</span>
                  <span>{renderInlineMarkdown(item.text, `${key}-footnote-${itemIndex}`, options)}</span>
                </li>
              );
            })}
          </ol>
        );
      case "blockquote":
        return (
          <blockquote
            key={key}
            className="m-0 rounded-xl border border-[var(--fm-border)] bg-[var(--fm-surface-muted)] px-4 py-3 italic text-[var(--fm-text-muted)]"
          >
            {splitBlockquoteLines(block.text).map((item, itemIndex) => (
              <p key={`${key}-quote-${itemIndex}`} className={itemIndex === 0 ? "m-0" : "mt-2"}>
                {renderInlineMarkdown(item, `${key}-quote-${itemIndex}`, options)}
              </p>
            ))}
          </blockquote>
        );
      case "table": {
        const compactMatrix = options.compactMatrixHeaders?.length === block.headers.length
          && block.headers.every((header, index) => header === options.compactMatrixHeaders?.[index]);
        const editorial = options.editorial?.locale ?? options.articleTableLocale;
        const wide = Boolean(editorial && !compactMatrix && block.headers.length >= 4);
        const scrollable = options.editorial ? wide : options.scrollableTables;
        const hint = editorial ? articleEditorialCopy[editorial].scroll : undefined;
        const table = (
          <div key={key} className={`overflow-x-auto rounded-xl border border-[var(--fm-border)]${editorial ? " fm-editorial-table" : ""}`}
            role={scrollable ? "region" : undefined}
            aria-label={scrollable ? ((options.editorial ? hint : undefined) ?? options.scrollableTableLabel ?? (options.locale === "zh" ? "可横向滚动的表格" : "Horizontally scrollable table")) : undefined}
            tabIndex={scrollable ? 0 : undefined}>
            <table className="w-full border-collapse text-left text-sm"
              style={compactMatrix ? { tableLayout: "fixed" } : options.editorial
                ? { tableLayout: "fixed", minWidth: wide ? Math.max(560, block.headers.length * 135) : undefined }
                : options.scrollableTables ? { minWidth: Math.max(480, block.headers.length * 160), tableLayout: "fixed" }
                : editorial ? { tableLayout: "fixed" } : undefined}>
              {compactMatrix ? <colgroup><col style={{ width: "16%" }} /><col /><col /><col /></colgroup> : null}
              <thead className="bg-[var(--fm-surface-muted)] text-[var(--fm-text)]">
                <tr>
                  {block.headers.map((header, headerIndex) => (
                    <th key={`${key}-head-${headerIndex}`} className={`border-b border-[var(--fm-border)] py-2 font-semibold ${compactMatrix ? "px-2 text-center" : "px-3"}`}>
                      {renderInlineMarkdown(header, `${key}-head-${headerIndex}`, options)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr key={`${key}-row-${rowIndex}`} className="border-t border-[var(--fm-border)]">
                    {block.headers.map((_, cellIndex) => (
                      <td key={`${key}-row-${rowIndex}-cell-${cellIndex}`} className={`py-2 align-top text-[var(--fm-text-muted)] ${compactMatrix ? "whitespace-nowrap px-2 text-center" : "px-3"}`}>
                        {renderInlineMarkdown(row[cellIndex] ?? "", `${key}-row-${rowIndex}-cell-${cellIndex}`, options)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        return wide ? <div key={key} className="fm-article-wide-table">
          <p className="fm-article-scroll-hint">{hint}</p>{table}
        </div> : table;
      }
      case "code":
        return (
          <pre
            key={key}
            data-language={block.language || undefined}
            className={`m-0 overflow-x-auto rounded-xl border border-[var(--fm-border)] bg-[var(--fm-surface-muted)] p-4 text-sm text-[var(--fm-text)]${options.wrapPlainTextFences && block.language.toLowerCase() === "text" ? " whitespace-pre-wrap [overflow-wrap:anywhere]" : ""}`}
          >
            <code>{block.code}</code>
          </pre>
        );
      case "hr":
        return <hr key={key} className="border-[var(--fm-border)]" />;
      default:
        return null;
    }
  });
}

function renderedText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(renderedText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return renderedText(node.props.children);
  return "";
}

/** Filter only exact visible question/answer copies; the source body and FAQ authority stay intact. */
export function excludeFaqCopiesInMarkdown<T extends { question: string; answer: string }>(
  faqItems: readonly T[],
  markdown: string,
  options: MarkdownRenderOptions & { matchLeadingAnswerParagraphs?: boolean } = {},
): T[] {
  const blocks = tokenizeMarkdown(normalizeLineBreaks(markdown).trim());
  const pairs = new Map<string, Set<string>>();
  const text = (value: string) => normalizeText(renderedText(renderInlineMarkdown(value, "faq-copy", options)));
  const isQuestion = (block: (typeof blocks)[number]) => block.type === "heading" ||
    (block.type === "paragraph" && /^\*\*Q\d+\s*[:：].+\*\*$/.test(block.text.trim()));
  blocks.forEach((block, index) => {
    if (block.type !== "heading" && block.type !== "paragraph") return;
    if (!isQuestion(block)) return;
    const answers: string[] = [];
    const leadingAnswers: string[] = [];
    for (let next = index + 1; next < blocks.length && !isQuestion(blocks[next]); next += 1) {
      const answer = blocks[next];
      if (answer.type === "hr") continue;
      // Unsupported blocks are preserved rather than approximated as a matching answer.
      if (answer.type !== "paragraph") {
        if (options.matchLeadingAnswerParagraphs) break;
        return;
      }
      answers.push(text(answer.text));
      if (options.matchLeadingAnswerParagraphs) leadingAnswers.push(normalizeText(answers.join(" ")));
    }
    if (!answers.length) return;
    const question = text(block.text).replace(/^Q\d+\s*[:：]\s*/i, "");
    const existing = pairs.get(question) ?? new Set<string>();
    existing.add(normalizeText(answers.join(" ")));
    // An exact answer can end before a separate closing CTA or sources.
    for (const answer of leadingAnswers) existing.add(answer);
    pairs.set(question, existing);
  });
  return faqItems.filter((item) => !pairs.get(text(item.question))?.has(text(item.answer)));
}
