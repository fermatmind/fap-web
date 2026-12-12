import type { DisplayLocale } from "@/lib/i18n/locales";

export const axes = ["D","I","S","C"] as const;
export const labels = {
  zh:["推进处理","表达带动","稳定支持","规范核对"],
  "zh-TW":["推進處理","表達帶動","穩定支援","規範核對"],
  en:["Drive","Influence","Steadiness","Careful checking"],
};
export type Scores = Record<typeof axes[number],number>;

export function DiscBars({locale,scores}:{locale:DisplayLocale;scores:Scores}) {
  const peak = Math.max(...axes.map(k=>scores[k]));
  const close = {zh:"接近","zh-TW":"接近",en:"Close"}[locale];
  const top = {zh:"最高","zh-TW":"最高",en:"Top"}[locale];
  return <div style={{background:"#fafbf8",color:"#182e2a",padding:"1rem",borderRadius:16,textAlign:"left",minWidth:0}}>
    {axes.map((k,i)=>{
      const delta = peak-scores[k];
      return <div key={k} style={{marginBottom:10}}>
        <div style={{display:"flex",alignItems:"baseline",gap:6,fontSize:14,flexWrap:"wrap"}}>
          <strong>{k} · {labels[locale][i]}</strong>
          {delta<=6.25 && <span style={{fontSize:12,color:delta===0?"#164c38":"#83500a"}}>{delta===0?top:close}</span>}
          <b style={{marginLeft:"auto",fontVariantNumeric:"tabular-nums"}}>{scores[k].toFixed(1)}</b>
        </div>
        <svg aria-hidden="true" viewBox="0 0 100 10" preserveAspectRatio="none" style={{display:"block",width:"100%",height:10,marginTop:5}}>
          <rect width="100" height="10" fill="#e0e9e4"/>
          <rect width={scores[k]} height="10" fill={delta===0?"#17553e":delta<=6.25?"#af7019":"#667f77"}/>
          {[25,50,75].map(x=><path key={x} d={`M${x} 0v10`} stroke="white" vectorEffect="non-scaling-stroke"/>)}
        </svg>
      </div>;
    })}
    <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"#4d625a"}}>{[0,25,50,75,100].map(v=><span key={v}>{v}</span>)}</div>
  </div>;
}
