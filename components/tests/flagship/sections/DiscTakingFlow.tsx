import {Journey,SampleLink} from "../../master/Journey";
import type { DiscChapter, FlagshipLink, FlagshipPrimaryCta } from "@/content/tests/flagship/schema";
import { FlagshipPrimaryLink } from "../FlagshipHero";

export function DiscTakingFlow({ chapter, sample, cta, locale }: {
  locale: string;
  chapter: DiscChapter;
  sample: FlagshipLink;
  cta: FlagshipPrimaryCta;
}) {
  const steps = chapter.blocks.find(block => block.type === "cards");
  const start = chapter.blocks.find(block => block.type === "start");
  if (!steps || steps.variant !== "steps" || steps.items.length !== 3 || !start) {
    throw new Error("Incomplete DISC taking flow");
  }

  if(locale==="zh-TW")return <Journey label={chapter.label} titles={["回想幾次分工的經驗","檢查答案再送出","一起看分數接近的兩項"]}
    paragraphs={[
      "在公司和家裡的做法不同時，請選一個熟悉的合作情境，整份問卷都以這個情境為準。每次顯示一題，選好就會自動進入下一題。",
      "想改答案，可以點「上一題」。答完第 60 題後，還能在「檢查答案」裡點題號修改。送出後，系統會將每個向度的 15 題換算成報告分數。",
      "免費查看四項分數和基本解讀。範例中，推進處理和表達帶動只差 5 分。回想上次討論，你提案後，有沒有邀請同事補充意見？"
    ]}
    practice={{prompt:"新任務還沒有人接手時，我會提議先從哪一步做起。",hint:"試選其中一項看例子。練習不計分。",choices:[
      ["很少","上週你主動提議過一次，但平常多半等別人先開口，可以選「很少」。"],
      ["有時","有時你先提建議，有時等大家討論過再行動。"],
      ["經常","如果多數時候都是你先提出下一步，這個選項比較符合你的習慣。"]
    ]}} handoff="這裡只列出三個選項。正式測驗有五個選項，從「幾乎從不」到「幾乎總是」。"
    calculation={{title:"模擬報告 · 推進處理（D）",rows:[["統一計分方向後加總","65 分"],["（65 − 15）÷ 60 × 100","83.3 分"]],note:"原始分數為 15–75 分，報告分數為 0–100 分。",link:["查看完整計分方式","#questionnaire-method"]}}
    sample={{title:"範例中最常用的兩種做法",detail:"各向度依行為頻率分開計分，滿分 100 分",precision:1,rows:[["D 推進處理",83.3,100],["I 表達帶動",78.3,100]],note:"想看更多合作情境和溝通練習，可單次購買進階報告。",link:<SampleLink href={sample.href} label={sample.label}/>}}
    action={<FlagshipPrimaryLink cta={{...cta,testId:"disc-entry-mid"}}/>} facts={["60 題","約 5–8 分鐘","免註冊"]}/>;
  return <Journey label={chapter.label} titles={["Choose a familiar setting","Review and submit","Compare your top scores"]}
    paragraphs={[
      "If you act differently at home and at work, pick one setting and keep it in mind throughout. Questions appear one at a time. Each answer takes you to the next question.",
      "Use Previous to change an answer. After question 60, select any question number to edit your response before submitting. Each of your four scores comes from 15 items.",
      "Your four scores and basic interpretation are free. In this example, D and I are five points apart. At your last meeting, did you invite feedback after proposing a plan?"
    ]}
    practice={{prompt:"When no one has picked up a new task, I suggest a first step.",hint:"Try a response to see an example. This doesn’t affect your scores.",choices:[
      ["Rarely","You suggested a first step once last week but usually wait for someone else to speak."],
      ["Sometimes","You’ve gone first a few times. On other occasions, you waited for the group to agree on a plan."],
      ["Often","Most times a new task comes up, you’re the one who suggests where to start."]
    ]}} handoff="Try three choices here. The test has five, from Almost never to Almost always."
    calculation={{title:"Sample calculation · D",rows:[["After reverse scoring","65"],["(65 − 15) ÷ 60 × 100","83.3"]],note:"Raw totals range from 15 to 75. Report scores range from 0 to 100.",link:["See how scoring works","#questionnaire-method"]}}
    sample={{title:"Two frequent behaviors",detail:"Each is scored separately out of 100.",precision:1,rows:[["D · Decide",83.3,100],["I · Invite",78.3,100]],note:"An optional one-time purchase adds more scenarios and communication exercises.",link:<SampleLink href={sample.href} label={sample.label}/>}}
    action={<FlagshipPrimaryLink cta={{...cta,testId:"disc-entry-mid"}}/>} facts={["60 questions","5–8 minutes","No sign-up"]}/>;
}
