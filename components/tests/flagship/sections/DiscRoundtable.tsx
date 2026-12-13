import { useState } from "react";
import type { DisplayLocale } from "@/lib/i18n/locales";
import s from "./flagship-visuals.module.css";

const voices = [
  ["D","定方向","先定明天交付的版本。剩下两项，我来跟客户谈。","先缩小交付范围，让团队有一个能执行的决定。","定方向","先定明天交付的版本。剩下兩項，我來跟客戶談。","先縮小交付範圍，讓團隊有個能執行的決定。","Decide","Let’s agree on tomorrow’s version. I’ll talk to the client about the other two items.","Narrow the scope so the team can act."],
  ["I","找点子","如果只剩半天，大家最想保住哪个功能？","把问题抛给全组，让还没发言的人也有机会提出办法。","找點子","如果只剩半天，大家最想保留哪個功能？","讓還沒發言的人也有機會提出辦法。","Invite","If we only had half a day, which feature would you fight to keep?","Invite ideas from people who haven’t spoken yet."],
  ["S","稳协作","你今晚还要做测试吧？交接文档我来补。","看见谁的负担最重，先安排好具体的支持。","接應夥伴","你今晚還要做測試吧？交接文件我來補。","先確認誰的負擔最重，再安排具體的支援。","Support","You’re still testing tonight, right? I can finish the handoff notes.","Notice the pressure on a teammate and offer practical help."],
  ["C","核细节","合同里哪几项必须明天验收？我们逐条过一遍。","先区分硬性要求和可调整的细节，再判断能否交付。","核對條件","合約裡哪幾項必須明天驗收？我們逐條確認。","先分清必要條件與可調整的細節，再判斷能否交付。","Check","Which items have to pass acceptance tomorrow? Let’s check the contract.","Separate firm requirements from details that can wait."],
] as const;

