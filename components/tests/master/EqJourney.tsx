import type {ReactNode} from "react";
import {Journey,SampleLink} from "./Journey";

export function EqJourney({action,examples,locale}:{action:ReactNode;examples:ReactNode;locale:string}){
  if(locale==="en")return <Journey titles={["Recall a typical reaction","Read your four scores","Practice one small change"]}
    paragraphs={[
      "Yesterday you raised your voice during a disagreement with a coworker. How often did that happen in earlier disagreements? Pick the closest option from Strongly Disagree to Strongly Agree.",
      "Each standard score comes from 15 items. If your answers pass the quality checks, you get four scores and basic feedback for free. If response quality is low, you’ll see only feedback on your answers’ reliability.",
      "In the sample, the person can name a feeling quickly but often replies in anger. Next time someone presses you for an answer, draft a reply and reread it once you’ve cooled down."
    ]}
    practice={{prompt:"Try it · Which memory tells you whether you noticed an emotion?",hint:"Pick an example to compare the two. This exercise doesn’t count.",choices:[
      ["I knew I felt disappointed","Recognizing what you felt at the time is evidence of emotional self-awareness."],
      ["I told a coworker","That tells you about expressing a feeling. You may have recognized it even if you kept it to yourself."]
    ]}} handoff="Use the setting in the question. If it asks about meeting someone new, think back to a first conversation." examples={examples}
    calculation={{title:"Sample · Self-awareness",rows:[["Add 15 scores","Raw score: 58"],["Convert the total","Standard score: 109"]],note:"A score of 109 is nine points above the reference center of 100.",link:["See the calculation","#eq-scoring"]}}
    sample={{title:"Two scores from one report",detail:"Standard scores range from 55 to 145. Bars start at 55.",min:55,rows:[["Self-awareness",109,145],["Emotion regulation",87,145]],note:"The optional full report includes exercises to try.",link:<SampleLink href="/en/reports/samples/eq" label="View the full sample report"/>}}
    action={action} facts={["60 questions","About 10 minutes","No sign-up"]}/>;
  if(locale==="zh-TW")return <Journey titles={["回想平常的反應","查看四個向度的分數","選一件小事練習"]}
    paragraphs={[
      "昨天和同事意見不合時，你提高了音量。再想想前幾次爭論，你也這樣回應嗎？從「非常不同意」到「非常同意」，選最接近平常反應的一項。",
      "每個向度用 15 題算出原始分數，再換算成標準分數。作答結果可信時，可免費查看四項分數和基本解說。可信度偏低時，只會顯示作答品質回饋。",
      "範例中的人很快就能察覺自己的情緒，卻常在氣頭上回訊息。下次被催促時，可以先打好草稿，等心情平復後再讀一遍，決定要不要送出。"
    ]}
    practice={{prompt:"試選看看 · 要判斷自己有沒有察覺情緒，你會回想哪件事？",hint:"選一項看看差別。這裡是練習，不計分。",choices:[
      ["知道自己很失望","你能說出自己當時的感受，這是情緒覺察的例子。"],
      ["把感受告訴同事","這能看出你願意表達感受。即使沒說出口，你也可能早就察覺了。"]
    ]}} handoff="正式作答時請依題目指定的場合回想。若問初次見面，就回想剛認識時的互動。" examples={examples}
    calculation={{title:"模擬報告 · 自我覺察",rows:[["15 題得分加總","原始分數 58"],["依參考參數換算","標準分數 109"]],note:"109 分比參考中心 100 分高出 9 分。",link:["查看換算過程","#eq-scoring"]}}
    sample={{title:"同一份報告的兩個向度",detail:"標準分數為 55–145 分，長條從 55 分起算",min:55,rows:[["自我覺察",109,145],["情緒調節",87,145]],note:"另購的進階報告也提供具體練習建議。",link:<SampleLink href="/zh-TW/reports/samples/eq" label="查看完整報告範例"/>}}
    action={action} facts={["60 題","約 10 分鐘","免註冊"]}/>;
  return <Journey titles={["按平常的反应选","交卷后看四项分数","从一件小事开始练"]}
    paragraphs={[
      "昨天跟同事争论时，你提高了嗓门。再想几次意见不合的时候，从“非常不同意”到“非常同意”选最像平时的一档。",
      "作答可信时，免费查看四维分数与基础解读。每项用 15 道题算出原始分，再换成标准分。若作答可信度低，只显示作答质量反馈。",
      "样张里的答题人能很快认出自己的情绪，却常在气头上回消息。下次被催促时，可以先写下回复，等心情平复后再读一遍。"
    ]}
    practice={{prompt:"试一试，判断自己能否察觉情绪时，你会想哪件事？",choices:[
      ["知道自己失望了","这能帮你判断自己能否认出当时的感受。"],["告诉了同事","这说明你愿意表达。即使没说出口，也可能早已察觉。"]
    ]}} handoff="试选不计分。正式答题时，请按题目写明的场合回想。" examples={examples}
    calculation={{title:"模拟样张 · 自我觉察",rows:[["15 道题计分后相加","原始分 58"],["按参考参数换算","标准分 109"]],note:"109 比参考中心 100 高 9 分。",link:["查看换算过程","#eq-scoring"]}}
    sample={{title:"同一份样张里的两项表现",detail:"标准分 · 55–145，条形从 55 起算",min:55,rows:[["自我觉察",109,145],["情绪调节",87,145]],note:"可选深度报告中还有具体练习建议。",link:<SampleLink href="/zh/reports/samples/eq"/>}}
    action={action} facts={["60 道题","约 10 分钟","免注册"]}/>;
}
