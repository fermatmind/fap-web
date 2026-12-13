import { iqAnText, type IqAnLocale } from "@/lib/iq/landingAnPreview";
import { iqSocieties } from "@/lib/tests/iqLandingGuide";
import styles from "./iq-an-landing.module.css";

const x = (v: number) => 30 + (v - 55) * 6;
const y = (v: number) => 188 - 152 * Math.exp(-0.5 * ((v - 100) / 15) ** 2);
const ticks = [55, 70, 85, 100, 115, 130, 145];
// Only the upper contour represents density. Interior strokes shade the same area.
const contours = Array.from({ length: 23 }, (_, i) => Array.from({ length: 91 }, (_, j) => {
  const v = 55 + j;
  const depth = (1 - i / 23) ** Math.exp(1.2 * Math.sin((v - 100) / 11 - i / 10));
  return `${j ? "L" : "M"}${x(v)} ${(188 - (188 - y(v)) * depth).toFixed(1)}`;
}).join(""));

export function IqDistribution({ locale = "zh", mode }: { locale?: IqAnLocale; mode: "bands" | "deviation" | "scale" }) {
  const t = iqAnText(locale);
  const gradient = `iq-wave-${mode}`;
  const example = mode === "deviation";
  const marker = example ? 115 : 100;
  return <figure className={styles.distribution}>
    {mode === "bands" && <figcaption><strong>68.3%</strong> {t("的分数落在", " of scores fall in the range ", "的分數落在")} <b>85–115</b> {t("之间", "", "之間")}</figcaption>}
    <svg viewBox={mode === "scale" ? "0 0 600 348" : "0 0 600 238"} role="img"
      aria-label={example ? t("均值 100，向右一个标准差为 115", "Mean 100, one standard deviation above is 115", "平均數 100，向右一個標準差為 115") : t("均值 100、标准差 15 的理论正态分布，蓝色区间为 85 至 115", "Normal distribution with mean 100 and SD 15. Blue highlights 85 to 115.", "平均數 100、標準差 15 的理論常態分布，藍色區間為 85 至 115")}>
      <defs>
        <linearGradient id={gradient}>
          <stop stopColor="#245aff" stopOpacity=".24"/><stop offset=".34" stopColor="#245aff"/>
          <stop offset=".7" stopColor="#7546e9"/><stop offset="1" stopColor="#7546e9" stopOpacity=".22"/>
        </linearGradient>
        <clipPath id={gradient+"-clip"}><path d={contours[0]+"V188H30Z"}/></clipPath>
      </defs>
      <rect x={example ? 300 : 210} y="34" width={example ? 90 : 180} height="154" clipPath={`url(#${gradient}-clip)`} fill="#345aff" opacity=".13"/>
      <g fill="none" stroke={`url(#${gradient})`}>
        {contours.map((d,i) => <path key={i} d={d} strokeWidth={i ? 1 : 2.5} opacity={i ? .58 : 1}/>)}
      </g>
      <path d="M30 188H570" stroke="#919bbc"/>
      {ticks.map(v => <g key={v}>
        <path d={`M${x(v)} 188v8`} stroke="#919bbc"/>
        <text x={x(v)} y="222" textAnchor="middle" fontSize="19" fill={v === marker ? "#174cee" : "#505c77"}>{v}</text>
      </g>)}
      <path d={`M${example ? 300 : 210} 188H390`} stroke="#245aff" strokeWidth="5" strokeLinecap="round"/>
      <path d={`M${x(marker)} ${y(marker)}V188`} stroke="#245aff" strokeWidth="2"/>
      <circle cx={x(marker)} cy={y(marker)} r="14" fill="#245aff" opacity=".14"/>
      <circle cx={x(marker)} cy={y(marker)} r="7" stroke="white" strokeWidth="3" fill="#245aff"/>
      {example && <text x="402" y="80" fill="#274dd7" fontSize="21">z = +1</text>}
      {mode === "scale" && ["68%", "95%", "99.7%"].map((label,i) => <g key={label} transform={`translate(300 ${252+i*38})`}>
        <path d={`M-${90*(i+1)} -6v6H${90*(i+1)}v-6`} fill="none" stroke="#728df9" strokeWidth="2"/>
        <rect x="-40" y="-15" width="80" height="30" rx="15" fill="#ebefff"/>
        <text y="7" textAnchor="middle" fill="#2643bd" fontSize="19">{label}</text>
      </g>)}
    </svg>
    {mode === "bands" && <small>{t("理论正态分布 · 均值 100 · 标准差 15", "Normal distribution · Mean 100 · SD 15", "理論常態分布 · 平均數 100 · 標準差 15")}</small>}
  </figure>;
}

export function IqThresholds() {
  return <figure className={styles.thresholds}>
    <figcaption>入会门槛对比<span>第 97.5 至 100 百分位放大图</span></figcaption>
    <svg viewBox="0 0 600 170" role="img" aria-label="门萨第 98 百分位，Intertel 第 99 百分位，Triple Nine Society 第 99.9 百分位">
      <defs><linearGradient id="iq-percentiles"><stop stopColor="#245aff"/><stop offset="1" stopColor="#7949df"/></linearGradient></defs>
      <path d="M30 118H570" stroke="#bdc6e1" strokeWidth="2"/>
      {Array.from({length:26},(_,i)=><path key={i} d={`M${30+i*21.6} 118v${i%5?5:10}`} stroke="#8a96b5"/>)}
      {iqSocieties.map(([name,p],i)=>{
        const pos = 30 + (Number(p)-97.5)*216;
        const top = 28 + i*31;
        return <g key={name}>
          <text x={pos-12} y={top+6} textAnchor="end" fontSize="18" fill="#313c5d">{name}</text>
          <path d={`M${pos} ${top}V118`} stroke="#859aff" strokeDasharray="3 4"/>
          <rect x={pos} y={top-4} width={570-pos} height="8" rx="4" fill="url(#iq-percentiles)"/>
          <circle cx={pos} cy="118" r="7" fill="#325bff" stroke="white" strokeWidth="2"/>
          <text x={pos} y="155" textAnchor="middle" fill="#234acb" fontSize="21" fontWeight="600">{p}</text>
        </g>;
      })}
    </svg>
  </figure>;
}
