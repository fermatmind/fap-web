import { JsonLd } from "@/components/seo/JsonLd";
import { anchor, itemList, type AtlasRow } from "./product";
export function Atlas({
  rows,
  title,
  columns,
  fold = false,
  compact = false,
  kind = "types",
}: {
  fold?: boolean;
  compact?: boolean;
  kind?: "bands" | "dimensions" | "types";
  rows: readonly AtlasRow[];
  title: string;
  columns: readonly [string, string];
}) {
  const table = (
    <table aria-label={title} data-atlas={kind}>
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c} scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr
            key={row.id}
            id={anchor(row.id)}
            data-ent-result-id={compact ? undefined : row.id}
          >
            <th scope="row">
              <a href={"#" + anchor(row.id)}>{row.name}</a>
            </th>
            <td>{row.detail}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
  return (
    <>
      <JsonLd id="ent-result-list" data={itemList(rows)} />
      {fold ? (
        <details data-result-details open={!compact}>
          <summary>
            {columns.join(" · ")} ({rows.length})
          </summary>
          {table}
        </details>
      ) : (
        table
      )}
    </>
  );
}
