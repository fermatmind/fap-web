import type { DisplayLocale } from "@/lib/i18n/locales";

const comparisons = {
  en: [
    ["Both high or both low", "You and a colleague put both your names on a project, then get feedback pointing out a real mistake. Both scores can be high if you assume your judgment is usually better and want more of the credit, yet acknowledge the mistake and name what your colleague contributed. Both can be low if you neither privilege your own judgment nor seek extra credit, yet you also avoid acknowledging the mistake and leave your colleague’s contribution unmentioned."],
    ["Equal within a pair or tied at the top", "The 50-point example above shows how different answers can give Pride and Humility the same score. A tie at the top compares dimensions on one track: if Pride and Envy share the highest unrounded Seven Sins score, both are kept. The card rounds scores for display only."],
    ["One step in Pride", "Leave one Pride answer fixed and move the other up one response level. Pride rises by 12.5 points, for example from 62.5 to 75. Humility is scored independently on its own 0–100 scale."],
  ],
  zh: [
    ["双高或双低", "你和同事共同署名交付项目，之后收到反馈，指出一处实际错误。如果你认定自己的判断更可靠、希望多分些功劳，同时愿意认错，也具体说出同事的贡献，两项都可能高。如果你既不偏信自己的判断，也不争取更多功劳，却回避认错，也没提同事的贡献，两项都可能低。"],
    ["配对同分或同轨最高并列", "上面的 50 分算例说明，不同答法可以让傲慢和谦卑同分。同轨最高并列比较的是同一侧的维度。如果傲慢和嫉妒的未取整分数同为七宗罪最高分，两项都保留。图卡取整只用于显示。"],
    ["傲慢相差一档", "傲慢的两题中，一题保持不变，另一题提高一个作答等级，傲慢就增加 12.5 分，例如从 62.5 到 75。谦卑仍按自己的 0–100 分范围独立计分。"],
  ],
  "zh-TW": [
    ["兩項都高或兩項都低", "你和同事共同署名交件，後來收到回饋，指出一處確實有錯的地方。如果你覺得自己的判斷比較可靠，也希望多分一些功勞，但願意承認錯誤，也會具體說出同事做了什麼，兩項都可能高。如果你既沒有特別偏向自己的判斷，也沒有多要功勞，卻迴避承認錯誤，也沒有提到同事的貢獻，兩項都可能低。"],
    ["同一組兩項同分，或同一軌最高分並列", "上面的 50 分例子說明，傲慢和謙卑的答法可以不同，分數卻相同。同一軌最高分並列比較的是同一側的面向。如果傲慢和嫉妒未四捨五入的分數同為七宗罪最高分，兩項都會保留。圖卡只在顯示時四捨五入。"],
    ["傲慢差一個分數級距", "傲慢的兩題中，一題維持原答案，另一題往上選一級，傲慢就增加 12.5 分，例如從 62.5 到 75。謙卑仍以自己的 0–100 分範圍獨立計分。"],
  ],
} satisfies Record<DisplayLocale, [string, string][]>;

export function RecognitionScoreComparisons({ locale }: { locale: DisplayLocale }) {
  return <ul data-recognition-score-comparisons className="list-disc space-y-2 pl-5">
    {comparisons[locale].map(([label, example]) => <li key={label}><strong>{label}{locale === "en" ? ": " : "："}</strong>{example}</li>)}
  </ul>;
}
