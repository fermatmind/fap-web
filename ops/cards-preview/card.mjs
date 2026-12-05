const fixtures = {
  'zh-CN': '你会先观察，再找到自己的节奏。',
  'zh-TW': '你會先觀察，再找到自己的節奏。',
  en: 'You notice the details before finding your own rhythm.',
  ja: 'あなたはまわりをよく見てから、自分のペースを見つけます。',
  th: 'คุณชอบสังเกตสิ่งรอบตัวก่อนแล้วค่อยหาจังหวะที่เหมาะกับตัวเอง',
  km: 'អ្នកចូលចិត្តសង្កេតមើលជុំវិញខ្លួនមុនពេលរកឃើញចង្វាក់របស់ខ្លួន',
  ar: 'تلاحظ التفاصيل أولاً، ثم تجد إيقاعك الخاص. النتيجة 78٪.',
  he: 'אתם מבחינים קודם בפרטים ואז מוצאים את הקצב שלכם. ציון 78%.',
}
export const locales = new Set(Object.keys(fixtures))
export const formats = new Set(['auto', 'png', 'jpeg'])

export function cardHtml(locale) {
  const direction = ['ar', 'he'].includes(locale) ? 'rtl' : 'ltr'
  return `<!doctype html><html lang="${locale}" dir="${direction}"><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
<style>
* { box-sizing: border-box }
body { margin: 0; width: 1080px; height: 1440px; padding: 82px; display: grid; align-content: center;
gap: 48px; background: #101b26; color: #fff4db; font: 46px/1.65 "Noto Sans", "Noto Sans Arabic",
"Noto Sans Hebrew", "Noto Sans Thai", "Noto Sans Khmer", "Noto Sans CJK SC", sans-serif }
strong { font-size: 116px; line-height: 1 }
p { margin: 0; overflow-wrap: anywhere }
p:lang(zh-TW) { font-family: "Noto Sans CJK TC", sans-serif }
p:lang(ja) { font-family: "Noto Sans CJK JP", sans-serif }
meter { width: 100%; height: 50px }
</style><body><div>FermatMind · Synthetic fixture</div>
<strong><bdi dir="ltr">78%</bdi></strong><meter max="100" value="78"></meter><p>${fixtures[locale]}</p></body></html>`
}
