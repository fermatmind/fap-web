import { iqAnText, type IqAnLocale } from "@/lib/iq/landingAnPreview";
import styles from "../../trio/iq-an-landing.module.css";

// The top contour is the theoretical normal scale. The fine lines inside
// are decorative, with no additional distributions or population data.
const mean = 100;
const sd = 15;
const lo = mean - sd;
const hi = mean + sd;
const x = (v: number) => 30 + 6 * (v - 55);
const height = (v: number) => 154 * Math.exp(-0.5 * ((v - mean) / sd) ** 2);
const lines = Array.from({length: 43}, (_, i) => {
  const t = i / 43;
  return Array.from({length: 121}, (_, j) => {
    const v = 55 + j * .75;
    const z = (v - mean) / sd;
    const depth = (1 - t) ** Math.exp(-1.65 * Math.sin(z * 1.5 + t * 3.2));
    return (j ? "L" : "M") + x(v) + " " + (298 - height(v) * depth).toFixed(2);
  }).join("");
});

export function IqSampleFigure({ locale = "zh", score }: { locale?: IqAnLocale; score: number }) {
  const t = iqAnText(locale);
  const marker = x(score);
  const top = (298 - height(score)).toFixed(2);
  return <figure className={styles.iqFigure}>
    <svg viewBox="0 0 600 345" role="img" aria-label={t(`模拟答卷的 IQ 分数 ${score}，按理论正态分布，标准 IQ 量尺以 ${mean} 为平均值，约 68% 的分数落在 ${lo} 到 ${hi} 之间。`, `Sample IQ ${score}. On a normal scale with mean ${mean}, about 68% score between ${lo} and ${hi}.`, `模擬答卷的 IQ 分數 ${score}，按理論常態分布，標準 IQ 量尺以 ${mean} 為平均值，約 68% 的分數落在 ${lo} 到 ${hi} 之間。`)}>
    <defs>
      <linearGradient id="iqSilk">
        <stop stopColor="#245aff" stopOpacity=".15"/>
        <stop offset=".32" stopColor="#245aff"/>
        <stop offset=".67" stopColor="#703bdb"/>
        <stop offset="1" stopColor="#703bdb" stopOpacity=".1"/>
      </linearGradient>
      <linearGradient id="iqTint" x2="0" y2="1">
        <stop stopColor="#245aff" stopOpacity=".2"/>
        <stop offset="1" stopColor="#245aff" stopOpacity="0"/>
      </linearGradient>
    </defs>
    <text x="300" y="25" textAnchor="middle" fontSize="18" fill="#505870">{t("IQ 分数预览", "IQ score preview", "IQ 分數預覽")}</text>
    <text x="300" y="111" textAnchor="middle" fontSize="96" fontWeight="600" letterSpacing="-6" fill="currentColor">{score}</text>
    <path d={lines[0]+"V298H30Z"} fill="url(#iqTint)" />
    <g fill="none" stroke="url(#iqSilk)" aria-hidden="true">
      {lines.map((line, i) => <path key={i} d={line} opacity={i ? .64 : 1} strokeWidth={i ? 1.15 : 2}/>)}
    </g>
    <path d="M30 298H570" stroke="#969db0"/>
    {Array.from({length:91}, (_, i) => <path key={i} d={`M${x(55+i)} 298v${i%15===0?12:i%5===0?8:4}`} stroke="#777f94" opacity={i%5===0?1:.55}/>)}
    <path d={`M${x(lo)} 298H${x(hi)}`} stroke="#245aff" strokeWidth="5" strokeLinecap="round"/>
    <path d={`M${marker} ${top}V298`} stroke="white" strokeWidth="4"/>
    <path d={`M${marker} ${top}V298`} stroke="#245aff" strokeWidth="2"/>
    <circle cx={marker} cy={top} r="14" fill="#245aff" opacity=".18"/>
    <circle cx={marker} cy={top} r="7.5" fill="#245aff" stroke="white" strokeWidth="3"/>
    {[55,70,85,100,115,130,145].map(v => <text key={v} x={x(v)} y="332" fontSize="18" textAnchor="middle" fill="#545b70">{v}</text>)}
    </svg>
    <figcaption>
      {t("据", "According to ", "據")}<a href="https://www.ncbi.nlm.nih.gov/books/NBK597487/" target="_blank" rel="noopener noreferrer">{t("美国国家医学图书馆收录的文献", "a review hosted by the US National Library of Medicine", "美國國家醫學圖書館收錄的文獻")}</a>{t("，约 68% 的人智商在", ", about 68% of scores on a normal IQ scale fall in the range ", "，在理論常態分布下，約 68% 的 IQ 分數落在")} <strong>{lo}–{hi}</strong>{t(" 之间。", ".", " 之間。")}</figcaption>
  </figure>;
}
