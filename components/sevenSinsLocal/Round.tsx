import { ray } from "@/lib/sevenSinsLocal/plot";
import type { PageProps } from "@/lib/sevenSinsLocal/content";
import type { Scores } from "./Radar";
import s from "./local.module.css";
import { order } from "@/lib/sevenSinsLocal/pilotOrder";
export function Round({
  rows,
  copy,
  u,
  rtl,
  sample = false,
}: { rtl: boolean; rows: Scores; sample?: boolean } & {
  copy: {
    pairs: Pick<
      PageProps["copy"]["pairs"][number],
      "sin" | "virtue" | "shortSin" | "shortVirtue"
    >[];
  };
  u: string[];
}) {
  const dir = rtl ? -1 : 1;
  const axes = ["sin", "virtue"] as const;
  return (
    <div className={s.round} data-ent-chart>
      <div>
        <strong>● {u[3]}</strong>
        <strong>● {u[4]}</strong>
      </div>
      <svg
        viewBox="-218 -128 436 256"
        role="img"
        data-ent-chart-plot
        aria-label={rows
          .map(
            (r, i) =>
              copy.pairs[i].sin +
              Math.round(r.sin) +
              " · " +
              copy.pairs[i].virtue +
              Math.round(r.virtue),
          )
          .join(". ")}
      >
        {[25, 50, 75, 100].map((v) => (
          <circle key={v} r={v} fill="none" stroke="#6a5950" strokeWidth=".7" />
        ))}
        {axes.map((t, j) => {
          const color = j ? "#f6d28b" : "#ff979f";
          return (
            <g key={t}>
              {order.map((n, i) => {
                const [x, y] = ray(t, i, 100);
                return (
                  <g key={n}>
                    <line
                      x2={x * dir}
                      y2={y}
                      stroke="#786352"
                      strokeWidth=".65"
                    />
                    <text
                      x={dir * (j ? 108 : -108)}
                      direction={rtl ? "rtl" : "ltr"}
                      y={32 * (i - 3) + 4}
                      fontSize={Math.min(
                        13,
                        143 /
                          ((j
                            ? copy.pairs[n].shortVirtue
                            : copy.pairs[n].shortSin
                          ).length +
                            (sample ? 4 : 0)),
                      )}
                      fill={color}
                      textAnchor={j ? "start" : "end"}
                      fontWeight="700"
                    >
                      {j ? copy.pairs[n].shortVirtue : copy.pairs[n].shortSin}
                      {sample ? (
                        <tspan direction="ltr" unicodeBidi="isolate">
                          {" " + Math.round(rows[n][t])}
                        </tspan>
                      ) : null}
                    </text>
                  </g>
                );
              })}
              <polygon
                points={
                  "0,0 " +
                  order
                    .map((n, i) =>
                      ray(t, i, rows[n][t])
                        .map((v, k) => (k ? v : v * dir))
                        .join(","),
                    )
                    .join(" ")
                }
                fill={color}
                fillOpacity=".18"
                stroke={color}
                strokeWidth="1.6"
              />
              {order.map((n, i) => {
                const [x, y] = ray(t, i, rows[n][t]);
                return (
                  <circle
                    key={n}
                    cx={x * dir}
                    cy={y}
                    r="3.1"
                    fill={color}
                    stroke="#20181c"
                  />
                );
              })}
            </g>
          );
        })}
        <path d="M0 -100V100" stroke="#ac937c" strokeDasharray="2 3" />
        {[0, 25, 50, 75, 100].map((n) => (
          <text
            key={n}
            y={n + 3}
            fontSize="9"
            fill="#fff3de"
            stroke="#211c20"
            strokeWidth="3"
            paintOrder="stroke"
            textAnchor="middle"
          >
            {n}
          </text>
        ))}
      </svg>
    </div>
  );
}
