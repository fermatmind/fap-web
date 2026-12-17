import {CareerScience} from "./CareerScience";
import {ArchetypeReasons} from "./ArchetypeReasons";
import {DiscReasons} from "./DiscReasons";
import {EqReasons} from "./EqReasons";
import {EnneagramReasons} from "./EnneagramReasons";
import {BigFiveReasons} from "./BigFiveReasons";
import {CognitiveReasons} from "./CognitiveReasons";
import {HollandReasons} from "./HollandReasons";
import {CareerReasons} from "./CareerReasons";
import {JobDecision} from "./JobDecision";
import {ArchetypeDecision} from "./ArchetypeDecision";
import {DiscDecision} from "./DiscDecision";
import {EqDecision} from "./EqDecision";
import {EnneagramDecision} from "./EnneagramDecision";
import {BigFiveDecision} from "./BigFiveDecision";
import { CognitiveDecision } from "./CognitiveDecision";
import { HollandDecision } from "./HollandDecision";
import { JobChange } from "./JobChange";
import { JobScoring } from "./JobScoring";
import { ArchetypeChoice } from "./ArchetypeChoice";
import { DiscChoice } from "./DiscChoice";
import { EqChoice } from "./EqChoice";
import { EnneagramChoice } from "./EnneagramChoice";
import { BigFiveChoice } from "./BigFiveChoice";
import { CareerChoice } from "./CareerChoice";
import { JobMix } from "./JobMix";
import dimensions from "./dimensions.module.css";
import { JobDefinition } from "./JobDefinition";
import type { ReactNode } from "react";
import type { ChapterHeading } from "@/content/tests/flagship/schema";
import content from "@/content/tests/zh-reading.json";
import {MasterSection} from "./CoreMasterShell";
import labels from "@/content/tests/iq-master/layout.zh.json";
import opening from "./opening.module.css";
import s from "./reading.module.css";

type Chapter = Pick<ChapterHeading,"title"|"question"|"id"|"tone"> & { comparisonLead?:string; body: ReactNode; opening?:boolean; dimensions?:boolean; styleSlot?: string };