export function DiscRoundtable({locale, scores, onReport}:{locale:DisplayLocale; scores:Record<"D"|"I"|"S"|"C", number>;onReport:()=>void}) {
  const [seat, choose] = useState(0);
  const offset=locale==="en"?7:locale==="zh-TW"?4:1;
  const t=(zh:string,en:string,tw:string)=>locale==="en"?en:locale==="zh-TW"?tw:zh;
  const high = Math.max(...Object.values(scores));
  return <div className={s.roundtable}>
    <div className={s.sceneHead}>
      <span>{t("协作现场","TEAM SCENE","合作現場")}　/　16:30</span>
      <button type="button" onClick={onReport}>{t("查看四维分数","View scores","查看四維分數")} ↗</button>
    </div>
    <h3>{t("明天就要交付，进度却落后了。","Delivery is tomorrow. We’re behind.","明天就要交付，進度卻落後了。")}</h3>
    <div className={s.tableArt} role="group" aria-label={t("选择一种回应","Choose a response","選擇一種回應")}>
      <svg viewBox="0 0 440 302" aria-hidden="true">
        <circle cx="220" cy="151" r="144" fill="none" stroke="#badacf" strokeOpacity=".28" strokeDasharray="1 6"/>
        <circle cx="220" cy="151" r="126" fill="#0d322f" stroke="#59867a"/>
        <circle cx="220" cy="155" r="99" fill="#092924"/>
        <circle cx="220" cy="151" r="98" fill="#e1d7bc" stroke="#fff1d5" strokeWidth="2"/>
        <circle cx="220" cy="151" r="91" fill="none" stroke="#c7b898"/>
        <g transform="translate(220 151) rotate(-9)">
          <rect x="-26" y="-29" width="57" height="70" fill="#a59a7f" opacity=".5"/>
          <rect x="-29" y="-33" width="57" height="70" fill="#fffdf5"/>
          <path stroke="#325b51" strokeWidth="3" d="M-20 -23h26M-20 -15h14"/>
          {[0,1,2,3].map(i=><g key={i} transform={`translate(-20 ${i*10-6})`}><path stroke="#bcc9bf" d="M0 0h40"/><path stroke={i===seat?"#c4753f":"#548677"} strokeWidth="4" d={`M${i*5} 4h${[24,12,25,18][i]}`}/></g>)}
        </g>
        <g transform="translate(276 147) rotate(12)"><rect x="-4" y="-21" width="7" height="43" fill="#b68340"/><path d="M-4 -21L0 -30 3 -21" fill="#fff2ce"/></g>
        <g transform="translate(160 147)"><circle cy="3" r="12" fill="#b8a98d"/><path d="M8 0h8" stroke="#fff9e9" strokeWidth="5"/><circle r="11" fill="#fff9e9"/><circle r="8" fill="#65442f"/></g>
        <g transform="translate(221 87) rotate(7)"><rect x="-18" y="-12" width="36" height="24" rx="2" fill="#497266"/><path stroke="#f5e7c8" d="M-12 -5h20M-12 0h24M-12 5h15"/></g>
        <rect x="208" y="204" width="26" height="23" fill="#f3bd68" transform="rotate(-12 220 216)"/>
        {voices.map(([k],i)=><g key={k} data-seat={k} style={{cursor:"pointer"}} onPointerEnter={e=>{if(e.pointerType==="mouse") choose(i)}} onClick={()=>choose(i)} transform={`rotate(${[-45,45,135,225][i]} 220 151)`}>
          <circle cx="220" cy="59" r="49" fill="transparent"/>
          <path d="M178 17 Q220 -1 262 17" fill="none" stroke={seat===i?"#ffcb85":"#70978c"} strokeWidth={seat===i?3:1}/>
          <rect x="185" y="22" width="70" height="43" rx="18" fill="#102c2b"/>
          <path d="M185 61 Q183 31 220 31 Q257 31 255 61L243 78H197Z" fill={["#d48c60","#83c1ac","#f8d397","#729c9c"][i]}/>
          <path d="M195 55L190 81L202 96M245 55L251 78L240 91" stroke={["#d48c60","#83c1ac","#f8d397","#729c9c"][i]} strokeWidth="14" fill="none" strokeLinecap="round"/>
          <path d="M202 96l5 5M240 91l-4 6" stroke={i===2?"#b77750":"#efbc90"} strokeWidth="10" strokeLinecap="round"/>
          <circle cx="220" cy="60" r="20" fill="#f2ba8e"/>
          {i===1&&<circle cx="220" cy="30" r="11" fill="#422f28"/>}
          <path d="M201 64Q191 34 218 34Q248 31 240 67L229 61Q221 72 201 64" fill={["#28282a","#422f28","#43342d","#6a6054"][i]}/>
        </g>)}
      </svg>
      {voices.map((v,i)=><button type="button" key={v[0]} aria-pressed={seat===i}
        onPointerEnter={e=>{if(e.pointerType==="mouse") choose(i)}} onFocus={()=>choose(i)} onClick={()=>choose(i)}>
        <b>{v[0]}<svg viewBox="0 0 60 60" aria-hidden="true">
          <circle cx="30" cy="30" r="28" stroke="currentColor" opacity=".16" fill="none"/>
          <circle cx="30" cy="30" r="28" pathLength="100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={`${scores[v[0]]} 100`} transform="rotate(-90 30 30)"/>
        </svg></b>
        <span>{v[offset]}</span><span className={s.seatScore}>{scores[v[0]].toFixed(1)}</span>
      </button>)}
    </div>
    <div className={s.sceneQuote} aria-live="polite" aria-atomic="true">
      {voices.map((v,i)=>{
        const gap=high-scores[v[0]];
        return <div key={v[0]} aria-hidden={seat!==i}>
          <div className={s.voiceMeta}>
            <strong>{v[0]} · {v[offset]}</strong>
            <span>{gap===0?t("样张最高项","Highest score","範例最高項"):t(`低于最高项 ${gap.toFixed(1)} 分`,`${gap.toFixed(1)} below the top`,`低於最高項 ${gap.toFixed(1)} 分`)}</span>
          </div>
          <blockquote>{v[offset+1]}</blockquote>
          <p>{v[offset+2]}</p>
        </div>;
      })}
    </div>
  </div>
}
