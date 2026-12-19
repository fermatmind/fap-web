const AT_SUFFIX_HEADING = /^ {0,3}#{2,6}\s+.*?(?:A\/T\b|suffix sits|后缀在哪里|後綴在哪裡)/iu;

/**
 * The MBTI type profile keeps its cognitive-function explanation inside the
 * `meaning` section, immediately before an optional A/T suffix subsection on
 * some types. Split the markdown there so the single cognitive-functions link
 * renders right after the function-position explanation rather than after the
 * unrelated A/T suffix discussion.
 */
export function splitMarkdownBeforeAtSuffixHeading(bodyMd: string): { before: string; after: string | null } {
  const lines = bodyMd.split(/\r?\n/);
  for (let index = 0; index < lines.length; index += 1) {
    if (AT_SUFFIX_HEADING.test(lines[index])) {
      const before = lines.slice(0, index).join("\n").trimEnd();
      const after = lines.slice(index).join("\n").trimStart();
      if (before && after) {
        return { before, after };
      }
    }
  }
  return { before: bodyMd.trimEnd(), after: null };
}
