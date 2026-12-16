import type { VisionToolSlug } from "@/lib/ai-suite/schemas/types";

const themes = {
  "ai-attractiveness-test": ["#372564", "#d7bafa"],
  "ai-face-shape-detector": ["#0e4848", "#81dacc"],
  "ai-color-analysis": ["#793441", "#ffac97"],
  "ai-age-guesser": ["#193568", "#98ceff"],
};

export function VisionCover({slug}: {slug: VisionToolSlug}) {
  const [ink, accent] = themes[slug];
  const color = slug === "ai-color-analysis";
  const age = slug === "ai-age-guesser";
  const shape = slug === "ai-face-shape-detector";
  const sun = "#ffce75";
  const ivory = "#fff5df";
  const arc = "M153 97 Q153 53 200 53 Q247 53 247 97 L240 129 Q229 155 200 161 Q171 155 160 129Z";
  return (
    <svg viewBox="0 0 400 210" width="100%" height="100%" preserveAspectRatio="xMidYMid slice"
      aria-hidden="true" data-vision-cover={slug} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path fill={ink} d="M0 0H400V210H0Z" />
      {[113,144,177,212].map(r => <circle key={r} cx="200" cy="105" r={r} stroke={accent} opacity=".21"/>)}
      <circle cx="200" cy="105" r="81" fill={accent} opacity=".16"/>
      {color && ["#ff9c89","#ffc56c","#ffec98","#c4da76","#88d5aa","#5cc7c2","#7dd7f2","#82aaff","#b5a1fe","#d5a8ec","#ffacd5","#fa7884"].map((fill,i) =>
        <path key={i} transform={`rotate(${30*i} 200 105)`} fill={fill} d="M178 13Q200 7 222 13L215 41Q200 37 185 41Z" />)}
      {age && Array.from({length:12},(_,i)=><path key={i} transform={`rotate(${30*i} 200 105)`} stroke={accent} strokeWidth="5" d="M200 18v9"/>)}
      <path d={arc} fill={ivory} stroke={ivory} strokeWidth="5"/>
      <path d="M150 95Q140 39 202 43Q251 43 250 96Q216 90 196 70Q177 91 150 95" fill={sun} stroke={ink} strokeWidth="4"/>
      <path d="M172 106q7 -9 14 0m28 0q7 -9 14 0m-40 27q12 10 24 0" stroke={ink} strokeWidth="5"/>
      <path d="M200 108l-4 12h7" stroke={ink} strokeWidth="3"/>
      {shape ? <g stroke={sun} strokeWidth="4">
        <path d="M144 48h-15v20m127-20h15v20M144 164h-15v-20m127 20h15v-20"/>
        <path d="M145 113L155 141L181 163L200 170L219 163L245 141L255 113" stroke={accent}/>
        {[145,255].map(x=><circle key={x} cx={x} cy="113" r="4" fill={sun}/>)}
      </g> : age ? <g transform="translate(256 139)">
        <circle r="32" fill={sun} stroke={ink} strokeWidth="5"/>
        <path d="M0 -18V0L13 9" stroke={ink} strokeWidth="5"/>
      </g> : !color && <g fill={accent}>
        <path d="M264 31Q267 56 287 58Q267 61 264 85Q261 61 241 58Q261 56 264 31M130 106Q132 124 148 126Q132 129 130 146Q128 129 112 126Q128 124 130 106" fill={sun}/>
        <path d="M200 31V179M130 96H270" stroke={accent} strokeDasharray="4 5" strokeWidth="2"/>
      </g>}
    </svg>
  );
}
