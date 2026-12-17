import type {ReactNode} from "react";
import {Journey,SampleLink} from "./Journey";

export function CareerJourney({action,locale}:{action:ReactNode;locale:string}){
  if(locale==="en")return <Journey action={action} facts={["94 questions","12–15 minutes","No sign-up"]}
    titles={["Rate your interest","Know when to skip","Explore a job suggestion"]}
    paragraphs={[
      "Would you enjoy fixing a door that won’t close? Even if you’ve never used a hand tool, imagine someone showing you how. Would you want to try it yourself?",
      "The middle option counts toward your average. A skipped question doesn’t. You need to answer at least six of the seven questions in each interest area.",
      "Your free report includes all six interest scores and a career shortlist. In this example, Investigative and Realistic lead. Look for a job where you can track down a problem and test a fix yourself."
    ]}
    practice={{prompt:"Try it. How would you answer if you felt neutral about fixing the door?",hint:"Choose an option to see how it works. This practice question doesn’t count.",choices:[
      ["No clear preference","You can picture the task and feel neutral about it. This answer counts as 3 points on the test."],
      ["Skip","If you can’t picture the task, you can skip it in the questionnaire. It won’t be scored as a 3."]
    ]}}
    handoff="Answer the first question on this page to continue at question 2 with your answer saved. If you have a draft, you’ll resume where you left off."
    calculation={{title:"Seven questions in one area",rows:[["Skip one","Six count"],["Skip two","One more needed"]],note:"If you’re short, go back and answer another question in that area. The last eight questions cover your circumstances and don’t affect scores.",link:["How scoring works","#career-scoring"]}}
    sample={{title:"Sample report · Top interests",detail:"Fictional example on a 0–100 scale",rows:[["Investigative",100,100],["Realistic",75,100]],note:"An optional one-time purchase adds five work style scales, six working conditions and a seven-day plan to test your choices.",link:<SampleLink href="/en/reports/samples/career94" label="View the full sample report"/>}}/>;
  if(locale==="zh-TW")return <Journey action={action} facts={["94 題","約 12–15 分鐘","免註冊"]}
    titles={["想想自己喜不喜歡做","分清楚中間選項和跳題","對照職缺的工作內容"]}
    paragraphs={[
      "第一題問你喜不喜歡用手工具修好一扇關不嚴的門。就算沒學過木工，也可以想想看，有人教你的話，你會想動手試試嗎？",
      "正式作答時，選中間選項會計入平均分數，跳過的題目則不計入。每類興趣有 7 題，至少要答 6 題。",
      "交卷後可免費查看完整興趣報告和初步職涯方向。範例中的研究型和實作型分數最高，可以先找需要查明問題、再動手測試解法的工作。"
    ]}
    practice={{prompt:"試選看看：對修門沒有特別的好惡，該怎麼選？",hint:"點選下方選項看差別。這裡是練習，不計分。",choices:[
      ["沒有明顯偏好","想得出修門的情景，談不上喜歡或討厭，就選這一項。正式作答時算 3 分。"],
      ["跳過","還想像不出來，可以在正式問卷跳過這題。這題不會當成 3 分。"]
    ]}}
    handoff="在本頁回答第一題後，答案會帶到正式問卷，從第 2 題繼續。若已有草稿，會先恢復進度。"
    calculation={{title:"同一類興趣的 7 題",rows:[["跳過 1 題","計入 6 題"],["跳過 2 題","還差 1 題"]],note:"未滿 6 題就要補答。最後 8 題用來了解你目前的處境，不計分。",link:["查看 94 題計分方式","#career-scoring"]}}
    sample={{title:"虛構範例 · 得分最高的兩類興趣",detail:"六類興趣各為 0–100 分",rows:[["研究型",100,100],["實作型",75,100]],note:"進階報告可單次購買，包含五種工作方式、六項工作條件和七天驗證計畫。",link:<SampleLink href="/zh-TW/reports/samples/career94" label="查看完整報告範例"/>}}/>;

  return <Journey action={action} facts={["94 题","约 12–15 分钟","免注册"]}
    titles={["按自己的喜好作答","了解哪些回答会计分","对照报告挑选岗位"]}
    paragraphs={[
      "先想象自己在做这件事，按喜欢程度选择。比如修好一扇关不严的门，即使你没学过木工，也可以想想自己愿不愿试。",
      "正式作答页可以跳过拿不准的题。每类兴趣有 7 题，至少要回答 6 题。选中间档会计入平均分，跳过则不计入。",
      "交卷后免费查看完整兴趣报告。样张里，研究型和现实型排在前两位，可以先找既要查明原因、又能动手验证的岗位。"
    ]}
    practice={{prompt:"作答练习 · 对修门没明显喜好，怎么选？",choices:[
      ["无明显偏好","你对修门有判断，喜欢和不喜欢都谈不上。正式作答时，这一档按 3 分计算。"],
      ["跳过","如果还想象不出这项活动，正式作答时可以跳过。它不会被算成 3 分。"]
    ]}}
    handoff="在本页首题选好答案后，会带着答案进入正式作答页，从第 2 题继续。"
    calculation={{title:"同一类兴趣 · 7 道题",rows:[["跳过 1 题","计入 6 题"],["跳过 2 题","还差 1 题"]],note:"作答数量不足时，需补答该类题目。最后 8 题了解你的处境，不计分。",link:["查看 94 题计分说明","#career-scoring"]}}
    sample={{title:"虚构样张 · 两项领先兴趣",detail:"六类兴趣各自按 0–100 分显示",rows:[["研究型",100,100],["现实型",75,100]],note:"五种工作方式、六项工作条件和七天验证计划可按次解锁。",link:<SampleLink href="/zh/reports/samples/career94"/>}}/>;
}
