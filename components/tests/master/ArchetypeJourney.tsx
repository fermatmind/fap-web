import type {ReactNode} from "react";
import {Journey,SampleLink} from "./Journey";

export function ArchetypeJourney({action,examples,locale}:{action:ReactNode;examples:ReactNode;locale:string}){
  if(locale==="en")return <Journey titles={["Recall a choice you made","Review all twelve scores","Compare two motives"]}
    paragraphs={[
      "Your manager assigned you the hardest task last time. Would you still pick it if everyone chose freely? Rate the statement from Not at all like me to Very much like me.",
      "After you finish, you can see all twelve scores for free. We score four questions per archetype on a combined scale of 0–100. Sage and Explorer can both rank high.",
      "When you learn a skill, do you still want to try a different approach once you understand the principle? Think about when you wanted an explanation and when you wanted to experiment."
    ]}
    practice={{prompt:"When a group can choose an easy or a difficult task, the challenge itself draws me in.",hint:"Try an answer to see an example. This exercise doesn’t count.",choices:[
      ["A little like me","You take on hard tasks mostly because nobody else will. How much does the challenge itself appeal to you?"],
      ["Somewhat like me","Sometimes you want to test yourself. Other times you care more about finishing on time."],
      ["Very much like me","You could choose a task you know you can handle, but you keep reaching for the one that stretches you."]
    ]}} handoff="This example shows three of the five options. If your answers vary by setting, consider the past three months as a whole." examples={examples}
    calculation={{title:"Sample report · Sage",rows:[["Four answers","18 points"],["(18 − 4) × 6.25","87.5 points"]],note:"Moving one answer up a step adds 6.25 points to this score.",link:["See scoring rules","#trio-method"]}}
    sample={{title:"Two roles in the same report",detail:"Fit with each role, scored out of 100",rows:[["Sage",87.5,100],["Explorer",75,100]],note:"A 12.5-point gap comes from a difference of just two points in the raw totals.",link:<SampleLink href="/en/reports/samples/archetypes" label="Compare the public sample"/>}}
    action={action} facts={["48 questions","About 10 minutes","No sign-up or email"]}/>;
  if(locale==="zh-TW")return <Journey titles={["回想能自己作主的時候","查看十二項分數","比較同一件事裡的動機"]}
    paragraphs={[
      "上次最難的任務是主管指派的。如果大家自由分工，你還會主動挑它嗎？從「完全不符合」到「非常符合」，選最接近平常情況的一項。",
      "送出後可免費查看十二項原型分數。每個原型各有 4 題，分別換算成 0–100 分。即使智者的分數很高，探索者也可以同時排在前面。",
      "學一項新技能時，弄懂原理後，你還想換個方法試試嗎？回想當時的選擇，看看什麼時候你想找出合理的解釋，什麼時候想親自試出新的可能。"
    ]}
    practice={{prompt:"小組可以選容易或有挑戰的任務時，挑戰本身更能吸引我。",hint:"試選一項，看看哪種情況比較像你。練習不計分。",choices:[
      ["不太符合","你常接下難題，主要是因為沒人接手。想想挑戰本身對你有多大的吸引力。"],
      ["一般符合","有時想試試自己的身手，有時更在意能不能準時完成。"],
      ["非常符合","明明有把握的任務也能選，你卻總想挑戰還沒把握的那一項。"]
    ]}} handoff="這裡只列出五個選項中的三個。不同場合下的做法有差異時，請回想過去三個月的整體情況。" examples={examples}
    calculation={{title:"公開範例 · 智者",rows:[["4 題加總","18 分"],["（18 − 4）× 6.25","87.5 分"]],note:"其中一題提高一級，這個原型的分數就會增加 6.25 分。",link:["查看計分規則","#trio-method"]}}
    sample={{title:"同一份報告中的兩種動機",detail:"符合程度 · 每項滿分 100 分",rows:[["智者",87.5,100],["探索者",75,100]],note:"兩項相差 12.5 分，換算前的 4 題合計只差 2 分。",link:<SampleLink href="/zh-TW/reports/samples/archetypes" label="查看完整報告範例"/>}}
    action={action} facts={["48 題","約 10 分鐘","免註冊、免填電子信箱"]}/>;
  return <Journey titles={["找一次能自己做主的经历","提交后看十二项分数","比较同一件事里的动机"]}
    paragraphs={[
      "上次最难的任务是主管指派的。如果大家自由分工，你还会主动挑它吗？从“完全不符合”到“非常符合”选最像平时的一档。",
      "答完后免费查看十二项分数。每个原型各有四道题，单独换算到 0–100 分。即使智者得分很高，探索者也可以同时排在前面。",
      "学一项新技能时，弄懂原理后，你还想换种方法试试吗？把两项放在一起看，能分清自己何时想弄明白，何时想试出新可能。"
    ]}
    practice={{prompt:"小组可以选容易或有挑战的任务时，挑战本身更能吸引我。",choices:[
      ["不太符合","你常接难题，却主要因为没人接手。想想挑战本身对你的吸引力。"],
      ["一般符合","有时想试试自己的本事，有时更看重能否按时做完。"],
      ["非常符合","有把握的任务也能选，你却总想试试还没有把握的那一个。"]
    ]}} handoff="这里只演示五档中的三档，选择不计分。" examples={examples}
    calculation={{title:"公开样张 · 智者",rows:[["四道题的合计","18 分"],["（18 − 4）× 6.25","87.5 分"]],note:"一题提高一档，这项分数增加 6.25 分。",link:["查看计分规则","#trio-method"]}}
    sample={{title:"同一份样张里的两种动机",detail:"符合程度 · 每项满分 100",rows:[["智者",87.5,100],["探索者",75,100]],note:"两项相差 12.5 分，四道题的合计只差 2 分。",link:<SampleLink href="/zh/reports/samples/archetypes"/>}}
    action={action} facts={["48 道题","约 10 分钟","免注册、免填邮箱"]}/>;
}