function article(id:string,key:keyof typeof content):Chapter {
 const {title,lead,items}=content[key];
 return {id,title,question:"",tone:"warm",body:<div className={s.guide}>
 <p>{lead}</p><ol>{items.map(([name,detail,href],i)=><li key={name}><span aria-hidden="true">0{i+1}</span><h3>{href?<a href={href}>{name}</a>:name}</h3><p>{detail}</p></li>)}</ol></div>};
}
// Anchor IDs survive translations and changes to the original chapter order.
export const order={
  "career": [
    "career-results-title",
    "career-definition",
    "career-matrix-title",
    "reading-choice",
    "career-scoring",
    "career-jobs",
    "career-scenario-title",
    "sample-comparison",
    "career-start",
    "career-evidence",
    "reading-fermat",
    "career-theory",
    "career-seven-days",
    "career-tradeoffs"
  ],
  "holland": [
    "holland-deliverables",
    "holland-history",
    "holland-careers",
    "holland-comparison",
    "holland-method",
    "holland-role-stories",
    "holland-life-stages",
    "reading-choice",
    "holland-flow",
    "holland-measurement-evidence",
    "reading-fermat",
    "holland-fit",
    "holland-evidence",
    "faq-riasec-code"
  ],
  "big5": [
    "how-it-works",
    "why-choose",
    "trio-exploration",
    "reading-choice",
    "big5-scoring",
    "big5-stories",
    "big5-retest",
    "big5-action",
    "big5-start",
    "big5-standardization",
    "reading-fermat",
    "big5-model",
    "big5-application",
    "trio-insight"
  ],
  "enneagram": [
    "trio-results",
    "what-it-is",
    "trio-exploration",
    "reading-choice",
    "trio-method",
    "history",
    "contexts",
    "enneagram-science",
    "choose-version",
    "why-choose",
    "reading-fermat",
    "enneagram-model",
    "enneagram-application",
    "profiles"
  ],
  "eq": [
    "how-it-works",
    "eq-basics",
    "trio-exploration",
    "reading-choice",
    "eq-scoring",
    "eq-stories",
    "eq-retest",
    "eq-practice",
    "eq-start",
    "eq-standardization",
    "reading-fermat",
    "trio-method",
    "eq-application",
    "trio-insight"
  ],
  "disc": [
    "questionnaire-results",
    "questionnaire-purpose",
    "disc-directions",
    "reading-choice",
    "questionnaire-method",
    "disc-stories",
    "disc-context",
    "questionnaire-reading-scope",
    "disc-steps",
    "disc-evidence",
    "reading-fermat",
    "disc-framework",
    "disc-cooperation",
    "disc-examples"
  ],
  "cognitive": [
    "benefits",
    "compare",
    "functions",
    "apply",
    "scoring",
    "scenario",
    "retest",
    "reading-choice",
    "start",
    "validity",
    "reading-fermat",
    "balance",
    "limits",
    "sample"
  ],
  "archetypes": [
    "trio-results",
    "what-is-jung",
    "trio-exploration",
    "reading-choice",
    "trio-method",
    "history",
    "contexts",
    "trio-insight",
    "choose-version",
    "why-choose",
    "reading-fermat",
    "jung-evidence",
    "jung-application",
    "profiles"
  ]
};
export function readingPlan(product:keyof typeof order,chapters:readonly ChapterHeading[],body:Record<string,ReactNode>){
 const byId=new Map(chapters.map(c=>[c.id,c]));
 return order[product].map(id=>{
  if(id==="reading-choice" && product==="career")return {id,tone:"warm" as const,title:content.career.title,question:"选职业时，哪些工具能帮上忙？",comparisonLead:"想弄清喜欢做什么，可以先做霍兰德。已经有几个方向，想比较哪种工作更适合自己的生活，可以做职业规划测试。手里有两个具体岗位时，直接比较职责更有用。担心工作变化，可以从每天的任务看 AI 的影响。",body:<CareerChoice/>};
  if(id==="reading-choice" && product==="big5")return {id,tone:"warm" as const,title:content.big5.title,question:"同一个人，为什么测出不同的结果？",comparisonLead:"“我开会不爱发言，但很喜欢和朋友聊天。”想看这两种表现各有多明显，可以先看大五人格。想了解习惯怎样整理想法，可以看 MBTI。关心开会时怎样配合，或自己为什么犹豫，再考虑 DISC 或九型人格。",body:<BigFiveChoice/>};
  if(id==="reading-choice" && product==="enneagram")return {id,tone:"warm" as const,title:content.enneagram.title,question:"同样是反复检查，想弄清哪件事？",comparisonLead:"同事临时改了方案，你把整份文档重新检查了一遍。想理解自己为什么放心不下，先看九型。想知道自己做事一贯有多仔细，可以看大五。若你和同事常为复核进度起争执，可以用 DISC 讨论分工。",body:<EnneagramChoice/>};
  if(id==="reading-choice" && product==="eq")return {id,tone:"warm" as const,title:content.eq.title,question:"在线情商测试有哪些题型？",comparisonLead:"听到“这次交付不行”，你通常会怎么回？如果换个问法，哪种回应更合适？前一句请你回忆平时的习惯，后一句请你判断做法的效果。情商自评和情境判断分别回答这两个问题。",body:<EqChoice/>};
  if(id==="reading-choice" && product==="disc")return {id,tone:"warm" as const,title:content.disc.title,question:"团队沟通不顺，先做哪种测试？",comparisonLead:"项目要延期一天，有人先报新日期，有人先问客户会受什么影响。想讨论谁来通知、怎样配合，可以先看 DISC。想弄清自己为什么一听质疑就着急，可以看情商。要了解不同场合下的做事习惯，再看大五人格。",body:<DiscChoice/>};
  if(id==="reading-choice" && product==="archetypes")return {id,tone:"warm" as const,title:content.archetypes.title,question:"同样叫荣格测试，分别在问什么？",comparisonLead:"团队准备换一套工作流程，你主动约同事试用。想弄清自己为什么总愿意接下这样的角色，可以选荣格十二原型。想回看自己怎样收集信息、比较方案和作出判断，可以选荣格八维。",body:<ArchetypeChoice/>};
  if(id==="reading-choice" && product==="holland")return {id,tone:"warm" as const,title:content.holland.title,question:"IAS 和 IAC 怎么选岗位？",body:<HollandDecision/>};
  if(id==="reading-choice" && product==="cognitive")return {id,tone:"warm" as const,title:content.cognitive.title,question:"功能排序和主导功能",body:<CognitiveDecision/>};
  if(id==="reading-choice")return article(id,product);
  if(product==="career" && id==="reading-fermat")return {id,title:content.careerWhy.title,question:"从职业兴趣到岗位选择",tone:"warm" as const,comparisonLead:"费马职业规划测试用 94 道题，帮你把喜欢的任务、习惯的工作方式和现实条件分开看。免注册交卷后，免费查看完整兴趣报告和初步职业建议。按次选购的深度报告还提供工作方式、六项工作条件和七天验证计划。",body:<CareerReasons/>};
  if(product==="holland" && id==="reading-fermat")return {id,title:content.hollandWhy.title,question:"从六维兴趣到一次试做",tone:"warm" as const,comparisonLead:"费马霍兰德职业兴趣测试让你给 60 项活动打分。免注册完成后，免费查看 RIASEC 六维分数、三字代码和基础解读。六项分数都会保留，方便你比较并列的兴趣，也能找到没排进前三却想尝试的活动。",body:<HollandReasons/>};
  if(product==="cognitive" && id==="reading-fermat")return {id,title:content.cognitiveWhy.title,question:"从八项分数回看一次决定",tone:"warm" as const,comparisonLead:"费马荣格八维测试用 64 道情境题，帮你回顾近三个月常用的思考方式。免注册答完就能免费查看八项分数、排序、图谱和三组平衡。按次选购的完整报告还包含沟通示例和五步行动计划。",body:<CognitiveReasons/>};
  if(product==="big5" && id==="reading-fermat")return {id,title:content.big5Why.title,question:"从五维轮廓到 30 个侧面",tone:"warm" as const,comparisonLead:"费马大五人格测试用 90 道题描绘你的五维人格轮廓。免注册完成后，免费查看五维分数和基础解读。按次选购的完整报告把每个维度分成六个侧面，帮你看清同一维度下有哪些不同的习惯。",body:<BigFiveReasons/>};
  if(product==="enneagram" && id==="reading-fermat")return {id,title:content.enneagramWhy.title,question:"从相同的行为看不同的动机",tone:"warm" as const,comparisonLead:"费马九型人格测试用 105 道题分别计算九种动机的分数。免注册完成后，免费查看九项分数、领先候选和近分提示。按次选购的完整报告还提供关系、工作和压力情境练习。",body:<EnneagramReasons/>};
  if(product==="eq" && id==="reading-fermat")return {id,title:content.eqWhy.title,question:"从四维自评到一次对话",tone:"warm" as const,comparisonLead:"费马情商测试把 60 道题分成四组。免注册作答，结果可信时免费查看四维分数和基础解读。可信度低时只提供作答质量反馈。需要具体练习时，可以按次购买含行动建议的完整报告。",body:<EqReasons/>};
  if(product==="disc" && id==="reading-fermat")return {id,title:"为什么选择费马 DISC 测试？",question:"从四种行为到一次工作汇报",tone:"warm" as const,comparisonLead:"费马 DISC 测试用 60 道题回顾你近三个月的合作习惯。无需注册，答完后免费查看四项分数、行为风格组合和基础解读。想把结果用在日常协作里，还可以按次选购含沟通练习的深度报告。",body:<DiscReasons/>};
  if(product==="archetypes" && id==="reading-fermat")return {id,title:content.archetypesWhy.title,question:"从领先原型到一次新尝试",tone:"warm" as const,comparisonLead:"费马荣格十二原型测试用 48 道自评题，帮你比较自己对十二种角色的认同程度。免注册答完后，免费查看十二项分数、整体轮廓和领先排序。按次选购的完整报告还提供场景练习。",body:<ArchetypeReasons/>};
  if(id==="reading-fermat")return article(id,`${product}Why`);
  const c=byId.get(id);
  if(!c||body[id]==null)throw new Error("Missing landing chapter "+product+"/"+id);
  if(product==="cognitive" && id==="start")return {...c,tone:"warm" as const,question:"从情境回忆到八维图谱",comparisonLead:"荣格八维测试共 64 道情境题，约需 13 分钟，无需注册。回顾近三个月，区分偶尔做过的事和经常主动做的事。",styleSlot:c.number,body:body[id]};
  if(product==="cognitive" && id==="balance")return {...c,question:"功能顺序的理论依据",comparisonLead:"读荣格八维报告，可以先看八项自报频率，再比较功能轴两端的做法。三组平衡用均值概括分数差异，16 型参考顺序则来自类型动力学的解释框架。两者回答的是不同问题。",styleSlot:c.number,body:body[id]};
  if(product==="cognitive" && id==="sample")return {...c,question:"荣格八维报告怎么看？",comparisonLead:"完成 64 道情境题后，先看免费图谱上自己常用的做法，再看哪些功能得分接近。下面用同一份虚构报告，演示怎样从八项分数读到具体行为，以及为什么报告里的两种顺序会不一样。",styleSlot:c.number,body:body[id]};
  if(product==="cognitive" && id==="limits")return {...c,question:"从八维分数到一次交接",comparisonLead:"从报告中选一个经常遇到的情境，只换一个动作，给对方一个可以核对的结果。比如工作交接时，请同事复述下一步，就能发现你以为说清楚、对方却仍拿不准的地方。",styleSlot:c.number,body:body[id]};
  if(product==="cognitive" && id==="validity")return {...c,question:"自报频率、分差与复测",comparisonLead:"荣格八维测试能帮你梳理近三个月常用的信息收集和判断方式。费马把 64 道题的回答换算成八项频率分数。要看结果有多贴近自己，可以先找一件真实发生的事，分清你用了哪种做法、最后做得怎么样。",styleSlot:c.number,body:body[id]};
  if(product==="cognitive" && id==="scoring")return {...c,question:"一档频率相差多少分？",comparisonLead:"荣格八维的 64 道题分别计算八项自报频率。50 分是量尺的中点，把某一道题调高一档，只会改变这一项的分数。",styleSlot:c.number,body:body[id]};
  if(product==="cognitive" && id==="apply" && "lead" in c && typeof c.lead==="string")return {...c,comparisonLead:c.lead,styleSlot:c.number,body:body[id]};
  if(product==="holland" && id==="holland-measurement-evidence")return {...c,question:"测量证据与结果边界",comparisonLead:"在线霍兰德测试能梳理你这次作答里对六类工作活动的喜好。分数差几分，三字代码就可能换序。要判断这种差别有多稳定，得看你回答了哪些题，以及这套题本在相应人群中的测量证据。",styleSlot:c.number,body:body[id]};
  if(product==="holland" && id==="holland-evidence")return {...c,question:"兴趣、表现与持续投入",comparisonLead:"职业兴趣与工作表现、满意度都有一定关联。了解一个人喜欢什么，再看工作环境是否经常提供这些活动，比只看兴趣分更有助于理解表现。选专业时，可以把兴趣换成具体任务，先试一次，再看看还想不想继续。",styleSlot:c.number,body:body[id]};
  if(product==="holland" && id==="faq-riasec-code")return {...c,question:"六维分数接近时，三字代码怎么读？",comparisonLead:"完成 60 题后，免费查看六项兴趣分、三字代码和基础解读。先看公开样张里哪几项分数最高，再比较第三和第四名的差距。两项接近时，第四名的活动也值得试。",styleSlot:c.number,body:body[id]};
  if(product==="holland" && id==="holland-fit")return {...c,question:"六种兴趣怎样关联？",comparisonLead:"霍兰德职业兴趣测试依据 RIASEC 理论。它用同一组六类活动描述个人兴趣和职业环境，让你能把愿意做的事与岗位上常做的事放在一起比较。六边形进一步表示，哪些兴趣在人群中往往更容易一同出现。",styleSlot:c.number,body:body[id]};
  if(product==="holland" && id==="holland-flow")return {...c,tone:"warm" as const,question:"从作答到六维兴趣报告",comparisonLead:"霍兰德职业兴趣测试共 60 题，按你对每项工作活动的喜欢程度作答。无需注册，约 8 分钟可完成，交卷后即可查看兴趣报告。",styleSlot:c.number,body:body[id]};
  if(product==="holland" && id==="holland-method")return {...c,question:"原始分怎样变成六维兴趣分？",comparisonLead:"霍兰德 60 题分成六组，每组 10 题。把同一组的答案相加，就可以算出这一类活动的兴趣分。",styleSlot:c.number,body:body[id]};
  if(product==="holland" && id==="holland-comparison")return {...c,question:"霍兰德、职业测试和 MBTI 怎么选？",comparisonLead:"霍兰德报告里的职业值得列入备选。判断一个岗位是否适合你，先查你喜欢的活动在日常工作里占多少时间。要是你已经知道自己喜欢做什么，困扰你的是工作节奏或入行要求，就可以换一种工具核实。",styleSlot:c.number,body:body[id]};
  if(product==="enneagram" && id==="enneagram-science")return {...c,question:"九型理论有哪些研究支持？",styleSlot:c.number,body:<EnneagramDecision/>};
  if(product==="enneagram" && id==="choose-version")return {...c,question:"从作答到九项动机报告",comparisonLead:"九型人格测试共 105 题，通常约需 12 分钟。无需注册或填写邮箱，按你对每句话的认同程度作答，交卷后查看九项动机分数。",styleSlot:c.number,body:body[id]};
  if(product==="enneagram" && id==="profiles")return {...c,question:"一项突出和多项接近，读法有什么不同？",comparisonLead:"完成 105 道题后，免费报告会列出九项动机分数，标出领先候选，提示哪些分数接近。先读固定公开样张，再切换两组教学示例，比较同一条 0–100 分量尺上，九项分数分布得有多开。",styleSlot:c.number,body:body[id]};
  if(product==="enneagram" && id==="enneagram-application")return {...c,question:"从一次摩擦看自己的顾虑",comparisonLead:"用九型人格结果回看一次争执，先弄清自己当时最担心什么，再试着改变一个条件。看看什么变化能让你松一口气，什么问题需要直接问对方。",styleSlot:c.number,body:body[id]};
  if(product==="enneagram" && id==="enneagram-model")return {...c,question:"九个类型怎样相互关联？",comparisonLead:"九型人格理论用核心型描述反复出现的动机，用圆周上的两个邻位讨论侧翼，用图内的连线讨论人在压力或放松时可能出现的变化。要分清这些关系，可以先从一个编号出发，分别沿圆周和内部连线找一遍。",styleSlot:c.number,body:body[id]};
  if(product==="enneagram" && id==="why-choose")return {...c,question:"怎样判断结果有多可信？",comparisonLead:"九型人格测试能帮你比较自己对九种动机描述的认同程度。费马 105 题把高分项列为候选，分差用来安排阅读顺序。即使第一项明显领先，也无法从分差推算出你属于这一型的概率。",styleSlot:c.number,body:body[id]};
  if(product==="enneagram" && id==="trio-method")return {...c,question:"为什么累计分高，排名却靠后？",comparisonLead:"九型人格测试把 105 道题的回答分别加权。每一型涉及的题目和权重不同，得先把累计分换到同一条量尺上，才能比较九种动机。",styleSlot:c.number,body:body[id]};
  if(product==="big5" && id==="big5-action")return {...c,question:"尽责性和表现的关系",styleSlot:c.number,body:<BigFiveDecision/>};
  if(product==="big5" && id==="big5-start")return {...c,tone:"warm" as const,question:"从作答到五维人格报告",comparisonLead:"大五人格测试共 90 题，约需 11 分钟，无需注册。按日常的想法、感受和做法作答，交卷后免费查看五维分数和基础解读。",styleSlot:c.number,body:body[id]};
  if(product==="big5" && id==="trio-insight")return {...c,question:"为什么总分和侧面分数相差很大？",comparisonLead:"做完 90 题，先在免费报告中看五个维度的分数和基础解读。如果某一项和自己的印象不同，可以在选购的完整报告中查看它的六个侧面。下面用同一份公开样张，看看哪些差别值得留意。",styleSlot:c.number,body:body[id]};
  if(product==="big5" && id==="big5-application")return {...c,question:"看完报告，下一步怎么做？",comparisonLead:"大五人格报告能帮你从平常的习惯里找线索。面对临时加单、工作拖延或家务分歧，先分清自己当时的反应和实际限制，再试一个可以观察结果的做法。",styleSlot:c.number,body:body[id]};
  if(product==="big5" && id==="big5-model")return {...c,question:"五个维度和 30 个侧面有什么关系？",comparisonLead:"大五人格测试采用五因素模型。人们描述性格时，有些表现常常一起出现，比如喜欢结交朋友和乐于参加集体活动。研究者用五个宽泛维度概括这些相关的倾向，再用侧面描述更具体的差异。",styleSlot:c.number,body:body[id]};
  if(product==="big5" && id==="big5-standardization")return {...c,question:"测量证据与结果边界",comparisonLead:"在线大五人格测试能帮你梳理平时的行为和感受。读费马 90 题报告时，先确认分数和谁比较，再看哪些情境影响了你的回答。要判断分数有多稳定、能支持哪些结论，还需要这份问卷在相应人群和用途上的证据。",styleSlot:c.number,body:body[id]};
  if(product==="big5" && id==="big5-scoring")return {...c,question:"均分怎样换成百分位？",comparisonLead:"费马大五人格测试先用 90 道题算出 30 个侧面的均分，再把每个维度下的六个侧面取平均。报告读数还取决于有没有适用的参照样本。",styleSlot:c.number,body:body[id]};
  if(product==="archetypes" && id==="trio-insight")return {...c,styleSlot:c.number,body:<ArchetypeDecision/>};
  if(product==="disc" && id==="questionnaire-reading-scope")return {...c,styleSlot:c.number,body:<DiscDecision/>};
  if(product==="eq" && id==="eq-practice")return {...c,styleSlot:c.number,body:<EqDecision/>};
  if(product==="eq" && id==="trio-insight")return {...c,question:"从分数读懂情绪反应",comparisonLead:"完成 60 道题后，先看作答质量。可信度低时只提供质量反馈，作答可信时可以免费查看四维分数和基础解读。下面用同一份公开模拟样张，看看从察觉情绪到作出回应，哪一步更值得留意。",styleSlot:c.number,body:body[id]};
  if(product==="eq" && id==="eq-application")return {...c,comparisonLead:"先挑一段你想重新谈一次的对话。回想当时发生了什么，再看 EQ60 报告里哪一项能帮你找到下一步。即使共情理解得分较高，你对别人心情的猜测也需要向本人核实。",styleSlot:c.number,body:body[id]};
  if(product==="eq" && id==="trio-method")return {...c,question:"从情绪智力到四维自评",comparisonLead:"费马 EQ60 借鉴情绪智力研究，用自我觉察、情绪调节、共情理解和关系管理四个维度描述日常反应。60 道题都请你根据平时的表现选择同意程度。理解分数时，先分清自己怎样看待一件事，以及当时实际做了什么。",styleSlot:c.number,body:body[id]};
  if(product==="eq" && id==="eq-standardization")return {...c,question:"标准分差一两分，值得在意吗？",comparisonLead:"费马情商测试能帮你梳理自己在情绪和沟通上的习惯。想知道自己能否准确读懂别人的感受，还得听听当事人怎么说。即使每次自评都很接近，也可能每次都误会了对方。",styleSlot:c.number,body:body[id]};
  if(product==="eq" && id==="eq-start")return {...c,tone:"warm" as const,question:"从日常反应到四维结果",title:"情商测试怎么做？需要多长时间？",comparisonLead:"费马情商测试共 60 道自评题，约需 10 分钟，免注册。读完每句话，想想它有多符合你平时的表现，再从五档中选一档。",styleSlot:c.number,body:body[id]};
  if(product==="eq" && id==="eq-scoring")return {...c,comparisonLead:"公开模拟样张里，自我觉察的原始分是 58，报告却显示 109。前一个数字来自 15 道题的得分相加，后一个数字还用到了参考参数。",styleSlot:c.number,body:body[id]};
  if(product==="disc" && id==="disc-evidence")return {...c,question:"行为自评、分差与复测",comparisonLead:"费马 DISC 测试能帮你梳理近三个月在团队里常用的做法。想知道自己能否按期交付、带好团队，还得看任务难度、资源和实际表现。四项自评分数能解释你习惯怎样推进工作，无法单独预测工作绩效。",styleSlot:c.number,body:body[id]};
  if(product==="disc" && id==="disc-examples")return {...c,question:"最高分一样，为什么解读不同？",comparisonLead:"答完 60 题，先看免费报告里的四项自评分数。最高项告诉你哪类行为最常出现，再把其余三项分别和最高项比较。下面三份模拟答卷里，前两份只有 I 的分数不同，第三份的四项分数很接近。",styleSlot:c.number,body:body[id]};
  if(product==="disc" && id==="disc-cooperation")return {...c,question:"从四项分数到会议分工",comparisonLead:"用自己的 DISC 分数，挑一个可以调整的沟通习惯。比如你习惯一开会就提方案，下次提完建议，留一分钟问同事还有什么顾虑。会后看看，哪条反馈真的改变了方案？",styleSlot:c.number,body:body[id]};
  if(product==="disc" && id==="disc-framework")return {...c,question:"四个分数和 15 种组合有什么关系？",comparisonLead:"DISC 用四个维度描述合作中的行为。费马分别记录你多常推动决定、带动讨论、支持同伴和核对细节。报告保留四项分数，再把靠近最高分的几项放在一起解读，因此同一个人可以读到多种行为倾向。",styleSlot:c.number,body:body[id]};
  if(product==="disc" && id==="disc-steps")return {...c,tone:"warm" as const,question:"从作答到四维行为报告",comparisonLead:"做完 60 道 DISC 测试题约需 5–8 分钟，免注册。回想近三个月和别人一起完成任务的经历，按每种做法出现的频率回答。",styleSlot:c.number,body:body[id]};
  if(product==="disc" && id==="questionnaire-method")return {...c,comparisonLead:"答完 60 道题后，系统分别计算 D、I、S、C 四项分数。每项有 15 道题，其中 11 道正向计分，4 道反向计分。",styleSlot:c.number,body:body[id]};
  if(product==="archetypes" && id==="profiles")return {...c,question:"从领先角色到完整分布",comparisonLead:"完成 48 道题，可以免费查看十二项分数和领先排序。分数越高，表示你这次越认同这类角色描述。先比较前两项，再看最高与最低相隔多远。下面用一份公开样张和两组教学示例演示。",styleSlot:c.number,body:body[id]};
  if(product==="archetypes" && id==="jung-application")return {...c,comparisonLead:"同一个动作可以有几种理由。把荣格十二原型的高分项放回一段实际经历，找出当时在意的事，再试着把它说成一句对方能回应的话。",styleSlot:c.number,body:body[id]};
  if(product==="archetypes" && id==="jung-evidence")return {...c,question:"从角色动机到研究证据",comparisonLead:"现有研究不足以用荣格原型分数预测个人绩效或工作满意度。觉得自己有能力找到工作、喜欢现在的工作、实际把工作做好，需要分别收集证据。理解十二原型，可以从一个动作背后可能存在的几种动机开始。",styleSlot:c.number,body:body[id]};
  if(product==="archetypes" && id==="why-choose")return {...c,question:"测量证据与结果边界",comparisonLead:"费马 48 题能帮你梳理过去三个月里，哪些角色最符合你对自己的描述。要判断这些分数能否稳定重现、能否区分相近的动机，需要看同一份问卷在相应人群中的研究。",styleSlot:c.number,body:body[id]};
  if(product==="archetypes" && id==="choose-version")return {...c,tone:"warm" as const,comparisonLead:"荣格十二原型测试共 48 道题，约需 10 分钟。回想过去三个月的日常选择，判断每句话和自己的表现有多相符。",styleSlot:c.number,body:body[id]};
  if(product==="archetypes" && id==="trio-method")return {...c,question:"四道题为什么能算出 87.5 分？",comparisonLead:"费马 48 题把每个原型的四次选择换算成一项独立分数。样张里智者和探索者相差 12.5 分，四道题的合计其实只差 2 分。",styleSlot:c.number,body:body[id]};
  if(product==="career" && id==="career-start")return {...c,tone:"warm" as const,question:"从工作活动到职业报告",comparisonLead:"费马职业测试共 94 题，依次了解活动兴趣、工作方式、工作条件和当前处境。免注册开答，建议预留 12–15 分钟。",styleSlot:c.number,body:body[id]};
  if(product==="career" && id==="career-seven-days")return {...c,question:"从兴趣契合到七天验证",comparisonLead:"兴趣与工作环境越契合，整体工作满意度平均略高。要判断自己是否愿意长期做这份工作，可以用七天核对两件事。你喜不喜欢反复做这些任务？团队的节奏和条件能否接受？",styleSlot:c.number,body:body[id]};
  if(product==="career" && id==="career-tradeoffs")return {...c,question:"职业测试报告怎么看？",comparisonLead:"完成 94 题后，免费查看完整兴趣报告和初步职业建议。按次选购深度报告，还能对照工作方式和六项工作条件。先用同一份公开样张看看，为什么喜欢一份工作的内容，却可能不想接受这份工作。",styleSlot:c.number,body:body[id]};
  if(product==="career" && id==="career-theory")return {...c,question:"职业规划测试依据哪些研究？",comparisonLead:"职业测评可以从两边看一份工作。一边是你喜欢的活动、习惯的工作方式和在意的条件，另一边是岗位实际安排的任务、技能要求和回报。把两边逐项对照，才能看清自己对一份工作的顾虑究竟来自哪里。",styleSlot:c.number,body:<CareerScience/>};
  if(product==="career" && id==="career-evidence")return {...c,styleSlot:c.number,question:"分差、信效度与复测",comparisonLead:"在线职业测试能帮你找出值得试的任务和需要问清的工作条件。费马 94 题用兴趣分初筛岗位，再把工作方式和条件分开看。判断推荐是否适合你，还得把报告里的偏好逐项对照真实工作。",body:body[id]};
  if(product==="career" && id==="career-scoring")return {...c,question:"兴趣和工作条件会加在一起吗？",comparisonLead:"职业测试分别计算兴趣、工作方式和工作条件。免费报告用六项兴趣分初筛岗位，各项分数不相加。",styleSlot:c.number,body:body[id]};
  const question = product === "career" && id === "career-definition" ? "职业规划为什么要同时看人和岗位？"
    : product === "archetypes" && id === "trio-results" ? "为什么要做荣格十二原型测试？"
    : product === "eq" && id === "how-it-works" ? "为什么要做情商测试？" : c.question;
  return {...c,question,dimensions:["big5","enneagram","eq","archetypes"].includes(product) && id==="trio-exploration",opening: (["career","holland","cognitive","big5","enneagram","eq","disc","archetypes"].includes(product) && order[product].indexOf(id)<2),styleSlot:c.number,body:body[id]};
 });
}
export function jobPlan(slots:Record<"benefits"|"compare"|"jobs"|"method"|"limits"|"reason"|"signals"|"read"|"try",ReactNode>){
 function slot(id:keyof typeof slots,title:string){return {id,title,question:"",body:slots[id]};}
 return [
 {id:"benefits",title:"AI 职业替代测试能告诉你什么？",question:"为什么要做 AI 职业替代测试？",opening:true,body:slots.benefits},{id:"scope",title:content.scope.title,question:"为什么先看任务，再看岗位？",opening:true,body:<JobDefinition/>},{id:"mix",title:content.mix.title,question:"工时占比和节省时间有什么区别？",dimensions:true,body:<JobMix/>},
 {...slot("compare",labels.job.compare),question:"想知道 AI 对工作有什么影响？",comparisonLead:"担心现在的工作被 AI 取代，先从你每周花时间最多的任务查起。如果你已经想换工作，还要分清自己喜欢哪些活动、能接受怎样的工作条件。手上有两个目标岗位时，直接比较职责会更具体。"},{id:"basis",title:content.basis.title,question:"职业名称也会计分吗？",comparisonLead:"岗位资料帮你找出常见任务。个人结果由任务、工时和工作条件决定，职业名称本身不加分。",body:<JobScoring/>},
 {...slot("jobs",labels.job.jobs),question:"六种职业的任务分工"},{id:"change",title:content.change.title,question:"怎样比较两次工作记录？",tone:"warm" as const,body:<JobChange/>},{id:"review",title:content.review.title,question:"AI 生成的内容由谁复核？",tone:"warm" as const,body:<JobDecision/>},
 {...slot("method","AI 职业替代测试怎么做？"),question:"从任务清单到分工建议",tone:"warm" as const,comparisonLead:"免注册，最多回答 16 题。先翻看最近四周的日程，列出最花时间的几项工作，再想想哪些资料能交给 AI、谁来检查结果。"},{...slot("limits","AI 职业替代测试准吗？哪些情况容易失准？"),question:"任务估计与预测边界",comparisonLead:"费马根据你填的任务、工时和工作条件，估计 AI 能在哪些步骤帮忙、哪些环节更依赖人。用它挑一项工作做试验，比用它猜岗位什么时候消失更有用。公司是否采用工具、采用后怎样分工，还要另外核实。"},{...slot("reason",content.reason.title),question:"从职业名称到个人分工",tone:"warm" as const,comparisonLead:"费马 AI 职业替代测试先用职业资料帮你找任务，再按你最近四周的工时和工作条件估算。无需注册，最多回答 16 题，免费查看任务分工和试用建议。同一个岗位名称，可以对应很不一样的结果。"},
 {...slot("signals",content.signals.title),question:"三个百分比，分母各是什么？",comparisonLead:"职业暴露描述哪些工作任务可能受到生成式 AI 影响，就业增速描述一段时间内就业人数的变化。费马 AI 职业替代测试从你的近期工时出发，帮你找出可以尝试协作的步骤。三种资料各有用途，不能相互换算。"},{...slot("read",content.jobRead.title),question:"从一份工作到一次试做",comparisonLead:"同样的岗位，分工可能相差很大。想知道 AI 会改变你工作的哪一部分，先找一项常做的任务，比较手工和工具辅助两种做法的总耗时、遗漏和返工。"},
 {...slot("try",labels.job.try),question:"怎样读懂 AI 职业替代测试报告？",comparisonLead:"打开免费报告，先核对每项任务占了多少工时，再看 AI 能帮多少、哪里还要人把关。下面用会计示例说明工时比例和两个评分有什么不同，最后用一份会议纪要算一算实际节省的时间。"}];
}
export function ChineseChapters({plan}:{plan:Chapter[]}){
 return <>{plan.map((c,i)=><MasterSection className={c.dimensions||["career-matrix-title","holland-careers","functions","disc-directions"].includes(c.id)?dimensions.section:c.opening?opening.opening:undefined} key={c.id} id={c.id} tone={c.tone} slot={c.styleSlot??c.id}
   position={i+1} lead={c.comparisonLead} question={c.question||labels.stages[i]} title={c.title}>
   {c.body}
 </MasterSection>)}</>;
}
