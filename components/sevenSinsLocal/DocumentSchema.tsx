import { Schema } from "./Shell";
import { origin, test } from "@/lib/sevenSinsLocal/registry";
export function DocumentSchema({
  lang,
  suffix,
  name,
  parent,
}: {
  lang: string;
  suffix: string;
  name: string;
  parent?: string;
}) {
  const root = origin + "/" + lang,
    url = root + suffix;
  const links = [
    ["FermatMind", origin + "/en"],
    ...(parent ? [[parent, root + test]] : []),
    [name, url],
  ];
  return (
    <Schema
      value={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            itemListElement: links.map(([label, item], i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: label,
              item,
            })),
          },
          ...(parent
            ? [{ "@type": "WebPage", url, name, inLanguage: lang }]
            : []),
        ],
      }}
    />
  );
}
