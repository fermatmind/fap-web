import { badges } from "./badges";
import { useId } from "react";
import QRCode from "qrcode";
import { axes, colors, copy, entry, cardCopy, type FormText, type Scores } from "./model";

export const markerX = (complement: number) => 40 + complement * 5.2;

function qr(url: string) {
  const m = QRCode.create(url, { errorCorrectionLevel: "M" }).modules;
  let d = "";
  for (let i = 0; i < m.size; i++)
    for (let j = 0; j < m.size; j++) if (m.get(i, j)) d += "M" + j + " " + i + "h1v1h-1z";
  return (
    <svg
      x="39"
      y="682"
      width="90"
      height="90"
      viewBox={[-4, -4, m.size + 8, m.size + 8].join(" ")}
      shapeRendering="crispEdges"
    >
      <rect x="-4" y="-4" width={m.size + 8} height={m.size + 8} fill="white" />
      <path fill="#081932" d={d} />
    </svg>
  );
}
const gold = "#ffdb9a";
export function Poster({
  text,
  scores,
  tall = false,
  demo = false,
  invite = 43,
}: {
  text: FormText;
  scores?: Scores;
  tall?: boolean;
  demo?: boolean;
  invite?: number;
}) {
  const key = "v" + useId().replace(/[^a-zA-Z0-9]/g, ""),
    t = copy(text.lang),
    en = text.lang === "en",
    role = scores ? cardCopy(text.lang, scores) : null,
    Icon = role ? badges[role.code] : null;
  const { name, line } = role ?? {
    name: t("换你来选", "換你來選", "Your turn"),
    line: t("邀请你回答 70 道题", "邀請你回答 70 道題", "Try all 70 questions"),
  };
  const label =
    role && scores
      ? role.leaders.length > 2
        ? t("多轴并列", "多軸並列", "Tied axes")
        : role.leaders
            .map(
              ({ index, side }) =>
                text.poles[index][side] +
                " " +
                scores[axes[index].axis][side ? "complement" : "percentage"].toFixed(1) +
                "%",
            )
            .join(" · ") || "4 × 50.0%"
      : "";
  const lines: string[] = [];
  if (!scores) {
    const prompt = text.prompts[invite];
    let row = "";
    for (const word of en ? prompt.split(" ") : Array.from(prompt)) {
      const next = row + (row && en ? " " : "") + word;
      if (next.length > (en ? 27 : 14)) {
        lines.push(row);
        row = word;
      } else row = next;
    }
    lines.push(row);
  }
  const h = tall ? 1066.6667 : 800,
    dy = h - 800;
  const title = t("8values 政治价值观测试", "8values 政治價值觀測驗", "8values Political Test");
  const desc = scores
    ? axes
        .map(
          ({ axis }, k) =>
            text.poles[k][0] +
            " " +
            scores[axis].percentage +
            "%, " +
            text.poles[k][1] +
            " " +
            scores[axis].complement +
            "%",
        )
        .join(" · ")
    : t("邀请图，不含分数", "邀請圖，不含分數", "Invitation without scores");
  return (
    <svg
      role="img"
      aria-label={
        (demo ? t("模拟答卷", "模擬作答", "Example") + " · " : "") + title + " · " + name + " · " + line + " · " + desc
      }
      xmlns="http://www.w3.org/2000/svg"
      viewBox={"0 0 600 " + h}
      width="1080"
      height={tall ? 1920 : 1440}
      fontFamily="Arial, PingFang SC, Microsoft YaHei, sans-serif"
      fontWeight="600"
      fill="#f6f8ff"
    >
      <defs>
        <radialGradient id={key} cx=".83" cy=".08" r=".95">
          <stop stopColor="#294971" />
          <stop offset=".57" stopColor="#132946" />
          <stop offset="1" stopColor="#08172b" />
        </radialGradient>
      </defs>
      <rect width="600" height={h} fill={"url(#" + key + ")"} />
      <g transform={"translate(468 " + (145 + dy * 0.16) + ")"} stroke={gold} fill="none">
        {Array.from({ length: 26 }, (_, j) => (
          <ellipse key={j} rx="205" ry="117" transform={"rotate(" + j * 7 + ")"} opacity=".13" strokeWidth=".8" />
        ))}
        <circle r="103" fill="#0e213b" strokeWidth="2" />
        <circle r="94" strokeWidth="7" strokeDasharray="1 4" />
        <circle r="84" strokeWidth="1" />
        {Icon && role ? (
          <g data-badge={role.code}>
            <circle r="75" fill="#142e4c" stroke={colors[role.leaders[0]?.index] ?? gold} strokeWidth="2" />
            {Array.from({ length: 8 }, (_, i) => (
              <path
                key={i}
                transform={"rotate(" + i * 45 + ")"}
                d="M-4 -75L0 -81L4 -75L0 -69Z"
                stroke="none"
                fill={colors[role.leaders[1]?.index] ?? gold}
              />
            ))}
            <Icon x={-44} y={-56} size={88} color={gold} strokeWidth={1.45} />
            <text y="52" textAnchor="middle" fontSize="17" letterSpacing="1.5" fill={gold} stroke="none">
              {role.code}
            </text>
          </g>
        ) : (
          <>
            <path
              strokeWidth="3"
              strokeLinejoin="round"
              d="M0 -68L42 -42L68 0L42 42L0 68L-42 42L-68 0L-42 -42ZM0 -68L0 68M-68 0H68M-42 -42L42 42M42 -42L-42 42"
            />
            {colors.map((c, j) => (
              <g key={c} transform={"rotate(" + 45 * j + ")"} fill={c} stroke="none">
                <circle cy="-68" r="6" />
                <circle cy="68" r="6" />
              </g>
            ))}
            <circle r="25" fill="#122641" />
            <text y="12" fontSize="36" fill={gold} stroke="none" textAnchor="middle">
              8
            </text>
          </>
        )}
      </g>
      <g transform={"translate(0 " + dy * 0.2 + ")"}>
        <text x="34" y="51" fontSize="21" fill={gold}>
          {title}
        </text>
        <text x="32" y="116" fontSize={en ? Math.min(39, Math.floor(510 / name.length)) : 54} fontWeight="800">
          {name}
        </text>
        {label && (
          <g>
            <rect x="32" y="140" width="305" height="42" rx="13" fill="#0b203b" />
            <text x="44" y="168" fill={gold} fontSize={en ? 17 : 19}>
              {label}
            </text>
          </g>
        )}
        <text
          x="35"
          y="222"
          fontSize={en ? Math.min(20, Math.floor(575 / line.length)) : Math.min(23, Math.floor(320 / line.length))}
          fill="#dce9fa"
        >
          {line}
        </text>
      </g>
      {scores ? (
        axes.map(({ axis }, j) => {
          const s = scores[axis],
            color = colors[j],
            x = markerX(s.complement);
          return (
            <g key={axis} transform={"translate(0 " + (264 + dy * 0.42 + j * (94 + dy * 0.13)) + ")"}>
              <rect x="21" width="558" height="87" rx="14" fill="#050e21" opacity=".46" />
              <text x="40" y="34" fontSize="21">
                {text.poles[j][0]}
              </text>
              <text x="244" y="34" fontSize="23" fill={color} textAnchor="end">
                {s.percentage.toFixed(1)}%
              </text>
              <text x="356" y="34" fontSize="23" fill={color}>
                {s.complement.toFixed(1)}%
              </text>
              <text x="560" y="34" textAnchor="end" fontSize="21">
                {text.poles[j][1]}
              </text>
              <path d="M40 61H560" stroke="#42516a" strokeWidth="7" strokeLinecap="round" />
              <path d={"M300 61H" + x} stroke={color} strokeWidth="7" />
              <path d="M300 49V73" stroke="white" strokeWidth="2" />
              <circle cx={x} cy="61" r="8" fill={color} stroke="#0c1c35" strokeWidth="3" />
            </g>
          );
        })
      ) : (
        <g transform={"translate(0 " + dy * 0.55 + ")"}>
          <rect x="28" y="265" width="544" height="345" rx="20" fill="#07172f" />
          <text x="55" y="322" fontSize="22" fill={gold}>
            #{invite + 1} · {t("你同意吗？", "你同意嗎？", "Do you agree?")}
          </text>
          {lines.map((s, j) => (
            <text key={j} x="55" y={380 + j * 43} fontSize={en ? 26 : 30}>
              {s}
            </text>
          ))}
          <text x="55" y="572" fontSize="21">
            {t("猜猜看，咱俩哪一轴差得最多？", "猜猜看，我們哪一軸差最多？", "Which axis will we differ on most?")}
          </text>
        </g>
      )}
      <g transform={"translate(0 " + dy + ")"}>
        <path d="M35 658H565" stroke="#52627c" />
        {qr("https://fermatmind.com" + entry(text.lang))}
        <text x="150" y="716" fill={gold} fontSize="22">
          {scores
            ? t("你的四轴会是什么样？", "你的四軸會是什麼樣？", "What will your chart look like?")
            : t("扫码一起测", "掃碼一起測", "Scan to try it")}
        </text>
        <text x="150" y="753" fontSize="19" fill="#ccdbee">
          fermatmind.com
        </text>
        <text x="562" y="753" fontSize="16" fill="#ccdbee" textAnchor="end">
          {t("70 题四轴图鉴", "70 題四軸圖鑑", "70-item profile")}
        </text>
      </g>
    </svg>
  );
}
