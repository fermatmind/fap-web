/** @typedef {"chiikawa"|"gta-6-character-quiz"|"seven-sins-virtues-test"|"mental-age"|"moral-alignment"} CardQuiz */
/** @typedef {"zh"|"zh-TW"|"en"} CardLanguage */
/** @typedef {{label: string, value: string, percent: number}} CardBar */
/** @typedef {{title: string, names: string[], subtitle: string, tags: string[], quiz: CardQuiz, locale: CardLanguage, artwork?: string, body: {kind:"match", bars:CardBar[], runner?:string}|{kind:"scales", tracks: {title:string,bars:CardBar[]}[]}|{kind:"spectrum",value:number,min:number,max:number,display:string}|{kind:"grid",cells:{label:string,active:boolean}[],axes:CardBar[]}}} CardSummary */

const artworkIds = {
  chiikawa: ["chiikawa", "hachiware", "kurimanju", "momonga", "rakko", "usagi"],
  "gta-6-character-quiz": ["boobie-ike", "brian-heder", "cal-hampton", "drequan-priest", "jason-duval", "lucia-caminos", "raul-bautista", "real-dimez"],
}
const expectedKind = {
  chiikawa: "match", "gta-6-character-quiz": "match", "seven-sins-virtues-test": "scales", "mental-age": "spectrum", "moral-alignment": "grid",
}
const label = {
  zh: { secondary: "次近结果", scan: "扫码开始测试" },
  "zh-TW": { secondary: "次近結果", scan: "掃碼開始測驗" },
  en: { secondary: "Next closest", scan: "Scan to take the quiz" },
}
const esc = value => String(value).replace(/[&<>"']/g, x => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[x])
const pct = value => Math.min(100, Math.max(0,value))

/** @param {CardSummary} card */
export function cardArtworkPath(card) {
  if (!artworkIds[card.quiz]?.includes(card.artwork)) return undefined
  return card.quiz === "chiikawa" ? `/images/quiz-portraits/chiikawa/${card.artwork}.webp` : `/images/gta6/${card.artwork}.webp`
}

/** @param {CardSummary} card */
export function cardEntryUrl(card) {
  const url = `https://fermatmind.com/${card.locale}/tests/explore/${card.quiz}`
  return card.quiz === "gta-6-character-quiz" && cardArtworkPath(card) ? `${url}/take?with=${card.artwork}` : url
}

const has = (value, key) => Object.prototype.hasOwnProperty.call(value,key)
const only = (value, keys) => value && typeof value === "object" && !Array.isArray(value) && Object.keys(value).every(key => keys.includes(key))
const text = (value, limit) => typeof value === "string" && value.trim().length > 0 && value.length <= limit
const bounded = (value, min, max) => typeof value === "number" && Number.isFinite(value) && value >= min && value <= max
const list = (value, min, max, check) => Array.isArray(value) && value.length >= min && value.length <= max && value.every(check)
const bar = value => only(value,["label","value","percent"]) && text(value.label,60) && text(value.value,25) && bounded(value.percent,0,100)

/** @param {unknown} input @returns {input is CardSummary} */
export function isCardSummary(input) {
  if (!only(input,["quiz","locale","title","names","subtitle","tags","artwork","body"])) return false
  if (!has(expectedKind,input.quiz) || !has(label,input.locale) || !text(input.title,80) ||
      !list(input.names,1,9,n=>text(n,45)) || !text(input.subtitle,170) || !list(input.tags,0,3,t=>text(t,35))) return false
  if (input.artwork !== undefined && !artworkIds[input.quiz]?.includes(input.artwork)) return false
  const b=input.body
  if (!b || b.kind !== expectedKind[input.quiz]) return false
  if (b.kind==="match") return only(b,["kind","bars","runner"]) && list(b.bars,0,8,bar) &&
    (b.runner === undefined || text(b.runner,60)) && (input.artwork !== undefined || b.bars.length > 0)
  if (b.kind==="scales") return only(b,["kind","tracks"]) && list(b.tracks,2,2,t=>only(t,["title","bars"]) && text(t.title,45) && list(t.bars,7,7,bar))
  if (b.kind==="spectrum") return only(b,["kind","value","min","max","display"]) && b.min===10 && b.max===70 && bounded(b.value,b.min,b.max) && text(b.display,25)
  return only(b,["kind","cells","axes"]) && list(b.cells,9,9,c=>only(c,["label","active"]) && text(c.label,45) && typeof c.active==="boolean") &&
    b.cells.some(c=>c.active) && list(b.axes,2,2,bar)
}

const style = `<style>
.fm-card-frame{container-type:inline-size;width:100%;max-width:1080px}
.fm-card-frame *{box-sizing:border-box}
.fm-result-card{--accent:#f4bd81;position:relative;display:flex;flex-direction:column;gap:2.4cqw;min-height:133.333cqw;padding:6cqw;border:1px solid #8e7855;border-radius:3.5cqw;color:#fff6e7;background:radial-gradient(ellipse at 80% 10%,#4c3453,transparent 65%),#151526;font:3.05cqw/1.4 "Noto Sans","Noto Sans CJK SC",system-ui,sans-serif;overflow-wrap:anywhere}
.fm-result-card[data-tone="chiikawa"]{--accent:#ffddd4;background:radial-gradient(ellipse at top right,#795b80,transparent 63%),#272039}
.fm-result-card[data-tone="gta-6-character-quiz"]{--accent:#bdf5df;background:radial-gradient(ellipse at top right,#513364,transparent 65%),#222038}
.fm-result-card[data-tone="mental-age"]{--accent:#bee9d7;background:radial-gradient(ellipse at top right,#245957,transparent 65%),#172837}
.fm-result-card[data-tone="moral-alignment"]{--accent:#ffe092;background:radial-gradient(ellipse at top right,#50557a,transparent 65%),#181c31}
.fm-card-brand{font-size:2.65cqw;letter-spacing:.16em;font-weight:700;color:var(--accent);margin:0}
.fm-card-kicker{font-size:3.1cqw;font-weight:650;margin:0}
.fm-card-title{font-size:7.25cqw;line-height:1.1;margin:0;color:white;text-wrap:balance}
.fm-card-title.fm-card-tied{font-size:5.2cqw}
.fm-card-description{margin:0;font-size:3.5cqw;line-height:1.45}
.fm-card-tags{display:flex;flex-wrap:wrap;gap:1cqw;margin:0;padding:0;list-style:none}
.fm-card-tags li{padding:.35cqw 1.4cqw;border:1px solid #ffffff65;border-radius:4cqw}
.fm-card-portrait{display:block;max-width:100%;width:100%;height:41cqw;object-fit:contain;background:#0002;border-radius:2cqw}
.fm-card-track{min-width:0;padding:1.6cqw;background:#0003;border-radius:1.6cqw}
.fm-card-track h4{font-size:3.1cqw;color:var(--accent);margin:0 0 .8cqw}
.fm-card-tracks{display:grid;grid-template-columns:1fr 1fr;gap:1.6cqw}
.fm-card-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.2cqw .8cqw;align-items:baseline;margin-bottom:.62cqw;font-size:2.4cqw}
.fm-card-row span:last-child{font-variant-numeric:tabular-nums}
.fm-card-bar{height:.65cqw;border-radius:1cqw;background:#fff4;grid-column:1 / -1;overflow:hidden}
.fm-card-bar i{display:block;height:100%;background:var(--accent)}
.fm-card-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.7cqw;margin:0 0 1.2cqw;padding:0;list-style:none}
.fm-card-grid li{display:grid;place-items:center;text-align:center;min-height:7cqw;padding:.8cqw;font-size:2.4cqw;background:#fff1;border:1px solid #fff3;border-radius:.8cqw}
.fm-card-grid li[aria-current]{border-color:var(--accent);color:#1b1926;background:var(--accent);font-weight:700}
.fm-card-scale{padding:3cqw 2cqw;background:#0003;border-radius:2cqw}
.fm-card-scale strong{font-size:8cqw;color:var(--accent)}
.fm-card-ruler{display:flex;justify-content:space-between}
.fm-card-footer{display:flex;justify-content:space-between;align-items:end;gap:2cqw;margin-top:auto;padding-top:2cqw;border-top:1px solid #ffffff45}
.fm-card-footer p{margin:0}
.fm-card-qr{display:block;width:15cqw;height:15cqw;flex:none;background:white;border-radius:.5cqw}
.fm-card-compact .fm-card-portrait{height:31cqw}
</style>`

function bars(rows) {
  return rows.map(row=>`<div class="fm-card-row"><span>${esc(row.label)}</span><span>${esc(row.value)}</span><div class="fm-card-bar" aria-hidden="true"><i style="width:${pct(row.percent)}%"></i></div></div>`).join("")
}

/** @param {CardSummary} card @param {{artwork?: string, qr?: string}} visuals */
export function cardSceneHtml(card, visuals) {
  const b=card.body, copy=label[card.locale]
  let main=""
  if (b.kind==="match") main=`${visuals.artwork ? `<img class="fm-card-portrait" src="${esc(visuals.artwork)}" alt="">` : ""}${b.runner ? `<p class="fm-card-kicker">${copy.secondary} · ${esc(b.runner)}</p>` : ""}${b.bars.length ? `<div class="fm-card-track">${bars(b.bars)}</div>` : ""}`
  if (b.kind==="scales") main=`<div class="fm-card-tracks">${b.tracks.map(track=>`<div class="fm-card-track"><h4>${esc(track.title)}</h4>${bars(track.bars)}</div>`).join("")}</div>`
  if (b.kind==="spectrum") main=`<div class="fm-card-scale"><strong>${esc(b.display)}</strong><div class="fm-card-bar" aria-hidden="true"><i style="width:${pct(100*(b.value-b.min)/(b.max-b.min))}%"></i></div><div class="fm-card-ruler"><span>${b.min}</span><span>${b.max}</span></div></div>`
  if (b.kind==="grid") main=`<div class="fm-card-track"><ul class="fm-card-grid">${b.cells.map(c=>`<li${c.active?' aria-current="true"':''}>${esc(c.label)}</li>`).join("")}</ul>${bars(b.axes)}</div>`
  return `${style}<div class="fm-card-frame"><article class="fm-result-card${b.kind==="match"&&b.bars.length?" fm-card-compact":""}" data-tone="${card.quiz}" lang="${card.locale==="zh"?"zh-CN":card.locale}">
<p class="fm-card-brand">FERMATMIND</p><p class="fm-card-kicker">${esc(card.title)}</p>
<h2 class="fm-card-title${card.names.length>1?" fm-card-tied":""}">${card.names.map(esc).join(" · ")}</h2>
<p class="fm-card-description">${esc(card.subtitle)}</p>
${card.tags.length?`<ul class="fm-card-tags">${card.tags.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`:""}
${main}<footer class="fm-card-footer"><div><p>${copy.scan}</p><p>fermatmind.com</p>${card.quiz==="gta-6-character-quiz" ? `<p>${{zh:"人物图｜Rockstar Games","zh-TW":"人物圖｜Rockstar Games",en:"Artwork · Rockstar Games"}[card.locale]}</p>` : ""}</div>${visuals.qr?`<img src="${esc(visuals.qr)}" class="fm-card-qr" alt="${copy.scan}">`:""}</footer>
</article></div>`
}
