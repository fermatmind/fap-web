import type {ReactNode} from "react";
import {Journey,SampleLink} from "./Journey";

export function DiscJourney({action}:{action:ReactNode}){
  return <Journey titles={["回想几次分工","检查回答后提交","把接近的两项一起看"]}
    paragraphs={[
      "工作和生活中的做法差别大时，选一个熟悉的合作场景。每题从“几乎从不”到“几乎总是”选一档，选好自动进入下一题。",
      "选错可以点“上一题”。答完第 60 题，还能在“检查回答”里点题号修改。提交后，系统把每项的 15 道题分别换算成报告分。",
      "免费查看四项分数和基础解读。样张里推进处理和表达带动只差 5 分。回想最近一次讨论，你提出方案后，有没有邀请同事补充意见？"
    ]}
    practice={{prompt:"新任务还没人接手时，我会提出先做哪一步。",choices:[
      ["很少","上周主动提过一次，平时多半等别人先开口，就可以这样选。"],
      ["有时","有几次你先提了建议，另一些时候你等大家商量好再行动。"],
      ["经常","如果多数时候都是你先提出下一步，这一档更贴近你的习惯。"]
    ]}} handoff="这里只试选其中三档，不计分。正式作答有五档。"
    calculation={{title:"合成样张 · 推进处理（D）",rows:[["统一计分方向后相加","65 分"],["（65 − 15）÷ 60 × 100","83.3 分"]],note:"原始分为 15–75 分，报告分为 0–100 分。",link:["查看完整计分规则","#questionnaire-method"]}}
    sample={{title:"同一份报告中最常用的两种做法",detail:"行为频率 · 各项独立计分，满分 100",precision:1,rows:[["D 推进处理",83.3,100],["I 表达带动",78.3,100]],note:"可选深度报告提供更多合作场景和沟通练习。",link:<SampleLink href="/zh/reports/samples/disc?version=2"/>}}
    action={action} facts={["60 道题","约 5–8 分钟","免注册"]}/>;
}
